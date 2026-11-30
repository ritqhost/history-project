// REAL SCENE I (YouTube look + narrative layer) = generation units S38 to S41 as ONE continuous scene (1131 frames = 37.7 s).
// Plan: INSTRUCTIONS.md section 6 (real scene I) and section 0b item 29. Same rules as RealA to RealH (items 9, 12, 13, 15, 20, 27, 28):
// full-screen real image, short captions with a red bar, light story graphics on a feathered gradient, calm motion
// (no sparks, pings, glints, sweeps, embers). Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   I1 S38+S39 four republics   0-531    | #56 left crop (mood only) + flat page #37 (signature block, 4 columns). A column is lit on its cue
//                                          and a list row arrives with it. Order of the cues: Nga (col 1), Ukraina (col 2), Belarus (col 4), Ngoai Kavkaz (col 3).
//                                          The page order is РСФСР, УССР, ЗСФСР, БССР, so the columns are NOT lit from left to right.
//   I2 S40 the union is born    531-831  | same photo + flat cover pieces #34 (emblem, title) + date 30.12.1922 + LIÊN XÔ (large, red)
//   I3 S41 constitution 1924    831-1131 | #57 new crop (mood only) + date 31.1.1924 + book icon, line, shield LIÊN BANG
// Layout: caption y 170 | graphics y 310-850 | subtitle zone y >= 860 stays empty.
// Every graphic uses the absolute frame `f`. A line or bar is drawn only when it is longer than 1 px (no dots); icons reveal bottom to top (RiseIcon).
// Limits (plan): the cover emblem is NOT called "the 1922 emblem"; no 1924 constitution image exists, so no 1922 document is shown as the Constitution
// (S41 shows only a book icon); the highlight of a column starts with its subtitle cue.
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, IconLabel} from '../realparts';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 1131 frames.
// `CUTS_I` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['I'] in gen_cues.py.
const I_OLD = 1131;
const CUTS_I: ReadonlyArray<readonly [number, number]> = [[283, 6], [515, 6], [818, 6], [1112, 6]];
export const REAL_I_FRAMES = I_OLD - cutLen(CUTS_I); // 1107

const SHOTS: BgShot[] = [
  {src: 'moscow_i', from: 0, dim: 0.64},
  {src: 'kremlin_i', from: 861, fade: 36, dim: 0.62, dir: -1},
];

// estimated width of an Oswald 700 caps text with letterSpacing 5 (same estimate as RealE to RealH)
const TW = (text: string, size: number) => Array.from(text).length * (size * 0.47 + 5);

// everything inside fades out softly from frame `to` (so the next beat can arrive); gone after to + dur
const Leave: React.FC<{f: number; to: number; dur?: number; children: React.ReactNode}> = ({f, to, dur = 14, children}) => {
  if (f >= to + dur) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - easeIO(f, to, to + dur)}}>{children}</div>;
};

// feathered dark gradient (same ramp as `Strip` in realparts.tsx) that runs to the bottom of the frame, so there is no hard edge at y = 890
const StripI: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 610, opacity: ease(f, at, at + 24),
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.62) 36%, rgba(0,0,0,0.66) 100%)'}} />
);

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

/* ---------- I1 (S38 + S39): the signature page, four columns lit in the order of the script ---------- */
const PG_L = 300, PG_T = 310, PG_H = 540, PG_W = Math.round((980 / 1067) * PG_H); // 496 x 540 (baked crop 980 x 1067)
const K = PG_W / 735; // crop px (735 wide, source page x 30-765) -> screen px
// columns in crop px, page order: 0 РСФСР, 1 УССР, 2 ЗСФСР, 3 БССР (source x 35-237, 237-382, 382-527, 527-750, minus the crop offset 30)
const COLS: [number, number][] = [[5, 207], [207, 352], [352, 497], [497, 720]];
// the four rows, in the order the script says them: Nga, Ukraina, Belarus, Ngoai Kavkaz
const ROWS = [
  {name: 'NGA', col: 0, at: 92},
  {name: 'UKRAINA', col: 1, at: 183},
  {name: 'BÊ-LA-RÚT', col: 3, at: 301}, // БССР = column 4 on the page
  {name: 'NGOẠI KAVKAZ', col: 2, at: 396}, // ЗСФСР = column 3 on the page
];
const ROW_Y = [340, 465, 590, 715];
const ALL_LIT = 470; // all four stay lit from here

const Column: React.FC<{f: number; k: number}> = ({f, k}) => {
  const r = ROWS[k];
  const a = ease(f, r.at, r.at + 18);
  if (a < 0.02) return null;
  const b = k < 3 ? ease(f, ROWS[k + 1].at, ROWS[k + 1].at + 18) : 0; // the next column takes over, this one stays softly lit
  const fin = ease(f, ALL_LIT, ALL_LIT + 30);
  const base = 0.5 * (1 - 0.5 * b);
  const level = a * (base + (0.42 - base) * fin);
  const [x0, x1] = COLS[r.col];
  return (
    <>
      <div style={{position: 'absolute', left: x0 * K, top: 8, width: (x1 - x0) * K, height: PG_H - 8, background: `rgba(212,21,29,${level})`}} />
      <div style={{position: 'absolute', left: x0 * K, top: 4, width: (x1 - x0) * K * a, height: 5, background: CREAM, opacity: 0.9}} />
    </>
  );
};

