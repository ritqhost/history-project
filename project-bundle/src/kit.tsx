// Shared building blocks for narrative scenes (no slam-on-photo, no slow zoom).
// LAYOUT ZONES (1920x1080): title y 40-150 | content y 160-840 | SUBTITLE ZONE y >= 860 (keep empty)
// MOTION RULES: expo/back easing (never linear or hard cubic), things overlap and settle, nothing is static.
// SPEED RULE: no CSS filter, no mix-blend-mode, no blurred shadows. VFX = gradients, particles, rings.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, Easing, useVideoConfig} from 'remotion';
import {CREAM, RED, Grain, rand} from './lib';

// CALM mode (owner rule, INSTRUCTIONS 0b item 9): real scenes keep VFX rare and quiet. RealScene turns this on.
// In calm mode Ping, Sparks, Glint, the text glow and the photo bobbing are switched off.
export const Calm = createContext(false);

const EXPO = Easing.bezier(0.16, 1, 0.3, 1); // fast start, long soft landing
const BACK = Easing.bezier(0.34, 1.45, 0.64, 1); // small overshoot, then settle
const SMOOTH = Easing.bezier(0.65, 0, 0.35, 1); // soft in and out
export {EXPO, BACK, SMOOTH};

export const ease = (f: number, a: number, b: number, e: (t: number) => number = EXPO) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const easeIO = (f: number, a: number, b: number) => ease(f, a, b, SMOOTH);

export const Bg: React.FC<{name: string}> = ({name}) => (
  <Img src={staticFile(`bg/${name}.jpg`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
);

/* ------------------------------ VFX ------------------------------ */

// Floating embers: warm glowing specks that rise and flicker.
export const Embers: React.FC<{frame: number; n?: number}> = ({frame, n = 34}) => (
  <>
    {Array.from({length: n}, (_, i) => {
      const sp = 0.6 + rand(i * 3.3) * 1.5;
      const size = 3 + rand(i * 5.1) * 8;
      const x0 = rand(i * 7.7) * 1920;
      const raw = rand(i * 9.9) * 1300 - frame * sp;
      const y = ((raw % 1300) + 1300) % 1300 - 110;
      const x = x0 + Math.sin(frame / (24 + rand(i) * 30) + i) * 40;
      const fl = 0.35 + 0.65 * Math.abs(Math.sin(frame / (6 + rand(i * 2) * 8) + i));
      const edge = Math.min(1, Math.max(0, y / 160), Math.max(0, (1100 - y) / 160));
      return (
        <div
          key={i}
          style={{
            position: 'absolute', left: x - size * 2, top: y - size * 2, width: size * 4, height: size * 4, borderRadius: '50%',
            opacity: fl * edge * 0.85,
            background: i % 3 === 0
              ? 'radial-gradient(circle, rgba(255,236,205,1) 0%, rgba(255,190,130,0.5) 30%, rgba(255,150,90,0) 70%)'
              : 'radial-gradient(circle, rgba(255,150,90,1) 0%, rgba(230,50,35,0.55) 32%, rgba(212,21,29,0) 70%)',
          }}
        />
      );
    })}
  </>
);

// Soft ambient light: two big red glows that drift, plus a light streak that sweeps across now and then.
export const Ambient: React.FC<{frame: number}> = ({frame}) => (
  <>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1300, height: 1300, translate: `${-260 + Math.sin(frame / 52) * 190}px ${-420 + Math.cos(frame / 61) * 130}px`,
      background: 'radial-gradient(circle, rgba(212,21,29,0.30) 0%, rgba(212,21,29,0) 62%)'}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1100, height: 1100, translate: `${1050 + Math.cos(frame / 47) * 170}px ${380 + Math.sin(frame / 66) * 150}px`,
      background: 'radial-gradient(circle, rgba(255,120,70,0.16) 0%, rgba(255,120,70,0) 62%)'}} />
  </>
);

export const Sweep: React.FC<{frame: number; starts?: number[]}> = ({frame, starts = [34, 150, 266, 382]}) => {
  const s = starts.find((x) => frame >= x && frame < x + 40);
  if (s === undefined) return null;
  const t = ease(frame, s, s + 40, SMOOTH);
  return (
    <div style={{position: 'absolute', left: 0, top: -250, width: 520, height: 1600, rotate: '16deg', translate: `${-700 + t * 3200}px 0px`, opacity: 0.9,
      background: 'linear-gradient(90deg, rgba(255,236,210,0) 0%, rgba(255,236,210,0.13) 50%, rgba(255,236,210,0) 100%)'}} />
  );
};

