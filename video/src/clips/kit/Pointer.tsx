import { fade, prog } from './motion';
import { C, INOUT } from './theme';

/**
 * The pointer (ink dot, 36 px, opacity 0.85). It appears at `path[0]` at `path[0].at` (8-frame fade), then moves to each
 * next point so that it arrives exactly at that point's `at` (moves take `move` frames, INOUT). From `outAt` it fades
 * (8 frames). Pair a press (`press(f, at)` in kit/motion) with each arrival.
 */
export function Pointer({ f, path, outAt, move = 10 }: { f: number; path: { x: number; y: number; at: number }[]; outAt: number; move?: number }) {
  if (f < path[0].at || f >= outAt + 10) return null;
  let x = path[0].x;
  let y = path[0].y;
  for (let i = 1; i < path.length; i++) {
    const p = prog(f, path[i].at - move, move, INOUT);
    x += (path[i].x - path[i - 1].x) * p;
    y += (path[i].y - path[i - 1].y) * p;
  }
  return <div style={{ position: 'absolute', left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: '50%', background: C.ink, opacity: 0.85 * prog(f, path[0].at, 8) * fade(f, outAt, outAt + 8) }} />;
}