const I1: React.FC<{f: number}> = ({f}) => {
  const p = easeIO(f, 20, 62);
  const bar = easeIO(f, ALL_LIT + 4, ALL_LIT + 40);
  return (
    <Leave f={f} to={520}>
      {p > 0.02 && (
        <div style={{position: 'absolute', left: PG_L, top: PG_T, width: PG_W, height: PG_H, opacity: Math.min(1, p * 2),
          translate: `${(1 - p) * -140}px ${Math.sin(f / 46) * 3}px`, boxShadow: '0 0 70px rgba(0,0,0,0.65)'}}>
          <Img src={staticFile('photo/sig_page_i.jpg')} style={{position: 'absolute', left: 0, top: 0, width: PG_W, height: PG_H}} />
          {[0, 1, 2, 3].map((k) => <Column key={k} f={f} k={k} />)}
        </div>
      )}
      {ROWS.map((r, k) => {
        const o = ease(f, r.at, r.at + 20);
        if (o <= 0.02) return null;
        return (
          <React.Fragment key={r.name}>
            <div style={{position: 'absolute', left: 890, top: ROW_Y[k], width: 90, fontFamily: 'Oswald', fontWeight: 700, fontSize: 96, lineHeight: 1.1, color: RED,
              opacity: o, translate: `0px ${(1 - o) * 30}px`}}>{k + 1}</div>
            <WipeText text={r.name} at={r.at + 6} frame={f} x={990} y={ROW_Y[k]} w={760} size={84} align="left" />
          </React.Fragment>
        );
      })}
      {bar * 460 > 1 && <div style={{position: 'absolute', left: 850, top: 345, width: 6, height: 460 * bar, background: RED}} />}
    </Leave>
  );
};

/* ---------- I2 (S40): 30.12.1922, the union is born, LIÊN XÔ ---------- */
const E_W = 380, E_H = Math.round((620 / 900) * E_W); // cover emblem crop 900 x 620
const T_W = 520, T_H = Math.round((507 / 1100) * T_W); // cover title crop 1100 x 507
const Piece: React.FC<{f: number; src: string; left: number; top: number; w: number; h: number; at: number}> = ({f, src, left, top, w, h, at}) => {
  const p = easeIO(f, at, at + 40);
  if (p < 0.02) return null;
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, opacity: Math.min(1, p * 2), translate: `${(1 - p) * -140}px ${Math.sin(f / 46) * 3}px`,
      boxShadow: '0 0 70px rgba(0,0,0,0.65)'}}>
      <Img src={staticFile(`photo/${src}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
    </div>
  );
};
const I2: React.FC<{f: number}> = ({f}) => {
  const CX = 1350;
  const D = '30.12.1922', DS = 104, dw = TW(D, DS);
  const L1 = 'LIÊN BANG CỘNG HÒA XÃ HỘI', L2 = 'CHỦ NGHĨA XÔ VIẾT', LS = 44;
  const U = 'LIÊN XÔ', US = 240, uw = TW(U, US);
  return (
    <Leave f={f} to={822}>
      <Piece f={f} src="cover_emblem_i" left={270} top={310} w={E_W} h={E_H} at={545} />
      <Piece f={f} src="cover_title_i" left={200} top={600} w={T_W} h={T_H} at={562} />
      <WipeText text={D} at={548} frame={f} x={CX - dw / 2 - 40} y={320} w={Math.ceil(dw) + 80} size={DS} align="center" />
      <WipeText text={L1} at={678} frame={f} x={CX - TW(L1, LS) / 2 - 40} y={450} w={Math.ceil(TW(L1, LS)) + 80} size={LS} align="center" />
      <WipeText text={L2} at={690} frame={f} x={CX - TW(L2, LS) / 2 - 40} y={502} w={Math.ceil(TW(L2, LS)) + 80} size={LS} align="center" />
      <WipeText text={U} at={772} frame={f} x={CX - uw / 2 - 40} y={575} w={Math.ceil(uw) + 80} size={US} align="center" color={RED} />
    </Leave>
  );
};

/* ---------- I3 (S41): 31.1.1924, the first Constitution (book icon only, no document image) ---------- */
const I3: React.FC<{f: number}> = ({f}) => {
  const D = '31.1.1924', DS = 230, dw = TW(D, DS);
  return (
    <>
      <WipeText text={D} at={848} frame={f} x={960 - dw / 2 - 40} y={315} w={Math.ceil(dw) + 80} size={DS} align="center" />
      <IconLabel f={f} at={905} cx={655} top={585} size={190} name="book" label="HIẾN PHÁP" lw={500} />
      <Arrow f={f} x1={790} y1={680} x2={1070} y2={680} from={992} to={1016} />
      <IconLabel f={f} at={1012} cx={1185} top={585} size={190} name="shield" label="LIÊN BANG" lw={500} />
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealI: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_I);
  return (
    <RealScene shots={SHOTS} frame={f} total={I_OLD}>
      <StripI f={f} at={4} />
      <I1 f={f} />
      <I2 f={f} />
      <I3 f={f} />
      {/* S38 */}
      <Cap text="BỐN NƯỚC CỘNG HÒA" f={f} at={12} until={80} />
      <Cap text="1. NGA" f={f} at={92} until={171} color={RED} />
      <Cap text="2. UKRAINA" f={f} at={183} until={289} color={RED} />
      {/* S39 */}
      <Cap text="3. BÊ-LA-RÚT" f={f} at={301} until={384} color={RED} />
      <Cap text="4. NGOẠI KAVKAZ" f={f} at={396} until={529} color={RED} />
      {/* S40 */}
      <Cap text="SỰ RA ĐỜI CHÍNH THỨC" f={f} at={541} until={756} />
      <Cap text="LIÊN XÔ" f={f} at={768} until={829} color={RED} />
      {/* S41 */}
      <Cap text="31.1.1924" f={f} at={841} until={886} />
      <Cap text="HIẾN PHÁP ĐẦU TIÊN" f={f} at={898} until={977} color={RED} />
      <Cap text="HOÀN THIỆN PHÁP LÝ" f={f} at={989} />
    </RealScene>
  );
};
