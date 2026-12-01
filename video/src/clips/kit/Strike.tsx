import { INOUT, C } from './theme';
import { prog } from './motion';

/** The coral diagonal drawn over a card of `w × h` from `at` (14 frames). `flip` draws top-left → bottom-right. */
export function Strike({ f, at, flip, w = 420, h = 460 }: { f: number; at: number; flip?: boolean; w?: number; h?: number }) {
  const p = prog(f, at, 14, INOUT);
  // 620 is clip 01's dash length for its 420 × 460 cards; larger cards get their own diagonal.
  const len = Math.max(620, Math.ceil(Math.hypot(w - 40, h - 40)));
  return (
    <svg width={w} height={h} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
      <line x1={flip ? 20 : w - 20} y1={20} x2={flip ? w - 20 : 20} y2={h - 20} stroke={C.coral} strokeWidth={14} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} opacity={p > 0 ? 1 : 0} />
    </svg>
  );
}
