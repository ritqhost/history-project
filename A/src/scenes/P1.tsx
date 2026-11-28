// PART 1 narrative scenes. Each scene has its own animation family and its own background.
// S02 timeline+rings | S05 timeline+portrait | S06 flag+photo+banner | S07 crack | S08 duo icons+photo strip
import React from 'react';
import {useCurrentFrame, Easing} from 'remotion';
import {CREAM, RED} from '../lib';
import {Scene, PhotoFrame, WipeText, Draw, Icon, ease, easeIO} from '../kit';


/* ---------------- S02: "Dau the ki XX, tinh hinh the gioi co nhieu bien dong sau sac" ---------------- */
export const S02: React.FC = () => {
  const f = useCurrentFrame();
  const X0 = 160, X1 = 1760, Y = 300;
  const lineP = easeIO(f, 6, 44);
  const hi = easeIO(f, 34, 78); // red highlight 1900 -> 1920
  const years = [1900, 1905, 1910, 1915, 1920];
  return (
    <Scene bg="diag" frame={f}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
        <rect x={X0} y={Y - 9} width={(X1 - X0) * hi} height={18} fill={RED} />
        {years.map((y, i) => {
          const x = X0 + ((y - 1900) / 20) * (X1 - X0);
          const on = lineP > (x - X0) / (X1 - X0);
          return on ? (
            <g key={y}>
              <line x1={x} y1={Y - 18} x2={x} y2={Y + 18} stroke={CREAM} strokeWidth={4} />
              <text x={x} y={Y + 68} textAnchor="middle" fill={CREAM} fontFamily="Oswald" fontWeight={700} fontSize={42}>{y}</text>
            </g>
          ) : null;
        })}
        {/* shock rings (BIEN DONG) */}
        {f > 70 && [0, 1, 2].map((k) => {
          const t = ((f - 70 + k * 18) % 54) / 54;
          return <circle key={k} cx={1330} cy={590} r={26 + t * 150} fill="none" stroke={CREAM} strokeWidth={5} opacity={(1 - t) * ease(f, 70, 82)} />;
        })}
        {f > 70 && <circle cx={1330} cy={590} r={26} fill={RED} opacity={ease(f, 70, 82)} />}
      </svg>
      <WipeText text="ĐẦU THẾ KỈ XX" at={40} frame={f} x={160} y={178} w={1000} size={84} bar />
      <PhotoFrame src="palace_painting" x={170} y={430} w={650} h={390} at={52} frame={f} rot={-2} from="left" pos="center 50%" />
      <WipeText text="BIẾN ĐỘNG SÂU SẮC" at={88} frame={f} x={1030} y={770} w={600} size={56} align="center" color={RED} />
    </Scene>
  );
};

/* ---------------- S05: 1917, October Revolution, Lenin ---------------- */
export const S05: React.FC = () => {
  const f = useCurrentFrame();
  const AX = 260, BX = 1200, Y = 260;
  const lineP = easeIO(f, 4, 42);
  const nodeB = ease(f, 40, 52);
  return (
    <Scene bg="grid" frame={f}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={AX} y1={Y} x2={AX + (BX - AX) * lineP} y2={Y} stroke={CREAM} strokeWidth={5} />
        <circle cx={AX} cy={Y} r={11} fill={CREAM} />
        <circle cx={BX} cy={Y} r={16 * nodeB} fill={RED} stroke={CREAM} strokeWidth={4} />
        {f > 42 && [0, 1].map((k) => {
          const t = ((f - 42 + k * 25) % 50) / 50;
          return <circle key={k} cx={BX} cy={Y} r={16 + t * 60} fill="none" stroke={CREAM} strokeWidth={3} opacity={(1 - t) * 0.8} />;
        })}
      </svg>
      <WipeText text="ĐẦU THẾ KỈ XX" at={8} frame={f} x={160} y={170} w={500} size={40} />
      <WipeText text="1917" at={44} frame={f} x={BX - 300} y={120} w={600} size={120} align="center" />
      <WipeText text="CÁCH MẠNG THÁNG MƯỜI NGA" at={56} frame={f} x={BX - 480} y={290} w={960} size={52} align="center" color={RED} />
      <PhotoFrame src="palace_storm" x={150} y={430} w={700} h={400} at={62} frame={f} rot={-1.5} from="left" pos="center 60%" />
      <PhotoFrame src="lenin_portrait" x={1000} y={400} w={400} h={440} at={112} frame={f} rot={1.5} from="right" pos="center 18%" />
      <WipeText text="V.I." at={134} frame={f} x={1450} y={470} w={380} size={96} />
      <WipeText text="LÊ-NIN" at={142} frame={f} x={1450} y={570} w={380} size={96} />
      <WipeText text="ĐẢNG BÔN-SÊ-VÍCH" at={158} frame={f} x={1450} y={690} w={420} size={38} color={RED} bar />
    </Scene>
  );
};