// Expanding ripples (same soft idea as the map pings).
export const Ping: React.FC<{x: number; y: number; at: number; frame: number; r?: number; len?: number; color?: string; count?: number}> = ({x, y, at, frame, r = 170, len = 40, color = CREAM, count = 2}) => {
  if (useContext(Calm)) return null;
  return (
  <>
    {Array.from({length: count}, (_, k) => {
      const t = (frame - at - k * 8) / len;
      if (t < 0 || t > 1) return null;
      const rad = interpolate(t, [0, 1], [8, r], {easing: EXPO});
      const o = Math.pow(1 - t, 1.6);
      return (
        <div key={k} style={{position: 'absolute', left: x - rad, top: y - rad, width: rad * 2, height: rad * 2, borderRadius: '50%',
          border: `${1 + 4 * (1 - t)}px solid ${color}`, opacity: o * 0.8, background: `radial-gradient(circle, rgba(212,21,29,${0.16 * o}) 0%, rgba(212,21,29,0) 70%)`, boxSizing: 'border-box'}} />
      );
    })}
  </>
  );
};

// One-shot burst of glowing sparks that fly out and fall.
export const Sparks: React.FC<{x: number; y: number; at: number; frame: number; n?: number; spread?: number; len?: number; up?: boolean}> = ({x, y, at, frame, n = 20, spread = 260, len = 42, up = false}) => {
  const calm = useContext(Calm);
  const t = (frame - at) / len;
  if (calm || t < 0 || t > 1) return null;
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const a = rand(i * 2.7 + at) * Math.PI * 2;
        const d = spread * (0.35 + 0.65 * rand(i * 4.1 + at));
        const k = EXPO(t);
        const px = x + Math.cos(a) * d * k;
        const py = y + Math.sin(a) * d * k + (up ? -1 : 1) * 0.5 * t * t * 150;
        const sz = 3 + rand(i * 6.3) * 6;
        return (
          <div key={i} style={{position: 'absolute', left: px - sz * 2, top: py - sz * 2, width: sz * 4, height: sz * 4, borderRadius: '50%', opacity: Math.pow(1 - t, 1.3),
            background: i % 2 ? 'radial-gradient(circle, rgba(255,236,205,1) 0%, rgba(255,190,130,0.5) 30%, rgba(255,150,90,0) 70%)' : 'radial-gradient(circle, rgba(255,120,80,1) 0%, rgba(230,40,30,0.55) 32%, rgba(212,21,29,0) 70%)'}} />
        );
      })}
    </>
  );
};

// A diagonal glint that crosses a box once (put inside an overflow:hidden box).
export const Glint: React.FC<{frame: number; at: number; w: number; h: number; len?: number}> = ({frame, at, w, h, len = 26}) => {
  if (useContext(Calm) || frame < at || frame > at + len) return null;
  const t = ease(frame, at, at + len, SMOOTH);
  return <div style={{position: 'absolute', left: 0, top: -h * 0.3, width: w * 0.35, height: h * 1.6, rotate: '18deg', translate: `${-w * 0.4 + t * w * 1.4}px 0px`,
    background: 'linear-gradient(90deg, rgba(255,246,230,0) 0%, rgba(255,246,230,0.34) 50%, rgba(255,246,230,0) 100%)'}} />;
};

