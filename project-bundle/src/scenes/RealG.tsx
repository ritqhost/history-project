// REAL SCENE G (YouTube look + narrative layer) = generation units S29 to S32 as ONE continuous scene (972 frames = 32.4 s).
// Plan: INSTRUCTIONS.md section 6 (real scene G) and section 0b item 27. Same rules as RealA to RealF (items 9, 12, 13, 15, 20, 26):
// full-screen real image, short captions with a red bar, light story graphics on a feathered gradient, calm motion
// (no sparks, pings, glints, sweeps, embers). Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   G1 S29 Lenin's idea laid the base                 0-303   | #77 village crop (mood only) + flat Lenin portrait #06 + 3 bars = base, label on top
//   G2 S30 the process has important marks            303-477 | #57 left crop (mood only) + ONE timeline that draws on: 4 marks
//   G3 S31 after October 1917 Soviet power            477-669 | #08 new crop (mood only) + same timeline, node 1917 turns red
//   G4 S32 Soviet republics appear one after another  669-972 | dark map, outline DRAW-ON (scene B used a plain fill), light in order
// Layout: caption y 170 (map: y 70) | graphics y 300-840 | subtitle zone y >= 860 stays empty.
// Every graphic uses the absolute frame `f`. A line or bar is drawn only when it is longer than 1 px (no dots).
// Limits (plan): principles only, no quote from Lenin; the timeline has ONLY the four marks; no dates on the map;
// the map is schematic (approximate 1922 shape, INSTRUCTIONS item 24); Transcaucasia is lit LAST and is not presented as a 1917-1919 state.
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, Strip} from '../realparts';
import {MAP} from '../mapdata';
import {LABELS} from '../maplabels';
import {CLIPS} from '../map1922';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 972 frames.
// `CUTS_G` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['G'] in gen_cues.py.
const G_OLD = 972;
const CUTS_G: ReadonlyArray<readonly [number, number]> = [[287, 6], [470, 6], [653, 6], [944, 6]];
export const REAL_G_FRAMES = G_OLD - cutLen(CUTS_G); // 948

const SHOTS: BgShot[] = [
  {src: 'village_g', from: 0, dim: 0.55},
  {src: 'kremlin_g', from: 333, fade: 36, dim: 0.52},
  {src: 'women_g', from: 513, fade: 36, dim: 0.5, dir: -1},
];

// estimated width of an Oswald 700 caps text with letterSpacing 5 (same estimate as RealE and RealF)
const TW = (text: string, size: number) => Array.from(text).length * (size * 0.47 + 5);

// everything inside fades out softly from frame `to` (so the next beat can arrive); gone after to + dur
const Leave: React.FC<{f: number; to: number; dur?: number; children: React.ReactNode}> = ({f, to, dur = 14, children}) => {
  if (f >= to + dur) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - easeIO(f, to, to + dur)}}>{children}</div>;
};

/* ---------- G1 (S29): three bars build a base from the bottom, the label stands on them, Lenin portrait on the right ---------- */
const SLABS = [
  {t: 'ĐOÀN KẾT', y: 480, w: 600, at: 150},
  {t: 'BÌNH ĐẲNG', y: 594, w: 760, at: 120},
  {t: 'TỰ NGUYỆN', y: 708, w: 920, at: 92},
];
const SLAB_H = 100, BASE_CX = 700;
const Slab: React.FC<{f: number; t: string; y: number; w: number; at: number}> = ({f, t, y, w, at}) => {
  const p = easeIO(f, at, at + 26);
  if (p < 0.03) return null;
  return (
    <div style={{position: 'absolute', left: BASE_CX - w / 2, top: y, width: w, height: SLAB_H, opacity: Math.min(1, p * 2),
      clipPath: `inset(${(1 - p) * 100}% 0 0 0)`, translate: `0px ${(1 - p) * 18}px`}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(212,21,29,0.30)', border: `4px solid ${CREAM}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Oswald', fontWeight: 700,
        fontSize: 56, letterSpacing: 5, color: CREAM, whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  );
};
const PW = 356, PH = 540, PX0 = 1390, PY0 = 300;
const G1: React.FC<{f: number}> = ({f}) => {
  const p = easeIO(f, 20, 62);
  const L = 'LIÊN BANG XÔ VIẾT', LS = 84, tw = TW(L, LS);
  return (
    <Leave f={f} to={292}>
      {p > 0.02 && (
        <div style={{position: 'absolute', left: PX0, top: PY0, width: PW, height: PH, opacity: Math.min(1, p * 2),
          translate: `${(1 - p) * 90}px ${Math.sin(f / 42) * 4}px`, boxShadow: '0 0 70px rgba(0,0,0,0.65)'}}>
          <Img src={staticFile('photo/lenin_1920.jpg')} style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH}} />
          <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.12)'}} />
        </div>
      )}
      {SLABS.map((s) => <Slab key={s.t} f={f} {...s} />)}
      <WipeText text={L} at={186} frame={f} x={BASE_CX - tw / 2 - 40} y={352} w={Math.ceil(tw) + 80} size={LS} align="center" />
    </Leave>
  );
};

