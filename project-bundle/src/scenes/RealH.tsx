// REAL SCENE H (YouTube look + narrative layer) = generation units S33 to S37 as ONE continuous scene (1119 frames = 37.3 s).
// Plan: INSTRUCTIONS.md section 6 (real scene H) and section 0b item 28. Same rules as RealA to RealG (items 9, 12, 13, 15, 20, 27):
// full-screen real image, short captions with a red bar, light story graphics on a feathered gradient, calm motion
// (no sparks, pings, glints, sweeps, embers). Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   H1 S33 1919-1922: more cooperation                   0-273    | #54 drill (mood only, no names) + bar 1919-1922 fills + 3 icons (QUÂN SỰ, KINH TẾ, CHÍNH TRỊ)
//   H2 S34 close links are the base for one state        273-504  | #78 Prokudin-Gorsky (mood only) + four steps rise, one line ends at the shield LIÊN BANG
//   H3 S35 1922: unification is raised officially        504-681  | #56 new crop (mood only) + year counter 1919 -> 1922, stops red
//   H4 S36 30.12.1922, Moscow, First All-Union Congress  681-888  | #76 Bolshoi new crop (mood only, date and licence NOT verified) + big date + pin MÁT-XCƠ-VA
//   H5 S37 the two documents                             888-1119 | #76 right crop + flat cover #34 and page #66 (same red grade) + shield
// Layout: caption y 170 | graphics y 330-850 | subtitle zone y >= 860 stays empty.
// Every graphic uses the absolute frame `f`. A line or bar is drawn only when it is longer than 1 px (no dots);
// icons reveal bottom to top (RiseIcon).
// Limits (plan): no treaty or date that the script does not give; no day or month in S35; no Lenin in S36 (he was absent);
// the Bolshoi photo is not said to be taken that day; THÔNG QUA as the script says (no claim about final confirmation in 1924).
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, Strip, IconLabel, RiseIcon} from '../realparts';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 1119 frames.
// `CUTS_H` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['H'] in gen_cues.py.
const H_OLD = 1119;
const CUTS_H: ReadonlyArray<readonly [number, number]> = [[266, 6], [490, 6], [665, 6], [874, 6], [1100, 6]];
export const REAL_H_FRAMES = H_OLD - cutLen(CUTS_H); // 1089

const SHOTS: BgShot[] = [
  {src: 'drill_h', from: 0, dim: 0.6},
  {src: 'haystacks_h', from: 303, fade: 36, dim: 0.65},
  {src: 'moscow_h', from: 534, fade: 36, dim: 0.62, dir: -1},
  {src: 'bolshoi_h', from: 711, fade: 36, dim: 0.6},
  {src: 'bolshoi_h2', from: 918, fade: 36, dim: 0.72, dir: -1},
];

// estimated width of an Oswald 700 caps text with letterSpacing 5 (same estimate as RealE to RealG)
const TW = (text: string, size: number) => Array.from(text).length * (size * 0.47 + 5);

// everything inside fades out softly from frame `to` (so the next beat can arrive); gone after to + dur
const Leave: React.FC<{f: number; to: number; dur?: number; children: React.ReactNode}> = ({f, to, dur = 14, children}) => {
  if (f >= to + dur) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - easeIO(f, to, to + dur)}}>{children}</div>;
};

// a straight line drawn from (x1,y1) towards (x2,y2); the arrow head shows only when the line has arrived
const Arrow: React.FC<{f: number; x1: number; y1: number; x2: number; y2: number; from: number; to: number; head?: boolean; color?: string; w?: number}> = ({f, x1, y1, x2, y2, from, to, head = true, color = CREAM, w = 4}) => {
  const p = easeIO(f, from, to);
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const len = L * p;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {len > 1 && <line x1={x1} y1={y1} x2={x1 + ux * len} y2={y1 + uy * len} stroke={color} strokeWidth={w} opacity={0.88} />}
      {head && p > 0.98 && (
        <path d={`M${x2 - ux * 20 - uy * 15} ${y2 - uy * 20 + ux * 15} L${x2} ${y2} L${x2 - ux * 20 + uy * 15} ${y2 - uy * 20 - ux * 15}`}
          fill="none" stroke={color} strokeWidth={w} strokeLinecap="butt" strokeLinejoin="miter" opacity={0.88} />
      )}
    </svg>
  );
};

const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
const C_CREAM = [241, 230, 207], C_RED = [212, 21, 29];

