/**
 * The shape of `video/src/clips/timing/clipNN.json` (written by `video/scripts/vo_timing.py`).
 * All frames are body frames at 30 fps (frame 0 = first body frame = first sample of the voice file).
 */
export type ClipTiming = {
  clip: number;
  /** Narration lines in scenario order: `id` is L1, L2, …; `start`/`end` are the first and last voiced frames. */
  lines: { id: string; start: number; end: number; text: string }[];
  /** Length of the body voice file in frames (rounded up). */
  voiceFrames: number;
  /** Body length = voiceFrames + 30 (README §1). */
  bodyFrames: number;
  /** Poster frame of the whole clip: one second before the end of the body (README §6). */
  posterFrame: number;
  outro: {
    /** Length of the outro voice file in frames (rounded up). */
    voiceFrames: number;
    /** Voiced segments of the outro file, in outro-file frames. */
    segments: { start: number; end: number }[];
    /** Suggested outro timing (outro frames; the outro voice starts at outro frame 6). */
    rows: [number, number];
    button: number;
  };
};

/** Start frame of line `id` (e.g. `L3`). Throws if the line is missing, so a typo cannot hide. */
export const lineStart = (t: ClipTiming, id: string) => {
  const l = t.lines.find((x) => x.id === id);
  if (!l) throw new Error(`timing: no line ${id} in clip ${t.clip}`);
  return l.start;
};
export const lineEnd = (t: ClipTiming, id: string) => {
  const l = t.lines.find((x) => x.id === id);
  if (!l) throw new Error(`timing: no line ${id} in clip ${t.clip}`);
  return l.end;
};
