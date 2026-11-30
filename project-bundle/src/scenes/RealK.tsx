// REAL SCENE K (YouTube look + narrative layer) = generation units S46 to S48 as ONE continuous scene (1071 frames = 35.7 s).
// Plan: INSTRUCTIONS.md section 6 (real scene K) and section 0b item 31. Same rules as RealA to RealJ (items 9, 12, 13, 15, 20, 27, 30):
// short captions with a red bar, light story graphics on a feathered gradient, calm motion (no sparks, pings, glints, sweeps, embers).
// Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   K1 S46 the world is inspired   0-417   | schematic WORLD map (dark, no borders, no country lit). Node LIENXO at Moscow; thin red ripples spread (cues 10, 98, 218).
//                                            Flat cut-outs: #65 poster (1920s) from the left (cue 98), #49 painting (1926) from the right (cue 150). No frame border.
//   K2 S47 an important factor     417-621 | same map, no cut. More ripples go out from Moscow. Words THE KI XX at cue 580.
//   K3 S48 summary                 621-1071| #77 church, NEW crop (mood only). Date 30.12.1922, then three icons: link (DOAN KET), gear (HOP TAC), shield (BAO VE).
// Layout: caption y 70 size 80 on the map, y 170 size 96 on the photo | graphics y 250-850 | subtitle zone y >= 860 stays empty (only the map note sits low, as in G and J).
// Every graphic uses the absolute frame `f`. A line is drawn only when it is longer than 1 px (no dots); icons reveal bottom to top (RiseIcon).
// Limits (plan): the map says it is a schematic; no country is lit and no country or person is named that the script does not name (the node is
// labelled with the script word LIEN XO); #03 and #43 are not used (older than the USSR); S48 is a summary with no new fact.
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, IconLabel} from '../realparts';
import {WORLD_LAND, WORLD_GRAT, WORLD_MOSCOW} from '../worldmap';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 1071 frames.
// `CUTS_K` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['K'] in gen_cues.py.
const K_OLD = 1071;
const CUTS_K: ReadonlyArray<readonly [number, number]> = [[413, 6], [623, 6], [1052, 6]];
export const REAL_K_FRAMES = K_OLD - cutLen(CUTS_K); // 1053

const SHOTS: BgShot[] = [
  {src: 'village_k', from: 0, dim: 0.58},
];

// estimated width of an Oswald 700 caps text with letterSpacing 5 (same estimate as RealE to RealJ)
const TW = (text: string, size: number) => Array.from(text).length * (size * 0.47 + 5);

// everything inside fades out softly from frame `to` (so the next beat can arrive); gone after to + dur
const Leave: React.FC<{f: number; to: number; dur?: number; children: React.ReactNode}> = ({f, to, dur = 14, children}) => {
  if (f >= to + dur) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - easeIO(f, to, to + dur)}}>{children}</div>;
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

/* ---------- K1 + K2 (S46, S47): schematic world map, ripples from Moscow ---------- */
const [MX, MY] = WORLD_MOSCOW;
const MAP_OUT = 604; // the map is gone (604 + 22 = 626) before the S48 date caption (631): no map word on the photo (stills check 640)
// every ripple: starts at `at`, grows slowly from r 40 to R and fades. Thin red line only (no fill).
const RINGS = [
  {at: 22, dur: 176}, {at: 70, dur: 176},     // S46 "cổ vũ mạnh mẽ" (cue 10)
  {at: 226, dur: 176}, {at: 262, dur: 176},   // S46 "tại nhiều quốc gia" (cue 218)
  {at: 430, dur: 150}, {at: 472, dur: 150}, {at: 522, dur: 150}, {at: 566, dur: 150}, // S47 ripples go out from Moscow
];
const RING_R = 940;
const MapLayer: React.FC<{f: number}> = ({f}) => {
  if (f >= MAP_OUT + 22) return null;
  const o = 1 - easeIO(f, MAP_OUT, MAP_OUT + 22);
  const node = ease(f, 18, 34);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(6,6,6,0.96)'}} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="kmap"><rect x={0} y={178} width={1920} height={682} /></clipPath>
        </defs>
        <g clipPath="url(#kmap)">
          <path d={WORLD_GRAT} fill="none" stroke="#3a3a3a" strokeWidth={1} opacity={0.45} />
        </g>
        <path d={WORLD_LAND} fill="#171717" stroke="#3b3b3b" strokeWidth={1.2} strokeLinejoin="round" />
        <g clipPath="url(#kmap)">
          {RINGS.map((rg, i) => {
            if (f < rg.at) return null;
            const t = easeIO(f, rg.at, rg.at + rg.dur);
            if (t >= 0.995) return null;
            const r = 40 + (RING_R - 40) * t;
            const op = Math.pow(1 - t, 1.2) * 0.8 * Math.min(1, (f - rg.at) / 8);
            return <circle key={i} cx={MX} cy={MY} r={r} fill="none" stroke={RED} strokeWidth={2 + 3 * (1 - t)} opacity={op} />;
          })}
        </g>
        {node > 0.05 && <circle cx={MX} cy={MY} r={12 * node} fill={RED} stroke={CREAM} strokeWidth={3} />}
        <text x={160} y={950} fill={CREAM} opacity={0.7 * ease(f, 30, 54)} fontFamily="Be Vietnam Pro" fontWeight={500} fontSize={26} letterSpacing={2}>MINH HỌA · BẢN ĐỒ SƠ LƯỢC</text>
      </svg>
      <WipeText text="LIÊN XÔ" at={18} frame={f} x={MX - 180} y={MY + 22} w={360} size={40} align="center" />
      <WipeText text="THẾ KỈ XX" at={585} frame={f} x={210} y={640} w={1500} size={150} align="center" />
    </div>
  );
};

