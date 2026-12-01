import type { ReactNode } from 'react';
import { Bidi } from './Bidi';
import { sticker, center } from './Box';
import { fade, prog } from './motion';
import { C, DISPLAY } from './theme';

/**
 * One caption cue: shown from `at` until the next cue. `text: null` hides the bar. Size 52 (46 for long lines).
 * A string goes through `Bidi` (Latin runs left-to-right; «←», «✓», «✗» drawn); a node is drawn as it is.
 */
export type Cap = { at: number; text: string | ReactNode | null; size?: number; bg?: string };

/** The caption bar at y = 950: the old text fades in 8 frames, the new one rises 16 px in 14 frames. */
export function Caption({ f, caps }: { f: number; caps: Cap[] }) {
  let i = -1;
  for (let k = 0; k < caps.length; k++) if (caps[k].at <= f) i = k;
  if (i < 0) return null;
  const cap = caps[i];
  if (!cap.text) return null;
  const next = caps[i + 1];
  const p = prog(f, cap.at, 14);
  const out = next ? fade(f, next.at - 8, next.at) : 1;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center }}>
      <div
        dir="rtl"
        style={{
          ...sticker(cap.bg ?? C.card, 18),
          padding: '14px 36px 10px',
          fontFamily: DISPLAY,
          fontSize: cap.size ?? 52,
          lineHeight: 1.25,
          color: C.ink,
          whiteSpace: 'nowrap',
          opacity: p * out,
          transform: `translateY(${(1 - p) * 16}px)`,
        }}
      >
        {typeof cap.text === 'string' ? <Bidi s={cap.text} /> : cap.text}
      </div>
    </div>
  );
}
