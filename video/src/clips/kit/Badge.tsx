import type { CSSProperties, ReactNode } from 'react';
import { Box, center } from './Box';
import { pop } from './motion';
import { C, DISPLAY } from './theme';

/**
 * A small coloured circle with a number or a sign (Lalezar, optically centred with `paddingTop`).
 * From `at` it pops 0.9 → 1.1 → 1 (10 frames); before `at` it is not drawn. `scale` overrides the pop.
 */
export function Badge({ f, cx, cy, d = 64, bg = C.coral, color = C.card, size = 34, at, scale, children, style }: { f: number; cx: number; cy: number; d?: number; bg?: string; color?: string; size?: number; at?: number; scale?: number; children: ReactNode; style?: CSSProperties }) {
  if (at !== undefined && f < at) return null;
  return (
    <Box cx={cx} cy={cy} w={d} h={d} style={{ background: bg, border: `5px solid ${C.ink}`, borderRadius: '50%', ...center, fontFamily: DISPLAY, fontSize: size, color, paddingTop: Math.round(size * 0.12), transform: `scale(${scale ?? (at === undefined ? 1 : pop(f, at))})`, ...style }}>
      {children}
    </Box>
  );
}
