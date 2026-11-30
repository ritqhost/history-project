// REAL SCENE B (YouTube look + narrative layer) = old generation units S06 to S11 as ONE continuous scene (1206 frames = 40.2 s).
// Same rules as RealA (INSTRUCTIONS 0b item 9): full-screen real photo, ONE short caption near the top with a red bar,
// light story graphics in the lower area on a feathered gradient, calm motion (no sparks, pings, glints, sweeps, embers).
// Backgrounds come from the owner's new catalog images (baked by bake_catalog.py to public/photo/).
// Map (B5, B6) is dark with red lit countries and the same caption style. Approximate 1922 areas (clip paths, item 24); the map is marked "illustrative".
//
// Beats (absolute frames, 30 fps):
//   B1 S06 Soviet power        0-240   | lenin_speech -> smolny
//   B2 S07 victory, hardship   240-417 | winter_group
//   B3 S08 civil war + foreign 417-621 | army_poster18 -> army_parade -> foreign_parade
//   B4 S09 ruined economy      621-816 | poster_labour
//   B5 S10 republics (map)     816-1056| kremlin photo -> dark map, 4 groups light up one by one
//   B6 S11 need for union      1056-1206| same map, curved links to Moscow, then the end Transition
// Layout: caption y 70-330 | story graphics y 560-800 | subtitle zone y >= 860 stays empty (shading only; the map is the only exception).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, Beat, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, Strip, IconLabel} from '../realparts';
import {MAP, MOSCOW} from '../mapdata';
import {LABELS} from '../maplabels';
import {CLIPS} from '../map1922';

// Item 38: the scene below is written on the OLD timeline of 1206 frames. `CUTS_B` skips still frames at the end of each Beat
// (6 frames each, 5 at the S09 pause) so the pause between sentences is 12 frames. Same numbers as CUTS['B'] in gen_cues.py.
const B_OLD = 1206;
const CUTS_B: ReadonlyArray<readonly [number, number]> = [[226, 6], [403, 6], [607, 6], [803, 5], [1042, 6], [1187, 6]];
// The background photo dissolves into the next photo during the last 24 frames before a Beat starts. Skipping frames inside a dissolve
// shows as a jump, so the BACKGROUND uses its own cuts: the same lengths, placed just before each dissolve starts (the old photo only
// drifts there). The dissolve and the next Beat still end on the same frame. The last two cuts have no dissolve: same as CUTS_B.
const CUTS_B_BG: ReadonlyArray<readonly [number, number]> = [[210, 6], [387, 6], [591, 6], [787, 5], [1042, 6], [1187, 6]];
export const REAL_B_FRAMES = B_OLD - cutLen(CUTS_B); // 1171

const SHOTS: BgShot[] = [
  {src: 'lenin_speech', from: 0, dim: 0.5},
  {src: 'smolny', from: 132, fade: 30, dim: 0.34},
  {src: 'winter_group', from: 240, dim: 0.3},
  {src: 'army_poster18', from: 417, dim: 0.3, dir: -1},
  {src: 'army_parade', from: 490, dim: 0.34},
  {src: 'foreign_parade', from: 552, dim: 0.34, dir: -1},
  {src: 'poster_labour', from: 621, dim: 0.52},
  {src: 'kremlin', from: 816, dim: 0.4, dir: -1},
];

/* ---------- B1 (S06): Soviet power. A rail draws on from NGA to THE WORLD. ---------- */
const B1: React.FC<{f: number}> = ({f}) => {
  const X0 = 400, X1 = 1520, Y = 690;
  const lineP = easeIO(f, 126, 184);
  const n0 = ease(f, 124, 138);
  const n1 = ease(f, 178, 192);
  return (
    <>
      <Strip f={f} at={110} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
        <circle cx={X0} cy={Y} r={12 * n0} fill={CREAM} />
        <circle cx={X1} cy={Y} r={22 * n1} fill={RED} stroke={CREAM} strokeWidth={4} />
      </svg>
      <WipeText text="NƯỚC NGA" at={128} frame={f} x={X0 - 260} y={Y + 36} w={520} size={56} align="center" />
      <WipeText text="THẾ GIỚI" at={184} frame={f} x={X1 - 260} y={Y + 34} w={520} size={64} align="center" color={RED} />
      <Cap text="CHÍNH QUYỀN XÔ VIẾT" f={f} at={14} until={104} />
      <Cap text="MỞ RA THỜI KÌ MỚI" f={f} at={112} />
    </>
  );
};

