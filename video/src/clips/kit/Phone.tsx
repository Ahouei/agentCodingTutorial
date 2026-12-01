import type { CSSProperties, ReactNode } from 'react';
import { Box, center, sticker } from './Box';
import { C, BODY } from './theme';

/**
 * A phone: card body (radius 44, sticker) and a paper screen inset 24 px (radius 24, 3 px outline).
 * `screen` is drawn inside the screen (its own coordinates, clipped); `children` are drawn in frame coordinates.
 */
export function Phone({ cx = 540, cy = 520, w = 360, h = 640, screen, screenBg = C.paper, style, children }: { cx?: number; cy?: number; w?: number; h?: number; screen?: ReactNode; screenBg?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div style={{ position: 'absolute', inset: 0, ...style }}>
      <Box cx={cx} cy={cy} w={w} h={h} style={sticker(C.card, 44)} />
      <Box cx={cx} cy={cy} w={w - 48} h={h - 80} style={{ background: screenBg, border: `3px solid ${C.ink}`, borderRadius: 24, overflow: screen ? 'hidden' : undefined }}>
        {screen}
      </Box>
      {children}
    </div>
  );
}

/** A notification card (280 × 84) with a round icon on the right and a label. */
export function Notif({ cx = 540, cy, w = 280, bg, dot, icon, label, style }: { cx?: number; cy: number; w?: number; bg: string; dot: string; icon: ReactNode; label: ReactNode; style?: CSSProperties }) {
  return (
    <Box cx={cx} cy={cy} w={w} h={84} style={{ background: bg, border: `3px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', direction: 'rtl', ...style }}>
      <div style={{ width: 52, height: 52, borderRadius: '50%', background: dot, border: `3px solid ${C.ink}`, ...center, flex: 'none' }}>{icon}</div>
      <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink }}>{label}</span>
    </Box>
  );
}
