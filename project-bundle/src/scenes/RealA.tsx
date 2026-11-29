// REAL SCENE A = old generation units S01 to S05 as ONE continuous scene (984 frames = 32.8 s).
// Rules: INSTRUCTIONS.md section 1. One photo background that dissolves (no cuts), content arrives/leaves inside Beat blocks,
// light-leak Transition only at the end (the white flash at frame 0 is the start of the whole video).
// Layout: title y 40-150 | content y 160-840 | subtitle zone y >= 860 stays empty.
//
// Beats (absolute frames):   B1 title 0-240 (S01) | B2 timeline 240-390 (S02) | B3 cards 390-621 (S03)
//                            B4 hard life 621-780 (S04) | B5 1917 and Lenin 780-984 (S05)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, Beat, BgShot, WipeText, Head, Icon, Ping, Sparks, PhotoFrame, ease, easeIO} from '../kit';
import {CardsContent, CardsSpec} from './CardsScene';
import {SPECS} from '../specs';

export const REAL_A_FRAMES = 984;

const SHOTS: BgShot[] = [
  // quick soft dissolves at the start (replaces the old hard-cut montage)
  {src: 'nicholas', from: 0},
  {src: 'bloody_sunday', from: 14, fade: 6},
  {src: 'women_1917', from: 28, fade: 6},
  {src: 'palace_storm', from: 42, fade: 6},
  {src: 'lenin_speech', from: 58, fade: 10, dim: 0.66},
  // then one long dissolve per beat
  {src: 'palace_painting', from: 240, dim: 0.52},
  {src: 'guards', from: 390, dim: 0.58, dir: -1},
  {src: 'brodsky', from: 621, dim: 0.5},
  {src: 'palace_storm', from: 780, dim: 0.46, dir: -1},
];

/* ---------- B1: title "SU RA DOI CUA LIEN BANG XO VIET 1922" ---------- */
const B1: React.FC<{f: number}> = ({f}) => {
  const ruleW = 760 * ease(f, 68, 92);
  const yearW = 300 * ease(f, 100, 118);
  return (
    <>
      <Ping x={960} y={430} at={72} frame={f} r={760} len={46} count={2} />
      <Sparks x={960} y={430} at={74} frame={f} n={30} spread={560} />
      <WipeText text="SỰ RA ĐỜI CỦA" at={66} frame={f} x={0} y={100} w={1920} size={84} align="center" />
      <div style={{position: 'absolute', left: 960 - ruleW / 2, top: 212, width: ruleW, height: 6, background: RED}} />
      <WipeText text="LIÊN BANG" at={74} frame={f} x={0} y={236} w={1920} size={220} align="center" />
      <WipeText text="XÔ VIẾT" at={82} frame={f} x={0} y={470} w={1920} size={220} align="center" color={RED} />
      <div style={{position: 'absolute', left: 960 - 100 - yearW, top: 782, width: yearW, height: 4, background: CREAM}} />
      <div style={{position: 'absolute', left: 960 + 100, top: 782, width: yearW, height: 4, background: CREAM}} />
      <WipeText text="1922" at={100} frame={f} x={0} y={744} w={1920} size={68} align="center" />
    </>
  );
};

/* ---------- B2: early 20th century, world in turmoil (timeline 1900-1920 + soft rings) ---------- */
const B2: React.FC<{f: number}> = ({f}) => {
  const X0 = 160, X1 = 1760, Y = 300;
  const lineP = easeIO(f, 6, 44);
  const hi = easeIO(f, 34, 78);
  const years = [1900, 1905, 1910, 1915, 1920];
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
        <rect x={X0} y={Y - 9} width={(X1 - X0) * hi} height={18} fill={RED} />
        {years.map((y) => {
          const x = X0 + ((y - 1900) / 20) * (X1 - X0);
          return lineP > (x - X0) / (X1 - X0) ? (
            <g key={y}>
              <line x1={x} y1={Y - 18} x2={x} y2={Y + 18} stroke={CREAM} strokeWidth={4} />
              <text x={x} y={Y + 68} textAnchor="middle" fill={CREAM} fontFamily="Oswald" fontWeight={700} fontSize={42}>{y}</text>
            </g>
          ) : null;
        })}
        {f > 70 && [0, 1, 2].map((k) => {
          const t = ((f - 70 + k * 18) % 54) / 54;
          return <circle key={k} cx={960} cy={625} r={70 + t * 230} fill="none" stroke={CREAM} strokeWidth={4} opacity={(1 - t) * 0.7 * ease(f, 70, 82)} />;
        })}
      </svg>
      <Ping x={960} y={625} at={70} frame={f} r={320} len={44} count={2} />
      <Sparks x={960} y={625} at={72} frame={f} n={18} spread={300} />
      <WipeText text="ĐẦU THẾ KỈ XX" at={40} frame={f} x={160} y={178} w={1000} size={84} bar />
      <div style={{position: 'absolute', left: 260, top: 538, width: 1400, height: 172, opacity: ease(f, 78, 96), translate: `0px ${(1 - ease(f, 78, 96)) * 40}px`,
        background: 'rgba(12,0,0,0.74)', border: '2px solid rgba(241,230,207,0.22)', borderTop: `8px solid ${RED}`}} />
      <WipeText text="BIẾN ĐỘNG SÂU SẮC" at={86} frame={f} x={0} y={564} w={1920} size={120} align="center" />
    </>
  );
};

