// Render the real scenes and put them in ../generated-example/ (INSTRUCTIONS 0b item 21: the owner runs this).
//   node render_examples.mjs            -> all scenes A-L + one joined video
//   node render_examples.mjs C D E      -> only these scenes (+ joined video of them)
// Test options (environment): FRAMES=0-29  OUTDIR=some/folder  BROWSER=/path/to/chrome  GL=swangle
// Speed options (environment): CONCURRENCY=75% (default)  HWACCEL=if-possible (default) or disable  BITRATE=12M
import {spawnSync} from 'node:child_process';
import {mkdirSync, writeFileSync, rmSync, statSync, existsSync} from 'node:fs';
import {dirname, resolve, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, process.env.OUTDIR || '../generated-example');
const ALL = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
const asked = process.argv.slice(2).map((a) => a.toUpperCase());
const bad = asked.filter((a) => !ALL.includes(a));
if (bad.length) {
  console.error(`Unknown scene: ${bad.join(' ')}. Use: ${ALL.join(' ')}`);
  process.exit(1);
}
const parts = asked.length ? ALL.filter((a) => asked.includes(a)) : ALL;
const d = new Date();
const p2 = (n) => String(n).padStart(2, '0');
const stamp = `${p2(d.getMonth() + 1)}${p2(d.getDate())}_${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`;
mkdirSync(out, {recursive: true});

// The packages must be installed first. Without them `npx remotion` fails with
// "could not determine executable to run". Install them here if they are missing.
if (!existsSync(join(here, 'node_modules', '.bin', 'remotion'))) {
  console.log('Packages are not installed. Running: npm install (one time, a few minutes)...');
  const i = spawnSync('npm install --no-audit --no-fund', {cwd: here, stdio: 'inherit', shell: true});
  if (i.status !== 0 || !existsSync(join(here, 'node_modules', '.bin', 'remotion'))) {
    console.error('npm install failed. Run it yourself in project-bundle/ and read the error.');
    process.exit(i.status || 1);
  }
}

const q = (s) => `"${s}"`;
const run = (args, soft = false) => {
  const r = spawnSync(['npx', 'remotion', ...args].join(' '), {cwd: here, stdio: 'inherit', shell: true});
  if (r.status !== 0 && !soft) {
    console.error('FAILED. See the error above.');
    process.exit(r.status || 1);
  }
  return r.status;
};

// Speed settings for the owner's laptop: Intel i5-12450HX (8 cores, 12 threads) + RTX 3050 Ti.
// - CONCURRENCY: browser tabs that draw frames in parallel. 75% of the 12 threads = 9 tabs
//   (the encoder and the OS need some CPU too). Change it: CONCURRENCY=12 or CONCURRENCY=6.
// - HWACCEL: encode with the GPU (NVENC on the RTX 3050 Ti, Remotion 4.0.484 or newer).
//   "if-possible" uses the GPU when it can and falls back to the CPU encoder. HWACCEL=disable turns it off
//   (then the quality mode --crf=20 is used). The GPU path needs a bitrate instead of crf: BITRATE=12M (default).
// - GL is not set: this project uses no WebGL (only SVG, CSS and photos), so the GPU does not
//   speed up the drawing of frames. Leave it off unless a render shows a GPU error.
const CONCURRENCY = process.env.CONCURRENCY || '75%';
const HWACCEL = process.env.HWACCEL || 'if-possible';
const BITRATE = process.env.BITRATE || '12M'; // used with the GPU encoder only (the CPU path uses --crf=20)

const files = [];
for (const L of parts) {
  const file = join(out, `part${L}_${stamp}.mp4`);
  const args = ['render', 'src/index.ts', `Real${L}`, q(file), '--jpeg-quality=92', `--concurrency=${CONCURRENCY}`];
  if (process.env.FRAMES) args.push(`--frames=${process.env.FRAMES}`);
  if (process.env.BROWSER) args.push(`--browser-executable=${q(process.env.BROWSER)}`);
  if (process.env.GL) args.push(`--gl=${process.env.GL}`);
  console.log(`\n=== Real${L} ===`);
  if (HWACCEL !== 'disable') {
    // Remotion switches GPU encoding off when --crf is set, so the GPU path uses a fixed bitrate.
    const st = run([...args, `--video-bitrate=${BITRATE}`, `--hardware-acceleration=${HWACCEL}`], true);
    if (st !== 0) {
      console.log(`\nGPU encoding failed (see above). Trying again with the CPU encoder...\n`);
      run([...args, '--crf=20']);
    }
  } else {
    run([...args, '--crf=20']);
  }
  files.push(file);
}

if (files.length > 1) {
  const list = join(out, `list_${stamp}.txt`);
  const joined = join(out, `full_${parts.join('')}_${stamp}.mp4`);
  writeFileSync(list, files.map((f) => `file '${f.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n') + '\n');
  console.log('\n=== Join ===');
  run(['ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', q(list), '-c', 'copy', q(joined)]);
  rmSync(list);
  files.push(joined);
}

console.log('\nDONE. Files:');
for (const f of files) console.log(`  ${f}  (${(statSync(f).size / 1e6).toFixed(1)} MB)`);
