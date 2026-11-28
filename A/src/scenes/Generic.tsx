import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, useCurrentFrame, Easing} from 'remotion';
import {CREAM, RED, Grain, Photo, Kick, rand, shake} from '../lib';

export type Cut = {src: string; len: number; whip?: number};
export type K = {text: string; at: number; until?: number; color?: string; size?: number; top?: number};
export type Counter = {from: number; to: number; at: number; len: number; until?: number; top?: number};
export type GenericSpec = {
  kind: 'generic';
  cuts?: Cut[];
  kickers?: K[];
  counter?: Counter;
  ghost?: string;
  hits?: number[]; // frames with a red flash hit
};

export const Generic: React.FC<{spec: GenericSpec}> = ({spec}) => {
  const frame = useCurrentFrame();
  const cuts = spec.cuts ?? [];
  let acc = 0;
  let cur = -1;
  let curStart = 0;
  for (let i = 0; i < cuts.length; i++) {
    if (frame >= acc) {
      cur = i;
      curStart = acc;
    }
    acc += cuts[i].len;
  }
  const c = cur >= 0 ? cuts[cur] : null;
  const t = frame - curStart;
  const sh = shake(frame, curStart, 8, 20);
  const whip = c?.whip ?? 0;
  const wx = whip ? interpolate(t, [0, 6], [whip, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) : 0;
  // tiny handheld jitter (not a zoom)
  const jx = (rand(Math.floor(frame / 2) * 1.3) - 0.5) * 4;
  const jy = (rand(Math.floor(frame / 2) * 2.1) - 0.5) * 4;

  const cnt = spec.counter;
  let cntText = '';
  if (cnt && frame >= cnt.at && (cnt.until === undefined || frame < cnt.until)) {
    const v = interpolate(frame, [cnt.at, cnt.at + cnt.len], [cnt.from, cnt.to], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    });
    cntText = String(Math.round(v));
  }
  const hitOp = Math.max(
    0,
    ...(spec.hits ?? []).map((h) =>
      frame >= h ? interpolate(frame, [h, h + 8], [0.55, 0], {extrapolateRight: 'clamp'}) : 0,
    ),
  );

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {!c && (
        <>
          <Img src={staticFile('bg_title.jpg')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
          {spec.ghost && <Photo src={spec.ghost} opacity={0.2} dx={jx} dy={jy} />}
        </>
      )}
      {c && <Photo src={c.src} dx={sh.x + wx + jx} dy={sh.y + jy} />}

      {cntText && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: cnt!.top ?? 250,
            textAlign: 'center',
            fontFamily: 'Oswald',
            fontWeight: 700,
            fontSize: 380,
            lineHeight: 1,
            letterSpacing: 10,
            color: CREAM,
            background: 'rgba(0,0,0,0.55)',
            padding: '0 0 10px',
            translate: `${shake(frame, cnt!.at, 8, 12).x}px 0px`,
          }}
        >
          {cntText}
        </div>
      )}

      {(spec.kickers ?? []).map((k, i) => (
        <Kick key={i} frame={frame} text={k.text} at={k.at} until={k.until} color={k.color ?? CREAM} size={k.size} top={k.top} />
      ))}

      <Grain frame={frame} opacity={0.2} />
      <AbsoluteFill style={{background: RED, opacity: interpolate(frame, [0, 5], [0.5, 0], {extrapolateRight: 'clamp'})}} />
      <AbsoluteFill style={{background: RED, opacity: hitOp}} />
    </AbsoluteFill>
  );
};
