import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {CREAM, RED, Grain} from '../lib';
import {Transition, WipeText, Embers} from '../kit';
import {MAP, MOSCOW} from '../mapdata';
import {LABELS} from '../maplabels';

export type MapSpec = {
  kind: 'map';
  lit: {names: string[]; at: number; label?: string; labelAt?: string}[];
  litAll?: boolean; // start fully lit
  lines?: {from: string[]; at: number; len: number}[];
  kickers?: {text: string; at: number; until?: number; color?: string; size?: number; top?: number}[];
};

const ease = (f: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

// quadratic curve helpers
const ctrl = (c: number[]) => {
  const mx = (c[0] + MOSCOW[0]) / 2, my = (c[1] + MOSCOW[1]) / 2;
  const dx = MOSCOW[0] - c[0], dy = MOSCOW[1] - c[1];
  const len = Math.hypot(dx, dy) || 1;
  return [mx - (dy / len) * len * 0.28, my + (dx / len) * len * 0.28];
};
const qpt = (c: number[], k: number[], t: number) => [
  (1 - t) * (1 - t) * c[0] + 2 * (1 - t) * t * k[0] + t * t * MOSCOW[0],
  (1 - t) * (1 - t) * c[1] + 2 * (1 - t) * t * k[1] + t * t * MOSCOW[1],
];

const ANCHOR: Record<string, number[]> = {Ukraine: LABELS.Ukraine, Belarus: LABELS.Belarus, Georgia: LABELS.Caucasus, Armenia: LABELS.Caucasus, Azerbaijan: LABELS.Caucasus};
const NAME_VI: Record<string, string> = {Russia: 'NGA', Ukraine: 'UKRAINA', Belarus: 'BÊ-LA-RÚT', Georgia: 'NGOẠI KAVKAZ'};

export const MapScene: React.FC<{spec: MapSpec}> = ({spec}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const groupOf = (n: string) => spec.lit.find((l) => l.names.includes(n));
  const lines = spec.lines ?? [];
  const lineDone = lines.length ? ease(frame, lines[0].at + lines[0].len, lines[0].at + lines[0].len + 20) : 0;

  return (
    <AbsoluteFill style={{background: '#060606'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        {Object.entries(MAP).map(([name, v]) => {
          const g = groupOf(name);
          const p = g ? (spec.litAll ? 1 : ease(frame, g.at, g.at + 26)) : 0;
          return (
            <path key={name} d={v.d} fill={p > 0 ? RED : '#161616'} fillOpacity={p > 0 ? 0.25 + 0.6 * p : 1}
              stroke={p > 0 ? CREAM : '#3b3b3b'} strokeOpacity={p > 0 ? 0.35 + 0.65 * p : 1} strokeWidth={p > 0 ? 2.5 : 1.2} />
          );
        })}

        {/* soft ripple from each newly lit group */}
        {!spec.litAll && spec.lit.map((g, i) => {
          const anchor = g.names[0] === 'Russia' ? LABELS.Russia : ANCHOR[g.names[0]];
          const t = frame - g.at;
          if (!anchor || t < 0 || t > 40) return null;
          const r = interpolate(t, [0, 40], [10, 170], {easing: Easing.out(Easing.cubic)});
          const o = interpolate(t, [0, 40], [0.75, 0], {easing: Easing.out(Easing.quad)});
          return <circle key={i} cx={anchor[0]} cy={anchor[1]} r={r} fill="none" stroke={CREAM} strokeWidth={5} opacity={o} />;
        })}

        {/* curved links to Moscow */}
        {lines.flatMap((ln, li) =>
          ln.from.map((n, i) => {
            const c = ANCHOR[n]; if (!c) return null;
            const p = ease(frame, ln.at + i * 4, ln.at + i * 4 + ln.len);
            if (p <= 0) return null;
            const k = ctrl(c);
            const d = `M ${c[0]} ${c[1]} Q ${k[0]} ${k[1]} ${MOSCOW[0]} ${MOSCOW[1]}`;
            const dot = qpt(c, k, ((frame * 0.02 + i * 0.23) % 1));
            return (
              <g key={`${li}-${i}`}>
                <path d={d} fill="none" stroke={CREAM} strokeWidth={20} opacity={0.14 * p} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" />
                <path d={d} fill="none" stroke={CREAM} strokeWidth={5} opacity={0.95} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" />
                {lineDone > 0 && <circle cx={dot[0]} cy={dot[1]} r={9} fill={RED} stroke={CREAM} strokeWidth={3} opacity={lineDone} />}
              </g>
            );
          }),
        )}

        {/* Moscow: the meeting point (1st All-Union Congress of Soviets was held there) */}
        {lines.length > 0 && (
          <g opacity={lineDone}>
            <circle cx={MOSCOW[0]} cy={MOSCOW[1]} r={22 + 10 * Math.sin(frame / 7)} fill="none" stroke={CREAM} strokeWidth={4} opacity={0.6} />
            <circle cx={MOSCOW[0]} cy={MOSCOW[1]} r={11} fill={CREAM} />
            <text x={MOSCOW[0] + 32} y={MOSCOW[1] - 20} fill={CREAM} fontFamily="Oswald" fontWeight={700} fontSize={44} letterSpacing={4}>MÁT-XCƠ-VA</text>
          </g>
        )}

        {/* labels fade in with each republic */}
        {spec.lit.map((g, i) => {
          const n = g.names[0]; const vi = NAME_VI[n]; if (!vi) return null;
          const a = n === 'Russia' ? LABELS.Russia : ANCHOR[n];
          const p = spec.litAll ? 1 : ease(frame, g.at + 8, g.at + 26, Easing.out(Easing.cubic));
          return (
            <text key={i} x={a[0]} y={a[1] + 14 + (1 - p) * 14} textAnchor="middle" opacity={p} fill={CREAM} fontFamily="Oswald" fontWeight={700} fontSize={n === 'Russia' ? 78 : 40} letterSpacing={5}
              stroke="#000" strokeWidth={8} paintOrder="stroke">{vi}</text>
          );
        })}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)'}} />
      {(spec.kickers ?? []).map((k, i) => (
        <WipeText key={i} frame={frame} text={k.text} at={k.at} until={k.until} x={160} y={64} w={1600} size={84} bar color={k.color ?? CREAM} />
      ))}
      <Embers frame={frame} n={22} />
      <Grain frame={frame} opacity={0.14} />
      <Transition frame={frame} dur={durationInFrames} />
    </AbsoluteFill>
  );
};