/* ------------------------------ Transition ------------------------------ */
// Soft light-leak sweep (no hard band): a red glow with a feathered, slightly rotated edge and a warm bright seam.
// End of scene N: it sweeps in and fully covers. Start of scene N+1: the SAME cover sweeps away.
// Last frame of N and first frame of N+1 are both fully red, so the ffmpeg cut is seamless.
export const TL = 12; // frames per side
const SOFT = 760;
const WD = 1920 + SOFT + 700;
export const Transition: React.FC<{frame: number; dur: number; inn?: boolean; out?: boolean}> = ({frame, dur, inn = true, out = true}) => {
  const W = 1920;
  const bar = (local: number, key: string) => (
    <div key={key} style={{position: 'absolute', left: local - 150, top: 0, width: 300, height: '100%',
      background: 'linear-gradient(90deg, rgba(255,214,170,0) 0%, rgba(255,214,170,0.55) 50%, rgba(255,214,170,0) 100%)'}} />
  );
  let el: React.ReactNode = null;
  if (out && frame >= dur - TL - 1) {
    const p = ease(frame, dur - TL - 1, dur - 1, SMOOTH);
    const x = -WD - 300 + p * (-350 + WD + 300);
    el = (
      <div style={{position: 'absolute', left: x, top: -350, width: WD, height: 1780, rotate: '-7deg',
        background: `linear-gradient(90deg, ${RED} 0px, ${RED} ${WD - SOFT}px, rgba(212,21,29,0) ${WD}px)`}}>
        {bar(WD - SOFT * 0.55, 'b')}
      </div>
    );
  } else if (inn && frame < TL) {
    const p = ease(frame, 0, TL, SMOOTH);
    const x = -1000 + p * (W + 300 + 1000);
    el = (
      <div style={{position: 'absolute', left: x, top: -350, width: WD, height: 1780, rotate: '-7deg',
        background: `linear-gradient(90deg, rgba(212,21,29,0) 0px, ${RED} ${SOFT}px, ${RED} ${WD}px)`}}>
        {bar(SOFT * 0.45, 'b')}
      </div>
    );
  }
  return <>{el}</>;
};

// Scene wrapper: bg + ambient light + embers + gentle camera drift on content + light sweep + grain + vignette + transition
export const Scene: React.FC<{bg: string; frame: number; children: React.ReactNode; inn?: boolean; out?: boolean}> = ({bg, frame, children, inn = true, out = true}) => {
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, translate: `${Math.sin(frame / 90) * -14}px 0px`}}><Bg name={bg} /></div>
      <Ambient frame={frame} />
      <Embers frame={frame} />
      <AbsoluteFill style={{translate: `${Math.sin(frame / 38) * 6}px ${Math.cos(frame / 46) * 4}px`, rotate: `${Math.sin(frame / 70) * 0.22}deg`}}>
        {children}
      </AbsoluteFill>
      <Sweep frame={frame} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
      <Grain frame={frame} opacity={0.14} />
      <Transition frame={frame} dur={durationInFrames} inn={inn} out={out} />
    </AbsoluteFill>
  );
};

// Scene header (same place in every scene): left title + red bar
export const Head: React.FC<{text: string; frame: number; at?: number; until?: number; size?: number; color?: string}> = ({text, frame, at = 6, until, size = 84, color = CREAM}) => (
  <WipeText text={text} at={at} until={until} frame={frame} x={160} y={64} w={1600} size={size} bar color={color} />
);

// Framed photo: flies in with overshoot and a small tilt, settles, then floats gently. Glint + ripple on landing.
export const PhotoFrame: React.FC<{
  src: string; x: number; y: number; w: number; h: number; at: number; frame: number;
  rot?: number; from?: 'left' | 'right' | 'bottom'; pos?: string;
}> = ({src, x, y, w, h, at, frame, rot = 0, from = 'left', pos = 'center 40%'}) => {
  const calm = useContext(Calm);
  const p = ease(frame, at, at + 34);
  const q = ease(frame, at, at + 38, BACK);
  const op = ease(frame, at, at + 10, SMOOTH);
  if (frame < at) return null;
  const off = (1 - p) * 1000;
  const tx = from === 'left' ? -off : from === 'right' ? off : 0;
  const ty = from === 'bottom' ? off * 0.7 : 0;
  const t = frame - at;
  const bob = calm ? 0 : Math.sin(t / 26) * 4;
  const tilt = (1 - q) * (from === 'right' ? 9 : -9) + (calm ? 0 : Math.sin(t / 41) * 0.35);
  const px = Math.sin(t / 48) * 9, py = Math.cos(t / 55) * 6;
  return (
    <>
      <Ping x={x + w / 2} y={y + h / 2} at={at + 16} frame={frame} r={Math.max(w, h) * 0.55} len={34} count={1} />
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: op, translate: `${tx}px ${ty + bob}px`, rotate: `${rot + tilt}deg`}}>
        <div style={{position: 'absolute', left: -6, top: 16, width: w + 12, height: h + 12, background: 'rgba(0,0,0,0.20)'}} />
        <div style={{position: 'absolute', left: 4, top: 14, width: w, height: h, background: 'rgba(0,0,0,0.30)'}} />
        <div style={{position: 'absolute', left: 14, top: 14, width: w, height: h, background: 'rgba(0,0,0,0.30)'}} />
        <div style={{position: 'absolute', inset: 0, background: CREAM, padding: 12, boxSizing: 'border-box'}}>
          <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}>
            <Img src={staticFile(`photo/${src}.jpg`)} style={{position: 'absolute', left: -14 + px, top: -14 + py, width: 'calc(100% + 28px)', height: 'calc(100% + 28px)', objectFit: 'cover', objectPosition: pos}} />
            <Glint frame={frame} at={at + 26} w={w} h={h} />
          </div>
        </div>
      </div>
    </>
  );
};