/* ---------- G2 + G3 (S30, S31): ONE timeline with four marks. It draws on; nodes show only after the line reaches them. 1917 turns red in S31 ---------- */
const TL_Y = 640, TL_X0 = 300, TL_X3 = 1620, TL_A = 332, TL_B = 454;
const MARKS = ['1917', '1919-1922', '30.12.1922', '31.1.1924'];
const MX = [0, 1, 2, 3].map((k) => TL_X0 + ((TL_X3 - TL_X0) * k) / 3);
const lineX = (f: number) => TL_X0 + (TL_X3 - TL_X0) * easeIO(f, TL_A, TL_B);
// the frame at which the line has passed a node (so the node never shows before its line)
const REACH = MX.map((x) => {
  const need = Math.min(x + 14, TL_X3);
  for (let t = TL_A; t <= TL_B + 2; t++) if (lineX(t) >= need) return t;
  return TL_B;
});
const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
const C_CREAM = [241, 230, 207], C_RED = [212, 21, 29];

const Timeline: React.FC<{f: number}> = ({f}) => {
  const lx = lineX(f);
  const red = ease(f, 490, 506);                       // node 1917 turns red (S31 cue 487)
  return (
    <Leave f={f} to={655}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {lx - TL_X0 > 1 && <line x1={TL_X0} y1={TL_Y} x2={lx} y2={TL_Y} stroke={CREAM} strokeWidth={5} />}
        {MX.map((x, k) => {
          const s = ease(f, REACH[k], REACH[k] + 14);
          if (s < 0.05) return null;
          const first = k === 0;
          const r = (first ? 14 + 8 * red : 14) * s;
          return <circle key={k} cx={x} cy={TL_Y} r={r} fill={first ? mix(C_CREAM, C_RED, red) : CREAM} stroke={first ? CREAM : 'none'} strokeWidth={first ? 4 * red : 0} />;
        })}
      </svg>
      {MARKS.map((m, k) => {
        const p = ease(f, REACH[k] + 4, REACH[k] + 26);
        if (p <= 0) return null;
        return (
          <div key={m} style={{position: 'absolute', left: MX[k] - 260, top: TL_Y + 38, width: 520, textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700,
            fontSize: 58, letterSpacing: 5, whiteSpace: 'nowrap', opacity: p, translate: `0px ${(1 - p) * 24}px`,
            color: k === 0 ? mix(C_CREAM, C_RED, red) : CREAM}}>{m}</div>
        );
      })}
    </Leave>
  );
};

