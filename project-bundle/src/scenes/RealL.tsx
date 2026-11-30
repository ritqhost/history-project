// REAL SCENE L (YouTube look + narrative layer) = generation units S49 to S52 as ONE continuous scene (1098 frames = 36.6 s). LAST scene of the video.
// Plan: INSTRUCTIONS.md section 6 (real scene L) and section 0b item 31. Same rules as RealA to RealK (items 9, 12, 13, 15, 20, 27, 30):
// short captions with a red bar, light story graphics on a feathered gradient, calm motion (no sparks, pings, glints, sweeps, embers).
// Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   L1 S49 Lenin's idea guided the federation  0-318   | #79 field (mood only). Flat portrait #06 on the LEFT (S29 had it on the right; the image is not mirrored).
//                                                         Three words cross the screen one by one (TU NGUYEN, BINH DANG, DOAN KET), then a red line joins the portrait to NHA NUOC LIEN BANG.
//   L2 S50 turning point, world history         318-672 | #57 Kremlin, wide crop (mood only). ONE line with two marks 1917 and 1922; thin red ripples go from 1922 to THE GIOI.
//   L3 S51 the Union is born                    672-858 | same photo. Flat cover #34 in the centre, final title (top caption), then the date 30.12.1922. No flag.
//   L4 S52 credits                              858-1098| dark. Credits of every image used in A to L (src/credits.ts), slow soft scroll. No subtitle in this unit.
// The closing transition of RealScene covers the picture to red at the last frames: the video ends there.
// Layout: caption y 170 size 96 | graphics y 300-860 | subtitle zone y >= 860 stays empty (S52 has no subtitle, so the credits may use it).
// Every graphic uses the absolute frame `f`. A line is drawn only when it is longer than 1 px (no dots); icons reveal bottom to top (RiseIcon).
// Limits (plan): no invented quote from Lenin; S50 and S51 add no new fact (marks 1917, 1922, THE GIOI, date 30.12.1922 are all in the script);
// credits show only what the catalog states ("chưa xác minh" otherwise).
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO} from '../kit';
import {Cap, RiseIcon} from '../realparts';
import {CREDITS} from '../credits';

// Item 36 (owner, 2026-11-30): the credits (S52, frames 858-1097) are removed; the owner puts them in the video description.
// The scene now ends at 858: the date fades out under the closing red cover (L3 leaves at 846 to 858). `Credits` below is never reached.
export const REAL_L_FRAMES = 858;

const SHOTS: BgShot[] = [
  {src: 'field_l', from: 0, dim: 0.6},
  {src: 'kremlin_l', from: 318, fade: 24, dim: 0.62},
];

// estimated width of an Oswald 700 caps text with letterSpacing 5 (same estimate as RealE to RealK)
const TW = (text: string, size: number) => Array.from(text).length * (size * 0.47 + 5);

// everything inside fades out softly from frame `to`; gone after to + dur
const Leave: React.FC<{f: number; to: number; dur?: number; children: React.ReactNode}> = ({f, to, dur = 14, children}) => {
  if (f >= to + dur) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - easeIO(f, to, to + dur)}}>{children}</div>;
};

// feathered dark gradient under the graphics (no box, no border)
const StripL: React.FC<{f: number; at: number; to?: number}> = ({f, at, to}) => {
  const o = ease(f, at, at + 24) * (to === undefined ? 1 : 1 - easeIO(f, to, to + 14));
  if (o < 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 0, top: 300, width: 1920, height: 600, opacity: o,
      background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.58) 22%, rgba(0,0,0,0.62) 80%, rgba(0,0,0,0) 100%)'}} />
  );
};

// a straight line drawn from (x1,y1) to (x2,y2); nothing is drawn while it is shorter than 1 px (no dot)
const Seg: React.FC<{f: number; x1: number; y1: number; x2: number; y2: number; from: number; to: number; color?: string; w?: number}> = ({f, x1, y1, x2, y2, from, to, color = CREAM, w = 5}) => {
  const p = easeIO(f, from, to);
  const len = Math.hypot(x2 - x1, y2 - y1) * p;
  if (len <= 1) return null;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={w} opacity={0.9} />
    </svg>
  );
};