// Text that rises in letter by letter (soft stagger, no hard clip), with a warm glow behind and a glint on the bar
export const WipeText: React.FC<{
  text: string; at: number; until?: number; frame: number; x: number; y: number; w: number; size: number;
  color?: string; align?: 'left' | 'center'; bar?: boolean; font?: string;
}> = ({text, at, until, frame, x, y, w, size, color = CREAM, align = 'left', bar = false, font = 'Oswald'}) => {
  const calm = useContext(Calm);
  if (frame < at || (until !== undefined && frame >= until + 12)) return null;
  const chars = Array.from(text.normalize('NFC'));
  const stagger = Math.min(1.2, 16 / chars.length);
  const out = until !== undefined ? 1 - ease(frame, until, until + 12, SMOOTH) : 1;
  const barP = ease(frame, at + 4, at + 30);
  const glow = ease(frame, at, at + 24, SMOOTH);
  const gx = align === 'center' ? w / 2 : Math.min(w / 2, chars.length * size * 0.33);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, opacity: out}}>
      <div style={{position: 'absolute', left: gx - size * 6, top: -size * 0.9, width: size * 12, height: size * 3, opacity: calm ? 0 : glow * 0.9,
        background: `radial-gradient(ellipse at 50% 50%, ${color === RED ? 'rgba(212,21,29,0.30)' : 'rgba(212,21,29,0.26)'} 0%, rgba(212,21,29,0) 68%)`}} />
      <div style={{position: 'relative', display: 'inline-block', fontFamily: font, fontWeight: 700, fontSize: size, lineHeight: 1.1, letterSpacing: 5, color, whiteSpace: 'nowrap'}}>
        {chars.map((c, i) => {
          const p = ease(frame, at + i * stagger, at + i * stagger + 22);
          return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: Math.min(1, p * 1.6), translate: `0px ${(1 - p) * size * 0.55}px`}}>{c}</span>;
        })}
      </div>
      {bar && (
        <div style={{position: 'relative', height: 6, width: barP * w, margin: align === 'center' ? '6px auto 0' : '6px 0 0', background: RED, overflow: 'hidden'}}>
          <Glint frame={frame} at={at + 22} w={barP * w} h={6} len={22} />
        </div>
      )}
    </div>
  );
};

// Stroke "draw-on" path (Manim-like Create effect)
export const Draw: React.FC<{d: string; p: number; color?: string; width?: number; fill?: string; fillAt?: number}> = ({d, p, color = CREAM, width = 5, fill, fillAt = 0.85}) => (
  <>
    {fill && <path d={d} fill={fill} opacity={ease(p, fillAt, 1, (t) => t) * 0.4} stroke="none" />}
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
  </>
);

