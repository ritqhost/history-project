// REAL SCENE A, version "FULL FRAME" = S01-S05 as ONE continuous scene (984 frames = 32.8 s).
// Owner (2026-11-29, INSTRUCTIONS 0b item 11): old version had too much empty space.
//  - politics + economy + society = ONE screen (three columns stay, then join into MÂU THUẪN), no page change per word
//  - hard life = two columns (workers, peasants) joined by bracket
//  - early 20th century = wireframe globe + timeline 1900-1920; 1917 = year counter 1900→1917, then chain Cách mạng → Đảng → Lê-nin
//  - FILL THE FRAME: lower area gets continuous graphics (timelines, brackets, icon rows, progress rails)
//  - OVERLAP beats: next content arrives before previous leaves, no blank gaps
//  - CALM (item 9): draw-on lines, soft rise, slow drift, parallax. NO sparks, pings, glints, sweeps, embers.
// Layout: caption y 150-290 | content y 296-840 | subtitle zone y >= 860 empty.
// Beats (absolute frames):
//   B1 title           0-240
//   B2 early 20th c.  240-390  (globe + timeline)
//   B3 three columns  390-621  (politics, economy, society → bracket → MÂU THUẪN)
//   B4 hard life      621-780  (workers, peasants → bracket)
//   B5 1917 + Lenin   780-984  (year wire, chain)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, Beat, BgShot, WipeText, Icon, ease, easeIO} from '../kit';

export const REAL_A_FRAMES = 984;

const SHOTS: BgShot[] = [
  // Quick soft dissolves at the start (no hard cut)
  {src: 'nicholas', from: 0, dim: 0.3},
  {src: 'bloody_sunday', from: 14, fade: 6, dim: 0.3},
  {src: 'women_1917', from: 28, fade: 6, dim: 0.3},
  {src: 'palace_storm', from: 42, fade: 6, dim: 0.3},
  {src: 'lenin_speech', from: 58, fade: 10, dim: 0.82}, // darker: title sits on it
  {src: 'palace_painting', from: 240, dim: 0.4},
  // B3: background follows the column that just arrived
  {src: 'nicholas', from: 390, dim: 0.42},
  {src: 'brodsky', from: 470, dim: 0.42, dir: -1},
  {src: 'women_1917', from: 526, dim: 0.42},
  // B4: catalog poster 1920 "one plows, seven eat" (#61)
  {src: 'poster_seven', from: 621, dim: 0.45, dir: -1},
  {src: 'palace_storm', from: 780, dim: 0.4},
  {src: 'lenin_portrait', from: 884, fade: 30, dim: 0.3, dir: -1},
];

// Dark feather at top so captions stay readable on busy photos
const TopShade: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 420, background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 100%)'}} />
);

// Feathered dark strip in lower area for narrative graphics (no solid cards)
const Strip: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 420, opacity: ease(f, at, at + 24),
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.66) 100%)'}} />
);

// One column: feathered dark backdrop, icon draws on, label, red rule, two lines. Stays on screen.
const Col: React.FC<{f: number; at: number; cx: number; icon: string; label: string; lines: [string, string]; spin?: 'gear' | 'sway'}> = ({f, at, cx, icon, label, lines, spin}) => {
  const W = 540;
  const o = ease(f, at, at + 20);
  const p = easeIO(f, at + 4, at + 44);
  const rot = spin === 'gear' ? (f - at) * 0.45 : spin === 'sway' ? Math.sin((f - at) / 40) * 4 : 0;
  const ruleW = 240 * ease(f, at + 40, at + 64);
  return (
    <>
      <div style={{position: 'absolute', left: cx - 340, top: 262, width: 680, height: 530, opacity: o,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.52) 46%, rgba(0,0,0,0) 74%)'}} />
      <div style={{position: 'absolute', left: cx - 95, top: 318, opacity: o, translate: `0px ${Math.sin((f - at) / 34) * 3}px`, rotate: `${rot}deg`}}>
        <Icon name={icon} p={p} size={190} />
      </div>
      <WipeText text={label} at={at + 22} frame={f} x={cx - W / 2} y={520} w={W} size={66} align="center" />
      <div style={{position: 'absolute', left: cx - ruleW / 2, top: 604, width: ruleW, height: 5, background: RED}} />
      <WipeText text={lines[0]} at={at + 46} frame={f} x={cx - W / 2} y={624} w={W} size={44} align="center" color="rgba(241,230,207,0.92)" />
      <WipeText text={lines[1]} at={at + 58} frame={f} x={cx - W / 2} y={674} w={W} size={44} align="center" color="rgba(241,230,207,0.92)" />
    </>
  );
};