/* ---------- B4: hard life of workers and peasants (two panels, icons draw on) ---------- */
const B4: React.FC<{f: number}> = ({f}) => {
  const pA = ease(f, 14, 42), pB = ease(f, 38, 66);
  const iA = easeIO(f, 28, 66), iB = easeIO(f, 52, 90);
  const panel = (x: number, p: number): React.CSSProperties => ({
    position: 'absolute', left: x, top: 230, width: 640, height: 430, opacity: p, translate: `0px ${(1 - p) * 70}px`,
    background: 'rgba(12,0,0,0.78)', border: '2px solid rgba(241,230,207,0.22)', borderTop: `8px solid ${RED}`,
  });
  return (
    <>
      <Head text="VÔ CÙNG KHÓ KHĂN" frame={f} at={4} />
      <div style={panel(240, pA)} />
      <div style={panel(1040, pB)} />
      <div style={{position: 'absolute', left: 240 + 210, top: 262, opacity: pA}}><Icon name="gear" p={iA} size={220} /></div>
      <div style={{position: 'absolute', left: 1040 + 210, top: 262, opacity: pB}}><Icon name="wheat" p={iB} size={220} /></div>
      <Ping x={560} y={372} at={64} frame={f} r={260} count={2} />
      <Ping x={1360} y={372} at={88} frame={f} r={260} count={2} />
      <Sparks x={560} y={372} at={66} frame={f} n={16} spread={240} />
      <Sparks x={1360} y={372} at={90} frame={f} n={16} spread={240} />
      <WipeText text="CÔNG NHÂN" at={56} frame={f} x={240} y={530} w={640} size={76} align="center" />
      <WipeText text="NÔNG DÂN" at={80} frame={f} x={1040} y={530} w={640} size={76} align="center" />
    </>
  );
};

/* ---------- B5: 1917, October Revolution, Lenin ---------- */
const B5: React.FC<{f: number}> = ({f}) => {
  const AX = 260, BX = 1200, Y = 260;
  const lineP = easeIO(f, 4, 42);
  const nodeB = ease(f, 40, 52);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={AX} y1={Y} x2={AX + (BX - AX) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
        <circle cx={AX} cy={Y} r={11} fill={CREAM} />
        <circle cx={BX} cy={Y} r={16 * nodeB} fill={RED} stroke={CREAM} strokeWidth={4} />
        {f > 42 && [0, 1].map((k) => {
          const t = ((f - 42 + k * 25) % 50) / 50;
          return <circle key={k} cx={BX} cy={Y} r={16 + t * 60} fill="none" stroke={CREAM} strokeWidth={3} opacity={(1 - t) * 0.8} />;
        })}
      </svg>
      <Ping x={BX} y={Y} at={42} frame={f} r={200} />
      <Sparks x={BX} y={Y} at={44} frame={f} n={22} spread={300} />
      <WipeText text="ĐẦU THẾ KỈ XX" at={8} frame={f} x={160} y={170} w={500} size={40} />
      <WipeText text="1917" at={44} frame={f} x={BX - 300} y={120} w={600} size={120} align="center" />
      <div style={{position: 'absolute', left: BX - 500, top: 302, width: 1000, height: 88, opacity: ease(f, 50, 66), translate: `0px ${(1 - ease(f, 50, 66)) * 24}px`,
        background: 'rgba(12,0,0,0.74)', borderTop: `6px solid ${RED}`}} />
      <WipeText text="CÁCH MẠNG THÁNG MƯỜI NGA" at={56} frame={f} x={BX - 480} y={320} w={960} size={52} align="center" />
      <PhotoFrame src="lenin_portrait" x={1000} y={400} w={400} h={440} at={62} frame={f} rot={1.5} from="right" pos="center 18%" />
      <WipeText text="V.I." at={84} frame={f} x={1450} y={470} w={380} size={96} />
      <WipeText text="LÊ-NIN" at={92} frame={f} x={1450} y={592} w={380} size={96} />
      <WipeText text="ĐẢNG BÔN-SÊ-VÍCH" at={108} frame={f} x={1450} y={722} w={420} size={38} bar />
    </>
  );
};

/* ---------- the real scene ---------- */
const S03_SPEC = SPECS.find((s) => s.id === 'S03') as unknown as CardsSpec;

export const RealA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <RealScene shots={SHOTS} frame={f} inn={false} flash>
      <Beat f={f} from={0} to={232} leave={14}>{(lf) => <B1 f={lf} />}</Beat>
      <Beat f={f} from={240} to={382} leave={14}>{(lf) => <B2 f={lf} />}</Beat>
      <Beat f={f} from={390} to={613} leave={14}>{(lf) => <CardsContent spec={S03_SPEC} frame={lf} />}</Beat>
      <Beat f={f} from={621} to={772} leave={14}>{(lf) => <B4 f={lf} />}</Beat>
      <Beat f={f} from={780} to={REAL_A_FRAMES} leave={0}>{(lf) => <B5 f={lf} />}</Beat>
    </RealScene>
  );
};
