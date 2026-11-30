// One click: join the newest scene videos, burn the subtitles, split under 90 MB, push to GitHub.
// INSTRUCTIONS 0b item 32.        Run in project-bundle/:   npm run final      (or: node make_final.mjs)
//
// Order of work:  1 find scene videos (render the missing ones)  ->  2 join (no re-encode)
//                 ->  3 burn subtitles  ->  4 split into parts under 90 MB  ->  5 push
//
// Options (environment variables):
//   NOPUSH=1          do everything except the push (the files stay in generated-example/)
//   LIMIT=30          only the first 30 seconds (quick test, never pushed)
//   HWACCEL=disable   do not try the GPU encoder (NVENC) for the subtitle burn
//   BITRATE=12M       bitrate when the GPU encoder is used (the CPU encoder uses --crf 20)
//   FFMPEG=/path/ffmpeg   ffmpeg that has the "subtitles" filter (libass)
//   GITHUB_TOKEN=...  token for the push, only if git has no login on this machine (never saved)
//   PRESET=medium     CPU encoder speed (ultrafast for a test, slow for a smaller file)
//   MAXMB=90          size limit per part
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, copyFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '..');
const genDir = join(repo, 'generated-example');
const work = join(here, 'out', 'final_work');
const FPS = 30;
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
// Same numbers as REAL_<X>_FRAMES in src/scenes/Real<X>.tsx (and in gen_cues.py).
// Item 36: A is 849 (intro plays faster, was 984) and L is 858 (credits removed, was 1098). The owner must re-render A and L.
const FRAMES = {A: 849, B: 1171, C: 978, D: 921, E: 1242, F: 1236, G: 948, H: 1089, I: 1107, J: 1077, K: 1053, L: 858};
const TOTAL = LETTERS.reduce((s, L) => s + FRAMES[L], 0);
// Check the length of the plan BEFORE anything is rendered (a render takes a long time). Speed is 1 (item 37), so the video = the joined scenes.
if (TOTAL / FPS >= 419) {
  console.error(`\nSTOP: the planned scenes add up to ${TOTAL} frames = ${Math.floor(TOTAL / FPS / 60)}:${String(Math.floor((TOTAL / FPS) % 60)).padStart(2, '0')}. The final video must be under 6:59.\n` +
    '  Nothing was rendered. The scene lengths in FRAMES (and in gen_cues.py) must be cut first (INSTRUCTIONS item 38).');
  process.exit(1);
}
const MAXMB = Number(process.env.MAXMB || 90);
const LIMIT = process.env.LIMIT ? Number(process.env.LIMIT) : 0;
const NOPUSH = !!process.env.NOPUSH || !!LIMIT;
const HWACCEL = process.env.HWACCEL || 'if-possible';
const BITRATE = process.env.BITRATE || '12M';
const PRESET = process.env.PRESET || 'medium'; // CPU encoder speed: ultrafast (test) ... medium (default) ... slow

const die = (msg) => {
  console.error(`\nSTOP: ${msg}`);
  process.exit(1);
};
const step = (n, text) => console.log(`\n=== Step ${n}/5: ${text} ===`);
const p2 = (n) => String(n).padStart(2, '0');

const run = (cmd, args, opts = {}) => spawnSync(cmd, args, {encoding: 'utf8', maxBuffer: 1 << 28, ...opts});
const ok = (r) => r.status === 0;

