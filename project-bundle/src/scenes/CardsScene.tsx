import React from 'react';
import {Img, staticFile, useCurrentFrame, Easing} from 'remotion';
import {CREAM, RED} from '../lib';
import {Scene, Head, Icon, Ping, Sparks, Glint, ease, BACK} from '../kit';

export type CardsSpec = {
  kind: 'cards';
  title: string;
  bg?: string; // name in public/bg
  cardW?: number;
  cards: {label: string; icon: string; photo?: string; pos?: string; at: number}[];
  badge?: {text: string; at: number};
};

// Cards scene in the shared style: Scene (bg + grain + band transition) + Head (title + red bar).
export const CardsContent: React.FC<{spec: CardsSpec; frame: number}> = ({spec, frame}) => {
  const n = spec.cards.length;
  const CW = spec.cardW ?? 520, GAP = 50, CH = 480, LEFT = (1920 - (n * CW + (n - 1) * GAP)) / 2, TOP = 215;
  const lineP = spec.badge ? ease(frame, spec.badge.at - 10, spec.badge.at + 14) : 0;
  const badgeP = spec.badge ? ease(frame, spec.badge.at, spec.badge.at + 14) : 0;

  return (
    <>
      <Head text={spec.title} frame={frame} at={6} size={72} />

      {spec.cards.map((c, i) => {
        const p = ease(frame, c.at, c.at + 30);
        const pb = ease(frame, c.at, c.at + 34, BACK);
        const iconP = ease(frame, c.at + 10, c.at + 44, Easing.inOut(Easing.cubic));
        const lab = ease(frame, c.at + 26, c.at + 40);
        const hasPhoto = !!c.photo;
        const fs = hasPhoto ? Math.min(68, Math.floor((CW - 50) / (c.label.length * 0.47))) : 56;
        return (
          <React.Fragment key={i}>
          <Ping x={LEFT + i * (CW + GAP) + CW / 2} y={TOP + CH / 2} at={c.at + 12} frame={frame} r={CW * 0.6} len={34} count={1} />
          <div style={{position: 'absolute', left: LEFT + i * (CW + GAP), top: TOP, width: CW, height: CH, opacity: p,
            translate: `0px ${(1 - pb) * 120 + Math.sin((frame - c.at) / 28 + i * 1.7) * 4}px`, rotate: `${(1 - pb) * -3}deg`, background: 'rgba(12,0,0,0.78)', border: '2px solid rgba(241,230,207,0.22)', borderTop: `8px solid ${RED}`, overflow: 'hidden'}}>
            {hasPhoto && (
              <div style={{width: CW, height: 215, overflow: 'hidden'}}>
                <Img src={staticFile(`photo/${c.photo}.jpg`)} style={{width: CW, height: 215, objectFit: 'cover', objectPosition: c.pos ?? 'center 40%'}} />
              </div>
            )}
            <div style={{display: 'flex', justifyContent: 'center', marginTop: hasPhoto ? 14 : 60}}>
              <Icon name={c.icon} p={iconP} size={hasPhoto ? 140 : 220} />
            </div>
            <div style={{textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: fs, letterSpacing: 6, color: CREAM, opacity: lab, translate: `0px ${(1 - lab) * 16}px`, marginTop: hasPhoto ? 0 : 16, whiteSpace: hasPhoto ? 'nowrap' : 'pre-line', lineHeight: 1.12, padding: hasPhoto ? 0 : '0 24px'}}>{c.label}</div>
            <Glint frame={frame} at={c.at + 24} w={CW} h={CH} />
          </div>
          </React.Fragment>
        );
      })}

      {spec.badge && (
        <>
          <Sparks x={960} y={TOP + CH + 90} at={spec.badge.at + 6} frame={frame} n={18} spread={260} />
          <div style={{position: 'absolute', left: 960 - lineP * 830, width: lineP * 1660, top: TOP + CH + 22, height: 5, background: RED}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: TOP + CH + 46, display: 'flex', justifyContent: 'center', opacity: badgeP, translate: `0px ${(1 - badgeP) * 20}px`}}>
            <div style={{background: RED, color: CREAM, fontFamily: 'Oswald', fontWeight: 700, fontSize: 64, letterSpacing: 10, padding: '2px 56px 8px'}}>{spec.badge.text}</div>
          </div>
        </>
      )}
    </>
  );
};

export const CardsScene: React.FC<{spec: CardsSpec}> = ({spec}) => {
  const frame = useCurrentFrame();
  return (
    <Scene bg={spec.bg ?? 'circle'} frame={frame}>
      <CardsContent spec={spec} frame={frame} />
    </Scene>
  );
};
