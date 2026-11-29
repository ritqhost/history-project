// REAL SCENE A, version 2 "FULL FRAME" = old generation units S01 to S05 as ONE continuous scene (984 frames = 32.8 s, same length as before).
// Owner (2026-11-29, INSTRUCTIONS 0b item 11): the old version had too much empty space. Now:
//  - politics + economy + society are ONE screen (three columns that stay and then join into MÂU THUẪN), no page change per word;
//  - hard life = two columns (workers, peasants) that join in a bracket;
//  - early 20th century = slow wireframe globe + timeline; 1917 = year counter 1900 -> 1917, then a chain Cách mạng -> Đảng -> Lê-nin.
// Still calm (item 9): draw-on lines, soft rise, slow drift. No sparks, pings, glints, sweeps, embers.
// Layout: caption y 150-290 | content y 296-840 | subtitle zone y >= 860 stays empty.
//
// Beats (absolute frames): B1 title 0-240 | B2 early 20th century 240-390 | B3 three columns 390-621 | B4 hard life 621-780 | B5 1917 + Lenin 780-984
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, Beat, BgShot, WipeText, Icon, ease, easeIO} from '../kit';
import {Cap} from '../realparts';

export const REAL_A_FRAMES = 984;

const SHOTS: BgShot[] = [
  // quick soft dissolves at the start (no hard cut)
  {src: 'nicholas', from: 0, dim: 0.3},
  {src: 'bloody_sunday', from: 14, fade: 6, dim: 0.3},
  {src: 'women_1917', from: 28, fade: 6, dim: 0.3},
  {src: 'palace_storm', from: 42, fade: 6, dim: 0.3},
  {src: 'lenin_speech', from: 58, fade: 10, dim: 0.82}, // darker: the title sits on it
  {src: 'palace_painting', from: 240, dim: 0.4},
  // B3: the background follows the column that has just arrived (politics, economy, society)
  {src: 'nicholas', from: 390, dim: 0.42},
  {src: 'brodsky', from: 470, dim: 0.42, dir: -1},
  {src: 'women_1917', from: 526, dim: 0.42},
  // B4: catalog poster 1920 "one plows, seven eat" (#61)
  {src: 'poster_seven', from: 621, dim: 0.45, dir: -1},
  {src: 'palace_storm', from: 780, dim: 0.4},
  {src: 'lenin_portrait', from: 884, fade: 30, dim: 0.3, dir: -1},
];

const SOFT = 'rgba(241,230,207,0.92)';

// Dark feather at the top so captions stay readable on busy photos.
const TopShade: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 420, background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 100%)'}} />
);

// One column: feathered dark backdrop (no box), icon that draws on, label, red rule, two short lines. Stays on screen.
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
      <WipeText text={lines[0]} at={at + 46} frame={f} x={cx - W / 2} y={624} w={W} size={44} align="center" color={SOFT} />
      <WipeText text={lines[1]} at={at + 58} frame={f} x={cx - W / 2} y={674} w={W} size={44} align="center" color={SOFT} />
    </>
  );
};

// Red bracket under columns that joins them (draws on), with a node in the middle.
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

/* B1 (S01): title. Corner brackets draw on around the title block, so the frame is not empty. */
const B1: React.FC<{f: number}> = ({f}) => {
  const ruleW = 560 * ease(f, 68, 92);
  const yearW = 220 * ease(f, 100, 118);
  const cp = easeIO(f, 40, 100);
  const L = 110, T = 150, R = 1810, B = 840, A = 130 * cp; // corner arm length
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

/* B2 (S02): early 20th century. A slow wireframe globe (the world in motion) over a full-width timeline 1900-1920. */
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
      <Cap text="ĐẦU THẾ KỈ XX" f={f} at={14} until={74} />
      <Cap text="BIẾN ĐỘNG SÂU SẮC" f={f} at={80} />
    </>
  );
};

/* B3 (S03): politics + economy + society on ONE screen, then they join into the contradiction. */
const B3: React.FC<{f: number}> = ({f}) => (
  <>
    <Col f={f} at={10} cx={400} icon="crown" label="CHÍNH TRỊ" lines={['QUÂN CHỦ', 'CHUYÊN CHẾ']} />
    <Col f={f} at={64} cx={960} icon="factory" label="KINH TẾ" lines={['NÔNG NGHIỆP', 'LẠC HẬU']} />
    <Col f={f} at={118} cx={1520} icon="people" label="XÃ HỘI" lines={['BẤT BÌNH ĐẲNG', 'BÓC LỘT NẶNG NỀ']} />
    <Bracket f={f} at={170} xs={[400, 960, 1520]} />
    <Cap text="CHẾ ĐỘ NGA HOÀNG" f={f} at={8} until={166} size={92} />
    <Cap text="MÂU THUẪN" f={f} at={176} size={120} color={RED} />
  </>
);

/* B4 (S04): hard life. Workers + peasants, same column look, joined by the same bracket. */
const B4: React.FC<{f: number}> = ({f}) => (
  <>
    <Col f={f} at={14} cx={640} icon="gear" spin="gear" label="CÔNG NHÂN" lines={['GIỜ LÀM DÀI', 'LƯƠNG THẤP']} />
    <Col f={f} at={50} cx={1280} icon="wheat" spin="sway" label="NÔNG DÂN" lines={['THIẾU RUỘNG ĐẤT', 'TÔ THUẾ NẶNG']} />
    <Bracket f={f} at={98} xs={[640, 1280]} />
    <Cap text="VÔ CÙNG KHÓ KHĂN" f={f} at={8} size={100} />
  </>
);

/* B5 (S05): the year counter runs 1900 -> 1917, then a chain Cách mạng -> Đảng -> Lê-nin on the right of the portrait. */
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
        <Cap text="CÁCH MẠNG THÁNG MƯỜI NGA" f={f} at={22} until={78} size={80} y={150} />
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
          <WipeText text="CÁCH MẠNG THÁNG MƯỜI" at={94} frame={f} x={1230} y={262} w={640} size={50} align="left" color={SOFT} />
          <WipeText text="ĐẢNG BÔN-SÊ-VÍCH" at={120} frame={f} x={1230} y={424} w={640} size={62} align="left" />
          <WipeText text="V.I. LÊ-NIN" at={146} frame={f} x={1230} y={640} w={660} size={110} align="left" color={RED} bar />
        </>
      )}
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <RealScene shots={SHOTS} frame={f} inn={false} flash>
      <div style={{opacity: ease(f, 236, 252)}}><TopShade /></div>
      <Beat f={f} from={0} to={232} leave={14}>{(lf) => <B1 f={lf} />}</Beat>
      <Beat f={f} from={240} to={382} leave={14}>{(lf) => <B2 f={lf} />}</Beat>
      <Beat f={f} from={390} to={613} leave={14}>{(lf) => <B3 f={lf} />}</Beat>
      <Beat f={f} from={621} to={772} leave={14}>{(lf) => <B4 f={lf} />}</Beat>
      <Beat f={f} from={780} to={REAL_A_FRAMES} leave={0}>{(lf) => <B5 f={lf} />}</Beat>
    </RealScene>
  );
};