// Red bracket under columns that joins them (draws on), node in middle
const Bracket: React.FC<{f: number; at: number; xs: number[]}> = ({f, at, xs}) => {
  const p = easeIO(f, at, at + 26);
  const X0 = xs[0], X1 = xs[xs.length - 1], mid = (X0 + X1) / 2, Y = 780;
  const len = X1 - X0;
  const w = len * p;
  const node = ease(f, at + 22, at + 36);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {xs.map((x) => <line key={x} x1={x} y1={Y - 26} x2={x} y2={Y} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={p > 0.02 ? 1 : 0} />)}
      <line x1={X0} y1={Y} x2={X0 + w} y2={Y} stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <line x1={mid} y1={Y} x2={mid} y2={Y + 30 * node} stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <circle cx={mid} cy={Y + 34} r={13 * node} fill={RED} stroke={CREAM} strokeWidth={3} />
    </svg>
  );
};

// Progress rail: a line that fills, with tick marks and labels
const Rail: React.FC<{f: number; at: number; x0: number; x1: number; y: number; labels: {x: number; text: string}[]; color?: string}> = ({
  f, at, x0, x1, y, labels, color = CREAM
}) => {
  const p = easeIO(f, at, at + 60);
  const w = (x1 - x0) * p;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <line x1={x0} y1={y} x2={x0 + w} y2={y} stroke={color} strokeWidth={5} strokeLinecap="round" />
      {labels.map(({x, text}) => (
        <g key={text} opacity={ease(f, at + (x - x0) / (x1 - x0) * 60 - 10, at + (x - x0) / (x1 - x0) * 60 + 10)}>
          <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke={color} strokeWidth={4} />
          <text x={x} y={y + 40} textAnchor="middle" fill={color} fontFamily="Oswald" fontWeight={700} fontSize={36}>{text}</text>
        </g>
      ))}
    </svg>
  );
};

