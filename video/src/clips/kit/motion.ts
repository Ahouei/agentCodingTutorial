import type { CSSProperties } from 'react';
import { interpolate } from 'remotion';
import { OUT, clamp } from './theme';

/** 0 → 1 from `start` over `dur` frames (ease-out unless given). */
export const prog = (f: number, start: number, dur = 16, ease = OUT) => interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: ease });
/** Enter: fade in while rising `dy` px (or sliding `dx`). */
export const enter = (f: number, start: number, dur = 16, dy = 24, dx = 0): CSSProperties => {
  const p = prog(f, start, dur);
  return { opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)` };
};
/** A small "pop": 0.9 → over → 1. */
export const pop = (f: number, start: number, dur = 10, over = 1.1) => interpolate(f, [start, start + dur * 0.5, start + dur], [0.9, over, 1], clamp);
/** Linear fade between two frames (1 → 0 by default). */
export const fade = (f: number, a: number, b: number, from = 1, to = 0) => interpolate(f, [a, b], [from, to], clamp);
/** A short horizontal shake (the missed-call wobble): 0, +7, −6, +4, −2, 0 over 10 frames, starting at `at`. */
export const shake = (f: number, at: number, amp = 1) => amp * interpolate(f - at, [0, 2, 4, 6, 8, 10], [0, 7, -6, 4, -2, 0], clamp);
/** A press: 1 → 0.94 → 1 over 6 frames, starting at `at`. */
export const press = (f: number, at: number) => interpolate(f - at, [0, 3, 6], [1, 0.94, 1], clamp);
/** Characters of `text` typed by frame `f`, one every `per` frames from `start`. */
export const typed = (f: number, start: number, text: string, per = 1.5) => text.slice(0, Math.max(0, Math.min(text.length, Math.floor((f - start) / per))));
