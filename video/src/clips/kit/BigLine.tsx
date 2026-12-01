import { center } from './Box';
import { fade, prog } from './motion';
import { C, DISPLAY, INOUT } from './theme';

/**
 * Very large Lalezar line in the middle of the frame (clip 01, «خودت بسازیش!»).
 * - `at`: enters 0.9 → 1 with a fade (14 frames). `underline`: a word of `text` that gets a coral bar drawn right → left
 *   from `underlineAt` (12 frames).
 * - `rise`: from `rise.at` (16 frames, INOUT) moves up by `rise.dy` px and scales to `rise.scale`.
 * - `outAt`: fades out (10 frames).
 */
export function BigLine({
  f,
  at,
  text,
  underline,
  underlineAt,
  y = 460,
  size = 120,
  rise,
  outAt,
}: {
  f: number;
  at: number;
  text: string;
  underline?: string;
  underlineAt?: number;
  y?: number;
  size?: number;
  rise?: { at: number; dy: number; scale: number };
  outAt?: number;
}) {
  if (f < at || (outAt !== undefined && f >= outAt + 12)) return null;
  const k = rise ? prog(f, rise.at, 16, INOUT) : 0;
  const gone = outAt === undefined ? 1 : fade(f, outAt, outAt + 10);
  const p = prog(f, at, 14);
  const under = prog(f, underlineAt ?? at + 16, 12, INOUT);
  const i = underline ? text.indexOf(underline) : -1;
  return (
    <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: y + (rise ? rise.dy : 0) * k, height: 0, ...center, opacity: p * gone, transform: `scale(${(0.9 + 0.1 * p) * (1 - (1 - (rise?.scale ?? 1)) * k)})` }}>
      <span style={{ fontFamily: DISPLAY, fontSize: size, color: C.ink, whiteSpace: 'nowrap' }}>
        {i < 0 ? (
          text
        ) : (
          <>
            {text.slice(0, i)}
            <span style={{ position: 'relative', display: 'inline-block' }}>
              {underline}
              <span style={{ position: 'absolute', left: 0, right: 0, bottom: 8, height: 14, borderRadius: 7, background: C.coral, transformOrigin: 'right center', transform: `scaleX(${under})`, zIndex: -1 }} />
            </span>
            {text.slice(i + underline!.length)}
          </>
        )}
      </span>
    </div>
  );
}
