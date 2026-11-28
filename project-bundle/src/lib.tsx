import React from 'react';
import {Img, staticFile, interpolate, Easing} from 'remotion';
import {loadFont} from '@remotion/fonts';

loadFont({family: 'Oswald', url: staticFile('fonts/Oswald-Bold.ttf'), weight: '700'});
loadFont({family: 'BeVN', url: staticFile('fonts/BeVietnamPro-Bold.ttf'), weight: '700'});
loadFont({family: 'BeVN', url: staticFile('fonts/BeVietnamPro-Medium.ttf'), weight: '500'});

export const RED = '#d4151d';
export const CREAM = '#f1e6cf';

export const rand = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// Hard-hit shake that decays. Returns pixel offsets.
export const shake = (frame: number, start: number, len: number, amp: number) => {
  const t = frame - start;
  if (t < 0 || t > len) return {x: 0, y: 0};
  const a = interpolate(t, [0, len], [amp, 0], {extrapolateRight: 'clamp'});
  return {x: (rand(frame * 3.1) - 0.5) * 2 * a, y: (rand(frame * 7.7) - 0.5) * 2 * a};
};

// Impact scale snap: starts big and snaps to 1 (fast, not a slow zoom)
export const snap = (frame: number, start: number, from = 1.5, len = 4) =>
  interpolate(frame - start, [0, len], [from, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

export const Grain: React.FC<{frame: number; opacity?: number}> = ({frame, opacity = 0.2}) => (
  <Img
    src={staticFile('grain.png')}
    style={{
      position: 'absolute',
      left: -50 + Math.floor(rand(frame * 1.7) * 90),
      top: -50 + Math.floor(rand(frame * 2.9) * 90),
      width: 2020,
      height: 1180,
      opacity,
    }}
  />
);

export const Vignette: React.FC = () => null; // baked into photos

// Old-photo look is baked into public/photo/*.jpg (see bake.py): no CSS filters or blend modes.
export const Photo: React.FC<{
  src: string;
  dx?: number;
  dy?: number;
  opacity?: number;
}> = ({src, dx = 0, dy = 0, opacity = 1}) => (
  <Img
    src={staticFile(`photo/${src}.jpg`)}
    style={{position: 'absolute', left: -40 + dx, top: -40 + dy, width: 2000, height: 1160, opacity}}
  />
);

// Big slam text with a dark band (no blur, cheap to render)
export const Kick: React.FC<{
  text: string;
  at: number;
  until?: number;
  frame: number;
  size?: number;
  color?: string;
  top?: number;
}> = ({text, at, until, frame, size = 150, color = CREAM, top = 300}) => {
  if (frame < at || (until !== undefined && frame >= until)) return null;
  const s = shake(frame, at, 9, 14);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          fontFamily: 'Oswald',
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.05,
          letterSpacing: 6,
          whiteSpace: 'nowrap',
          color,
          background: 'rgba(0,0,0,0.62)',
          padding: '8px 44px 14px',
          borderBottom: `8px solid ${color === RED ? CREAM : RED}`,
          scale: snap(frame, at, 1.45, 4),
          translate: `${s.x}px ${s.y}px`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

// Soft text: fade + gentle slide (no snap, no shake)
export const SoftKick: React.FC<{
  text: string; at: number; until?: number; frame: number; size?: number; color?: string; top?: number;
}> = ({text, at, until, frame, size = 110, color = CREAM, top = 70}) => {
  if (frame < at || (until !== undefined && frame >= until)) return null;
  const p = interpolate(frame, [at, at + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const o = until !== undefined ? interpolate(frame, [until - 8, until], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: p * o}}>
      <div style={{fontFamily: 'Oswald', fontWeight: 700, fontSize: size, letterSpacing: 8, whiteSpace: 'nowrap', color,
        background: 'rgba(0,0,0,0.6)', padding: '6px 46px 12px', borderBottom: `7px solid ${color === RED ? CREAM : RED}`,
        translate: `0px ${(1 - p) * -28}px`}}>{text}</div>
    </div>
  );
};