/* ---------- K1 (S46): two flat cut-outs, no frame border ---------- */
// #65 poster (illustration crop) from the left, #49 painting (upper crop) from the right. Each leaves at `to` while the S47 map goes on.
const Cut: React.FC<{f: number; at: number; to: number; src: string; left: number; top: number; w: number; h: number; dir: 1 | -1}> = ({f, at, to, src, left, top, w, h, dir}) => {
  if (f < at || f >= to + 18) return null;
  const p = easeIO(f, at, at + 40);
  const lv = easeIO(f, to, to + 18);
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, opacity: Math.min(1, p * 2) * (1 - lv),
      translate: `${-dir * ((1 - p) * 420 + lv * 60)}px ${Math.sin((f - at) / 40) * 4}px`, boxShadow: '0 0 70px rgba(0,0,0,0.7)'}}>
      <Img src={staticFile(`photo/${src}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.12)'}} />
    </div>
  );
};
const C1 = {left: 190, top: 250, w: 480, h: Math.round(480 * (834 / 900))};   // #65 crop 900 x 834
const C2 = {left: 1250, top: 250, w: 480, h: Math.round(480 * (938 / 1000))}; // #49 crop 1000 x 938
const K1: React.FC<{f: number}> = ({f}) => (
  <>
    <Cut f={f} at={104} to={396} src="post65_k" dir={1} {...C1} />
    <Cut f={f} at={160} to={396} src="vogeler49_k" dir={-1} {...C2} />
    <WipeText text="CÁCH MẠNG" at={118} until={396} frame={f} x={C1.left - 20} y={C1.top + C1.h + 22} w={C1.w + 40} size={46} align="center" />
    <WipeText text="ĐẤU TRANH" at={176} until={396} frame={f} x={C2.left - 20} y={C2.top + C2.h + 22} w={C2.w + 40} size={46} align="center" />
  </>
);

/* ---------- K3 (S48): date, then three icons that join ---------- */
const StripK: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 610, opacity: ease(f, at, at + 24),
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.62) 36%, rgba(0,0,0,0.68) 100%)'}} />
);
const DATE = '30.12.1922', DS = 200, DW = Math.ceil(TW(DATE, DS)) + 80;
const SUB = 'LIÊN BANG CỘNG HÒA XÃ HỘI CHỦ NGHĨA XÔ VIẾT', SS = 44, SW = Math.ceil(TW(SUB, SS)) + 80;
const K3Date: React.FC<{f: number}> = ({f}) => {
  const bar = easeIO(f, 684, 722);
  return (
    <Leave f={f} to={862}>
      <WipeText text={DATE} at={660} frame={f} x={960 - DW / 2} y={500} w={DW} size={DS} align="center" />
      {bar > 0.02 && <div style={{position: 'absolute', left: 960 - (DW - 80) / 2 * bar, top: 740, width: (DW - 80) * bar, height: 8, background: RED}} />}
      <WipeText text={SUB} at={706} frame={f} x={960 - SW / 2} y={776} w={SW} size={SS} align="center" />
    </Leave>
  );
};
const IC_TOP = 500, IC_SIZE = 170, IC_CX = [560, 960, 1360];
const K3Icons: React.FC<{f: number}> = ({f}) => (
  <>
    <IconLabel f={f} at={884} cx={IC_CX[0]} top={IC_TOP} size={IC_SIZE} name="link" label="ĐOÀN KẾT" lw={520} />
    <IconLabel f={f} at={918} cx={IC_CX[1]} top={IC_TOP} size={IC_SIZE} name="gear" label="HỢP TÁC" lw={520} />
    <IconLabel f={f} at={956} cx={IC_CX[2]} top={IC_TOP} size={IC_SIZE} name="shield" label="BẢO VỆ" lw={520} />
    {[0, 1].map((i) => (
      <Seg key={i} f={f} x1={IC_CX[i] + IC_SIZE / 2 + 16} y1={IC_TOP + IC_SIZE / 2} x2={IC_CX[i + 1] - IC_SIZE / 2 - 16} y2={IC_TOP + IC_SIZE / 2}
        from={1000 + i * 12} to={1040 + i * 12} color={RED} w={8} />
    ))}
  </>
);

/* ---------- the real scene ---------- */
export const RealK: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_K);
  return (
    <RealScene shots={SHOTS} frame={f} total={K_OLD}>
      <StripK f={f} at={640} />
      <K3Date f={f} />
      <K3Icons f={f} />
      <MapLayer f={f} />
      <K1 f={f} />
      {/* S46 (map: captions at the top, like scene G and J) */}
      <Cap text="CỔ VŨ MẠNH MẼ" f={f} at={12} until={86} y={70} size={80} />
      <Cap text="GIẢI PHÓNG DÂN TỘC" f={f} at={98} until={288} y={70} size={80} color={RED} />
      <Cap text="GIÀNH ĐỘC LẬP" f={f} at={300} until={415} y={70} size={80} />
      {/* S47 */}
      <Cap text="NHÂN TỐ QUAN TRỌNG" f={f} at={427} until={512} y={70} size={80} />
      <Cap text="CHÍNH TRỊ QUỐC TẾ" f={f} at={524} until={619} y={70} size={80} color={RED} />
      {/* S48 */}
      <Cap text="30.12.1922" f={f} at={631} until={776} />
      <Cap text="ĐIỀU KIỆN LỊCH SỬ" f={f} at={788} until={864} color={RED} />
      <Cap text="ĐOÀN KẾT · HỢP TÁC" f={f} at={876} until={936} />
      <Cap text="BẢO VỆ THÀNH QUẢ" f={f} at={948} color={RED} />
    </RealScene>
  );
};
