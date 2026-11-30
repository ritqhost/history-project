// REAL SCENE J (YouTube look + narrative layer) = generation units S42 to S45 as ONE continuous scene (1101 frames = 36.7 s).
// Plan: INSTRUCTIONS.md section 6 (real scene J) and section 0b item 30. Same rules as RealA to RealI (items 9, 12, 13, 15, 20, 27, 28, 29):
// full-screen real image, short captions with a red bar, light story graphics on a feathered gradient, calm motion
// (no sparks, pings, glints, sweeps, embers). Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   J1 S42 meaning           0-300    | #50 drawing 1924 (mood only). Wireframe globe. Inner ring (red) = member republics at the cue "nuoc cong hoa thanh vien" (131),
//                                       outer ring (cream) = the world at the cue "tinh hinh the gioi" (224). Each ring grows once and stays (no repeated pings).
//   J2 S43 union and unity   300-660  | #49 painting 1926 (mood only). Four shields rise one by one, red links join them into a chain (cue 423),
//                                       then three labels: CHINH QUYEN (483), KINH TE (575), XA HOI MOI (614). No economic numbers.
//   J3 S44 first state       660-906  | dark map (same map and 1922 clips as scene G). The four republics light as ONE red area (it breathes softly),
//                                       then the big words DAU TIEN. The words come from the script ("nha nuoc lien bang xa hoi chu nghia dau tien tren the gioi").
//   J4 S45 deep influence    906-1101 | #20 book page 1927 (mood only). A timeline starts at 1922; a wave runs along it. No end mark (so no 1991 claim is made).
// Layout: caption y 170 (y 70 on the map) | graphics y 310-850 | subtitle zone y >= 860 stays empty.
// Every graphic uses the absolute frame `f`. A line is drawn only when it is longer than 1 px (no dots); icons reveal bottom to top (RiseIcon).
// Limits (plan): S44 = the first FEDERAL socialist state made of several Soviet republics (the script's meaning); nothing says that no Soviet federal
// state existed before (RSFSR, 1918). The map is an approximate 1922 outline (note on the map, same as scene G).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, IconLabel, RiseIcon} from '../realparts';
import {MAP} from '../mapdata';
import {CLIPS} from '../map1922';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 1101 frames.
// `CUTS_J` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['J'] in gen_cues.py.
const J_OLD = 1101;
const CUTS_J: ReadonlyArray<readonly [number, number]> = [[298, 6], [643, 6], [889, 6], [1082, 6]];
export const REAL_J_FRAMES = J_OLD - cutLen(CUTS_J); // 1077

const SHOTS: BgShot[] = [
  {src: 'vogeler_j', from: 0, dim: 0.62},
  {src: 'vogeler49_j', from: 306, fade: 30, dim: 0.52, dir: -1},
  {src: 'map27_j', from: 902, fade: 34, dim: 0.6},
];

// everything inside fades out softly from frame `to` (so the next beat can arrive); gone after to + dur
const Leave: React.FC<{f: number; to: number; dur?: number; children: React.ReactNode}> = ({f, to, dur = 14, children}) => {
  if (f >= to + dur) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - easeIO(f, to, to + dur)}}>{children}</div>;
};

// feathered dark gradient (same ramp as `Strip` in realparts.tsx) that runs to the bottom of the frame, so there is no hard edge
const StripJ: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 610, opacity: ease(f, at, at + 24),
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.62) 36%, rgba(0,0,0,0.66) 100%)'}} />
);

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

/* ---------- J1 (S42): globe, two rings: member republics (inner, red) and the world (outer, cream) ---------- */
const GCX = 960, GCY = 575, GR = 175;
const IN_R = 112, OUT_R = GR + 50;
const Globe: React.FC<{f: number}> = ({f}) => {
  const o = ease(f, 6, 36);
  const ring = easeIO(f, 6, 50);
  const th = f * 0.014;
  const merid = [0, 1, 2, 3].map((k) => Math.abs(Math.cos(th + (k * Math.PI) / 4)) * GR);
  const lats = [-0.62, -0.31, 0, 0.31, 0.62];
  const rIn = 40 + (IN_R - 40) * easeIO(f, 131, 175), oIn = ease(f, 131, 152);
  const rOut = IN_R + (OUT_R - IN_R) * easeIO(f, 224, 272), oOut = ease(f, 224, 246);
  return (
    <>
      <div style={{position: 'absolute', left: GCX - 340, top: GCY - 340, width: 680, height: 680, opacity: o,
        background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.5) 42%, rgba(0,0,0,0) 70%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o, clipPath: `inset(${GCY + GR + 14 - (2 * GR + 28) * ring}px 0 0 0)`}}>
        <circle cx={GCX} cy={GCY} r={GR} fill="none" stroke={CREAM} strokeWidth={5} />
        {lats.map((l, i) => {
          const y = GCY + l * GR, rx = Math.sqrt(Math.max(0, 1 - l * l)) * GR;
          return <ellipse key={i} cx={GCX} cy={y} rx={rx} ry={rx * 0.16} fill="none" stroke={CREAM} strokeWidth={2.5} opacity={0.55} />;
        })}
        {merid.map((rx, i) => (
          <ellipse key={i} cx={GCX} cy={GCY} rx={Math.max(1, rx)} ry={GR} fill="none" stroke={CREAM} strokeWidth={2.5} opacity={0.55} />
        ))}
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {oIn > 0.02 && rIn > 2 && <circle cx={GCX} cy={GCY} r={rIn} fill={`rgba(212,21,29,${0.3 * oIn})`} stroke={RED} strokeWidth={6} opacity={oIn} />}
        {oOut > 0.02 && <circle cx={GCX} cy={GCY} r={rOut} fill="none" stroke={CREAM} strokeWidth={4} opacity={0.9 * oOut} />}
      </svg>
    </>
  );
};

