import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, useCurrentFrame, Easing} from 'remotion';
import {CREAM, RED, Grain, Photo, rand, shake, snap} from '../lib';

const SHOTS: {src: string; pos: string}[] = [
  {src: 'nicholas', pos: 'center 12%'},
  {src: 'bloody_sunday', pos: 'center 50%'},
  {src: 'women_1917', pos: 'center 40%'},
  {src: 'palace_storm', pos: 'center 60%'},
  {src: 'guards', pos: 'center 60%'},
  {src: 'hall', pos: 'center 50%'},
  {src: 'crowd', pos: 'center 40%'},
  {src: 'lenin_portrait', pos: 'center 18%'},
  {src: 'lenin_speech', pos: 'center 30%'},
];
const SHOT_LEN = 6;
const MONT_START = 6;
const MONT_END = MONT_START + SHOTS.length * SHOT_LEN; // 60
const GLITCH = (f: number) => (f >= 150 && f < 153) || (f >= 190 && f < 192);

const bigLine: React.CSSProperties = {
  fontFamily: 'Oswald',
  fontWeight: 700,
  lineHeight: 0.98,
  textAlign: 'center',
  whiteSpace: 'nowrap',
};

export const S01Title: React.FC = () => {
  const frame = useCurrentFrame();
  const glitch = GLITCH(frame);
  const inMontage = frame >= MONT_START && frame < MONT_END;
  const idx = Math.min(SHOTS.length - 1, Math.max(0, Math.floor((frame - MONT_START) / SHOT_LEN)));
  const shotStart = MONT_START + idx * SHOT_LEN;
  const sh = shake(frame, shotStart, SHOT_LEN, 22);

  const slam = (start: number) => {
    const t = frame - start;
    const s = shake(frame, start, 10, 16);
    return {
      opacity: t >= 0 ? 1 : 0,
      scale: snap(frame, start, 1.5, 4),
      translate: `${s.x + (glitch ? (rand(frame) - 0.5) * 40 : 0)}px ${s.y}px`,
      textShadow: glitch ? '-9px 0 #ff0033, 9px 0 #00e5ff' : 'none',
    } as React.CSSProperties;
  };

  const ruleW = interpolate(frame, [68, 76], [0, 760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const yearW = interpolate(frame, [100, 110], [0, 300], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const flicker = frame > 90 ? 0.9 + 0.1 * rand(frame * 5.3) : 1;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* Title background */}
      {frame >= MONT_END && (
        <>
          <Img src={staticFile('bg_title.jpg')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
          <Photo src="lenin_speech" opacity={0.13} />
        </>
      )}

      {/* Rapid montage: hard cuts, shake, no zoom */}
      {inMontage && (
        <Photo src={SHOTS[idx].src} dx={sh.x} dy={sh.y} />
      )}

      {/* Title block */}
      {frame >= 66 && (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: 120,
            opacity: flicker,
          }}
        >
          <div style={{...bigLine, fontSize: 84, letterSpacing: 16, color: CREAM, ...slam(66)}}>
            SỰ RA ĐỜI CỦA
          </div>
          <div style={{width: ruleW, height: 6, background: RED, margin: '22px 0 26px'}} />
          <div style={{...bigLine, fontSize: 236, color: CREAM, ...slam(72)}}>LIÊN BANG</div>
          <div style={{...bigLine, fontSize: 236, color: RED, ...slam(78)}}>XÔ VIẾT</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 36, marginTop: 34}}>
            <div style={{width: yearW, height: 4, background: CREAM}} />
            <div
              style={{
                fontFamily: 'BeVN',
                fontWeight: 700,
                fontSize: 68,
                letterSpacing: 26,
                color: CREAM,
                opacity: frame >= 100 ? 1 : 0,
                translate: `${shake(frame, 100, 8, 10).x}px 0px`,
              }}
            >
              1922
            </div>
            <div style={{width: yearW, height: 4, background: CREAM}} />
          </div>
        </AbsoluteFill>
      )}

      <Grain frame={frame} opacity={0.22} />

      {/* Flashes */}
      <AbsoluteFill
        style={{
          background: '#fff',
          opacity: interpolate(frame, [0, 6], [1, 0], {extrapolateRight: 'clamp'}),
        }}
      />
      <AbsoluteFill
        style={{
          background: RED,
          opacity: interpolate(frame, [60, 62, 72], [0, 0.85, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
      {/* Cut to black */}
      <AbsoluteFill
        style={{
          background: '#000',
          opacity: interpolate(frame, [228, 236], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      />
    </AbsoluteFill>
  );
};
