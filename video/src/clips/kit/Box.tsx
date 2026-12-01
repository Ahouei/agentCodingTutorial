import type { CSSProperties, ReactNode } from 'react';
import { C, STICKER } from './theme';

/** Absolutely placed box, addressed by its centre. */
export function Box({ cx, cy, w, h, style, children }: { cx: number; cy: number; w: number; h: number; style?: CSSProperties; children?: ReactNode }) {
  return <div style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, boxSizing: 'border-box', ...style }}>{children}</div>;
}
/** The sticker look: ink outline, hard ink shadow (+8, +8). */
export const sticker = (bg: string, radius = 28, stroke = 5, shadow = true): CSSProperties => ({
  background: bg,
  border: `${stroke}px solid ${C.ink}`,
  borderRadius: radius,
  boxShadow: shadow ? STICKER : 'none',
});
export const center: CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center' };
/** A full-width row whose children are centred on the horizontal line y = `top` (zero height). */
export const rowAt = (top: number): CSSProperties => ({ position: 'absolute', left: 0, right: 0, top, height: 0, ...center });
