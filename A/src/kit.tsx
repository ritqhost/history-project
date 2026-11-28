// Shared building blocks for narrative scenes (no slam-on-photo, no slow zoom).
// LAYOUT ZONES (1920x1080): title y 40-150 | content y 160-840 | SUBTITLE ZONE y >= 860 (keep empty)
import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, Easing} from 'remotion';
import {CREAM, RED, Grain} from './lib';

export const ease = (f: number, a: number, b: number, e: (t: number) => number = Easing.out(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const easeIO = (f: number, a: number, b: number) => ease(f, a, b, Easing.inOut(Easing.cubic));

export const Bg: React.FC<{name: string}> = ({name}) => (
  <Img src={staticFile(`bg/${name}.jpg`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
);

// Scene wrapper: background + grain + soft fade from black
export const Scene: React.FC<{bg: string; frame: number; children: React.ReactNode}> = ({bg, frame, children}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Bg name={bg} />
    {children}
    <Grain frame={frame} opacity={0.14} />
    <AbsoluteFill style={{background: '#000', opacity: interpolate(frame, [0, 8], [1, 0], {extrapolateRight: 'clamp'})}} />
  </AbsoluteFill>
);

// Framed photo that slides in (uses baked photo look)
export const PhotoFrame: React.FC<{
  src: string; x: number; y: number; w: number; h: number; at: number; frame: number;
  rot?: number; from?: 'left' | 'right' | 'bottom'; pos?: string;
}> = ({src, x, y, w, h, at, frame, rot = 0, from = 'left', pos = 'center 40%'}) => {
  const p = ease(frame, at, at + 20);
  const off = (1 - p) * 700;
  const tx = from === 'left' ? -off : from === 'right' ? off : 0;
  const ty = from === 'bottom' ? off * 0.6 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p > 0 ? 1 : 0, translate: `${tx}px ${ty}px`, rotate: `${rot}deg`}}>
      <div style={{position: 'absolute', left: 14, top: 14, width: w, height: h, background: 'rgba(0,0,0,0.55)'}} />
      <div style={{position: 'absolute', inset: 0, background: CREAM, padding: 12, boxSizing: 'border-box'}}>
        <Img src={staticFile(`photo/${src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
      </div>
    </div>
  );
};

// Text that is revealed by a left-to-right wipe (not a slam)
export const WipeText: React.FC<{
  text: string; at: number; until?: number; frame: number; x: number; y: number; w: number; size: number;
  color?: string; align?: 'left' | 'center'; bar?: boolean; font?: string;
}> = ({text, at, until, frame, x, y, w, size, color = CREAM, align = 'left', bar = false, font = 'Oswald'}) => {
  if (frame < at || (until !== undefined && frame >= until + 8)) return null;
  const p = ease(frame, at, at + 16);
  const out = until !== undefined ? 1 - ease(frame, until, until + 8, Easing.in(Easing.quad)) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, opacity: out}}>
      <div style={{display: 'inline-block', clipPath: `inset(-45% ${(1 - p) * 100}% -45% 0)`, fontFamily: font, fontWeight: 700, fontSize: size, lineHeight: 1.1, letterSpacing: 5, color, whiteSpace: 'nowrap'}}>{text}</div>
      {bar && <div style={{height: 6, background: RED, width: p * w, margin: align === 'center' ? '6px auto 0' : '6px 0 0'}} />}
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
};

export const Icon: React.FC<{name: string; p: number; size?: number; color?: string; fill?: string}> = ({name, p, size = 150, color = CREAM, fill = RED}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" overflow="visible">
    {ICONS[name].map((d, i) => (
      <Draw key={i} d={d} p={p} color={color} width={5} fill={i === 0 ? fill : undefined} />
    ))}
  </svg>
);