/* ---------------- S06: Soviet government, new era (flag rises, photo, banner sequence) ---------------- */
const flagPath = (f: number, w: number, h: number) => {
  const top: string[] = [], bot: string[] = [];
  for (let x = 0; x <= w; x += 20) {
    const y = Math.sin(x / 70 + f / 6) * 16 * (x / w);
    top.push(`${x} ${y.toFixed(1)}`);
    bot.push(`${w - x} ${(h + Math.sin((w - x) / 70 + f / 6) * 16 * ((w - x) / w)).toFixed(1)}`);
  }
  return `M${top.join(' L')} L${bot.join(' L')} Z`;
};
const star = (cx: number, cy: number, R: number) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? R * 0.4 : R;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
};
export const S06: React.FC = () => {
  const f = useCurrentFrame();
  const rise = easeIO(f, 6, 56);
  return (
    <Scene bg="rays" frame={f}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs><clipPath id="sky"><rect x={0} y={0} width={900} height={700} /></clipPath></defs>
        <line x1={210} y1={150} x2={210} y2={700} stroke={CREAM} strokeWidth={10} />
        <circle cx={210} cy={142} r={12} fill={CREAM} />
        <g clipPath="url(#sky)">
          <g transform={`translate(214 ${170 + (1 - rise) * 520})`}>
            <path d={flagPath(f, 560, 340)} fill={RED} />
            <path d={star(110, 100, 62)} fill={CREAM} />
          </g>
        </g>
      </svg>
      <PhotoFrame src="lenin_speech" x={900} y={170} w={860} h={500} at={44} frame={f} rot={1.5} from="right" pos="center 30%" />
      <WipeText text="CHÍNH QUYỀN XÔ VIẾT ĐƯỢC THÀNH LẬP" at={74} until={150} frame={f} x={100} y={735} w={1720} size={72} align="center" />
      <WipeText text="MỘT THỜI KÌ MỚI" at={158} until={194} frame={f} x={100} y={735} w={1720} size={84} align="center" color={RED} />
      <WipeText text="PHONG TRÀO CÁCH MẠNG THẾ GIỚI" at={202} frame={f} x={100} y={735} w={1720} size={72} align="center" color={RED} />
    </Scene>
  );
};

/* ---------------- S07: "Tuy nhien..." the victory bar cracks ---------------- */
export const S07: React.FC = () => {
  const f = useCurrentFrame();
  const fill = easeIO(f, 12, 62);
  const split = easeIO(f, 84, 110);
  const crack = ease(f, 68, 84, Easing.linear);
  const BX = 360, BW = 1200, BY = 400, BH = 76;
  const bar = (clip: string, dx: number, rot: number, origin: string) => (
    <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, clipPath: clip, translate: `${dx}px ${split * 14}px`, rotate: `${rot}deg`, transformOrigin: origin}}>
      <div style={{position: 'absolute', inset: 0, border: `5px solid ${CREAM}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 5, top: 5, bottom: 5, width: (BW - 10) * fill, background: CREAM}} />
    </div>
  );
  return (
    <Scene bg="crackdark" frame={f}>
      <WipeText text="THẮNG LỢI CỦA CÁCH MẠNG" at={4} frame={f} x={BX} y={262} w={BW} size={64} align="center" />
      <div style={{position: 'absolute', left: 960 - 60 * split, top: BY - 40, width: 120 * split, height: BH + 80, background: RED, opacity: 0.55 * split}} />
      {bar('inset(0 50% 0 0)', -34 * split, -3 * split, 'left bottom')}
      {bar('inset(0 0 0 50%)', 34 * split, 3 * split, 'right bottom')}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <Draw d={`M960 ${BY - 24} L944 ${BY + 14} L976 ${BY + 40} L950 ${BY + 78} L968 ${BY + BH + 24}`} p={crack} color={RED} width={9} />
      </svg>
      <WipeText text="KHÓ KHĂN CHƯA CHẤM DỨT" at={100} frame={f} x={160} y={600} w={1600} size={104} align="center" color={RED} bar />
    </Scene>
  );
};

/* ---------------- S08: civil war + foreign intervention ---------------- */
export const S08: React.FC = () => {
  const f = useCurrentFrame();
  const pA = ease(f, 6, 24), pB = ease(f, 56, 74);
  const iA = ease(f, 14, 50, Easing.inOut(Easing.cubic)), iB = ease(f, 64, 100, Easing.inOut(Easing.cubic));
  const osc = f > 50 ? Math.sin((f - 50) / 6) * 8 : 0;
  const panel = (x: number, p: number): React.CSSProperties => ({position: 'absolute', left: x, top: 150, width: 800, height: 340, opacity: p, translate: `0px ${(1 - p) * 70}px`,
    background: 'rgba(12,0,0,0.78)', border: '2px solid rgba(241,230,207,0.22)', borderTop: `8px solid ${RED}`});
  return (
    <Scene bg="stripes" frame={f}>
      <div style={panel(110, pA)} />
      <div style={panel(1010, pB)} />
      <div style={{position: 'absolute', left: 110 + 800 / 2 - 100 + osc, top: 172, opacity: pA}}><Icon name="clash" p={iA} size={200} /></div>
      <div style={{position: 'absolute', left: 1010 + 800 / 2 - 100, top: 172, opacity: pB, scale: String(1 + (f > 100 ? Math.sin((f - 100) / 6) * 0.04 : 0))}}><Icon name="inward" p={iB} size={200} /></div>
      <WipeText text="NỘI CHIẾN" at={30} frame={f} x={110} y={392} w={800} size={64} align="center" />
      <WipeText text="CAN THIỆP TỪ BÊN NGOÀI" at={80} frame={f} x={1010} y={396} w={800} size={56} align="center" color={RED} />
      <PhotoFrame src="army_poster" x={110} y={525} w={800} h={300} at={112} frame={f} rot={-1} from="left" pos="center 14%" />
      <PhotoFrame src="foreign_parade" x={1010} y={525} w={800} h={300} at={126} frame={f} rot={1} from="right" pos="center 50%" />
    </Scene>
  );
};
