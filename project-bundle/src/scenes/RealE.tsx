// REAL SCENE E (YouTube look + narrative layer) = old generation units S20 to S24 as ONE continuous scene (1272 frames = 42.4 s).
// Same rules as RealA to RealD (INSTRUCTIONS 0b items 9, 12, 13, 14, 15, 17): full-screen real photo, short captions with a red bar,
// light story graphics on a feathered gradient, calm motion (no sparks, pings, glints, sweeps, embers).
// Photos are mood only: no caption says what a background photo shows. The painting (#05) is never called a photo.
//
// Beats (absolute frames, 30 fps):
//   E1 S20 leader of October + ideas + federal state      0-291    | painting #05 (full crop)
//   E2 S21 voluntary, equal, united federation             291-513  | May Day poster 1921 #03 (top crop)
//   E3 S22 not by force, but from common will              513-813  | Prokudin-Gorsky #27 (mood only)
//   E4 S23 equal rights, reject big-nation and narrow nationalism, reject oppression   813-1104 | Smolny gate #43 (mood only) + flat poster #65
//   E5 S24 right of free exit (article 26)                 1104-1272 | Moscow postcard #56 (mood only) + treaty page #37, top block
// STORY LANGUAGE: a struck-out red line = an idea that Lenin rejects (E3 and E4 use the same sign). An icon = a principle.
// Layout: caption y 170 | graphics y 360-850 | subtitle zone y >= 860 stays empty.
// All graphics use absolute frame `f`. A line or bar is drawn only when it is longer than 1 px (no dots); icons reveal bottom to top.
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, Strip, RiseIcon, IconLabel} from '../realparts';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 1272 frames.
// `CUTS_E` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['E'] in gen_cues.py.
const E_OLD = 1272;
const CUTS_E: ReadonlyArray<readonly [number, number]> = [[279, 6], [502, 6], [796, 6], [1104, 6], [1253, 6]];
export const REAL_E_FRAMES = E_OLD - cutLen(CUTS_E); // 1242

const SHOTS: BgShot[] = [
  {src: 'brodsky_e', from: 0, dim: 0.5},
  {src: 'poster_may', from: 321, fade: 36, dim: 0.62},
  {src: 'prok_girls', from: 546, fade: 36, dim: 0.6},
  {src: 'smolny_gate', from: 846, fade: 36, dim: 0.66},
  {src: 'moscow_card', from: 1140, fade: 36, dim: 0.62},
];

// estimated width of an Oswald 700 caps text with letterSpacing 5 (checked on stills)
const TW = (text: string, size: number) => Array.from(text).length * (size * 0.47 + 5);

// everything inside fades out softly from frame `to` (so the next beat can arrive); gone after to + dur
const Leave: React.FC<{f: number; to: number; dur?: number; children: React.ReactNode}> = ({f, to, dur = 14, children}) => {
  if (f >= to + dur) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - easeIO(f, to, to + dur)}}>{children}</div>;
};

// a word that is rejected: it rises in, then a red line is drawn over it from left to right, then it dims
const Struck: React.FC<{f: number; text: string; at: number; strikeAt: number; dimAt: number; y: number; size: number; x?: number; cx?: number}> = ({f, text, at, strikeAt, dimAt, y, size, x, cx}) => {
  const tw = TW(text, size);
  const xl = cx !== undefined ? cx - tw / 2 : (x ?? 0);
  const sp = easeIO(f, strikeAt, strikeAt + 26);
  const len = sp * (tw + 24);
  const dim = 1 - 0.55 * ease(f, dimAt, dimAt + 20);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <WipeText text={text} at={at} frame={f} x={xl} y={y} w={Math.ceil(tw) + 80} size={size} align="left" />
      {len > 1 && <div style={{position: 'absolute', left: xl - 12, top: y + size * 0.6, width: len, height: 8, background: RED}} />}
    </div>
  );
};

// a line between two icons, drawn left to right; the arrow head shows only when the line has arrived
const Link: React.FC<{f: number; a: number; b: number; y: number; from: number; to: number}> = ({f, a, b, y, from, to}) => {
  const p = easeIO(f, from, to);
  const len = (b - a) * p;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {len > 1 && <line x1={a} y1={y} x2={a + len} y2={y} stroke={CREAM} strokeWidth={4} opacity={0.85} />}
      {p > 0.98 && <path d={`M${b - 20} ${y - 17} L${b} ${y} L${b - 20} ${y + 17}`} fill="none" stroke={CREAM} strokeWidth={4} strokeLinecap="butt" strokeLinejoin="miter" opacity={0.85} />}
    </svg>
  );
};

