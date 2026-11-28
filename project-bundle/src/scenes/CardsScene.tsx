import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, useCurrentFrame, Easing} from 'remotion';
import {CREAM, RED, Grain, Photo} from '../lib';
import {Bg, Icon, ease} from '../kit';

export type CardsSpec = {
  kind: 'cards';
  title: string;
  bg?: string; // name in public/bg; default = title glow + ghost photo (S03)
  ghost?: string;
  cardW?: number;
  cards: {label: string; icon: string; photo?: string; pos?: string; at: number}[];
  badge?: {text: string; at: number};
};

export const CardsScene: React.FC<{spec: CardsSpec}> = ({spec}) => {
  const frame = useCurrentFrame();
  const titleP = ease(frame, 4, 22);
  const barW = interpolate(frame, [14, 40], [0, 760], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const n = spec.cards.length;
  const CW = spec.cardW ?? 520, GAP = 50, LEFT = (1920 - (n * CW + (n - 1) * GAP)) / 2, TOP = 255;
  const lineP = spec.badge ? ease(frame, spec.badge.at - 10, spec.badge.at + 14) : 0;
  const badgeP = spec.badge ? ease(frame, spec.badge.at, spec.badge.at + 14) : 0;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {spec.bg ? <Bg name={spec.bg} /> : <Img src={staticFile('bg_title.jpg')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />}
      {!spec.bg && spec.ghost && <Photo src={spec.ghost} opacity={0.13} />}

      <div style={{position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', opacity: titleP, translate: `0px ${(1 - titleP) * -24}px`,
        fontFamily: 'Oswald', fontWeight: 700, fontSize: 78, letterSpacing: 9, color: CREAM}}>{spec.title}</div>
      <div style={{position: 'absolute', left: 960 - barW / 2, top: 186, width: barW, height: 6, background: RED}} />

      {spec.cards.map((c, i) => {
        const p = ease(frame, c.at, c.at + 18);
        const iconP = ease(frame, c.at + 10, c.at + 44, Easing.inOut(Easing.cubic));
        const lab = ease(frame, c.at + 26, c.at + 40);
        const hasPhoto = !!c.photo;
        const fs = Math.min(68, Math.floor((CW - 50) / (c.label.length * 0.47)));
        return (
          <div key={i} style={{position: 'absolute', left: LEFT + i * (CW + GAP), top: TOP, width: CW, height: 520, opacity: p,
            translate: `0px ${(1 - p) * 80}px`, background: 'rgba(12,0,0,0.78)', border: '2px solid rgba(241,230,207,0.22)', borderTop: `8px solid ${RED}`, overflow: 'hidden'}}>
            {hasPhoto && (
              <div style={{width: CW, height: 235, overflow: 'hidden'}}>
                <Img src={staticFile(`photo/${c.photo}.jpg`)} style={{width: CW, height: 235, objectFit: 'cover', objectPosition: c.pos ?? 'center 40%'}} />
              </div>
            )}
            <div style={{display: 'flex', justifyContent: 'center', marginTop: hasPhoto ? 16 : 70}}>
              <Icon name={c.icon} p={iconP} size={hasPhoto ? 150 : 230} />
            </div>
            <div style={{textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: fs, letterSpacing: 6, color: CREAM, opacity: lab, translate: `0px ${(1 - lab) * 16}px`, marginTop: hasPhoto ? 0 : 20, whiteSpace: 'nowrap'}}>{c.label}</div>
          </div>
        );
      })}

      {spec.badge && (
        <>
          <div style={{position: 'absolute', left: 960 - lineP * 830, width: lineP * 1660, top: TOP + 548, height: 5, background: RED}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: TOP + 575, display: 'flex', justifyContent: 'center', opacity: badgeP, translate: `0px ${(1 - badgeP) * 20}px`}}>
            <div style={{background: RED, color: CREAM, fontFamily: 'Oswald', fontWeight: 700, fontSize: 64, letterSpacing: 10, padding: '2px 56px 8px'}}>{spec.badge.text}</div>
          </div>
        </>
      )}
      <Grain frame={frame} opacity={0.16} />
      <AbsoluteFill style={{background: '#000', opacity: interpolate(frame, [0, 8], [1, 0], {extrapolateRight: 'clamp'})}} />
    </AbsoluteFill>
  );
};
