// REAL SCENE D (YouTube look + narrative layer) = old generation units S16 to S19 as ONE continuous scene (945 frames = 31.5 s).
// Same rules as RealA, B and C (INSTRUCTIONS 0b items 9, 12, 13, 14, 15, 16): full-screen real photo, short captions with a red bar,
// light story graphics on a feathered gradient, calm motion (no sparks, pings, glints, sweeps, embers).
// Photos are mood only: no caption says what a background photo shows.
//
// Beats (absolute frames, 30 fps):
//   D1 S16 reason 3: shared history, economy, politics   0-195   | village (#77)
//   D2 S17 one state structure, hub + 4 members          195-468 | bolshoi (#76)
//   D3 S18 summary: four reasons ticked                  468-768 | kremlin_d (#57, new crop: right part)
//   D4 S19 Lenin's role                                  768-945 | treaty (#66) + flat portrait (#06, Commons, 1920)
// CONNECTED FLOW (owner concept): three rings (S16) shrink into the shield hub (S17); the four members of the hub become the
// four empty boxes of the list (S18) and get their tick one by one; the list fades as the portrait slides in (S19).
// Layout: caption y 170 (D4: y 70) | graphics y 470-840 | subtitle zone y >= 860 stays empty.
// All graphics use absolute frame `f`. A node shows only after its line reaches it; ticks reveal bottom to top (no dots, no dash draw-on).
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {CREAM, RED} from '../lib';
import {RealScene, BgShot, WipeText, ease, easeIO, cutFrame, cutLen} from '../kit';
import {Cap, Strip, RiseIcon} from '../realparts';

// Item 41: shorter pauses (owner, item 38: 0.6 s -> 0.4 s). The scene below is written on the OLD timeline of 945 frames.
// `CUTS_D` skips 6 still frames inside each pause (frames [start, start+6) are never shown). Same numbers as CUTS['D'] in gen_cues.py.
const D_OLD = 945;
const CUTS_D: ReadonlyArray<readonly [number, number]> = [[197, 6], [464, 6], [769, 6], [926, 6]];
export const REAL_D_FRAMES = D_OLD - cutLen(CUTS_D); // 921

const SHOTS: BgShot[] = [
  {src: 'village', from: 0, dim: 0.5},
  {src: 'bolshoi', from: 195, fade: 30, dim: 0.66},
  {src: 'kremlin_d', from: 468, fade: 30, dim: 0.5, dir: -1},
  {src: 'treaty', from: 768, fade: 30, dim: 0.78},
];

const HUB = {x: 960, y: 665};
const RINGS = [{x: 660, t: 'LỊCH SỬ'}, {x: 960, t: 'KINH TẾ'}, {x: 1260, t: 'CHÍNH TRỊ'}];
const RY = 600, R = 160;
const SATS = [{x: 520, y: 555}, {x: 1400, y: 555}, {x: 520, y: 775}, {x: 1400, y: 775}];
const ROW_X = 450;
const ROWS_Y = [510, 610, 710, 805];
const ROW_TEXT = ['BẢO VỆ CHÍNH QUYỀN', 'KHÔI PHỤC KINH TẾ', 'TĂNG CƯỜNG ĐOÀN KẾT', 'XÂY DỰNG CHỦ NGHĨA XÃ HỘI'];
const ROW_AT = [598, 643, 688, 730];     // frame when each tick starts (follows the voice-over list)
const SAT_R = 38;