// Icon library (viewBox 0 0 120 120)
const gear = () => {
  const teeth: string[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const p = (r: number) => `${(60 + r * Math.cos(a)).toFixed(1)} ${(60 + r * Math.sin(a)).toFixed(1)}`;
    teeth.push(`M${p(32)} L${p(48)}`);
  }
  return ['M60 28 a32 32 0 1 0 0.01 0', 'M60 46 a14 14 0 1 0 0.01 0', ...teeth];
};
const inward = () => {
  const out: string[] = ['M60 40 a20 20 0 1 0 0.01 0'];
  const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  dirs.forEach(([dx, dy]) => {
    const sx = 60 + dx * 56, sy = 60 + dy * 56, ex = 60 + dx * 28, ey = 60 + dy * 28;
    const px = -dy, py = dx;
    out.push(`M${sx} ${sy} L${ex} ${ey} M${ex - dx * 10 + px * 9} ${ey - dy * 10 + py * 9} L${ex} ${ey} L${ex - dx * 10 - px * 9} ${ey - dy * 10 - py * 9}`);
  });
  return out;
};
export const ICONS: Record<string, string[]> = {
  crown: ['M14 96 L22 38 L46 66 L60 30 L74 66 L98 38 L106 96 Z', 'M14 108 H106'],
  factory: ['M12 104 V58 L42 78 V58 L72 78 V32 H94 V104 Z', 'M80 20 C80 8 96 12 96 2'],
  people: ['M60 22 a14 14 0 1 0 0.01 0', 'M32 104 Q32 66 60 66 Q88 66 88 104', 'M24 56 a9 9 0 1 0 0.01 0', 'M98 56 a9 9 0 1 0 0.01 0'],
  gear: gear(),
  wheat: ['M60 112 V34', 'M60 34 Q50 20 60 6 Q70 20 60 34', 'M60 52 Q42 48 36 30 Q56 32 60 52', 'M60 52 Q78 48 84 30 Q64 32 60 52', 'M60 78 Q42 74 36 56 Q56 58 60 78', 'M60 78 Q78 74 84 56 Q64 58 60 78'],
  bars: ['M14 104 V26 H32 V104', 'M42 104 V46 H60 V104', 'M70 104 V66 H88 V104', 'M98 104 V88 H112 V104', 'M12 108 H114'],
  pause: ['M60 10 a50 50 0 1 0 0.01 0', 'M44 38 V82', 'M76 38 V82'],
  bowl: ['M12 52 H108 Q108 100 60 106 Q12 100 12 52 Z', 'M40 112 H80'],
  clash: ['M6 60 H46 M34 46 L46 60 L34 74', 'M114 60 H74 M86 46 L74 60 L86 74', 'M60 50 L60 38 M60 70 L60 82 M52 52 L44 44 M68 52 L76 44 M52 68 L44 76 M68 68 L76 76'],
  inward: inward(),
  shield: ['M60 8 L104 24 V58 Q104 92 60 112 Q16 92 16 58 V24 Z'], // emblem inside = EMBLEMS.shield
  // scene E icons (120 x 120 box). A circle = 'M cx cy-r a r r 0 1 0 0.01 0'.
  book: ['M60 30 Q38 16 10 24 V92 Q38 84 60 100 Q82 84 110 92 V24 Q82 16 60 30 Z', 'M60 30 V100'],
  heart: ['M60 106 C14 72 10 34 36 26 C50 22 58 32 60 40 C62 32 70 22 84 26 C110 34 106 72 60 106 Z'],
  scales: ['M18 36 H102 M18 36 L6 74 H30 Z M102 36 L90 74 H114 Z', 'M60 12 V104', 'M30 106 H90'],
  link: ['M38 30 a30 30 0 1 0 0.01 0', 'M82 30 a30 30 0 1 0 0.01 0'],
  door: ['M18 108 V12 H66 V108 Z', 'M38 60 H112 M94 42 L112 60 L94 78'],
  pin: ['M60 112 C30 74 24 58 24 42 a36 36 0 1 1 72 0 C96 58 90 74 60 112 Z', 'M60 30 a12 12 0 1 0 0.01 0'], // map pin (scene H, S36)
  helmet: ['M20 86 Q20 28 60 28 Q100 28 100 78 L114 92 H20 Z', 'M60 28 V12', 'M44 62 H76'], // soldier helmet with peak (scene F, S27)
};

// image drawn inside an icon, in the 120 x 120 icon box (owner's hammer and sickle, INSTRUCTIONS 0b item 20)
const EMBLEMS: Record<string, {src: string; x: number; y: number; w: number; h: number}> = {
  shield: {src: 'img/hammer_sickle.webp', x: 32, y: 26, w: 56, h: 57.1},
};

export const Icon: React.FC<{name: string; p: number; size?: number; color?: string; fill?: string}> = ({name, p, size = 150, color = CREAM, fill = RED}) => {
  const e = EMBLEMS[name];
  const u = size / 120;
  const svg = (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" overflow="visible">
      {ICONS[name].map((d, i) => (
        <Draw key={i} d={d} p={p} color={color} width={5} fill={i === 0 ? fill : undefined} />
      ))}
    </svg>
  );
  if (!e) return svg;
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      <div style={{position: 'absolute', inset: 0}}>{svg}</div>
      <Img src={staticFile(e.src)} style={{position: 'absolute', left: e.x * u, top: e.y * u, width: e.w * u, height: e.h * u, opacity: ease(p, 0.6, 1, (t) => t)}} />
    </div>
  );
};