/* ---------- B2 (S07): victory does not end the hard times. The rail fills, then the right part breaks and sinks. ---------- */
const B2: React.FC<{f: number}> = ({f}) => {
  const X0 = 300, X1 = 1620, XB = 1060, Y = 690;
  const p = easeIO(f, 8, 72);
  const b = easeIO(f, 88, 114);
  const xe = X0 + (X1 - X0) * p;
  const xa = Math.min(xe, XB - 18);        // left part ends before the break
  const xr = Math.max(xe, XB + 18);        // right part starts after the break
  return (
    <>
      <Strip f={f} at={4} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={X0} y1={Y} x2={xa} y2={Y} stroke={CREAM} strokeWidth={5} />
        <rect x={X0} y={Y - 10} width={Math.max(0, xa - X0)} height={20} fill={RED} />
        {xe > XB + 18 && (
          <g transform={`translate(0 ${18 * b})`} opacity={1 - 0.6 * b}>
            <line x1={XB + 18} y1={Y} x2={xr} y2={Y} stroke={CREAM} strokeWidth={5} />
            <rect x={XB + 18} y={Y - 10} width={Math.max(0, xr - (XB + 18))} height={20} fill={b > 0.5 ? CREAM : RED} fillOpacity={b > 0.5 ? 0.35 : 1} />
          </g>
        )}
      </svg>
      <WipeText text="THẮNG LỢI" at={26} frame={f} x={X0 + 140} y={Y + 40} w={520} size={56} align="center" color={RED} />
      <WipeText text="KHÓ KHĂN" at={96} frame={f} x={1340 - 260} y={Y + 58} w={520} size={56} align="center" />
      <Cap text="THẮNG LỢI" f={f} at={10} until={80} />
      <Cap text="KHÓ KHĂN CHƯA CHẤM DỨT" f={f} at={88} size={84} />
    </>
  );
};

/* ---------- B3 (S08): civil war and foreign intervention. Two icons: inside / outside. ---------- */
const B3: React.FC<{f: number}> = ({f}) => (
  <>
    <Strip f={f} at={6} />
    <IconLabel f={f} at={22} cx={660} name="clash" label="TRONG NƯỚC" dim={1 - 0.45 * ease(f, 128, 144)} />
    <IconLabel f={f} at={134} cx={1260} name="inward" label="BÊN NGOÀI" />
    <Cap text="NỘI CHIẾN" f={f} at={8} until={116} />
    <Cap text="CAN THIỆP NƯỚC NGOÀI" f={f} at={124} size={88} />
  </>
);

/* ---------- B4 (S09): ruined economy. Three icons arrive one by one under three captions. ---------- */
const B4: React.FC<{f: number}> = ({f}) => (
  <>
    <Strip f={f} at={6} />
    <IconLabel f={f} at={22} cx={560} name="bars" label="TÀN PHÁ" dim={1 - 0.45 * ease(f, 84, 100)} />
    <IconLabel f={f} at={80} cx={960} name="pause" label="ĐÌNH TRỆ" dim={1 - 0.45 * ease(f, 140, 156)} />
    <IconLabel f={f} at={138} cx={1360} name="bowl" label="THIẾU THỐN" />
    <Cap text="KINH TẾ TÀN PHÁ" f={f} at={10} until={68} />
    <Cap text="SẢN XUẤT ĐÌNH TRỆ" f={f} at={74} until={126} />
    <Cap text="ĐỜI SỐNG THIẾU THỐN" f={f} at={132} size={90} />
  </>
);

/* ---------- B5 + B6 (S10, S11): dark map over the Kremlin photo ---------- */
const MAP_AT = 846;
// APPROXIMATE 1922 shape (INSTRUCTIONS 0b item 24): `clip` cuts a country to its 1922 area (see gen_map3.mjs).
type Part = {name: string; clip?: keyof typeof CLIPS};
const LIT: {parts: Part[]; at: number}[] = [
  {parts: [{name: 'Ukraine', clip: 'ukr'}], at: 886},
  {parts: [{name: 'Russia', clip: 'rus'}, {name: 'Ukraine', clip: 'crimea'}, {name: 'Kazakhstan'}, {name: 'Uzbekistan'}, {name: 'Turkmenistan'}, {name: 'Kyrgyzstan'}, {name: 'Tajikistan'}], at: 936},
  {parts: [{name: 'Belarus', clip: 'blr'}], at: 982},
  {parts: [{name: 'Georgia'}, {name: 'Armenia'}, {name: 'Azerbaijan'}], at: 1028},
];
const LINK_AT = 1070, LINK_LEN = 46;
const ANCHOR: Record<string, number[]> = {Ukraine: LABELS.Ukraine, Belarus: LABELS.Belarus, Georgia: LABELS.Caucasus, Armenia: LABELS.Caucasus, Azerbaijan: LABELS.Caucasus};
const NAME_VI: Record<string, string> = {Russia: 'NGA', Ukraine: 'UKRAINA', Belarus: 'BÊ-LA-RÚT', Georgia: 'NGOẠI KAVKAZ'};
const ctrl = (c: number[]) => {
  const mx = (c[0] + MOSCOW[0]) / 2, my = (c[1] + MOSCOW[1]) / 2;
  const dx = MOSCOW[0] - c[0], dy = MOSCOW[1] - c[1];
  const len = Math.hypot(dx, dy) || 1;
  return [mx - (dy / len) * len * 0.28, my + (dx / len) * len * 0.28];
};

