// REAL SCENE F (YouTube look + narrative layer) = generation units S25 to S28 as ONE continuous scene (1260 frames = 42.0 s).
// Plan: INSTRUCTIONS.md section 6 (real scene F) and section 0b item 26. Same rules as RealA to RealE (items 9, 12, 13, 15, 20):
// full-screen real image, short captions with a red bar, light story graphics on a feathered gradient, calm motion
// (no sparks, pings, glints, sweeps, embers). Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   F1 S25 equality, unified state, respect for equality      0-360    | #72 peasant family (mood only) + big scales
//   F2 S26 the Tsar comparison (split screen)                 360-774  | left: #13 portrait (mood only, no name) | right: treaty page #36 (dim) + 3 equal circles
//   F3 S27 the Soviets: workers, peasants, soldiers           774-1020 | #03 poster 1921, lower crop (marchers)
//   F4 S28 the government model under the 1922 treaty         1020-1260| #36 treaty articles page (dim 0.75) + diagram
// STORY LANGUAGE: icon = a principle or a group of people. One thin red line in S26 runs from the left side (Tsar) to the
// right side (1922 treaty) so the comparison reads as one flow (owner accepted this idea, item 26).
// Layout: caption y 170 | graphics y 330-850 | subtitle zone y >= 860 stays empty.
// Every graphic uses the absolute frame `f`. A line or bar is drawn only when it is longer than 1 px (no dots);
// icons reveal bottom to top (RiseIcon).
// Limits (plan): "progressive" is the script's judgement; no claim that equality was complete in practice; no "no parliament"
// (a Duma existed from 1906); no claim about how free the Soviet elections were; write HỘI ĐỒNG DÂN ỦY (not "Hội đồng Bộ trưởng Dân ủy").
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, Strip, IconLabel, RiseIcon} from '../realparts';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 1260 frames.
// `CUTS_F` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['F'] in gen_cues.py.
const F_OLD = 1260;
const CUTS_F: ReadonlyArray<readonly [number, number]> = [[343, 6], [758, 6], [1006, 6], [1241, 6]];
export const REAL_F_FRAMES = F_OLD - cutLen(CUTS_F); // 1236

const SHOTS: BgShot[] = [
  {src: 'peasant_f', from: 0, dim: 0.58},
  {src: 'treaty_f', from: 390, fade: 36, dim: 0.82},
  {src: 'poster_may_low', from: 804, fade: 36, dim: 0.62},
  {src: 'treaty_f', from: 1050, fade: 36, dim: 0.75},
];

// estimated width of an Oswald 700 caps text with letterSpacing 5 (same estimate as RealE, checked on stills there)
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