/* ------------------------------ Shorter pauses (item 38) ------------------------------ */
// Owner (2026-11-30): pause between sentences 0.6 s -> 0.4 s, content unchanged. A scene skips a few STILL frames at the end of
// a Beat. `cuts` = list of [start, length] on the OLD timeline (frames [start, start+length) are never shown). The scene keeps all
// its own frame numbers (old timeline): it only calls `cutFrame(useCurrentFrame(), CUTS)` once and uses the result as `f`.
// The same numbers are in CUTS in gen_cues.py (subtitles). Cuts must be in ascending order.
export const cutLen = (cuts: ReadonlyArray<readonly [number, number]>) => cuts.reduce((a, c) => a + c[1], 0);
export const cutFrame = (frame: number, cuts: ReadonlyArray<readonly [number, number]>) => {
  let o = frame;
  for (const [start, len] of cuts) if (o >= start) o += len;
  return o;
};

/* ------------------------------ Real scenes (30-45 s) ------------------------------ */
// A real scene = ONE continuous picture. Real photos dissolve into each other behind the content (no cuts),
// content comes and goes inside Beat blocks, and the light-leak Transition is used only at the scene start/end.

export type BgShot = {src: string; from: number; fade?: number; dim?: number; dir?: 1 | -1};

// Real-photo background: shot i fades in over `fade` frames ending at `from`; the previous shot is dropped once covered.
// Motion = slow sideways drift only (translation, NO zoom). Dim layer keeps text readable.
export const PhotoBg: React.FC<{frame: number; shots: BgShot[]; fade?: number}> = ({frame, shots, fade = 24}) => (
  <>
    {shots.map((s, i) => {
      const next = shots[i + 1];
      const fd = s.fade ?? fade;
      if (frame < s.from - fd || (next && frame > next.from)) return null;
      const op = i === 0 ? 1 : ease(frame, s.from - fd, s.from, SMOOTH);
      const t = frame - (s.from - fd);
      const dir = s.dir ?? 1;
      return (
        <div key={i} style={{position: 'absolute', inset: 0, opacity: op}}>
          <Img src={staticFile(`photo/${s.src}.jpg`)} style={{position: 'absolute', left: -40, top: -40, width: 2000, height: 1160, translate: `${dir * (t * 0.1 - 18)}px ${Math.sin(t / 90) * 8}px`}} />
          <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${s.dim ?? 0.5})`}} />
        </div>
      );
    })}
  </>
);

// A block of content that lives from `from` to `to`. After `to` it fades and slides away softly (`leave` frames)
// while the next beat is already arriving. children(localFrame) gets the frame counted from `from`.
export const Beat: React.FC<{f: number; from: number; to: number; leave?: number; children: (lf: number) => React.ReactNode}> = ({f, from, to, leave = 16, children}) => {
  if (f < from || f >= to + leave) return null;
  const p = leave > 0 ? ease(f, to, to + leave, SMOOTH) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - p, translate: `${-p * 70}px ${-p * 18}px`}}>
      {children(f - from)}
    </div>
  );
};

// Real-scene wrapper: photo background + ambient light + embers + camera drift + sweep + vignette + grain.
// inn/out = light-leak transition at the start/end (use only at the edges of a REAL scene). flash = white flash at frame 0.
export const RealScene: React.FC<{shots: BgShot[]; frame: number; children: React.ReactNode; inn?: boolean; out?: boolean; flash?: boolean; embers?: number; calm?: boolean; total?: number}> = ({shots, frame, children, inn = true, out = true, flash = false, embers = 0, calm = true, total}) => {
  const cfg = useVideoConfig();
  const durationInFrames = total ?? cfg.durationInFrames; // total = length in CONTENT frames when the scene plays time-warped (RealA, item 36)
  const starts = Array.from({length: Math.ceil(durationInFrames / 116)}, (_, i) => 34 + i * 116);
  return (
    <Calm.Provider value={calm}>
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <PhotoBg frame={frame} shots={shots} />
      {!calm && <Ambient frame={frame} />}
      {embers > 0 && <Embers frame={frame} n={embers} />}
      <AbsoluteFill style={calm ? undefined : {translate: `${Math.sin(frame / 38) * 6}px ${Math.cos(frame / 46) * 4}px`, rotate: `${Math.sin(frame / 70) * 0.22}deg`}}>
        {children}
      </AbsoluteFill>
      {!calm && <Sweep frame={frame} starts={starts} />}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
      <Grain frame={frame} opacity={0.14} />
      {flash && <AbsoluteFill style={{background: '#fff', opacity: interpolate(frame, [0, 6], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />}
      <Transition frame={frame} dur={durationInFrames} inn={inn} out={out} />
    </AbsoluteFill>
    </Calm.Provider>
  );
};