/* ---------- H1 (S33): the bar 1919-1922 fills, then three areas of cooperation rise ---------- */
const BX0 = 300, BX1 = 1620, BY = 360, BH = 22;
const H1: React.FC<{f: number}> = ({f}) => {
  const p = easeIO(f, 24, 112);
  const w = (BX1 - BX0) * p;
  const lab = (t: string, x: number, at: number) => {
    const o = ease(f, at, at + 20);
    if (o <= 0) return null;
    return <div style={{position: 'absolute', left: x - 200, top: BY + 52, width: 400, textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: 64,
      letterSpacing: 5, color: CREAM, opacity: o, translate: `0px ${(1 - o) * 20}px`}}>{t}</div>;
  };
  return (
    <Leave f={f} to={272}>
      {w > 1 && <div style={{position: 'absolute', left: BX0, top: BY, width: w, height: BH, background: RED}} />}
      {w > 1 && <div style={{position: 'absolute', left: BX0 - 2, top: BY - 14, width: 4, height: BH + 28, background: CREAM}} />}
      {p > 0.985 && <div style={{position: 'absolute', left: BX1 - 2, top: BY - 14, width: 4, height: BH + 28, background: CREAM}} />}
      {lab('1919', BX0, 30)}
      {lab('1922', BX1, 104)}
      <IconLabel f={f} at={186} cx={480} top={500} size={170} name="helmet" label="QUÂN SỰ" lw={600} />
      <IconLabel f={f} at={204} cx={960} top={500} size={170} name="factory" label="KINH TẾ" lw={600} />
      <IconLabel f={f} at={222} cx={1440} top={500} size={170} name="people" label="CHÍNH TRỊ" lw={600} />
    </Leave>
  );
};

/* ---------- H2 (S34): four steps rise from left to right, one line runs over their tops and ends at the shield LIÊN BANG ---------- */
const STEPS = [
  {x: 260, h: 130, at: 292},
  {x: 530, h: 250, at: 316},
  {x: 800, h: 370, at: 340},
  {x: 1070, h: 490, at: 364},
];
const Step: React.FC<{f: number; x: number; h: number; at: number}> = ({f, x, h, at}) => {
  const p = easeIO(f, at, at + 28);
  if (p < 0.03) return null;
  return (
    <div style={{position: 'absolute', left: x, top: 840 - h, width: 240, height: h, opacity: Math.min(1, p * 2),
      clipPath: `inset(${(1 - p) * 100}% 0 0 0)`, translate: `0px ${(1 - p) * 18}px`}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(212,21,29,0.30)', border: `4px solid ${CREAM}`, boxSizing: 'border-box'}} />
    </div>
  );
};
const H2: React.FC<{f: number}> = ({f}) => {
  const p = easeIO(f, 372, 406);
  const sw = 'LIÊN BANG', SS = 72, tw = TW(sw, SS);
  return (
    <Leave f={f} to={494}>
      {STEPS.map((s) => <Step key={s.x} f={f} {...s} />)}
      {p > 0.01 && (
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <path d="M380 710 L650 590 L920 470 L1190 350 L1470 430" fill="none" stroke={CREAM} strokeWidth={5} strokeLinecap="butt" strokeLinejoin="round"
            pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={0.9} />
        </svg>
      )}
      <RiseIcon f={f} at={396} left={1480} top={380} size={230} name="shield" />
      <WipeText text={sw} at={420} frame={f} x={1595 - tw / 2 - 40} y={626} w={Math.ceil(tw) + 80} size={SS} align="center" />
    </Leave>
  );
};

/* ---------- H3 (S35): year counter 1919 -> 1922 on a rail, stops and turns red ---------- */
const RX0 = 480, RX1 = 1440, RY = 740;
const YEARS = ['1919', '1920', '1921', '1922'];
const RXS = [0, 1, 2, 3].map((k) => RX0 + ((RX1 - RX0) * k) / 3);
// the frame at which the rail line has reached a tick (the last tick sits at the line end, so it is reached when the line is within 0.5 px)
const REACH_H = RXS.map((x, k) => {
  for (let t = 522; t <= 590; t++) {
    const lx = RX0 + (RX1 - RX0) * easeIO(t, 522, 588);
    if (k === 0 ? lx - RX0 > 1 : lx >= x - 0.5) return t;
  }
  return 588;
});
const H3: React.FC<{f: number}> = ({f}) => {
  const run = easeIO(f, 522, 588);
  const v = Math.round(1919 + 3 * run);
  const red = ease(f, 592, 608);
  const o = ease(f, 514, 534);
  const lx = RX0 + (RX1 - RX0) * run;
  const bar = easeIO(f, 606, 636);
  return (
    <Leave f={f} to={668}>
      {o > 0 && (
        <div style={{position: 'absolute', left: 0, top: 300, width: 1920, textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: 330, lineHeight: 1.1,
          letterSpacing: 8, fontVariantNumeric: 'tabular-nums', color: mix(C_CREAM, C_RED, red), opacity: o, translate: `0px ${(1 - o) * 30}px`}}>{v}</div>
      )}
      {bar > 0.02 && <div style={{position: 'absolute', left: 960 - 330 * bar, top: 664, width: 660 * bar, height: 8, background: RED}} />}
      {lx - RX0 > 1 && <div style={{position: 'absolute', left: RX0, top: RY - 3, width: lx - RX0, height: 6, background: CREAM}} />}
      {RXS.map((x, k) => {
        const s = ease(f, REACH_H[k], REACH_H[k] + 14);
        if (f < REACH_H[k] || s < 0.05) return null;
        const last = k === 3;
        const col = last ? mix(C_CREAM, C_RED, red) : CREAM;
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: x - 2, top: RY - 20, width: 4, height: 40 * s, background: col}} />
            <div style={{position: 'absolute', left: x - 120, top: RY + 30, width: 240, textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: 46,
              letterSpacing: 4, color: col, opacity: s}}>{YEARS[k]}</div>
          </React.Fragment>
        );
      })}
    </Leave>
  );
};