/* ---------- D1 + D2 + D3 graphics: rings -> hub -> list ---------- */
const Flow: React.FC<{f: number}> = ({f}) => {
  const pp = easeIO(f, 170, 214);                              // rings slide to the hub and shrink
  const hubOp = 1 - ease(f, 470, 492);                         // hub, spokes and hub label leave when the list starts
  const listOp = 1 - ease(f, 758, 778);                        // the whole list leaves when the portrait arrives
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {/* three interlocking rings (S16) */}
        {RINGS.map((rg, i) => {
          const grow = ease(f, 14 + i * 22, 50 + i * 22);
          const r = R * grow * (1 - pp);
          const cx = rg.x + (HUB.x - rg.x) * pp;
          const cy = RY + (HUB.y - RY) * pp;
          return r > 6 ? <circle key={i} cx={cx} cy={cy} r={r} fill="rgba(212,21,29,0.16)" stroke={CREAM} strokeWidth={5} /> : null;
        })}
        {/* spokes from the shield to the four members (S17) */}
        {SATS.map((s, k) => {
          const dx = s.x - HUB.x, dy = s.y - HUB.y, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
          const p = easeIO(f, 236 + k * 12, 290 + k * 12);
          const sx = HUB.x + ux * 115, sy = HUB.y + uy * 115;
          const tx = s.x - ux * SAT_R, ty = s.y - uy * SAT_R;           // line ends at the circle edge, not at its centre
          const ex = sx + (tx - sx) * p, ey = sy + (ty - sy) * p;
          return (len - 115 - SAT_R) * p > 1 ? <line key={k} x1={sx} y1={sy} x2={ex} y2={ey} stroke={CREAM} strokeWidth={4} opacity={hubOp} /> : null;
        })}
        {/* members = empty boxes; they travel to the list column and get their tick (S17 -> S18) */}
        <g opacity={listOp}>
          {SATS.map((s, k) => {
            const reach = ease(f, 290 + k * 12, 304 + k * 12);   // grows only after its spoke line has fully arrived
            const r = SAT_R * reach;
            if (r < 1) return null;
            const q = easeIO(f, 488 + k * 8, 538 + k * 8);
            const cx = s.x + (ROW_X - s.x) * q, cy = s.y + (ROWS_Y[k] - s.y) * q;
            const t = easeIO(f, ROW_AT[k], ROW_AT[k] + 24);
            return (
              <g key={k}>
                <circle cx={cx} cy={cy} r={r} fill="rgba(0,0,0,0.4)" stroke={CREAM} strokeWidth={4} />
                {t > 0.02 && <circle cx={cx} cy={cy} r={r} fill={RED} opacity={t} stroke={CREAM} strokeWidth={4} />}
                {t > 0.02 && (
                  <>
                    <clipPath id={`ck${k}`}><rect x={cx - 30} y={cy + 22 - 44 * t} width={60} height={44 * t} /></clipPath>
                    <path d={`M${cx - 15} ${cy + 1} L${cx - 4} ${cy + 12} L${cx + 15} ${cy - 11}`} fill="none" stroke={CREAM} strokeWidth={7} strokeLinecap="butt" strokeLinejoin="miter" clipPath={`url(#ck${k})`} />
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      {/* ring labels (S16) */}
      {RINGS.map((rg, i) => (
        <WipeText key={i} text={rg.t} at={40 + i * 22} until={150} frame={f} x={rg.x - 200} y={RY + R + 14} w={400} size={48} align="center" />
      ))}
      {/* shield hub (S17): same shield as the union state in scene C */}
      <div style={{position: 'absolute', inset: 0, opacity: hubOp}}>
        <RiseIcon f={f} at={190} left={HUB.x - 100} top={HUB.y - 100} size={200} name="shield" />
      </div>
      <WipeText text="THỐNG NHẤT" at={250} until={456} frame={f} x={HUB.x - 250} y={HUB.y + 112} w={500} size={48} align="center" />
      {/* list labels (S18) */}
      {ROW_TEXT.map((t, k) => (
        <WipeText key={k} text={t} at={ROW_AT[k] + 6} until={756} frame={f} x={ROW_X + 84} y={ROWS_Y[k] - 38} w={1100} size={70} align="left" />
      ))}
    </>
  );
};

/* ---------- D4 (S19): Lenin's role. Flat portrait slides in from the left, name and role rise. ---------- */
const D4: React.FC<{f: number}> = ({f}) => {
  if (f < 772) return null;
  const at = 780, W = 422, H = 640, X = 420, Y = 200;
  const p = ease(f, at, at + 40);
  const off = (1 - p) * 900;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, opacity: ease(f, at, at + 14),
        translate: `${-off}px ${Math.sin((f - at) / 42) * 4}px`, rotate: `${-1.5 - (1 - p) * 7}deg`}}>
        <div style={{position: 'absolute', left: 14, top: 14, width: W, height: H, background: 'rgba(0,0,0,0.5)'}} />
        <Img src={staticFile('photo/lenin_1920.jpg')} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
      </div>
      <Cap text="HÌNH THÀNH LIÊN BANG XÔ VIẾT" f={f} at={776} y={70} size={72} />
      <Cap text="V.I. LÊ-NIN" f={f} at={810} y={360} size={130} left={940} />
      <WipeText text="VAI TRÒ ĐẶC BIỆT QUAN TRỌNG" at={846} frame={f} x={940} y={540} w={900} size={54} align="left" color={RED} />
    </>
  );
};

/* ---------- the real scene ---------- */
export const RealD: React.FC = () => {
  const n = useCurrentFrame();
  const f = cutFrame(n, CUTS_D);
  return (
    <RealScene shots={SHOTS} frame={f} total={D_OLD}>
      <Strip f={f} at={4} />
      <Flow f={f} />
      {/* S16 */}
      <Cap text="LÝ DO THỨ BA" f={f} at={6} until={70} />
      <Cap text="CÁC NƯỚC CỘNG HÒA GẮN BÓ" f={f} at={80} until={176} size={90} />
      {/* S17 */}
      <Cap text="ĐỂ PHÁT HUY SỨC MẠNH CHUNG" f={f} at={205} until={322} size={88} />
      <Cap text="CƠ CẤU NHÀ NƯỚC THỐNG NHẤT" f={f} at={334} until={400} size={88} />
      <Cap text="PHỐI HỢP CHẶT CHẼ" f={f} at={412} until={456} color={RED} />
      {/* S18 */}
      <Cap text="LIÊN BANG XÔ VIẾT RA ĐỜI" f={f} at={476} until={588} size={92} />
      <Cap text="XUẤT PHÁT TỪ BỐN YÊU CẦU" f={f} at={600} until={756} size={92} />
      {/* S19 */}
      <D4 f={f} />
    </RealScene>
  );
};