/* ---------- E1 (S20): leader of October -> ideas -> federal state ---------- */
const X3 = [400, 960, 1520];
const E1: React.FC<{f: number}> = ({f}) => (
  <Leave f={f} to={284}>
    <IconLabel f={f} at={52} cx={X3[0]} name="people" label="CÁCH MẠNG THÁNG MƯỜI" lw={700} />
    <Link f={f} a={530} b={830} y={620} from={150} to={186} />
    <IconLabel f={f} at={172} cx={X3[1]} name="book" label="TƯ TƯỞNG" lw={700} />
    <Link f={f} a={1090} b={1390} y={620} from={206} to={242} />
    <IconLabel f={f} at={226} cx={X3[2]} name="shield" label="NHÀ NƯỚC LIÊN BANG" lw={700} />
  </Leave>
);

/* ---------- E2 (S21): three principles ---------- */
const E2: React.FC<{f: number}> = ({f}) => (
  <Leave f={f} to={506}>
    <IconLabel f={f} at={345} cx={X3[0]} name="heart" label="TỰ NGUYỆN" lw={700} />
    <IconLabel f={f} at={385} cx={X3[1]} name="scales" label="BÌNH ĐẲNG" lw={700} />
    <IconLabel f={f} at={425} cx={X3[2]} name="link" label="ĐOÀN KẾT" lw={700} />
  </Leave>
);

/* ---------- E3 (S22): not by force, but from the common will ---------- */
const E3: React.FC<{f: number}> = ({f}) => {
  const W3 = 'NGUYỆN VỌNG CHUNG', S3 = 120, tw = TW(W3, S3);
  const glow = ease(f, 736, 772, (t) => t);
  const bar = easeIO(f, 744, 786);
  return (
    <Leave f={f} to={800}>
      <Struck f={f} text="ÁP ĐẶT" at={636} strikeAt={664} dimAt={730} cx={690} y={540} size={100} />
      <Struck f={f} text="CƯỠNG ÉP" at={668} strikeAt={690} dimAt={730} cx={1230} y={540} size={100} />
      <div style={{position: 'absolute', left: 960 - 700, top: 672 - 90, width: 1400, height: 330, opacity: glow * 0.9,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(212,21,29,0.36) 0%, rgba(212,21,29,0) 68%)'}} />
      <WipeText text={W3} at={724} frame={f} x={960 - tw / 2 - 40} y={672} w={Math.ceil(tw) + 80} size={S3} align="center" />
      {bar * tw > 1 && <div style={{position: 'absolute', left: 960 - tw / 2, top: 672 + 152, width: bar * tw, height: 8, background: RED}} />}
    </Leave>
  );
};

/* ---------- E4 (S23): equal rights; three rejected ideas; flat poster ---------- */
const E4: React.FC<{f: number}> = ({f}) => {
  const c1 = ease(f, 846, 880), c2 = ease(f, 872, 906);
  const b1 = easeIO(f, 858, 888), b2 = easeIO(f, 866, 896);
  const at = 866, W = 365, H = 539, X = 1340, Y = 316;
  const p = ease(f, at, at + 40);
  return (
    <Leave f={f} to={1086} dur={16}>
      {/* equal sign between two equal circles */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {c1 > 0.04 && <circle cx={200} cy={405} r={56 * (0.35 + 0.65 * c1)} fill="rgba(212,21,29,0.22)" stroke={CREAM} strokeWidth={5} opacity={Math.min(1, c1 * 2)} />}
        {c2 > 0.04 && <circle cx={660} cy={405} r={56 * (0.35 + 0.65 * c2)} fill="rgba(212,21,29,0.22)" stroke={CREAM} strokeWidth={5} opacity={Math.min(1, c2 * 2)} />}
        {b1 * 280 > 1 && <rect x={290} y={377} width={b1 * 280} height={20} fill={CREAM} />}
        {b2 * 280 > 1 && <rect x={290} y={413} width={b2 * 280} height={20} fill={CREAM} />}
      </svg>
      {/* three rejected ideas */}
      <Struck f={f} text="TƯ TƯỞNG DÂN TỘC LỚN" at={940} strikeAt={976} dimAt={1030} x={150} y={520} size={64} />
      <Struck f={f} text="TƯ TƯỞNG DÂN TỘC HẸP HÒI" at={1000} strikeAt={1024} dimAt={1060} x={150} y={610} size={64} />
      <Struck f={f} text="MỌI HÌNH THỨC ÁP BỨC DÂN TỘC" at={1036} strikeAt={1060} dimAt={1100} x={150} y={700} size={64} />
      {/* flat poster #65, slides in from the right */}
      {f >= at && (
        <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, opacity: ease(f, at, at + 14),
          translate: `${(1 - p) * 700}px ${Math.sin((f - at) / 42) * 4}px`, rotate: `${1.2 + (1 - p) * 6}deg`}}>
          <div style={{position: 'absolute', left: 14, top: 14, width: W, height: H, background: 'rgba(0,0,0,0.5)'}} />
          <Img src={staticFile('photo/post65.jpg')} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
        </div>
      )}
    </Leave>
  );
};

