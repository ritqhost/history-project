// REAL SCENE C (YouTube look + narrative layer) = old generation units S12 to S15 as ONE continuous scene (990 frames = 33.0 s).
// Same rules as RealA and RealB (INSTRUCTIONS 0b item 9 and 12): full-screen real photo, ONE short caption with a red bar,
// light story graphics on a feathered gradient, calm motion (no sparks, pings, glints, sweeps, embers).
// Photos are mood only: no caption says what a photo shows (identity and date of hall, guards, crowd are not verified).
//
// Beats (absolute frames, 30 fps):
//   C1 S12 early 1920s, union state is an objective need   0-213   | hall
//   C2 S13 reason 1: defend the gains, resist, strengthen   213-513 | guards
//   C3 S14 reason 2: war left the economy damaged           513-717 | crowd (dim)
//   C4 S15 mutual help restores production and life         717-990 | poster_labour_c (#70, new crop) + 3 flat posters (#63, #75, #55)
// Layout: caption y 170 (C4: y 70) | story graphics y 520-840 | subtitle zone y >= 860 stays empty.
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, Beat, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, Strip, IconLabel, RiseIcon} from '../realparts';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 990 frames.
// `CUTS_C` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['C'] in gen_cues.py.
const C_OLD = 990;
const CUTS_C: ReadonlyArray<readonly [number, number]> = [[719, 6], [970, 6]];
export const REAL_C_FRAMES = C_OLD - cutLen(CUTS_C); // 978

const SHOTS: BgShot[] = [
  {src: 'hall', from: 0, dim: 0.5},
  {src: 'guards', from: 213, fade: 30, dim: 0.42},
  {src: 'crowd', from: 513, fade: 30, dim: 0.55, dir: -1},
  {src: 'poster_labour_c', from: 717, fade: 30, dim: 0.62},
];

/* ---------- C1 (S12): early 1920s. A line with four nodes; the nodes converge and a shield draws on. ---------- */
const C1: React.FC<{f: number}> = ({f}) => {
  const Y = 640, CX = 960;
  const START = [400, 700, 1220, 1520];
  const draw = easeIO(f, 14, 66);                       // the line draws on from the first node to the last
  const lineEnd = START[0] + (START[3] - START[0]) * draw;
  const xs = START.map((x, i) => x + (CX - x) * easeIO(f, 78 + i * 6, 144 + i * 6));
  const fade = 1 - ease(f, 142, 162);                   // nodes and line fade out as the shield rises
  const x0 = Math.min(...xs), x1 = Math.min(Math.max(...xs), lineEnd);
  return (
    <>
      <Strip f={f} at={4} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {x1 - x0 > 1 && <line x1={x0} y1={Y} x2={x1} y2={Y} stroke={CREAM} strokeWidth={5} opacity={fade} />}
        {xs.map((x, i) => {
          const reach = (START[i] - START[0]) / (START[3] - START[0]);      // a node shows only after the line has reached it
          const r = 16 * Math.max(0, Math.min(1, (draw - reach) / 0.08));
          return r > 1 ? <circle key={i} cx={x} cy={Y} r={r} fill={RED} stroke={CREAM} strokeWidth={3.5} opacity={fade} /> : null;
        })}
      </svg>
      <WipeText text="1920" at={22} until={72} frame={f} x={START[0] - 260} y={Y + 40} w={520} size={60} align="center" />
      <RiseIcon f={f} at={128} left={CX - 120} top={Y - 120} size={240} name="shield" />
      <WipeText text="LIÊN BANG" at={172} frame={f} x={CX - 260} y={Y + 128} w={520} size={56} align="center" color={RED} />
      <Cap text="ĐẦU NHỮNG NĂM 1920" f={f} at={12} until={74} />
      <Cap text="NHÀ NƯỚC LIÊN BANG" f={f} at={88} until={138} />
      <Cap text="YÊU CẦU KHÁCH QUAN" f={f} at={152} size={90} />
    </>
  );
};

