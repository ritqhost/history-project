// REAL SCENE A (YouTube look) = old generation units S01 to S05 as ONE continuous scene (984 frames = 32.8 s).
// Style target: generated-example/first11scene.mp4 (owner, INSTRUCTIONS 0b item 9): full-screen real photo, lightly dimmed,
// ONE short caption near the top with a red underline. No cards, icons, panels, frames or timelines.
// Motion is calm: soft photo dissolves, slow drift, letter-by-letter caption rise. The light-leak Transition at the end stays.
// NARRATIVE LAYER (owner, 2026-11-29): the empty lower area now carries light story graphics (timeline, icons with labels, progress rail,
// bracket line) on a feathered dark gradient. Captions overlap so the top is never empty. Still calm: no sparks, pings, glints, sweeps.
// Layout: caption y 150-330 | story graphics y 560-800 | subtitle zone y >= 860 stays empty (only shading there).
//
// Beats (absolute frames):  B1 title 0-240 (S01) | B2 early 20th century 240-390 (S02) | B3 three captions 390-621 (S03)
//                           B4 hard life 621-780 (S04) | B5 1917 and Lenin 780-984 (S05)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, Beat, BgShot, WipeText, Icon, ease, easeIO} from '../kit';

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


// Feathered dark gradient behind the story graphics (no box, no border).
const Strip: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 420, opacity: ease(f, at, at + 24),
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.66) 100%)'}} />
);

// Icon with a small label under it. Icon draws on, then floats very softly.
const IconLabel: React.FC<{f: number; at: number; cx: number; top?: number; name: string; label: string; dim?: number; size?: number}> = ({f, at, cx, top = 556, name, label, dim = 1, size = 200}) => {
  const p = easeIO(f, at, at + 36);
  const o = ease(f, at, at + 16);
  return (
    <>
      <div style={{position: 'absolute', left: cx - size / 2, top, opacity: o * dim, translate: `0px ${Math.sin((f - at) / 34) * 3}px`}}>
        <Icon name={name} p={p} size={size} />
      </div>
      <WipeText text={label} at={at + 22} frame={f} x={cx - 260} y={top + size + 2} w={520} size={52} align="center" color={CREAM} />
    </>
  );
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

/* B2 (S02): early 20th century. Timeline 1900-1920 draws on in the lower area. */
const B2: React.FC<{f: number}> = ({f}) => {
  const X0 = 260, X1 = 1660, Y = 680;
  const lineP = easeIO(f, 10, 56);
  const hi = easeIO(f, 44, 104);
  const years = [1900, 1905, 1910, 1915, 1920];
  return (
    <>
      <Strip f={f} at={4} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
        <rect x={X0} y={Y - 10} width={(X1 - X0) * hi} height={20} fill={RED} />
        {years.map((y) => {
          const pos = (y - 1900) / 20;
          const x = X0 + pos * (X1 - X0);
          const o = Math.min(1, Math.max(0, (lineP - pos) * 7));
          return (
            <g key={y} opacity={o} transform={`translate(0 ${(1 - o) * 12})`}>
              <line x1={x} y1={Y - 24} x2={x} y2={Y + 24} stroke={CREAM} strokeWidth={5} />
              <text x={x} y={Y + 84} textAnchor="middle" fill={CREAM} fontFamily="Oswald" fontWeight={700} fontSize={54}>{y}</text>
            </g>
          );
        })}
      </svg>
      <Cap text="ĐẦU THẾ KỈ XX" f={f} at={14} until={74} />
      <Cap text="BIẾN ĐỘNG SÂU SẮC" f={f} at={80} />
    </>
  );
};

/* B3 (S03): politics, economy, society -> contradiction. Three icons arrive one by one, then a red bracket. */
const B3: React.FC<{f: number}> = ({f}) => {
  const br = easeIO(f, 202, 226);
  const X0 = 430, X1 = 1490, YB = 540;
  return (
    <>
      <Strip f={f} at={6} />
      <IconLabel f={f} at={20} cx={560} name="crown" label="CHÍNH TRỊ" dim={1 - 0.45 * ease(f, 94, 110)} />
      <IconLabel f={f} at={94} cx={960} name="factory" label="KINH TẾ" dim={1 - 0.45 * ease(f, 170, 186)} />
      <IconLabel f={f} at={172} cx={1360} name="people" label="XÃ HỘI" />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d={`M${X0} ${YB + 22} V${YB} H${X0 + (X1 - X0) * br} ${br > 0.98 ? `V${YB + 22}` : ''}`} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Cap text="CHÍNH TRỊ" f={f} at={12} until={80} />
      <Cap text="KINH TẾ" f={f} at={86} until={158} />
      <Cap text="XÃ HỘI" f={f} at={164} until={196} />
      <Cap text="MÂU THUẪN" f={f} at={202} color={RED} />
    </>
  );
};

/* B4 (S04): hard life. Two icons: workers and peasants. */
const B4: React.FC<{f: number}> = ({f}) => (
  <>
    <Strip f={f} at={6} />
    <IconLabel f={f} at={26} cx={700} name="gear" label="CÔNG NHÂN" />
    <IconLabel f={f} at={58} cx={1220} name="wheat" label="NÔNG DÂN" />
    <Cap text="VÔ CÙNG KHÓ KHĂN" f={f} at={12} />
  </>
);

/* B5 (S05): 1917 and Lenin. A short timeline arrives at 1917, then Lenin's name. */
const B5: React.FC<{f: number}> = ({f}) => {
  const AX = 360, BX = 1560, Y = 690;
  const lineP = easeIO(f, 8, 52);
  const node = ease(f, 50, 64);
  const out = 1 - ease(f, 88, 100);
  return (
    <>
      <div style={{opacity: out}}>
        <Strip f={f} at={4} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <line x1={AX} y1={Y} x2={AX + (BX - AX) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
          <circle cx={AX} cy={Y} r={12} fill={CREAM} />
          <circle cx={BX} cy={Y} r={22 * node} fill={RED} stroke={CREAM} strokeWidth={4} />
        </svg>
        <WipeText text="ĐẦU THẾ KỈ XX" at={8} frame={f} x={AX - 260} y={Y + 40} w={520} size={50} align="center" />
        <WipeText text="1917" at={52} frame={f} x={BX - 260} y={Y + 36} w={520} size={84} align="center" color={RED} />
      </div>
      <Cap text="1917" f={f} at={10} until={80} size={150} y={150} />
      <Cap text="CÁCH MẠNG THÁNG MƯỜI NGA" f={f} at={34} until={98} size={80} y={356} />
      <Cap text="V.I. LÊ-NIN" f={f} at={104} size={110} y={380} left={140} />
      <Cap text="ĐẢNG BÔN-SÊ-VÍCH" f={f} at={128} size={44} y={540} left={140} color={RED} />
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <RealScene shots={SHOTS} frame={f} inn={false} flash>
      <Beat f={f} from={0} to={232} leave={14}>{(lf) => <B1 f={lf} />}</Beat>
      <Beat f={f} from={240} to={382} leave={14}>{(lf) => <B2 f={lf} />}</Beat>
      <Beat f={f} from={390} to={613} leave={14}>{(lf) => <B3 f={lf} />}</Beat>
      <Beat f={f} from={621} to={772} leave={14}>{(lf) => <B4 f={lf} />}</Beat>
      <Beat f={f} from={780} to={REAL_A_FRAMES} leave={0}>{(lf) => <B5 f={lf} />}</Beat>
    </RealScene>
  );
};