const MapLayer: React.FC<{f: number}> = ({f}) => {
  if (f < MAP_AT) return null;
  const rise = ease(f, MAP_AT, MAP_AT + 40, (t) => t * t * (3 - 2 * t));
    const linkDone = ease(f, LINK_AT + LINK_LEN, LINK_AT + LINK_LEN + 20);
  const links = ['Ukraine', 'Belarus', 'Georgia', 'Armenia', 'Azerbaijan'];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: rise}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(6,6,6,0.94)'}} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          {Object.entries(CLIPS).map(([id, pts]) => (
            <clipPath key={id} id={`c1922-${id}`}><polygon points={pts} /></clipPath>
          ))}
        </defs>
        {Object.entries(MAP).map(([name, v]) => (
          <path key={name} d={v.d} fill="#161616" stroke="#3b3b3b" strokeWidth={1.2} />
        ))}
        {LIT.map((g, gi) => {
          const p = ease(f, g.at, g.at + 26);
          if (p <= 0) return null;
          return g.parts.map((pt, i) => (
            <path key={`${gi}-${i}`} d={MAP[pt.name].d} clipPath={pt.clip ? `url(#c1922-${pt.clip})` : undefined}
              fill={RED} fillOpacity={0.25 + 0.6 * p} stroke={CREAM} strokeOpacity={0.35 + 0.65 * p} strokeWidth={2.5} />
          ));
        })}
        {links.map((n, i) => {
          const c = ANCHOR[n];
          const p = ease(f, LINK_AT + i * 4, LINK_AT + i * 4 + LINK_LEN);
          if (p <= 0) return null;
          const k = ctrl(c);
          const d = `M ${c[0]} ${c[1]} Q ${k[0]} ${k[1]} ${MOSCOW[0]} ${MOSCOW[1]}`;
          return (
            <g key={n}>
              <path d={d} fill="none" stroke={CREAM} strokeWidth={5} opacity={0.95} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" />
              <circle cx={c[0]} cy={c[1]} r={9 * Math.min(1, p * 4)} fill={RED} stroke={CREAM} strokeWidth={3} />
            </g>
          );
        })}
        {linkDone > 0 && (
          <g opacity={linkDone}>
            <circle cx={MOSCOW[0]} cy={MOSCOW[1]} r={11} fill={CREAM} />
            <text x={MOSCOW[0] + 32} y={MOSCOW[1] - 20} fill={CREAM} fontFamily="Oswald" fontWeight={700} fontSize={44} letterSpacing={4}
              stroke="#000" strokeWidth={8} paintOrder="stroke">MÁT-XCƠ-VA</text>
          </g>
        )}
        {LIT.map((g, i) => {
          const n = g.parts[0].name; const vi = NAME_VI[n];
          const a = n === 'Russia' ? LABELS.Russia : ANCHOR[n];
          const p = ease(f, g.at + 8, g.at + 26);
          return (
            <text key={i} x={a[0]} y={a[1] + 14 + (1 - p) * 14} textAnchor="middle" opacity={p} fill={CREAM} fontFamily="Oswald" fontWeight={700}
              fontSize={n === 'Russia' ? 78 : 40} letterSpacing={5} stroke="#000" strokeWidth={8} paintOrder="stroke">{vi}</text>
          );
        })}
        <text x={160} y={760} fill={CREAM} opacity={0.7} fontFamily="Be Vietnam Pro" fontWeight={500} fontSize={26} letterSpacing={2}>MINH HỌA · BIÊN GIỚI 1922 GẦN ĐÚNG</text>
      </svg>
    </div>
  );
};

const B5: React.FC<{f: number}> = ({f}) => <Cap text="CÁC NƯỚC CỘNG HÒA XÔ VIẾT" f={f} at={12} y={70} size={80} />;
const B6: React.FC<{f: number}> = ({f}) => (
  <>
    <Cap text="NHU CẦU LIÊN KẾT" f={f} at={6} until={76} y={70} size={84} />
    <Cap text="NGÀY CÀNG CẤP THIẾT" f={f} at={90} y={70} size={84} />
  </>
);

/* ---------- the real scene ---------- */
export const RealB: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_B);
  const fb = cutFrame(n, CUTS_B_BG); // background, ambient light, camera drift, grain, end transition
  return (
    <RealScene shots={SHOTS} frame={fb} total={B_OLD}>
      <Beat f={f} from={0} to={232} leave={14}>{(lf) => <B1 f={lf} />}</Beat>
      <Beat f={f} from={240} to={409} leave={14}>{(lf) => <B2 f={lf} />}</Beat>
      <Beat f={f} from={417} to={613} leave={14}>{(lf) => <B3 f={lf} />}</Beat>
      <Beat f={f} from={621} to={808} leave={14}>{(lf) => <B4 f={lf} />}</Beat>
      <MapLayer f={f} />
      <Beat f={f} from={816} to={1048} leave={14}>{(lf) => <B5 f={lf} />}</Beat>
      <Beat f={f} from={1056} to={B_OLD} leave={0}>{(lf) => <B6 f={lf} />}</Beat>
    </RealScene>
  );
};
