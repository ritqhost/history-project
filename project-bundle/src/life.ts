// OPT-IN toolkit (owner, 2026-11-30, INSTRUCTIONS 0b item 35). NOT used anywhere by default.
// The owner said "too wiggly, the old version is good, add it only when needed" (example: final part01 at 26 s,
// the timeline nodes slide together and the shield grows from that one point). Use these only where the motion
// shows what the narrator says. Never on every letter, icon, photo or beat.
// All functions are pure (frame in, number out), so they render the same in Studio and in a render.

// Damped spring 0 -> 1 with overshoot. t = frames since start. zeta = damping, w = speed.
// Velocity at t=0 is zero. Peak is about 1.10 to 1.15 with the defaults, then it settles in about 30 frames.
export const spr = (t: number, w = 0.5, zeta = 0.13): number =>
  t <= 0 ? 0 : 1 - Math.exp(-zeta * t) * (Math.cos(w * t) + (zeta / w) * Math.sin(w * t));

// Pop-in for any element: scale grows with overshoot, tilt swings past zero (follow-through), y jumps past the
// final place, then idle breathing. tilt = start angle in degrees. rise = start offset in px.
export type Life = {scale: number; rotate: string; translate: string};
export const life = (f: number, at: number, o: {tilt?: number; rise?: number; from?: number; w?: number; zeta?: number; idle?: number} = {}): Life => {
  const {tilt = -9, rise = 26, from = 0.55, w = 0.5, zeta = 0.13, idle = 0} = o;
  const t = f - at;
  const s = spr(t, w, zeta);
  const done = Math.min(1, Math.max(0, (t - 30) / 20)); // idle fades in after the spring has settled
  const sway = Math.sin(t / 47) * 0.9 * idle * done;
  const bob = Math.sin(t / 34) * 3 * idle * done;
  const breathe = 1 + Math.sin(t / 28) * 0.012 * idle * done;
  return {
    scale: (from + (1 - from) * s) * breathe,
    rotate: `${tilt * (1 - s) + sway}deg`,
    translate: `0px ${(1 - s) * rise + bob}px`,
  };
};

// Per-letter version for captions: a small wave of tilt and jump, then a 2 px idle wave along the text.
export const letterLife = (f: number, at: number, i: number, size: number): Life & {o: number} => {
  const t = f - at;
  const s = spr(t, 0.55, 0.15);
  const wave = Math.sin((f - i * 3) / 26) * 2 * Math.min(1, Math.max(0, (t - 34) / 20));
  const dir = i % 2 === 0 ? -1 : 1;
  return {
    o: Math.min(1, Math.max(0, t / 8)),
    scale: 0.72 + 0.28 * s,
    rotate: `${dir * 11 * (1 - s)}deg`,
    translate: `0px ${(1 - s) * size * 0.55 + wave}px`,
  };
};
