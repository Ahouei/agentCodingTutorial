import type { CSSProperties, ReactNode } from 'react';
import { Box, center } from './Box';
import { Tick } from './glyphs';
import { enter, press, prog } from './motion';
import { Bidi } from './Bidi';
import { C, DISPLAY } from './theme';

/**
 * A step row (clip 01, scene 8): card row with a tick circle on the right, the label, and room for a button on the left.
 * - `at`: the row rises 16 px in 12 frames. `doneAt` (default `at + 8`, `null` = never): the circle fills mint and
 *   a tick is drawn (8 frames); the row turns mintSoft.
 * - `button`: a butter «تأیید» button that fades in at `at` (10 frames); at `clickAt` it is pressed and turns mint ✓.
 */
export function StepRow({
  f,
  cx = 540,
  cy,
  w = 680,
  h = 76,
  label,
  size = 40,
  at,
  doneAt,
  button,
  style,
}: {
  f: number;
  cx?: number;
  cy: number;
  w?: number;
  h?: number;
  label: ReactNode;
  size?: number;
  at: number;
  doneAt?: number | null;
  button?: { at: number; clickAt?: number; text?: string };
  style?: CSSProperties;
}) {
  const done = doneAt === null ? 0 : prog(f, doneAt ?? at + 8, 8);
  const clickAt = button?.clickAt ?? 1e9;
  const clicked = f >= clickAt;
  return (
    <Box cx={cx} cy={cy} w={w} h={h} style={{ background: done > 0.5 ? C.mintSoft : C.card, border: `4px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', direction: 'rtl', ...enter(f, at, 12, 16), ...style }}>
      <div style={{ width: 48, height: 48, borderRadius: '50%', border: `4px solid ${C.ink}`, background: done > 0 ? C.mint : C.card, boxSizing: 'border-box', ...center, flex: 'none' }}>
        <Tick p={done} size={28} />
      </div>
      <span style={{ fontFamily: DISPLAY, fontSize: size, color: C.ink, paddingTop: 4, flex: 1, whiteSpace: 'nowrap' }}>{typeof label === 'string' ? <Bidi s={label} /> : label}</span>
      {button && (
        <div style={{ width: 130, height: 56, borderRadius: 18, border: `4px solid ${C.ink}`, background: clicked ? C.mint : C.butter, boxSizing: 'border-box', ...center, fontFamily: DISPLAY, fontSize: 30, color: C.ink, paddingTop: 4, opacity: prog(f, button.at, 10), transform: `scale(${press(f, clickAt)})`, flex: 'none' }}>
          {clicked ? <Tick p={1} size={34} /> : (button.text ?? 'تأیید')}
        </div>
      )}
    </Box>
  );
}
