// REAL SCENE A (YouTube look) = old generation units S01 to S05 as ONE continuous scene (984 frames = 32.8 s).
// Style target: generated-example/first11scene.mp4 (owner, INSTRUCTIONS 0b item 9): full-screen real photo, lightly dimmed,
// ONE short caption near the top with a red underline. No cards, icons, panels, frames or timelines.
// Motion is calm: soft photo dissolves, slow drift, letter-by-letter caption rise. The light-leak Transition at the end stays.
// Layout: caption y 150-330 | subtitle zone y >= 860 stays empty.
//
// Beats (absolute frames):  B1 title 0-240 (S01) | B2 early 20th century 240-390 (S02) | B3 three captions 390-621 (S03)
//                           B4 hard life 621-780 (S04) | B5 1917 and Lenin 780-984 (S05)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, Beat, BgShot, WipeText, ease} from '../kit';

export const REAL_A_FRAMES = 984;

const SHOTS: BgShot[] = [
  // quick soft dissolves at the start (no hard cut)
  {src: 'nicholas', from: 0, dim: 0.3},
  {src: 'bloody_sunday', from: 14, fade: 6, dim: 0.3},
  {src: 'women_1917', from: 28, fade: 6, dim: 0.3},
  {src: 'palace_storm', from: 42, fade: 6, dim: 0.3},
  {src: 'lenin_speech', from: 58, fade: 10, dim: 0.82}, // darker: the title sits on it
  // then one soft dissolve per caption group
  {src: 'palace_painting', from: 240, dim: 0.3},
  {src: 'nicholas', from: 390, dim: 0.3},
  {src: 'guards', from: 470, dim: 0.34, dir: -1},
  {src: 'women_1917', from: 548, dim: 0.34},
  {src: 'brodsky', from: 621, dim: 0.34, dir: -1},
  {src: 'palace_storm', from: 780, dim: 0.36},
  {src: 'lenin_portrait', from: 884, fade: 30, dim: 0.28, dir: -1},
];

// One caption: text with a red underline bar as wide as the text.
const Cap: React.FC<{text: string; f: number; at: number; until?: number; y?: number; size?: number; color?: string; left?: number}> = ({text, f, at, until, y = 170, size = 96, color = CREAM, left}) => {
  const n = Array.from(text).length;
  const w = Math.min(1760, Math.round(n * (size * 0.5 + 5) + 40));
  const x = left !== undefined ? left : Math.round((1920 - w) / 2);
  return <WipeText text={text} at={at} until={until} frame={f} x={x} y={y} w={w} size={size} bar color={color} align={left !== undefined ? 'left' : 'center'} />;
};

/* B1: title "SU RA DOI CUA LIEN BANG XO VIET 1922" */
const B1: React.FC<{f: number}> = ({f}) => {
  const ruleW = 560 * ease(f, 68, 92);
  const yearW = 220 * ease(f, 100, 118);
  return (
    <>
      <WipeText text="SỰ RA ĐỜI CỦA" at={66} frame={f} x={0} y={230} w={1920} size={60} align="center" />
      <div style={{position: 'absolute', left: 960 - ruleW / 2, top: 318, width: ruleW, height: 4, background: RED}} />
      <WipeText text="LIÊN BANG" at={74} frame={f} x={0} y={340} w={1920} size={170} align="center" />
      <WipeText text="XÔ VIẾT" at={82} frame={f} x={0} y={520} w={1920} size={170} align="center" color={RED} />
      <div style={{position: 'absolute', left: 960 - 80 - yearW, top: 742, width: yearW, height: 3, background: CREAM}} />
      <div style={{position: 'absolute', left: 960 + 80, top: 742, width: yearW, height: 3, background: CREAM}} />
      <WipeText text="1922" at={100} frame={f} x={0} y={706} w={1920} size={56} align="center" />
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <RealScene shots={SHOTS} frame={f} inn={false} flash>
      <Beat f={f} from={0} to={232} leave={14}>{(lf) => <B1 f={lf} />}</Beat>
      {/* S02: early 20th century */}
      <Beat f={f} from={240} to={382} leave={14}>{(lf) => (
        <>
          <Cap text="ĐẦU THẾ KỈ XX" f={lf} at={14} until={70} />
          <Cap text="BIẾN ĐỘNG SÂU SẮC" f={lf} at={82} />
        </>
      )}</Beat>
      {/* S03: politics, economy, society, contradiction */}
      <Beat f={f} from={390} to={613} leave={14}>{(lf) => (
        <>
          <Cap text="CHÍNH TRỊ" f={lf} at={12} until={64} />
          <Cap text="KINH TẾ" f={lf} at={90} until={142} />
          <Cap text="XÃ HỘI" f={lf} at={166} until={196} />
          <Cap text="MÂU THUẪN" f={lf} at={204} color={RED} />
        </>
      )}</Beat>
      {/* S04: hard life */}
      <Beat f={f} from={621} to={772} leave={14}>{(lf) => (
        <>
          <Cap text="VÔ CÙNG KHÓ KHĂN" f={lf} at={12} until={74} />
          <Cap text="CÔNG NHÂN · NÔNG DÂN" f={lf} at={86} color={RED} />
        </>
      )}</Beat>
      {/* S05: 1917 and Lenin */}
      <Beat f={f} from={780} to={REAL_A_FRAMES} leave={0}>{(lf) => (
        <>
          <Cap text="1917" f={lf} at={10} until={64} size={150} y={150} />
          <Cap text="CÁCH MẠNG THÁNG MƯỜI NGA" f={lf} at={34} until={92} size={80} y={356} />
          <Cap text="V.I. LÊ-NIN" f={lf} at={118} size={110} y={380} left={140} />
          <Cap text="ĐẢNG BÔN-SÊ-VÍCH" f={lf} at={142} size={44} y={540} left={140} color={RED} />
        </>
      )}</Beat>
    </RealScene>
  );
};
