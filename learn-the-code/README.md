# Learn the code

These are the files I wrote or changed to make the video look smooth.
They are **copies** (as of the last commit). The real, working files are in `project-bundle/src/`.
Read the copies here, change the real ones there.

## Read in this order

| Step | File | What you learn |
|---|---|---|
| 1 | `src/kit.tsx` (top part) | How motion is made: frames, `interpolate`, easing |
| 2 | `src/kit.tsx` (VFX part) | Embers, glow, ripples, sparks, glint: all made from plain divs and gradients |
| 3 | `src/kit.tsx` (Transition) | The soft cut between two scenes, and the math that makes it seamless |
| 4 | `src/kit.tsx` (Scene, PhotoFrame, WipeText) | The building blocks every scene uses |
| 5 | `src/scenes/P1.tsx` (the `S04` function at the bottom) | A complete small scene in about 15 lines |
| 6 | `src/scenes/CardsScene.tsx` | A scene driven by data (`specs.ts`), not by hand-written layout |
| 7 | `src/scenes/MapScene.tsx`, `S01Title.tsx` | Bigger scenes: map with lit countries, title montage |
| 8 | `src/scenes/RealA.tsx` + `kit.tsx` (bottom: `PhotoBg`, `Beat`, `RealScene`) | A **real scene** (33 s): one photo background that dissolves, content blocks that arrive and leave, transition only at the end |
| 9 | `commands_I_ran.md`, `tools/` | How to build, render, and check the video |

## 1. The one idea behind everything: a frame is a number

Remotion draws the video one frame at a time. At 30 fps, frame 90 is second 3.
Your component asks "which frame is it?" with `useCurrentFrame()` and returns a picture for that frame.
**Nothing moves by itself.** CSS `transition` and `animation` do not work. You calculate every position from the frame number.

```tsx
const f = useCurrentFrame();
const x = interpolate(f, [0, 30], [0, 500]);   // frame 0 -> x=0, frame 30 -> x=500
```

`interpolate(frame, [from, to], [startValue, endValue])` is the tool you will use 90% of the time.
Add `{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}` so the value stops at the ends.

## 2. Easing: why the old animation looked "bricked"

A straight line from A to B (linear) looks like a machine. Real things speed up and slow down.
Easing bends the line. I use three curves (top of `kit.tsx`):

| Name | Curve | Feels like | Used for |
|---|---|---|---|
| `EXPO` `bezier(0.16, 1, 0.3, 1)` | very fast start, long soft landing | something arrives and glides to a stop | most entrances |
| `BACK` `bezier(0.34, 1.45, 0.64, 1)` | goes a little too far, then comes back | a small bounce | photos, cards |
| `SMOOTH` `bezier(0.65, 0, 0.35, 1)` | slow, fast, slow | a calm move | lines, sweeps, fades |

`ease(frame, a, b)` is my short helper: it gives a number from 0 to 1 between frame `a` and frame `b` with the EXPO curve.
Then you multiply: `translate: 0 ${(1 - p) * 80}px` means "start 80 px lower, end at 0".

**Overlap things.** Smooth motion is mostly timing: start the next thing before the last one has stopped.

## 3. VFX without a GPU

The rendering machine has no graphics card, so I avoided slow tricks (CSS `filter`, `mix-blend-mode`, blurred shadows).
Every effect is a `div` with a `radial-gradient` or `linear-gradient`, moved with `translate`:

| Effect | What it is | How |
|---|---|---|
| `Embers` | glowing specks that rise | 34 small round divs; each has its own speed and phase from `rand(i)`; position = `start - frame * speed` wrapped with `%` |
| `Ambient` | big soft red light that drifts | a huge radial gradient; `translate` uses `Math.sin(frame / 52)` so it swings slowly |
| `Sweep` | a streak of light crossing the screen | a thin tilted gradient bar; `translate` moves it for 40 frames every 116 frames |
| `Ping` | ripples, like on the map | circles whose radius grows and whose opacity falls: `opacity = (1 - t)^1.6` |
| `Sparks` | a burst that falls | 20 dots flying out at random angles; gravity = `0.5 * t * t * 150` |
| `Glint` | a shine across a photo | a bright tilted bar moving across inside a box with `overflow: hidden` |
| camera drift | the whole scene breathes | `translate`/`rotate` from `Math.sin(frame / 38)`: about 6 px and 0.2 degrees |

