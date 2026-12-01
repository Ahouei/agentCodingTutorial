import type { CSSProperties, ReactNode } from 'react';
import { Bidi } from './Bidi';
import { sticker } from './Box';
import { pop, prog } from './motion';
import { C, DISPLAY } from './theme';

/**
 * A small coloured label (sticker, radius 18), centred on (cx, cy). From `at` it pops in (0.9 → 1.08 → 1, 10 frames).
 * Latin runs are kept left-to-right. `mono` sets the whole text in JetBrains Mono (addresses, code words).
 */
export function Pill({ f, cx, cy, at, text, bg = C.butter, size = 40, mono, shadow = true, style }: { f: number; cx: number; cy: number; at?: number; text: ReactNode; bg?: string; size?: number; mono?: boolean; shadow?: boolean; style?: CSSProperties }) {
  if (at !== undefined && f < at) return null;
  const a = at ?? -100;
  return (
    <div style={{ position: 'absolute', left: cx, top: cy, transform: 'translate(-50%, -50%)', width: 'max-content' }}>
      <div
        dir={mono ? 'ltr' : 'rtl'}
        style={{
          ...sticker(bg, 18, 4, shadow),
          padding: mono ? '10px 26px' : '10px 28px 6px',
          fontFamily: mono ? 'Mono, monospace' : DISPLAY,
          fontWeight: mono ? 700 : 400,
          fontSize: size,
          lineHeight: 1.25,
          color: C.ink,
          whiteSpace: 'nowrap',
          opacity: prog(f, a, 6),
          transform: `scale(${pop(f, a, 10, 1.08)})`,
          ...style,
        }}
      >
        {typeof text === 'string' && !mono ? <Bidi s={text} /> : text}
      </div>
    </div>
  );
}
