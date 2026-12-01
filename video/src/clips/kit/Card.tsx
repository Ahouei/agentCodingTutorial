import type { ReactNode } from 'react';
import { Box, sticker } from './Box';
import { fade, pop, prog } from './motion';
import { Strike } from './Strike';
import { C, DISPLAY } from './theme';

/**
 * Sticker card with an icon on top, a title, and a coloured tag at the bottom (clip 01, scene 6).
 * - `at`: enters (18 frames) sliding `from` px sideways (0 = rises 24 px instead); `rot` tilts it.
 * - `tagAt`: the tag pops in; `strikeAt`: a coral strike is drawn, then the card dims to 0.45.
 * - `outAt`: fades out over 14 frames.
 */
export function Card({
  f,
  cx,
  cy = 480,
  w = 420,
  h = 460,
  rot = 0,
  at,
  from = 0,
  icon,
  title,
  titleSize = 48,
  tag,
  tagBg = C.butter,
  tagIcon,
  tagAt,
  tagW = 290,
  strikeAt,
  flipStrike,
  outAt,
  dimTo = 0.45,
}: {
  f: number;
  cx: number;
  cy?: number;
  w?: number;
  h?: number;
  rot?: number;
  at: number;
  from?: number;
  icon?: ReactNode;
  title: ReactNode;
  titleSize?: number;
  tag?: ReactNode;
  tagBg?: string;
  tagIcon?: ReactNode;
  tagAt?: number;
  tagW?: number;
  strikeAt?: number;
  flipStrike?: boolean;
  outAt?: number;
  dimTo?: number;
}) {
  if (f < at || (outAt !== undefined && f >= outAt + 16)) return null;
  const p = prog(f, at, 18);
  const dim = strikeAt === undefined ? 1 : fade(f, strikeAt + 14, strikeAt + 22, 1, dimTo);
  const gone = outAt === undefined ? 1 : fade(f, outAt, outAt + 14);
  const ta = tagAt ?? at;
  const move = from ? `translateX(${(1 - p) * from}px)` : `translateY(${(1 - p) * 24}px)`;
  return (
    <Box cx={cx} cy={cy} w={w} h={h} style={{ opacity: p * gone, transform: `${move} rotate(${rot}deg)` }}>
      <div dir="rtl" style={{ ...sticker(C.card), position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-evenly', padding: '18px 0', opacity: dim }}>
        {icon}
        <span style={{ fontFamily: DISPLAY, fontSize: titleSize, color: C.ink }}>{title}</span>
        {tag !== undefined && (
          <div style={{ width: tagW, height: 80, background: tagBg, border: `4px solid ${C.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: prog(f, ta, 6), transform: `scale(${pop(f, ta, 10, 1.08)})` }}>
            {tagIcon}
            <span style={{ fontFamily: DISPLAY, fontSize: 38, color: C.ink, paddingTop: 4 }}>{tag}</span>
          </div>
        )}
      </div>
      {strikeAt !== undefined && <Strike f={f} at={strikeAt} flip={flipStrike} w={w} h={h} />}
    </Box>
  );
}