/* ---------- F1 (S25): big scales. The beam tilts, then settles level. Left pan THỐNG NHẤT, right pan BÌNH ĐẲNG ---------- */
const PX = 960, PY = 430, ARM = 330, DROP = 190, PANW = 130;
const Scales: React.FC<{f: number}> = ({f}) => {
  const at = 36;
  if (f < at) return null;
  const o = ease(f, at, at + 20);
  const p = easeIO(f, at + 4, at + 44);
  // beam angle in degrees (+ = right side down): starts tilted, damped swing, exactly level after frame 190
  const a0 = f < 60 ? 11 : 11 * Math.exp(-(f - 60) / 30) * Math.cos((f - 60) / 12);
  const a = a0 * (1 - ease(f, 150, 190, (t) => t));
  const r = (a * Math.PI) / 180;
  const lx = PX - ARM * Math.cos(r), ly = PY - ARM * Math.sin(r);
  const rx = PX + ARM * Math.cos(r), ry = PY + ARM * Math.sin(r);
  const pan = (ex: number, ey: number) => {
    const yb = ey + DROP;
    return (
      <>
        <line x1={ex} y1={ey} x2={ex - PANW} y2={yb} stroke={CREAM} strokeWidth={4} />
        <line x1={ex} y1={ey} x2={ex + PANW} y2={yb} stroke={CREAM} strokeWidth={4} />
        <path d={`M${ex - PANW - 10} ${yb} H${ex + PANW + 10} Q${ex} ${yb + 78} ${ex - PANW - 10} ${yb} Z`} fill="rgba(212,21,29,0.28)" stroke={CREAM} strokeWidth={5} strokeLinejoin="round" />
      </>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, translate: `0px ${Math.sin((f - at) / 34) * 3 + (1 - p) * 26}px`,
      clipPath: `inset(${380 + (1 - p) * 470}px -20px 0 -20px)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} fill="none">
        <line x1={PX} y1={PY} x2={PX} y2={800} stroke={CREAM} strokeWidth={8} />
        <line x1={PX - 120} y1={804} x2={PX + 120} y2={804} stroke={CREAM} strokeWidth={8} />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
        {pan(lx, ly)}
        {pan(rx, ry)}
        <circle cx={PX} cy={PY} r={15} fill={RED} stroke={CREAM} strokeWidth={5} />
      </svg>
    </div>
  );
};
const LAB_Y = PY + DROP + 96;
const F1: React.FC<{f: number}> = ({f}) => (
  <Leave f={f} to={350}>
    <Scales f={f} />
    <WipeText text="THỐNG NHẤT" at={165} frame={f} x={PX - ARM - 300} y={LAB_Y} w={600} size={56} align="center" />
    <WipeText text="BÌNH ĐẲNG" at={245} frame={f} x={PX + ARM - 300} y={LAB_Y} w={600} size={56} align="center" />
  </Leave>
);

/* ---------- F2 (S26): split screen. Left = Tsar regime (all arrows into one crown). Right = three equal circles (1922). One red line joins them ---------- */
const DIV_X = 960;
const F2: React.FC<{f: number}> = ({f}) => {
  const dv = easeIO(f, 366, 404);                     // divider wipes down
  const H = dv * 1080;
  const CX = 480, CTOP = 330, CS = 230;
  const rc = ['rgba(212,21,29,0.22)'];
  const circ = [0, 1, 2].map((k) => ease(f, 410 + k * 14, 444 + k * 14));
  const redP = easeIO(f, 700, 760);
  const redLen = redP * 1680;
  return (
    <Leave f={f} to={764} dur={16}>
      {/* left half: the portrait picture (mood only, no name), revealed top to bottom by the divider */}
      {H > 1 && (
        <div style={{position: 'absolute', left: 0, top: 0, width: DIV_X, height: H, overflow: 'hidden'}}>
          <Img src={staticFile('photo/tsar_f.jpg')} style={{position: 'absolute', left: -560, top: -40, width: 2000, height: 1160, translate: `${(f - 366) * 0.06}px 0px`}} />
          <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.58)'}} />
        </div>
      )}
      {H > 1 && <div style={{position: 'absolute', left: DIV_X - 3, top: 0, width: 6, height: H, background: RED}} />}
      {/* right half: label + three equal circles */}
      <WipeText text="HIỆP ƯỚC 1922" at={396} frame={f} x={1440 - 380} y={400} w={760} size={60} align="center" />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {circ.map((c, k) => c > 0.04 && (
          <circle key={k} cx={1170 + k * 270} cy={600} r={72 * (0.35 + 0.65 * c)} fill={rc[0]} stroke={CREAM} strokeWidth={5} opacity={Math.min(1, c * 2)} />
        ))}
      </svg>
      {/* left half: crown (the ruler) */}
      <RiseIcon f={f} at={441} left={CX - CS / 2} top={CTOP} size={CS} name="crown" />
      <Arrow f={f} x1={90} y1={470} x2={372} y2={470} from={585} to={625} />
      <Arrow f={f} x1={870} y1={470} x2={588} y2={470} from={591} to={631} />
      <Arrow f={f} x1={180} y1={640} x2={398} y2={566} from={597} to={637} />
      <Arrow f={f} x1={780} y1={640} x2={562} y2={566} from={603} to={643} />
      <WipeText text="CHUYÊN CHẾ" at={530} frame={f} x={CX - 400} y={672} w={800} size={64} align="center" />
      <WipeText text="BẤT BÌNH ĐẲNG · ÁP BỨC" at={668} frame={f} x={CX - 450} y={752} w={900} size={52} align="center" />
      {/* the red line: one flow from the left side to the right side */}
      {redLen > 1 && <div style={{position: 'absolute', left: 120, top: 840, width: redLen, height: 6, background: RED}} />}
    </Leave>
  );
};

/* ---------- F3 (S27): workers, peasants, soldiers -> one node XÔ VIẾT ---------- */
const XS = [400, 960, 1520];
const F3: React.FC<{f: number}> = ({f}) => {
  const W3 = 'XÔ VIẾT', S3 = 110, tw = TW(W3, S3);
  const bar = easeIO(f, 990, 1018 - 4);
  return (
    <Leave f={f} to={1010}>
      <IconLabel f={f} at={876} cx={XS[0]} top={330} size={170} name="gear" label="CÔNG NHÂN" lw={600} />
      <IconLabel f={f} at={902} cx={XS[1]} top={330} size={170} name="wheat" label="NÔNG DÂN" lw={600} />
      <IconLabel f={f} at={928} cx={XS[2]} top={330} size={170} name="helmet" label="BINH LÍNH" lw={600} />
      <Arrow f={f} x1={XS[0]} y1={592} x2={950} y2={690} from={958} to={990} head={false} />
      <Arrow f={f} x1={XS[1]} y1={592} x2={960} y2={690} from={958} to={990} head={false} />
      <Arrow f={f} x1={XS[2]} y1={592} x2={970} y2={690} from={958} to={990} head={false} />
      <WipeText text={W3} at={984} frame={f} x={960 - tw / 2 - 40} y={700} w={Math.ceil(tw) + 80} size={S3} align="center" />
      {bar * tw > 1 && <div style={{position: 'absolute', left: 960 - tw / 2, top: 700 + 128, width: bar * tw, height: 8, background: RED}} />}
    </Leave>
  );
};

/* ---------- F4 (S28): the model of government under the 1922 treaty (articles 2 and 11) ---------- */
const BOX = [
  {t: 'ĐẠI HỘI XÔ VIẾT', y: 340, at: 1036},
  {t: 'BAN CHẤP HÀNH TRUNG ƯƠNG', y: 490, at: 1070},
  {t: 'HỘI ĐỒNG DÂN ỦY', y: 640, at: 1104},
];
const F4: React.FC<{f: number}> = ({f}) => (
  <>
    {BOX.map((b, i) => {
      const tw = TW(b.t, 64);
      return (
        <React.Fragment key={b.t}>
          <WipeText text={b.t} at={b.at} frame={f} x={960 - tw / 2 - 40} y={b.y} w={Math.ceil(tw) + 80} size={64} align="center" color={i === 2 ? RED : CREAM} />
          {i < 2 && <Arrow f={f} x1={960} y1={b.y + 84} x2={960} y2={BOX[i + 1].y - 8} from={b.at + 20} to={b.at + 40} />}
        </React.Fragment>
      );
    })}
    <WipeText text="THEO HIỆP ƯỚC 1922" at={1128} frame={f} x={960 - 400} y={762} w={800} size={44} align="center" />
  </>
);

/* ---------- the real scene ---------- */
export const RealF: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_F);
  return (
    <RealScene shots={SHOTS} frame={f} total={F_OLD}>
      <Strip f={f} at={4} />
      <F1 f={f} />
      <F2 f={f} />
      <F3 f={f} />
      <F4 f={f} />
      {/* S25 */}
      <Cap text="QUAN ĐIỂM TIẾN BỘ" f={f} at={12} until={149} />
      <Cap text="NHÀ NƯỚC THỐNG NHẤT" f={f} at={161} until={229} />
      <Cap text="TÔN TRỌNG BÌNH ĐẲNG" f={f} at={241} until={346} color={RED} />
      {/* S26 */}
      <Cap text="ĐIỂM KHÁC BIỆT" f={f} at={370} until={429} />
      <Cap text="CHẾ ĐỘ NGA HOÀNG" f={f} at={441} until={514} />
      <Cap text="QUÂN CHỦ CHUYÊN CHẾ" f={f} at={526} until={573} />
      <Cap text="QUYỀN LỰC Ở HOÀNG ĐẾ" f={f} at={585} until={652} />
      <Cap text="BẤT BÌNH ĐẲNG DÂN TỘC" f={f} at={664} until={762} color={RED} />
      {/* S27 */}
      <Cap text="NHÀ NƯỚC XÔ VIẾT" f={f} at={784} until={862} />
      <Cap text="CÔNG · NÔNG · BINH" f={f} at={874} until={1008} color={RED} />
      {/* S28 */}
      <Cap text="MÔ HÌNH CHÍNH QUYỀN" f={f} at={1030} until={1111} />
      <Cap text="QUAN ĐIỂM CHÍNH TRỊ MỚI" f={f} at={1123} color={RED} />
    </RealScene>
  );
};