/* ---------- L1 (S49): portrait on the left, three words cross the screen, a line joins them to NHÀ NƯỚC LIÊN BANG ---------- */
const PW = 356, PH = 540, PX0 = 170, PY0 = 300;
// one word glides from the right to the left across the free area (x 1780 -> 760), fades in and out, never touches the portrait
const Glide: React.FC<{f: number; text: string; at: number; dur: number; y: number; size?: number}> = ({f, text, at, dur, y, size = 112}) => {
  if (f < at || f >= at + dur) return null;
  const t = (f - at) / dur;
  const x = 1780 + (760 - 1780) * easeIO(f, at, at + dur);
  const op = Math.min(1, t / 0.18) * Math.min(1, (1 - t) / 0.22);
  const w = Math.ceil(TW(text, size)) + 40;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', opacity: op, fontFamily: 'Oswald', fontWeight: 700,
      fontSize: size, lineHeight: 1.1, letterSpacing: 5, color: CREAM, whiteSpace: 'nowrap'}}>{text}</div>
  );
};
const FED = 'NHÀ NƯỚC LIÊN BANG', FS = 84, FW = Math.ceil(TW(FED, FS)) + 80, FCX = 1250, FY = 480;
const L1: React.FC<{f: number}> = ({f}) => {
  const p = easeIO(f, 14, 56);
  return (
    <Leave f={f} to={306}>
      {p > 0.02 && (
        <div style={{position: 'absolute', left: PX0, top: PY0, width: PW, height: PH, opacity: Math.min(1, p * 2),
          translate: `${-(1 - p) * 90}px ${Math.sin(f / 42) * 4}px`, boxShadow: '0 0 70px rgba(0,0,0,0.65)'}}>
          <Img src={staticFile('photo/lenin_1920.jpg')} style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH}} />
          <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.12)'}} />
        </div>
      )}
      <Glide f={f} text="TỰ NGUYỆN" at={16} dur={112} y={330} />
      <Glide f={f} text="BÌNH ĐẲNG" at={100} dur={112} y={470} />
      <Glide f={f} text="ĐOÀN KẾT" at={130} dur={112} y={610} />
      <Seg f={f} x1={PX0 + PW + 40} y1={FY + 52} x2={FCX - FW / 2 + 60} y2={FY + 52} from={196} to={236} color={RED} w={8} />
      <WipeText text={FED} at={226} frame={f} x={FCX - FW / 2 + 40} y={FY} w={FW} size={FS} align="center" />
    </Leave>
  );
};

/* ---------- L2 (S50): ONE line, two marks (1917, 1922), a ripple goes to THẾ GIỚI ---------- */
const TY = 660, TX0 = 360, TX1 = 1130, X1917 = 360, X1922 = 900, LA = 340, LB = 470;
const lineX = (f: number) => TX0 + (TX1 - TX0) * easeIO(f, LA, LB);
// the frame at which the line has passed a node (the node never shows before its line, INSTRUCTIONS item 13)
const reach = (x: number) => {
  const need = Math.min(x + 14, TX1);
  for (let t = LA; t <= LB + 2; t++) if (lineX(t) >= need) return t;
  return LB;
};
const R1917 = reach(X1917), R1922 = reach(X1922);
const RIPPLES = [{at: 516, dur: 150}, {at: 552, dur: 150}, {at: 588, dur: 150}];
const Mark: React.FC<{f: number; x: number; at: number; label: string; red?: boolean}> = ({f, x, at, label, red}) => {
  if (f < at) return null;
  const n = ease(f, at, at + 14);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <circle cx={x} cy={TY} r={16 * n} fill={red ? RED : '#1a1a1a'} stroke={CREAM} strokeWidth={5} />
      </svg>
      <WipeText text={label} at={at + 6} frame={f} x={x - 200} y={TY + 40} w={400} size={84} align="center" />
    </>
  );
};
const L2: React.FC<{f: number}> = ({f}) => {
  const lx = lineX(f);
  const red = ease(f, 438, 454); // the 1922 node turns red when the ripple is about to start
  return (
    <Leave f={f} to={662}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="lrip"><rect x={0} y={300} width={1920} height={560} /></clipPath>
        </defs>
        {lx - TX0 > 1 && <line x1={TX0} y1={TY} x2={lx} y2={TY} stroke={CREAM} strokeWidth={5} opacity={0.9} />}
        <g clipPath="url(#lrip)">
          {RIPPLES.map((rg, i) => {
            if (f < rg.at) return null;
            const t = easeIO(f, rg.at, rg.at + rg.dur);
            if (t >= 0.995) return null;
            const r = 30 + 640 * t;
            const op = Math.pow(1 - t, 1.2) * 0.8 * Math.min(1, (f - rg.at) / 8);
            return <circle key={i} cx={X1922} cy={TY} r={r} fill="none" stroke={RED} strokeWidth={2 + 3 * (1 - t)} opacity={op} />;
          })}
        </g>
      </svg>
      <Mark f={f} x={X1917} at={R1917} label="1917" />
      <Mark f={f} x={X1922} at={R1922} label="1922" red={red > 0.5} />
      <WipeText text="THẾ GIỚI" at={588} frame={f} x={1180} y={TY - 62} w={600} size={112} align="center" color={RED} />
    </Leave>
  );
};