Why `rand(i)` and not `Math.random()`? Remotion may draw a frame more than once. `Math.random()` would give a different picture each time and the video would flicker.
`rand(i)` always gives the same number for the same `i`, so frame 90 is always the same picture.

## 4. The transition (the part with real math)

Goal: the last frame of scene N and the first frame of scene N+1 must be **identical**, so the cut is invisible.

- At the end of scene N, a red shape with a soft edge sweeps across and ends by **covering the whole screen**.
- At the start of scene N+1, the same red cover **sweeps away**.
- Both frames at the cut are 100% red, so joining the two MP4 files shows no jump.
- Proof: `tools/check_cuts.py` prints `(211, 19, 27)` for both frames.

Details in `kit.tsx`: the shape is wider than the screen (`WD`), has a soft edge of 760 px (`SOFT`), and is rotated -7 degrees.
The numbers `-350` and `-1000` are not magic: they are the positions where the soft edge is just outside the screen, even with the rotation.

**New rule from you:** a transition belongs only between *real* scenes (30 to 45 s), not between every S-number. See `STATUS.md`.

## 5. Building blocks (all in `kit.tsx`)

- `Scene` = background + light + embers + drifting content + vignette + grain + transition. Wrap every scene in it.
- `Head` = the title at the top left with a red bar. Same place in every scene, so the video feels like one style.
- `PhotoFrame` = a photo with a paper border. It flies in with a tilt, overshoots, settles, then floats. A glint and a ripple play when it lands.
- `WipeText` = text that rises letter by letter. `Array.from(text.normalize('NFC'))` splits Vietnamese text safely so tone marks are never cut.
- `Draw` + `Icon` = line icons that draw themselves (SVG `strokeDasharray`).

## 6. A whole scene in a few lines (`S04` in `P1.tsx`)

```tsx
export const S04 = () => {
  const f = useCurrentFrame();
  return (
    <Scene bg="paper" frame={f}>
      <Head text="VÔ CÙNG KHÓ KHĂN" frame={f} at={8} />
      <PhotoFrame src="women_1917" x={150} y={250} w={780} h={440} at={26} frame={f} rot={-1.5} from="left" />
      <PhotoFrame src="brodsky"    x={990} y={290} w={780} h={400} at={48} frame={f} rot={1.5}  from="right" />
      <WipeText text="CÔNG NHÂN · NÔNG DÂN" at={80} frame={f} x={260} y={715} w={1400} size={76} align="center" color={RED} />
    </Scene>
  );
};
```
Each `at` is the frame when that thing starts. Change a number, render one frame, look. That is the whole workflow.

## 7. Layout rules I follow (1920 x 1080)

- Title zone: y 40 to 150. Content: y 160 to 840. **Subtitle zone: y 860 and below, keep it empty.**
- No slow zoom. Nothing is ever fully still. Every arrival gets a small VFX beat (`Ping` or `Sparks`).

## 8. Try it yourself (small experiments)

1. In `kit.tsx`, change `Embers n = 34` to `n = 90`. Render one still. What changes? (It also renders slower.)
2. Change `EXPO` to `Easing.linear` in `ease`. Render frames 10, 20, 30 of one scene and compare. This is the "bricked" look.
3. In `S04`, change `at={26}` to `at={5}`. The photo arrives earlier.
4. In `Transition`, change `rotate: '-7deg'` to `'0deg'`. The edge becomes vertical.

## Honest notes

- I checked frames and edge colours, but I did not watch the full videos. Judge the motion with your own eyes.
- `Generic.tsx` (old slam style) is not copied here because it is no longer used.
- These copies can get old. If they differ from `project-bundle/src/`, the project files are right.