// B1 (S01): Title. Corner brackets draw on around the title block.
const B1: React.FC<{f: number}> = ({f}) => {
  const ruleW = 560 * ease(f, 68, 92);
  const yearW = 220 * ease(f, 100, 118);
  const cp = easeIO(f, 40, 100);
  const L = 110, T = 150, R = 1810, B = 840, A = 130 * cp;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <g stroke={CREAM} strokeWidth={4} strokeLinecap="round" opacity={0.85}>
          <path d={`M${L} ${T + A} V${T} H${L + A}`} fill="none" />
          <path d={`M${R - A} ${T} H${R} V${T + A}`} fill="none" />
          <path d={`M${L} ${B - A} V${B} H${L + A}`} fill="none" />
          <path d={`M${R - A} ${B} H${R} V${B - A}`} fill="none" />
        </g>
      </svg>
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

// B2 (S02): Early 20th century. Wireframe globe + full-width timeline 1900-1920
const Globe: React.FC<{f: number}> = ({f}) => {
  const cx = 960, cy = 535, R = 200;
  const o = ease(f, 6, 36);
  const ring = easeIO(f, 6, 50);
  const th = f * 0.014;
  const merid = [0, 1, 2, 3].map((k) => Math.abs(Math.cos(th + (k * Math.PI) / 4)) * R);
  const lats = [-0.62, -0.31, 0, 0.31, 0.62];
  return (
    <>
      <div style={{position: 'absolute', left: cx - 330, top: cy - 330, width: 660, height: 660, opacity: o,
        background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.5) 42%, rgba(0,0,0,0) 70%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={CREAM} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} transform={`rotate(-90 ${cx} ${cy})`} />
        {lats.map((l, i) => {
          const y = cy + l * R, rx = Math.sqrt(Math.max(0, 1 - l * l)) * R;
          return <ellipse key={i} cx={cx} cy={y} rx={rx} ry={rx * 0.16} fill="none" stroke={CREAM} strokeWidth={2.5} opacity={0.55} />;
        })}
        {merid.map((rx, i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={Math.max(1, rx)} ry={R} fill="none" stroke={i === 0 ? RED : CREAM} strokeWidth={i === 0 ? 5 : 2.5} opacity={i === 0 ? 0.95 : 0.55} />
        ))}
      </svg>
    </>
  );
};

const B2: React.FC<{f: number}> = ({f}) => {
  const X0 = 260, X1 = 1660, Y = 784;
  const lineP = easeIO(f, 10, 56);
  const hi = easeIO(f, 44, 120);
  const years = [1900, 1905, 1910, 1915, 1920];
  const mx = X0 + (X1 - X0) * hi;
  return (
    <>
      <Globe f={f} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
        <rect x={X0} y={Y - 9} width={(X1 - X0) * hi} height={18} fill={RED} />
        {Array.from({length: 21}, (_, i) => {
          const pos = i / 20, x = X0 + pos * (X1 - X0);
          const o = Math.min(1, Math.max(0, (lineP - pos) * 8));
          return i % 5 === 0 ? null : <line key={i} x1={x} y1={Y - 10} x2={x} y2={Y + 10} stroke={CREAM} strokeWidth={3} opacity={o * 0.7} />;
        })}
        {years.map((y) => {
          const pos = (y - 1900) / 20, x = X0 + pos * (X1 - X0);
          const o = Math.min(1, Math.max(0, (lineP - pos) * 7));
          return (
            <g key={y} opacity={o} transform={`translate(0 ${(1 - o) * 12})`}>
              <line x1={x} y1={Y - 22} x2={x} y2={Y + 22} stroke={CREAM} strokeWidth={5} />
              <text x={x} y={Y + 62} textAnchor="middle" fill={CREAM} fontFamily="Oswald" fontWeight={700} fontSize={46}>{y}</text>
            </g>
          );
        })}
        <circle cx={mx} cy={Y} r={15 * ease(f, 44, 56)} fill={RED} stroke={CREAM} strokeWidth={4} />
      </svg>
      <WipeText text="ĐẦU THẾ KỈ XX" at={14} frame={f} x={0} y={150} w={1920} size={92} align="center" color={CREAM} bar />
      <WipeText text="BIẾN ĐỘNG SÂU SẮC" at={80} frame={f} x={0} y={250} w={1920} size={92} align="center" color={CREAM} bar />
    </>
  );
};

// B3 (S03): Politics + Economy + Society on ONE screen → join into MÂU THUẪN
const B3: React.FC<{f: number}> = ({f}) => (
  <>
    <Strip f={f} at={10} />
    <Col f={f} at={10} cx={400} icon="crown" label="CHÍNH TRỊ" lines={['QUÂN CHỦ', 'CHUYÊN CHẾ']} />
    <Col f={f} at={64} cx={960} icon="factory" label="KINH TẾ" lines={['NÔNG NGHIỆP', 'LẠC HẬU']} />
    <Col f={f} at={118} cx={1520} icon="people" label="XÃ HỘI" lines={['BẤT BÌNH ĐẲNG', 'BÓC LỘT NẶNG NỀ']} />
    <Bracket f={f} at={170} xs={[400, 960, 1520]} />
    <WipeText text="CHẾ ĐỘ NGA HOÀNG" at={8} frame={f} x={0} y={150} w={1920} size={92} align="center" color={CREAM} bar />
    <WipeText text="MÂU THUẪN" at={176} frame={f} x={0} y={150} w={1920} size={120} align="center" color={RED} bar />
    // Continuous rail across bottom showing the three pillars
    <Rail f={f} at={200} x0={400} x1={1520} y={830} labels={[
      {x: 400, text: 'CHÍNH TRỊ'},
      {x: 960, text: 'KINH TẾ'},
      {x: 1520, text: 'XÃ HỘI'},
    ]} color={RED} />
  </>
);

// B4 (S04): Hard life. Workers + peasants → bracket
const B4: React.FC<{f: number}> = ({f}) => (
  <>
    <Strip f={f} at={14} />
    <Col f={f} at={14} cx={640} icon="gear" spin="gear" label="CÔNG NHÂN" lines={['GIỜ LÀM DÀI', 'LƯƠNG THẤP']} />
    <Col f={f} at={50} cx={1280} icon="wheat" spin="sway" label="NÔNG DÂN" lines={['THIẾU RUỘNG ĐẤT', 'TÔ THUẾ NẶNG']} />
    <Bracket f={f} at={98} xs={[640, 1280]} />
    <WipeText text="VÔ CÙNG KHÓ KHĂN" at={8} frame={f} x={0} y={150} w={1920} size={100} align="center" color={CREAM} bar />
    // Rail showing the two pillars
    <Rail f={f} at={120} x0={640} x1={1280} y={830} labels={[
      {x: 640, text: 'CÔNG NHÂN'},
      {x: 1280, text: 'NÔNG DÂN'},
    ]} color={RED} />
  </>
);

// B5 (S05): Year counter 1900→1917, then chain Cách mạng → Đảng → Lê-nin
const B5: React.FC<{f: number}> = ({f}) => {
  const cp = easeIO(f, 4, 50);
  const yr = Math.round(1900 + 17 * cp);
  const settle = ease(f, 50, 64);
  const out = 1 - ease(f, 80, 92);
  const X0 = 260, X1 = 1660, Y = 740;
  const mx = X0 + (X1 - X0) * cp;
  const num: React.CSSProperties = {position: 'absolute', left: 0, top: 290, width: 1920, textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: 300, letterSpacing: 10, lineHeight: 1};
  const chainP = easeIO(f, 90, 160);
  return (
    <>
      <div style={{opacity: out}}>
        <div style={{...num, color: CREAM, opacity: ease(f, 0, 8) * (1 - settle)}}>{yr}</div>
        <div style={{...num, color: RED, opacity: settle}}>1917</div>
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <line x1={X0} y1={Y} x2={X1} y2={Y} stroke={CREAM} strokeWidth={4} opacity={0.6 * ease(f, 0, 20)} />
          {Array.from({length: 18}, (_, i) => {
            const x = X0 + ((X1 - X0) * i) / 17;
            return <line key={i} x1={x} y1={Y - 10} x2={x} y2={Y + 10} stroke={CREAM} strokeWidth={3} opacity={0.7 * ease(f, 0, 20)} />;
          })}
          <rect x={X0} y={Y - 8} width={mx - X0} height={16} fill={RED} />
          <circle cx={mx} cy={Y} r={16} fill={RED} stroke={CREAM} strokeWidth={4} />
        </svg>
        <WipeText text="ĐẦU THẾ KỈ XX" at={8} frame={f} x={X0 - 260} y={Y + 34} w={520} size={46} align="center" />
        <WipeText text="1917" at={48} frame={f} x={X1 - 260} y={Y + 30} w={520} size={60} align="center" color={RED} />
        <WipeText text="CÁCH MẠNG THÁNG MƯỜI NGA" at={22} frame={f} x={0} y={150} w={1920} size={80} align="center" color={CREAM} bar />
      </div>
      {f >= 80 && (
        <>
          <div style={{position: 'absolute', left: 1020, top: 0, width: 900, height: 1080, opacity: ease(f, 82, 106),
            background: 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 35%, rgba(0,0,0,0.72) 100%)'}} />
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            <line x1={1180} y1={300} x2={1180} y2={300 + 400 * chainP} stroke={RED} strokeWidth={6} strokeLinecap="round" />
            {[300, 470, 700].map((y, i) => (
              <circle key={y} cx={1180} cy={y} r={14 * ease(f, 92 + i * 26, 106 + i * 26)} fill={i === 2 ? RED : CREAM} stroke={CREAM} strokeWidth={3} />
            ))}
          </svg>
          <WipeText text="CÁCH MẠNG THÁNG MƯỜI" at={94} frame={f} x={1230} y={262} w={640} size={50} align="left" color="rgba(241,230,207,0.92)" />
          <WipeText text="ĐẢNG BÔN-SÊ-VÍCH" at={120} frame={f} x={1230} y={424} w={640} size={62} align="left" />
          <WipeText text="V.I. LÊ-NIN" at={146} frame={f} x={1230} y={640} w={660} size={110} align="left" color={RED} bar />
        </>
      )}
      // Bottom rail: continuous timeline with key moments
      <Rail f={f} at={4} x0={260} x1={1660} y={830} labels={[
        {x: 260, text: '1900'},
        {x: 570, text: '1905'},
        {x: 880, text: '1910'},
        {x: 1190, text: '1915'},
        {x: 1500, text: '1917'},
        {x: 1660, text: '1920'},
      ]} color={RED} />
    </>
  );
};

/* ---------- The real scene ---------- */
export const RealA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <RealScene shots={SHOTS} frame={f} inn={false} flash calm={true}>
      <div style={{opacity: ease(f, 236, 252)}}><TopShade /></div>
      {/* Beats overlap: next arrives 8 frames before previous leaves */}
      <Beat f={f} from={0} to={232} leave={8}>{(lf) => <B1 f={lf} />}</Beat>
      <Beat f={f} from={240} to={382} leave={8}>{(lf) => <B2 f={lf} />}</Beat>
      <Beat f={f} from={390} to={613} leave={8}>{(lf) => <B3 f={lf} />}</Beat>
      <Beat f={f} from={621} to={772} leave={8}>{(lf) => <B4 f={lf} />}</Beat>
      <Beat f={f} from={780} to={REAL_A_FRAMES} leave={0}>{(lf) => <B5 f={lf} />}</Beat>
    </RealScene>
  );
};