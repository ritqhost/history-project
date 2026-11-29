// Shared small parts for real scenes B and later (same look as the helpers inside RealA.tsx, which stays unchanged).
// Cap = one caption with a red bar as wide as the text | Strip = feathered dark gradient | IconLabel = icon that draws on + label.
import React from 'react';
import {CREAM} from './lib';
import {WipeText, Icon, ease, easeIO} from './kit';

export const Cap: React.FC<{text: string; f: number; at: number; until?: number; y?: number; size?: number; color?: string; left?: number}> = ({text, f, at, until, y = 170, size = 96, color = CREAM, left}) => {
  const n = Array.from(text).length;
  const w = Math.min(1760, Math.round(n * (size * 0.5 + 5) + 40));
  const x = left !== undefined ? left : Math.round((1920 - w) / 2);
  return <WipeText text={text} at={at} until={until} frame={f} x={x} y={y} w={w} size={size} bar color={color} align={left !== undefined ? 'left' : 'center'} />;
};

export const Strip: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 420, opacity: ease(f, at, at + 24),
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.66) 100%)'}} />
);

export const IconLabel: React.FC<{f: number; at: number; cx: number; top?: number; name: string; label: string; dim?: number; size?: number; lw?: number}> = ({f, at, cx, top = 556, name, label, dim = 1, size = 200, lw = 520}) => {
  const p = easeIO(f, at, at + 36);
  const o = ease(f, at, at + 16);
  return (
    <>
      <div style={{position: 'absolute', left: cx - size / 2, top, opacity: o * dim, translate: `0px ${Math.sin((f - at) / 34) * 3}px`}}>
        <Icon name={name} p={p} size={size} />
      </div>
      <WipeText text={label} at={at + 22} frame={f} x={cx - lw / 2} y={top + size + 2} w={lw} size={52} align="center" color={CREAM} />
    </>
  );
};
