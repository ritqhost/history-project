import React from 'react';
import {Composition, Folder} from 'remotion';
import {S01Title} from './scenes/S01Title';
import {Generic} from './scenes/Generic';
import {MapScene} from './scenes/MapScene';
import {CardsScene} from './scenes/CardsScene';
import {SPECS} from './specs';
import {S02, S04, S05, S06, S07, S08} from './scenes/P1';
import {RealA, REAL_A_FRAMES} from './scenes/RealA';
import {RealB, REAL_B_FRAMES} from './scenes/RealB';
import {RealC, REAL_C_FRAMES} from './scenes/RealC';
import {RealD, REAL_D_FRAMES} from './scenes/RealD';
import {RealE, REAL_E_FRAMES} from './scenes/RealE';
import {RealF, REAL_F_FRAMES} from './scenes/RealF';
import {RealG, REAL_G_FRAMES} from './scenes/RealG';
import {RealH, REAL_H_FRAMES} from './scenes/RealH';
import {RealI, REAL_I_FRAMES} from './scenes/RealI';
import {RealJ, REAL_J_FRAMES} from './scenes/RealJ';
import {RealK, REAL_K_FRAMES} from './scenes/RealK';
import {RealL, REAL_L_FRAMES} from './scenes/RealL';

const CUSTOM: {id: string; sec: number; C: React.FC}[] = [
  {id: 'S02', sec: 5.0, C: S02},
  {id: 'S04', sec: 5.3, C: S04},
  {id: 'S05', sec: 6.8, C: S05},
  {id: 'S06', sec: 8.0, C: S06},
  {id: 'S07', sec: 5.9, C: S07},
  {id: 'S08', sec: 6.8, C: S08},
];

const W = 1920;
const H = 1080;
const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <>
  <Folder name="RealScenes">
    <Composition id="RealA" component={RealA} width={W} height={H} fps={FPS} durationInFrames={REAL_A_FRAMES} />
    <Composition id="RealB" component={RealB} width={W} height={H} fps={FPS} durationInFrames={REAL_B_FRAMES} />
    <Composition id="RealC" component={RealC} width={W} height={H} fps={FPS} durationInFrames={REAL_C_FRAMES} />
    <Composition id="RealD" component={RealD} width={W} height={H} fps={FPS} durationInFrames={REAL_D_FRAMES} />
    <Composition id="RealE" component={RealE} width={W} height={H} fps={FPS} durationInFrames={REAL_E_FRAMES} />
    <Composition id="RealF" component={RealF} width={W} height={H} fps={FPS} durationInFrames={REAL_F_FRAMES} />
    <Composition id="RealG" component={RealG} width={W} height={H} fps={FPS} durationInFrames={REAL_G_FRAMES} />
    <Composition id="RealH" component={RealH} width={W} height={H} fps={FPS} durationInFrames={REAL_H_FRAMES} />
    <Composition id="RealI" component={RealI} width={W} height={H} fps={FPS} durationInFrames={REAL_I_FRAMES} />
    <Composition id="RealJ" component={RealJ} width={W} height={H} fps={FPS} durationInFrames={REAL_J_FRAMES} />
    <Composition id="RealK" component={RealK} width={W} height={H} fps={FPS} durationInFrames={REAL_K_FRAMES} />
    <Composition id="RealL" component={RealL} width={W} height={H} fps={FPS} durationInFrames={REAL_L_FRAMES} />
  </Folder>
  <Folder name="Scenes">
    <Composition id="S01" component={S01Title} width={W} height={H} fps={FPS} durationInFrames={240} />
    {CUSTOM.map((c) => (
      <Composition key={c.id} id={c.id} component={c.C} width={W} height={H} fps={FPS} durationInFrames={Math.round(c.sec * FPS)} />
    ))}
    {SPECS.map((s) => (
      <Composition
        key={s.id}
        id={s.id}
        component={(s.kind === 'map' ? MapScene : s.kind === 'cards' ? CardsScene : Generic) as any}
        defaultProps={{spec: s}}
        width={W}
        height={H}
        fps={FPS}
        durationInFrames={s.frames}
      />
    ))}
  </Folder>
  </>
);