/* ---------- H4 (S36): 30.12.1922, a pin on MÁT-XCƠ-VA, the First All-Union Congress of Soviets ---------- */
const H4: React.FC<{f: number}> = ({f}) => {
  const D = '30.12.1922', DS = 200, dw = TW(D, DS);
  const M = 'MÁT-XCƠ-VA', MS = 88;
  const L = 'TOÀN LIÊN BANG · LẦN THỨ NHẤT', LS = 52, lw = TW(L, LS);
  return (
    <Leave f={f} to={880}>
      <WipeText text={D} at={700} frame={f} x={960 - dw / 2 - 40} y={350} w={Math.ceil(dw) + 80} size={DS} align="center" />
      <RiseIcon f={f} at={728} left={640} top={622} size={140} name="pin" />
      <WipeText text={M} at={746} frame={f} x={810} y={652} w={560} size={MS} align="left" />
      <WipeText text={L} at={790} frame={f} x={960 - lw / 2 - 40} y={788} w={Math.ceil(lw) + 80} size={LS} align="center" />
    </Leave>
  );
};

/* ---------- H5 (S37): cover and first page slide in flat (same red grade), then the shield ---------- */
const DH = 540, DTOP = 300, CW = Math.round((735 / 1000) * DH), PW = Math.round((731 / 1000) * DH);
const Doc: React.FC<{f: number; src: string; left: number; w: number; at: number; dir: number}> = ({f, src, left, w, at, dir}) => {
  const p = easeIO(f, at, at + 40);
  if (p < 0.02) return null;
  return (
    <div style={{position: 'absolute', left, top: DTOP, width: w, height: DH, opacity: Math.min(1, p * 2), translate: `${(1 - p) * 140 * dir}px ${Math.sin(f / 46) * 3}px`,
      boxShadow: '0 0 70px rgba(0,0,0,0.65)'}}>
      <Img src={staticFile(`photo/${src}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: DH}} />
    </div>
  );
};
const H5: React.FC<{f: number}> = ({f}) => {
  const T = 'LIÊN BANG XÔ VIẾT', TS = 56, tw = TW(T, TS);
  return (
    <>
      <Doc f={f} src="doc_cover_h" left={250} w={CW} at={900} dir={-1} />
      <Doc f={f} src="doc_page_h" left={700} w={PW} at={1025} dir={1} />
      {/* INSTRUCTIONS 0b item 32 (b): the shield comes first (full opacity at 1056), the arrow starts after it, the title follows the arrow */}
      <RiseIcon f={f} at={1036} left={1350} top={360} size={200} name="shield" />
      <Arrow f={f} x1={1130} y1={470} x2={1330} y2={470} from={1056} to={1082} />
      <WipeText text={T} at={1084} frame={f} x={1450 - tw / 2 - 40} y={572} w={Math.ceil(tw) + 80} size={TS} align="center" />
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealH: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_H);
  return (
    <RealScene shots={SHOTS} frame={f} total={H_OLD}>
      <Strip f={f} at={4} />
      <H1 f={f} />
      <H2 f={f} />
      <H3 f={f} />
      <H4 f={f} />
      <H5 f={f} />
      {/* S33 */}
      <Cap text="GIAI ĐOẠN 1919-1922" f={f} at={12} until={171} />
      <Cap text="TĂNG CƯỜNG HỢP TÁC" f={f} at={183} until={271} color={RED} />
      {/* S34 */}
      <Cap text="LIÊN KẾT CHẶT CHẼ" f={f} at={283} until={378} />
      <Cap text="TIỀN ĐỀ THỐNG NHẤT" f={f} at={390} until={502} color={RED} />
      {/* S35 */}
      <Cap text="NĂM 1922" f={f} at={514} until={598} />
      <Cap text="VẤN ĐỀ THỐNG NHẤT" f={f} at={610} until={679} color={RED} />
      {/* S36 */}
      <Cap text="30.12.1922 · MÁT-XCƠ-VA" f={f} at={691} until={759} />
      <Cap text="ĐẠI HỘI XÔ VIẾT LẦN I" f={f} at={771} until={876} color={RED} />
      {/* S37 */}
      <Cap text="THÔNG QUA HAI VĂN KIỆN" f={f} at={898} until={1011} />
      <Cap text="TUYÊN NGÔN VÀ HIỆP ƯỚC" f={f} at={1023} color={RED} />
    </RealScene>
  );
};