/* ---------- G4 (S32): dark map. Outlines DRAW ON, then the area fills. Order: Nga, Ukraina, Bê-la-rút, Ngoại Kavkaz ---------- */
const MAP_AT = 669;
type Part = {name: string; clip?: keyof typeof CLIPS};
const LIT: {parts: Part[]; at: number; vi: string; anchor: number[]; size: number}[] = [
  {parts: [{name: 'Russia', clip: 'rus'}, {name: 'Ukraine', clip: 'crimea'}, {name: 'Kazakhstan'}, {name: 'Uzbekistan'}, {name: 'Turkmenistan'}, {name: 'Kyrgyzstan'}, {name: 'Tajikistan'}],
    at: 712, vi: 'NGA', anchor: LABELS.Russia, size: 78},
  {parts: [{name: 'Ukraine', clip: 'ukr'}], at: 828, vi: 'UKRAINA', anchor: LABELS.Ukraine, size: 40},
  {parts: [{name: 'Belarus', clip: 'blr'}], at: 878, vi: 'BÊ-LA-RÚT', anchor: LABELS.Belarus, size: 40},
  {parts: [{name: 'Georgia'}, {name: 'Armenia'}, {name: 'Azerbaijan'}], at: 926, vi: 'NGOẠI KAVKAZ', anchor: LABELS.Caucasus, size: 40},
];
const MapLayer: React.FC<{f: number}> = ({f}) => {
  if (f < MAP_AT) return null;
  const rise = ease(f, MAP_AT, MAP_AT + 40, (t) => t * t * (3 - 2 * t));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: rise}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(6,6,6,0.94)'}} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          {Object.entries(CLIPS).map(([id, pts]) => (
            <clipPath key={id} id={`g1922-${id}`}><polygon points={pts} /></clipPath>
          ))}
        </defs>
        {Object.entries(MAP).map(([name, v]) => (
          <path key={name} d={v.d} fill="#161616" stroke="#3b3b3b" strokeWidth={1.2} />
        ))}
        {LIT.map((g, gi) => {
          const draw = easeIO(f, g.at, g.at + 40);     // outline draws on
          const fill = ease(f, g.at + 28, g.at + 56);  // then the area fills
          if (draw < 0.01) return null;
          return g.parts.map((pt, i) => (
            <g key={`${gi}-${i}`} clipPath={pt.clip ? `url(#g1922-${pt.clip})` : undefined}>
              <path d={MAP[pt.name].d} fill={RED} fillOpacity={0.85 * fill} stroke="none" />
              <path d={MAP[pt.name].d} fill="none" stroke={CREAM} strokeWidth={3} strokeLinecap="butt" strokeLinejoin="round"
                pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
            </g>
          ));
        })}
        {LIT.map((g, i) => {
          const p = ease(f, g.at + 26, g.at + 46);
          if (p <= 0) return null;
          return (
            <text key={i} x={g.anchor[0]} y={g.anchor[1] + 14 + (1 - p) * 14} textAnchor="middle" opacity={p} fill={CREAM} fontFamily="Oswald" fontWeight={700}
              fontSize={g.size} letterSpacing={5} stroke="#000" strokeWidth={8} paintOrder="stroke">{g.vi}</text>
          );
        })}
        <text x={160} y={760} fill={CREAM} opacity={0.7 * ease(f, MAP_AT + 34, MAP_AT + 58)} fontFamily="Be Vietnam Pro" fontWeight={500} fontSize={26} letterSpacing={2}>MINH HỌA · BIÊN GIỚI GẦN ĐÚNG</text>
      </svg>
    </div>
  );
};

/* ---------- the real scene ---------- */
export const RealG: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_G);
  return (
    <RealScene shots={SHOTS} frame={f} total={G_OLD}>
      <Strip f={f} at={4} />
      <G1 f={f} />
      <Timeline f={f} />
      <MapLayer f={f} />
      {/* S29 */}
      <Cap text="TƯ TƯỞNG CỦA LÊ-NIN" f={f} at={12} until={163} />
      <Cap text="NỀN TẢNG QUAN TRỌNG" f={f} at={175} until={301} color={RED} />
      {/* S30 */}
      <Cap text="QUÁ TRÌNH THÀNH LẬP" f={f} at={313} until={372} />
      <Cap text="NHỮNG MỐC QUAN TRỌNG" f={f} at={384} until={475} />
      {/* S31 */}
      <Cap text="CÁCH MẠNG THÁNG MƯỜI 1917" f={f} at={487} until={567} />
      <Cap text="CHÍNH QUYỀN XÔ VIẾT" f={f} at={579} until={667} color={RED} />
      {/* S32 (map: captions at the top, like scene B) */}
      <Cap text="PHONG TRÀO CÁCH MẠNG" f={f} at={679} until={809} y={70} size={80} />
      <Cap text="CÁC NƯỚC CỘNG HÒA RA ĐỜI" f={f} at={821} y={70} size={80} />
    </RealScene>
  );
};