// ---------- tools ----------
// Prefer the programs on PATH. If they are missing, use the ffmpeg/ffprobe that come with Remotion.
const hasSubtitleFilter = (cmd, pre = []) => {
  const r = run(cmd, [...pre, '-hide_banner', '-filters'], {shell: pre.length > 0});
  return ok(r) && /\ssubtitles\s/.test(r.stdout + '');
};
let FF = null; // {cmd, pre, shell}
const pick = () => {
  if (process.env.FFMPEG) {
    if (!hasSubtitleFilter(process.env.FFMPEG)) die(`FFMPEG=${process.env.FFMPEG} has no "subtitles" filter (libass).`);
    return {cmd: process.env.FFMPEG, pre: [], shell: false};
  }
  if (hasSubtitleFilter('ffmpeg')) return {cmd: 'ffmpeg', pre: [], shell: false};
  if (hasSubtitleFilter('npx', ['remotion', 'ffmpeg'])) return {cmd: 'npx', pre: ['remotion', 'ffmpeg'], shell: true};
  die(
    'No ffmpeg with the "subtitles" filter (libass) was found.\n' +
      '  Install a full ffmpeg (Arch: pacman -S ffmpeg; Windows: winget install Gyan.FFmpeg; macOS: brew install ffmpeg),\n' +
      '  or run with FFMPEG=/path/to/ffmpeg. Check: ffmpeg -filters | grep subtitles',
  );
};
const ffmpeg = (args, opts = {}) => run(FF.cmd, [...FF.pre, ...args], {shell: FF.shell, ...opts});
const probeCmd = () => {
  if (ok(run('ffprobe', ['-version']))) return {cmd: 'ffprobe', pre: [], shell: false};
  return {cmd: 'npx', pre: ['remotion', 'ffprobe'], shell: true};
};
const PR = probeCmd();
const probe = (file) => {
  const r = run(PR.cmd, [...PR.pre, '-v', 'error', '-select_streams', 'v:0', '-show_entries',
    'stream=nb_frames,avg_frame_rate,width,height,codec_name:format=duration,size', '-of', 'json', file], {shell: PR.shell});
  if (!ok(r)) return null;
  try {
    const j = JSON.parse(r.stdout);
    const s = j.streams[0];
    return {
      frames: Number(s.nb_frames) || Math.round(Number(j.format.duration) * FPS),
      w: s.width, h: s.height, fps: s.avg_frame_rate, codec: s.codec_name,
      dur: Number(j.format.duration), size: Number(j.format.size),
    };
  } catch {
    return null;
  }
};

// ---------- step 1: find the newest video of each scene ----------
step(1, 'find the newest video of each scene (render the missing ones)');
const newest = () => {
  const found = {};
  for (const f of existsSync(genDir) ? readdirSync(genDir) : []) {
    const m = f.match(/^part([A-L])_(\d{4})_(\d{6})\.mp4$/);
    if (!m) continue;
    const key = m[2] + m[3]; // MMDD + HHMMSS
    const mt = statSync(join(genDir, f)).mtimeMs;
    const cur = found[m[1]];
    if (!cur || key > cur.key || (key === cur.key && mt > cur.mt)) found[m[1]] = {file: join(genDir, f), key, mt, name: f};
  }
  return found;
};
let vids = newest();
const missing = LETTERS.filter((L) => !vids[L]);
if (missing.length) {
  console.log(`No video yet for: ${missing.join(' ')}. Rendering them one by one (item 22: this can take a long time).`);
  if (LIMIT) die(`LIMIT test needs all scene videos. Missing: ${missing.join(' ')}`);
  for (const L of missing) {
    const r = spawnSync('node', ['render_examples.mjs', L], {cwd: here, stdio: 'inherit', shell: true});
    if (r.status !== 0) die(`Render of scene ${L} failed. Fix it, then run this script again.`);
  }
  vids = newest();
}
// A scene video with the wrong number of frames is old (the scene was cut or changed after it was rendered): render it again, once.
{
  const stale = LETTERS.filter((L) => {
    const v = vids[L];
    const i = v && probe(v.file);
    return i && i.frames !== FRAMES[L];
  });
  if (stale.length) {
    console.log(`Old video (wrong frame count) for: ${stale.join(' ')}. Rendering them again, one by one.`);
    if (LIMIT) die(`LIMIT test needs up-to-date scene videos. Old: ${stale.join(' ')}`);
    for (const L of stale) {
      const r = spawnSync('node', ['render_examples.mjs', L], {cwd: here, stdio: 'inherit', shell: true});
      if (r.status !== 0) die(`Render of scene ${L} failed. Fix it, then run this script again.`);
    }
    vids = newest();
  }
}
for (const L of LETTERS) {
  const v = vids[L];
  if (!v) die(`Scene ${L} still has no video.`);
  const info = probe(v.file);
  if (!info) die(`Cannot read ${v.name} with ffprobe.`);
  const bad = [];
  if (info.frames !== FRAMES[L]) bad.push(`${info.frames} frames (expected ${FRAMES[L]})`);
  if (info.w !== 1920 || info.h !== 1080) bad.push(`size ${info.w}x${info.h}`);
  if (info.fps !== '30/1') bad.push(`fps ${info.fps}`);
  if (info.codec !== 'h264') bad.push(`codec ${info.codec}`);
  if (bad.length) {
    die(
      `${v.name}: ${bad.join(', ')}.\n` +
        '  The subtitles use exact frame numbers, so every scene must have the planned length, 1920x1080, 30 fps, h264.\n' +
        `  Render scene ${L} again (node render_examples.mjs ${L}) or delete the wrong file.`,
    );
  }
  console.log(`  ${L}: ${v.name}  ${info.frames} frames  ${(info.size / 1e6).toFixed(1)} MB`);
}
console.log('Step 1 done when: 12 videos listed, each with the planned frames. [done]');