/* ---------- L3 (S51): flat cover #34 in the centre, then the date ---------- */
const CW = 380, CH = Math.round(380 * (1000 / 735)), CX0 = 960 - CW / 2, CY0 = 300; // cover 735 x 1000
const L3: React.FC<{f: number}> = ({f}) => {
  const p = easeIO(f, 690, 734);
  const DATE = '30.12.1922', DS = 104, DW = Math.ceil(TW(DATE, DS)) + 60;
  return (
    <Leave f={f} to={846} dur={12}>
      {p > 0.02 && (
        <div style={{position: 'absolute', left: CX0, top: CY0, width: CW, height: CH, opacity: Math.min(1, p * 2),
          translate: `0px ${(1 - p) * 60 + Math.sin(f / 42) * 4}px`, boxShadow: '0 0 70px rgba(0,0,0,0.65)'}}>
          <Img src={staticFile('photo/doc_cover_h.jpg')} style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH}} />
          <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.1)'}} />
        </div>
      )}
      <WipeText text={DATE} at={760} frame={f} x={1420 - DW / 2} y={CY0 + CH / 2 - 60} w={DW} size={DS} align="center" />
      <RiseIcon f={f} at={742} left={380 - 100} top={CY0 + CH / 2 - 100} size={200} name="shield" />
    </Leave>
  );
};

/* ---------- L4 (S52): credits, slow soft scroll ---------- */
const PER_COL = Math.ceil(CREDITS.length / 2), ROW = 78, COL_X = [130, 1010], COL_W = 800;
const VIEW_TOP = 290, VIEW_H = 590;
const SCROLL = PER_COL * ROW - VIEW_H + 20;
const Credits: React.FC<{f: number}> = ({f}) => {
  if (f < 858) return null;
  const o = ease(f, 862, 884);
  const y = -SCROLL * easeIO(f, 900, 1072);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.78)', opacity: ease(f, 846, 880)}} />
      <WipeText text="NGUỒN ẢNH" at={866} frame={f} x={560} y={120} w={800} size={72} align="center" bar />
      <div style={{position: 'absolute', left: 0, top: 232, width: 1920, textAlign: 'center', fontFamily: 'Be Vietnam Pro', fontWeight: 500, fontSize: 24,
        letterSpacing: 1, color: CREAM, opacity: 0.7 * ease(f, 880, 900)}}>Theo danh mục ảnh của dự án. "chưa xác minh" = danh mục chưa ghi rõ.</div>
      <div style={{position: 'absolute', left: 0, top: VIEW_TOP, width: 1920, height: VIEW_H, overflow: 'hidden',
        WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
        maskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, translate: `0px ${y}px`}}>
          {CREDITS.map((c, i) => {
            const col = i < PER_COL ? 0 : 1;
            const row = col === 0 ? i : i - PER_COL;
            return (
              <div key={c.n} style={{position: 'absolute', left: COL_X[col], top: 20 + row * ROW, width: COL_W}}>
                <div style={{fontFamily: 'Be Vietnam Pro', fontWeight: 600, fontSize: 28, color: CREAM, whiteSpace: 'nowrap', lineHeight: 1.25}}>
                  <span style={{color: RED, fontWeight: 700}}>{c.n === 'icon' ? '' : `#${c.n}  `}</span>{c.title} · {c.year}
                </div>
                <div style={{fontFamily: 'Be Vietnam Pro', fontWeight: 400, fontSize: 22, color: CREAM, opacity: 0.72, whiteSpace: 'nowrap', lineHeight: 1.3}}>
                  Tác giả: {c.who} · Giấy phép: {c.lic}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------- the real scene ---------- */
export const RealL: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <RealScene shots={SHOTS} frame={f}>
      <StripL f={f} at={10} to={846} />
      <L1 f={f} />
      <L2 f={f} />
      <L3 f={f} />
      {/* S49 */}
      <Cap text="TỰ NGUYỆN" f={f} at={12} until={86} />
      <Cap text="BÌNH ĐẲNG · ĐOÀN KẾT" f={f} at={98} until={160} color={RED} />
      <Cap text="ĐỊNH HƯỚNG LIÊN BANG" f={f} at={171} until={308} />
      {/* S50 */}
      <Cap text="MỘT BƯỚC NGOẶT" f={f} at={328} until={402} />
      <Cap text="NƯỚC NGA VÀ CỘNG HÒA" f={f} at={414} until={501} color={RED} />
      <Cap text="ẢNH HƯỞNG SÂU SẮC" f={f} at={513} until={574} />
      <Cap text="THẾ KỈ XX" f={f} at={586} until={664} color={RED} />
      {/* S51 (the caption leaves before S52 starts) */}
      <Cap text="LIÊN BANG XÔ VIẾT RA ĐỜI" f={f} at={682} until={728} />
      <Cap text="DẤU MỐC LỊCH SỬ" f={f} at={736} until={844} color={RED} />
      <Credits f={f} />
    </RealScene>
  );
};