const J1: React.FC<{f: number}> = ({f}) => (
  <Leave f={f} to={286}>
    <Globe f={f} />
    <WipeText text="THÀNH VIÊN" at={140} frame={f} x={170} y={GCY - 34} w={520} size={60} align="center" />
    <Seg f={f} x1={625} y1={GCY} x2={GCX - IN_R - 4} y2={GCY} from={160} to={190} color={RED} w={5} />
    <WipeText text="THẾ GIỚI" at={232} frame={f} x={1330} y={GCY - 34} w={520} size={60} align="center" />
    <Seg f={f} x1={GCX + OUT_R + 6} y1={GCY} x2={1325} y2={GCY} from={252} to={274} />
  </Leave>
);

/* ---------- J2 (S43): four shields join into a chain; three labels ---------- */
const SH_CX = [480, 800, 1120, 1440], SH_TOP = 330, SH_SIZE = 160;
const SH_AT = [318, 340, 362, 384];
const J2: React.FC<{f: number}> = ({f}) => (
  <Leave f={f} to={648}>
    {SH_CX.map((cx, i) => <RiseIcon key={i} f={f} at={SH_AT[i]} left={cx - SH_SIZE / 2} top={SH_TOP} size={SH_SIZE} name="shield" />)}
    {[0, 1, 2].map((i) => (
      <Seg key={i} f={f} x1={SH_CX[i] + SH_SIZE / 2 + 10} y1={SH_TOP + 80} x2={SH_CX[i + 1] - SH_SIZE / 2 - 10} y2={SH_TOP + 80} from={423 + i * 8} to={463 + i * 8} color={RED} w={8} />
    ))}
    <IconLabel f={f} at={487} cx={560} top={555} size={150} name="scales" label="CHÍNH QUYỀN" lw={520} />
    <IconLabel f={f} at={575} cx={960} top={555} size={150} name="gear" label="KINH TẾ" lw={520} />
    <IconLabel f={f} at={614} cx={1360} top={555} size={150} name="people" label="XÃ HỘI MỚI" lw={520} />
  </Leave>
);

/* ---------- J3 (S44): dark map. The four republics light as ONE red area, then DAU TIEN ---------- */
const MAP_AT = 636; // starts while the S43 graphics leave (648-662), so there is no empty gap before the map
const MAP_OUT = 896;
type Part = {name: string; clip?: keyof typeof CLIPS};
// the same four groups as scene G (approximate 1922 shape), all lit together
const AREA: Part[] = [
  {name: 'Russia', clip: 'rus'}, {name: 'Ukraine', clip: 'crimea'}, {name: 'Kazakhstan'}, {name: 'Uzbekistan'}, {name: 'Turkmenistan'}, {name: 'Kyrgyzstan'}, {name: 'Tajikistan'},
  {name: 'Ukraine', clip: 'ukr'}, {name: 'Belarus', clip: 'blr'}, {name: 'Georgia'}, {name: 'Armenia'}, {name: 'Azerbaijan'},
];
const LIT_AT = 704;
const MapLayer: React.FC<{f: number}> = ({f}) => {
  if (f < MAP_AT || f >= MAP_OUT + 32) return null;
  const rise = easeIO(f, MAP_AT, MAP_AT + 44) * (1 - easeIO(f, MAP_OUT, MAP_OUT + 30));
  const draw = easeIO(f, LIT_AT, LIT_AT + 44);   // outline draws on
  const fill = ease(f, LIT_AT + 30, LIT_AT + 62); // then the area fills
  const glow = fill * (0.2 + 0.1 * Math.sin(f / 16)); // soft breathing, no sparks
  return (
    <div style={{position: 'absolute', inset: 0, opacity: rise}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(6,6,6,0.94)'}} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          {Object.entries(CLIPS).map(([id, pts]) => (
            <clipPath key={id} id={`j1922-${id}`}><polygon points={pts} /></clipPath>
          ))}
        </defs>
        {Object.entries(MAP).map(([name, v]) => (
          <path key={name} d={v.d} fill="#161616" stroke="#3b3b3b" strokeWidth={1.2} />
        ))}
        {draw > 0.01 && AREA.map((pt, i) => (
          <g key={i} clipPath={pt.clip ? `url(#j1922-${pt.clip})` : undefined}>
            <path d={MAP[pt.name].d} fill={RED} fillOpacity={0.85 * fill} stroke="none" />
            {glow > 0.01 && <path d={MAP[pt.name].d} fill="none" stroke={RED} strokeWidth={18} strokeOpacity={glow} strokeLinejoin="round" />}
            <path d={MAP[pt.name].d} fill="none" stroke={CREAM} strokeWidth={3} strokeLinecap="butt" strokeLinejoin="round"
              pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
          </g>
        ))}
        <text x={160} y={950} fill={CREAM} opacity={0.7 * ease(f, MAP_AT + 34, MAP_AT + 58)} fontFamily="Be Vietnam Pro" fontWeight={500} fontSize={26} letterSpacing={2}>MINH HỌA · BIÊN GIỚI GẦN ĐÚNG</text>
      </svg>
      <WipeText text="ĐẦU TIÊN" at={790} frame={f} x={70} y={650} w={640} size={150} align="left" color={RED} />
    </div>
  );
};