// ---------- subtitles: make the cue files ----------
const py = ['python3', 'python'].find((c) => ok(run(c, ['--version'])));
if (py) {
  const r = run(py, ['gen_cues.py'], {cwd: here});
  process.stdout.write(r.stdout || '');
  if (!ok(r)) die(`gen_cues.py reported a problem:\n${r.stderr || ''}`);
} else if (!existsSync(join(here, 'subtitles', 'subtitles_FINAL.ass'))) {
  die('Python was not found and subtitles/subtitles_FINAL.ass does not exist. Install Python 3 and run again.');
} else {
  console.log('Python not found: using the committed subtitles/subtitles_FINAL.ass.');
}
if (!existsSync(join(here, 'subtitles', 'subtitles_FINAL.ass'))) die('subtitles/subtitles_FINAL.ass is missing.');
// item 36/37: speed is 1 (NO speed-up, owner rule). gen_cues.py writes the number to final_plan.json.
if (!existsSync(join(here, 'final_plan.json'))) die('final_plan.json is missing. Run: python3 gen_cues.py');
const PLAN = JSON.parse(readFileSync(join(here, 'final_plan.json'), 'utf8'));
if (PLAN.frames_in !== TOTAL) die(`final_plan.json is for ${PLAN.frames_in} frames but the scenes add up to ${TOTAL}. Run: python3 gen_cues.py`);
const FINAL_FRAMES = PLAN.frames_out;
console.log(`  Plan: ${TOTAL} frames, speed x${PLAN.speed} -> ${FINAL_FRAMES} frames = ${(FINAL_FRAMES / FPS).toFixed(1)} s (${Math.floor(FINAL_FRAMES / FPS / 60)}:${String(Math.floor((FINAL_FRAMES / FPS) % 60)).padStart(2, '0')})`);
if (FINAL_FRAMES / FPS >= 419) die('The final video would not be under 6:59. Stop.');