/* ---------- C2 (S13): reason 1. Three aims arrive one by one, then the red words "common aim". ---------- */
const C2: React.FC<{f: number}> = ({f}) => (
  <>
    <Strip f={f} at={6} />
    <IconLabel f={f} at={22} cx={420} name="shield" label="THÁNG MƯỜI" lw={640} />
    <IconLabel f={f} at={118} cx={960} name="inward" label="THẾ LỰC THÙ ĐỊCH" lw={640} />
    <IconLabel f={f} at={214} cx={1500} name="people" label="CHÍNH QUYỀN" lw={640} />
    <Cap text="BẢO VỆ THÀNH QUẢ" f={f} at={8} until={96} />
    <Cap text="CHỐNG THẾ LỰC THÙ ĐỊCH" f={f} at={110} until={190} size={88} />
    <Cap text="CỦNG CỐ CHÍNH QUYỀN" f={f} at={206} until={232} />
    <Cap text="MỤC TIÊU CHUNG" f={f} at={246} color={RED} />
  </>
);

/* ---------- C3 (S14): reason 2. Two icons: output falls, factories stop. ---------- */
const C3: React.FC<{f: number}> = ({f}) => (
  <>
    <Strip f={f} at={6} />
    <IconLabel f={f} at={22} cx={640} name="bars" label="SẢN XUẤT SA SÚT" lw={640} />
    <IconLabel f={f} at={104} cx={1280} name="factory" label="NHÀ MÁY NGỪNG" lw={640} />
    <Cap text="SAU NHIỀU NĂM CHIẾN TRANH" f={f} at={8} until={84} size={80} />
    <Cap text="KINH TẾ TỔN THẤT NẶNG NỀ" f={f} at={98} size={84} />
  </>
);

/* ---------- C4 (S15): mutual help. Three flat posters slide in from left, bottom and right. ---------- */
const Poster: React.FC<{f: number; at: number; src: string; x: number; w: number; rot: number; from: 'left' | 'right' | 'bottom'}> = ({f, at, src, x, w, rot, from}) => {
  const Y = 232, H = 620;
  const p = ease(f, at, at + 40);
  const off = (1 - p) * 900;
  const dx = from === 'left' ? -off : from === 'right' ? off : 0;
  const dy = from === 'bottom' ? off : 0;
  const side = from === 'left' ? -1 : from === 'right' ? 1 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: Y, width: w, height: H, opacity: ease(f, at, at + 14),
      translate: `${dx}px ${dy + Math.sin((f - at) / 42 + x) * 4}px`, rotate: `${rot + (1 - p) * side * 7}deg`}}>
      <div style={{position: 'absolute', left: 14, top: 14, width: w, height: H, background: 'rgba(0,0,0,0.5)'}} />
      <Img src={staticFile(`photo/${src}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: H}} />
    </div>
  );
};
const C4: React.FC<{f: number}> = ({f}) => (
  <>
    <Poster f={f} at={14} src="post63" x={165} w={447} rot={-2.5} from="left" />
    <Poster f={f} at={62} src="post75" x={682} w={531} rot={1.5} from="bottom" />
    <Poster f={f} at={110} src="post55" x={1283} w={471} rot={-1.5} from="right" />
    <Cap text="HỢP TÁC · HỖ TRỢ LẪN NHAU" f={f} at={8} until={94} y={70} size={80} />
    <Cap text="KHÔI PHỤC SẢN XUẤT" f={f} at={108} until={180} y={70} size={84} />
    <Cap text="CẢI THIỆN ĐỜI SỐNG NHÂN DÂN" f={f} at={194} y={70} size={80} />
  </>
);

/* ---------- the real scene ---------- */
export const RealC: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_C);
  return (
    <RealScene shots={SHOTS} frame={f} total={C_OLD}>
      <Beat f={f} from={0} to={205} leave={14}>{(lf) => <C1 f={lf} />}</Beat>
      <Beat f={f} from={213} to={505} leave={14}>{(lf) => <C2 f={lf} />}</Beat>
      <Beat f={f} from={513} to={709} leave={14}>{(lf) => <C3 f={lf} />}</Beat>
      <Beat f={f} from={717} to={C_OLD} leave={0}>{(lf) => <C4 f={lf} />}</Beat>
    </RealScene>
  );
};
