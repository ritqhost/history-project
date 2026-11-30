// Shared small parts for real scenes B and later (same look as the helpers inside RealA.tsx, which stays unchanged).
// Cap = one caption with a red bar as wide as the text | Strip = feathered dark gradient | IconLabel = icon that draws on + label.
import React from 'react';
import {CREAM} from './lib';
import {WipeText, Icon, ease, easeIO} from './kit';
import {life} from './life';

export const Cap: React.FC<{text: string; f: number; at: number; until?: number; y?: number; size?: number; color?: string; left?: number}> = ({text, f, at, until, y = 170, size = 96, color = CREAM, left}) => {
  const n = Array.from(text).length;
  const w = Math.min(1760, Math.round(n * (size * 0.5 + 5) + 40));
  const x = left !== undefined ? left : Math.round((1920 - w) / 2);
  return <WipeText text={text} at={at} until={until} frame={f} x={x} y={y} w={w} size={size} bar color={color} align={left !== undefined ? 'left' : 'center'} />;
};

// INSTRUCTIONS 0b item 32 (b): the strip runs to the bottom of the frame (y 470 to 1080), so there is no hard edge at y 890.
// The ramp ends at the same place as before (36% of 610 px = 220 px = 52% of the old 420 px), so y 470 to 890 look the same.
export const Strip: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 610, opacity: ease(f, at, at + 24),
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.62) 36%, rgba(0,0,0,0.66) 100%)'}} />
);

// Icon reveal from the bottom up (INSTRUCTIONS 0b item 13): same method as RealA `Col` (clip + small rise + fade, full icon, no dash draw-on, no dots).
export const RiseIcon: React.FC<{f: number; at: number; left: number; top: number; size: number; name: string; dim?: number}> = ({f, at, left, top, size, name, dim = 1}) => {
  if (f < at) return null;
  const o = ease(f, at, at + 20);
  const p = easeIO(f, at + 4, at + 44);
  const L = life(f, at, {tilt: -10, rise: 30}); // soul (item 35): jump, tilt, overshoot, idle sway; bottom-up clip stays (item 13)
  return (
    <div style={{position: 'absolute', left, top, width: size, height: size, opacity: o * dim,
      translate: L.translate, rotate: L.rotate, scale: L.scale, transformOrigin: '50% 80%', clipPath: `inset(${(1 - p) * (size + 40) - 20}px -20px -20px -20px)`}}>
      <Icon name={name} p={1} size={size} />
    </div>
  );
};

export const IconLabel: React.FC<{f: number; at: number; cx: number; top?: number; name: string; label: string; dim?: number; size?: number; lw?: number}> = ({f, at, cx, top = 556, name, label, dim = 1, size = 200, lw = 520}) => (
  <>
    <RiseIcon f={f} at={at} left={cx - size / 2} top={top} size={size} name={name} dim={dim} />
    <WipeText text={label} at={at + 22} frame={f} x={cx - lw / 2} y={top + size + 2} w={lw} size={52} align="center" color={CREAM} />
  </>
);