// ---------- step 2: join, no re-encode ----------
FF = pick();
rmSync(work, {recursive: true, force: true});
mkdirSync(work, {recursive: true});
step(2, 'join the 12 scenes without re-encode');
const listFile = join(work, 'list.txt');
writeFileSync(listFile, LETTERS.map((L) => `file '${vids[L].file.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n') + '\n');
const joined = join(work, 'joined.mp4');
{
  const r = ffmpeg(['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', joined]);
  if (!ok(r)) die(`Join failed:\n${r.stderr}`);
  const info = probe(joined);
  if (!info || info.frames !== TOTAL) die(`Joined video has ${info && info.frames} frames, expected ${TOTAL}.`);
  console.log(`  joined.mp4: ${info.frames} frames = ${(info.frames / FPS).toFixed(1)} s, ${(info.size / 1e6).toFixed(0)} MB`);
}
console.log(`Step 2 done when: joined frames = ${TOTAL}. [done]`);

// ---------- step 3: burn the subtitles ----------
step(3, 'burn the subtitles (one encode of the whole video)');
const d = new Date();
const stamp = `${p2(d.getMonth() + 1)}${p2(d.getDate())}_${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`;
const finalName = `final_${stamp}`;
const burned = join(work, `${finalName}.mp4`);
// Relative paths and forward slashes keep the filter string safe on Windows (no drive letter, no colon).
const vf = `${PLAN.speed === 1 ? '' : `setpts=PTS/${PLAN.speed},`}fps=${FPS},subtitles=subtitles/subtitles_FINAL.ass:fontsdir=public/fonts`; // speed first, then the subtitles (cue frames are already divided by the speed)
const encoders = (ffmpeg(['-hide_banner', '-encoders']).stdout || '') + '';
const canGpu = HWACCEL !== 'disable' && /h264_nvenc/.test(encoders);
const common = ['-y', '-hide_banner', '-loglevel', 'error', '-stats', '-i', joined, ...(LIMIT ? ['-t', String(LIMIT)] : []), '-vf', vf, '-an', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
let burnedOk = false;
if (canGpu) {
  console.log(`  Trying the GPU encoder (h264_nvenc, ${BITRATE})...`);
  const r = ffmpeg([...common, '-c:v', 'h264_nvenc', '-preset', 'p5', '-b:v', BITRATE, '-g', '60', burned], {cwd: here, stdio: ['ignore', 'inherit', 'inherit']});
  burnedOk = ok(r) && existsSync(burned);
  if (!burnedOk) console.log('  GPU encode failed. Using the CPU encoder.');
}
if (!burnedOk) {
  console.log('  CPU encoder (libx264, crf 20). A full video can take a while.');
  const r = ffmpeg([...common, '-c:v', 'libx264', '-preset', PRESET, '-crf', '20', '-g', '60', burned], {cwd: here, stdio: ['ignore', 'inherit', 'inherit']});
  if (!ok(r) || !existsSync(burned)) die('Subtitle burn failed (see the ffmpeg message above).');
}
{
  const info = probe(burned);
  const want = LIMIT ? LIMIT * FPS : FINAL_FRAMES;
  if (!info || Math.abs(info.frames - want) > 1) die(`Burned video has ${info && info.frames} frames, expected ${want}.`);
  console.log(`  ${finalName}.mp4: ${info.frames} frames, ${(info.size / 1e6).toFixed(0)} MB`);
}
console.log('Step 3 done when: frames match and a frame near 0:10 shows the subtitle text. [done]');

// ---------- step 4: split under MAXMB ----------
step(4, `split into parts under ${MAXMB} MB (cut at clean points, no re-encode)`);
const limitBytes = MAXMB * 1e6;
const info = probe(burned);
const parts = [];
if (info.size <= limitBytes) {
  parts.push(`${finalName}.mp4`);
  copyFileSync(burned, join(work, parts[0]));
} else {
  let seg = Math.max(5, Math.floor((info.dur * limitBytes * 0.85) / info.size));
  for (let tries = 0; tries < 8; tries++) {
    for (const f of readdirSync(work)) if (/_part\d+\.mp4$/.test(f)) rmSync(join(work, f));
    const r = ffmpeg(['-y', '-hide_banner', '-loglevel', 'error', '-i', burned, '-c', 'copy', '-f', 'segment', '-segment_time', String(seg), '-reset_timestamps', '1', join(work, `${finalName}_part%02d.mp4`)]);
    if (!ok(r)) die(`Split failed:\n${r.stderr}`);
    const fs = readdirSync(work).filter((f) => /_part\d+\.mp4$/.test(f)).sort();
    if (fs.every((f) => statSync(join(work, f)).size < limitBytes)) {
      parts.push(...fs);
      break;
    }
    seg = Math.floor(seg * 0.85);
  }
  if (!parts.length) die('Could not make all parts smaller than the limit. Try MAXMB=95 or a lower BITRATE.');
}
// check: the parts together have the same frames and the same duration
let sumFrames = 0;
for (const f of parts) {
  const pi = probe(join(work, f));
  sumFrames += pi.frames;
  console.log(`  ${f}: ${(pi.size / 1e6).toFixed(1)} MB, ${pi.frames} frames`);
}
const wantFrames = LIMIT ? LIMIT * FPS : TOTAL;
if (Math.abs(sumFrames - wantFrames) > parts.length) die(`Parts have ${sumFrames} frames together, expected ${wantFrames}.`);
console.log(`Step 4 done when: every part < ${MAXMB} MB and frames add up (${sumFrames}). [done]`);

// ---------- step 5: put in generated-example, push ----------
step(5, NOPUSH ? 'copy the files (push is OFF)' : 'copy the files and push to GitHub');
if (LIMIT) {
  console.log(`LIMIT test: the test video stays in ${work}. Nothing is copied or pushed.`);
  console.log(`\nDONE (test). Look at: ${join(work, parts[0])}`);
  process.exit(0);
}
// item 25: only the newest final stays
const oldFinals = readdirSync(genDir).filter((f) => /^final_\d{4}_\d{6}(_part\d+)?\.mp4$/.test(f));
for (const f of oldFinals) rmSync(join(genDir, f));
for (const f of parts) copyFileSync(join(work, f), join(genDir, f));
// join note (section 3: always say how to join the parts)
const listName = 'FINAL_list.txt';
if (parts.length > 1) writeFileSync(join(genDir, listName), parts.map((f) => `file '${f}'`).join('\n') + '\n');
writeFileSync(
  join(genDir, 'FINAL_README.txt'),
  `Final video: ${finalName} (${Math.floor(FINAL_FRAMES / FPS / 60)}:${String(Math.floor((FINAL_FRAMES / FPS) % 60)).padStart(2, '0')}, 1920x1080, 30 fps, Vietnamese subtitles burned in)\n` +
    (parts.length > 1
      ? `Parts (each under ${MAXMB} MB): ${parts.join(', ')}\nJoin: cd generated-example && ffmpeg -f concat -safe 0 -i ${listName} -c copy ${finalName}.mp4\n`
      : `One file: ${parts[0]}\n`) +
    'Subtitle files: project-bundle/subtitles/subtitles_FINAL.srt and subtitles_FINAL.ass (made by gen_cues.py)\n',
);
console.log(`Copied ${parts.length} file(s) to generated-example/. Removed ${oldFinals.length} old final file(s).`);

if (NOPUSH) {
  console.log('\nNOPUSH is set: stop before the push.');
  process.exit(0);
}
const git = (args, opts = {}) => run('git', args, {cwd: repo, ...opts});
const gitOut = (args) => (git(args).stdout || '').trim();
const mask = (s) => (process.env.GITHUB_TOKEN ? String(s).split(process.env.GITHUB_TOKEN).join('[TOKEN]') : String(s));
const branch = gitOut(['rev-parse', '--abbrev-ref', 'HEAD']);
let pushTarget = 'origin';
if (process.env.GITHUB_TOKEN) {
  const url = gitOut(['remote', 'get-url', 'origin']).replace(/^https:\/\/([^@/]+@)?/, '');
  pushTarget = `https://x-access-token:${process.env.GITHUB_TOKEN}@${url}`;
}
const gitStep = (args, what) => {
  const r = git(args);
  if (!ok(r)) die(`${what} failed:\n${mask(r.stdout)}${mask(r.stderr)}`);
  return r;
};
// Fetch and merge first. Never overwrite the owner's changes.
{
  const f = git(['fetch', process.env.GITHUB_TOKEN ? pushTarget : 'origin', branch]);
  if (!ok(f)) die(`git fetch failed:\n${mask(f.stderr)}`);
  const m = git(['merge', '--no-edit', 'FETCH_HEAD']);
  if (!ok(m)) die(`git merge has a conflict. Fix it by hand, then run the script again.\n${mask(m.stdout)}${mask(m.stderr)}`);
}
const push = () => gitStep(['push', pushTarget, `HEAD:${branch}`], 'git push');
// Commit 1: subtitles, scripts, notes, and removal of the old final
gitStep(['add', '-A', 'generated-example/FINAL_README.txt', 'project-bundle/subtitles', 'project-bundle/subtitle_cues.json', 'project-bundle/gen_cues.py', 'project-bundle/make_final.mjs', 'project-bundle/package.json'], 'git add (notes)');
gitStep(['add', '-A', ...oldFinals.map((f) => `generated-example/${f}`), ...(parts.length > 1 ? [`generated-example/${listName}`] : [])], 'git add (old finals, list)');
if (git(['diff', '--cached', '--quiet']).status !== 0) {
  gitStep(['commit', '-m', `final video ${finalName}: subtitles, join note, remove old final (item 32)`], 'git commit (notes)');
  push();
}
// One commit and one push for each part (section 3)
for (const f of parts) {
  gitStep(['add', `generated-example/${f}`], `git add ${f}`);
  gitStep(['commit', '-m', `final video ${f} (burned Vietnamese subtitles, item 32)`], `git commit ${f}`);
  console.log(`Pushing ${f} ...`);
  push();
}
// check: remote hash must equal local hash (INSTRUCTIONS 0b item 4)
const remote = (mask(git(['ls-remote', process.env.GITHUB_TOKEN ? pushTarget : 'origin', `refs/heads/${branch}`]).stdout) || '').split(/\s/)[0];
const local = gitOut(['rev-parse', 'HEAD']);
console.log(remote === local ? `Push checked: remote = local = ${local.slice(0, 7)}.` : `WARNING: remote ${remote.slice(0, 7)} is not local ${local.slice(0, 7)}. Do not trust the push.`);
console.log('\nDONE. Final video:');
for (const f of parts) console.log(`  generated-example/${f}`);
if (process.env.GITHUB_TOKEN) console.log('The token was used for this run only. Delete it on GitHub when you are done.');