/* ---------- J4 (S45): timeline from 1922, a wave runs along it ---------- */
const X0 = 300, X1 = 1620, TY = 700, WAVE_L = 260;
const J4: React.FC<{f: number}> = ({f}) => {
  const lp = easeIO(f, 930, 1002);
  const len = (X1 - X0) * lp;
  const xf = X0 + (X1 + WAVE_L - X0) * easeIO(f, 944, 1086); // front of the wave
  const xs = Math.max(X0, xf - WAVE_L), xe = Math.min(xf, X1);
  const yAt = (x: number) => TY - 66 * Math.sin((Math.PI * (xf - x)) / WAVE_L) * Math.sin((x - xf) / 22);
  let wave = '';
  if (f >= 944 && xe - xs > 4) {
    const pts: string[] = [];
    for (let x = xs; x < xe; x += 5) pts.push(`${x.toFixed(1)} ${yAt(x).toFixed(1)}`);
    pts.push(`${xe.toFixed(1)} ${yAt(xe).toFixed(1)}`);
    wave = 'M' + pts.join(' L');
  }
  const nodeR = 17 * ease(f, 946, 960); // the node waits until the line has left it (no dot before its line)
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {len > 1 && <line x1={X0} y1={TY} x2={X0 + len} y2={TY} stroke={CREAM} strokeWidth={5} opacity={0.9} />}
        {len > 34 && nodeR > 2 && <circle cx={X0} cy={TY} r={nodeR} fill={RED} stroke={CREAM} strokeWidth={4} />}
        {wave && <path d={wave} fill="none" stroke={RED} strokeWidth={7} strokeLinejoin="round" opacity={0.95} />}
      </svg>
      <WipeText text="1922" at={936} frame={f} x={X0 - 30} y={350} w={520} size={190} align="left" />
      <WipeText text="THẾ KỈ XX" at={1000} frame={f} x={950} y={400} w={700} size={120} align="center" />
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealJ: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_J);
  return (
    <RealScene shots={SHOTS} frame={f} total={J_OLD}>
      <StripJ f={f} at={4} />
      <J1 f={f} />
      <J2 f={f} />
      <J4 f={f} />
      <MapLayer f={f} />
      {/* S42 */}
      <Cap text="Ý NGHĨA LỊCH SỬ" f={f} at={12} until={119} />
      <Cap text="VỚI CÁC NƯỚC THÀNH VIÊN" f={f} at={131} until={212} color={RED} />
      <Cap text="VỚI THẾ GIỚI" f={f} at={224} until={298} />
      {/* S43 */}
      <Cap text="ĐOÀN KẾT VÀ HỢP TÁC" f={f} at={310} until={471} />
      <Cap text="CỦNG CỐ CHÍNH QUYỀN" f={f} at={483} until={561} color={RED} />
      <Cap text="XÂY DỰNG XÃ HỘI MỚI" f={f} at={573} until={658} />
      {/* S44 (map: captions at the top, like scene G) */}
      <Cap text="NHÀ NƯỚC LIÊN BANG XHCN" f={f} at={670} until={757} y={70} size={80} />
      <Cap text="ĐẦU TIÊN TRÊN THẾ GIỚI" f={f} at={769} until={904} y={70} size={80} />
      {/* S45 */}
      <Cap text="ẢNH HƯỞNG SÂU RỘNG" f={f} at={916} until={985} />
      <Cap text="LỊCH SỬ HIỆN ĐẠI" f={f} at={997} color={RED} />
    </RealScene>
  );
};