/* ---------- E5 (S24): the right of free exit = article 26 (treaty page #37, top block) ---------- */
const E5: React.FC<{f: number}> = ({f}) => {
  if (f < 1108) return null;
  const DW = 1480, DX = 220, DY = 350, SC = DW / 630, DH = Math.round(189 * DW / 1400);   // strip 1400x189 = source crop 630x85 px; SC = display px per source px
  const at = 1116;
  const p = ease(f, at, at + 36);
  const hp = easeIO(f, 1196, 1232);                          // highlight of article 26 grows left to right
  // article 26 sits at source x 407-660, y 141-161 (crop starts at x 70, y 95)
  const HX = DX + 337 * SC - 12, HW = 253 * SC + 24, HY = DY + 46 * SC - 6, HH = 20 * SC + 12;
  return (
    <>
      <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH, opacity: ease(f, at, at + 16), translate: `0px ${(1 - p) * 46}px`}}>
        <div style={{position: 'absolute', left: 12, top: 12, width: DW, height: DH, background: 'rgba(0,0,0,0.5)'}} />
        <Img src={staticFile('photo/treaty_top.jpg')} style={{position: 'absolute', left: 0, top: 0, width: DW, height: DH}} />
        {hp * HW > 1 && (
          <>
            <div style={{position: 'absolute', left: HX - DX, top: HY - DY, width: hp * HW, height: HH, background: 'rgba(212,21,29,0.42)'}} />
            <div style={{position: 'absolute', left: HX - DX, top: HY - DY + HH, width: hp * HW, height: 6, background: RED}} />
          </>
        )}
      </div>
      <RiseIcon f={f} at={1208} left={960 - 100} top={575} size={200} name="door" />
      <WipeText text="TỰ DO RÚT KHỎI LIÊN BANG" at={1230} frame={f} x={960 - 420} y={782} w={840} size={54} align="center" />
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealE: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_E);
  return (
    <RealScene shots={SHOTS} frame={f} total={E_OLD}>
      <Strip f={f} at={4} />
      <E1 f={f} />
      <E2 f={f} />
      <E3 f={f} />
      <E4 f={f} />
      <E5 f={f} />
      {/* S20 */}
      <Cap text="NGƯỜI LÃNH ĐẠO CÁCH MẠNG THÁNG MƯỜI" f={f} at={6} until={122} size={80} />
      <Cap text="ĐÓNG GÓP TO LỚN" f={f} at={134} until={220} />
      <Cap text="VỀ TƯ TƯỞNG VÀ ĐƯỜNG LỐI" f={f} at={232} until={280} color={RED} />
      {/* S21 */}
      <Cap text="LÊ-NIN CHỦ TRƯƠNG LIÊN BANG" f={f} at={300} until={406} size={92} />
      <Cap text="NGUYÊN TẮC GIỮA CÁC DÂN TỘC" f={f} at={418} until={507} size={92} />
      {/* S22 */}
      <Cap text="THỐNG NHẤT CÁC NƯỚC CỘNG HÒA" f={f} at={528} until={632} size={88} />
      <Cap text="KHÔNG BẰNG ÉP BUỘC" f={f} at={644} until={722} />
      <Cap text="XUẤT PHÁT TỪ LỢI ÍCH CHUNG" f={f} at={734} until={808} size={92} color={RED} />
      {/* S23 */}
      <Cap text="QUYỀN BÌNH ĐẲNG GIỮA CÁC DÂN TỘC" f={f} at={820} until={928} size={84} />
      <Cap text="PHẢN ĐỐI MỌI ÁP BỨC DÂN TỘC" f={f} at={940} until={1098} size={92} color={RED} />
      {/* S24 */}
      <Cap text="MỖI NƯỚC CỘNG HÒA CÓ QUYỀN TỰ QUYẾT" f={f} at={1110} until={1192} size={80} />
      <Cap text="ĐIỀU 26 HIỆP ƯỚC 1922" f={f} at={1204} color={RED} />
    </RealScene>
  );
};
