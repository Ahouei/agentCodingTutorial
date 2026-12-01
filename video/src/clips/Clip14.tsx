import type { CSSProperties } from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip14.json';
import {
  Badge,
  BigLine,
  Box,
  C,
  Caption,
  ChapterClip,
  INOUT,
  Pill,
  Pointer,
  Sfx,
  Tick,
  center,
  clamp,
  clipFrames,
  enter,
  fa,
  fade,
  lineStart,
  pop,
  press,
  prog,
  sticker,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 14 opener («حلقه‌ی ساخت»). Scenario: docs/content-v3/clips/scenarios-11-20.md, «کلیپ ۱۴».
 * Timed to public/vo/clip14-fa.wav (timing/clip14.json; word frames from raw-vo/words/clip14-body.json).
 * Built here, not in the kit: the five-station loop (Ring), the change tiles, the magnifier, the save flags and the
 * return arrow.
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/* ───────── timing (body frames; word frames in comments) ───────── */

const UNDER_AT = 76; // L1 «دور»
const RISE_AT = 92; // after «دور به دور»
const RING_AT = 106; // the empty loop is drawn
/** L2: the five stations light up on their verbs: می‌خوای, می‌سازه, نگاه, نظر, ذخیره. */
const ST_AT = [148, 185, 215, 248, 283];
const LOOP3 = { from: L('L3') + 4, to: 341 }; // «بعد» … «بعدی»: one fast turn, the counter turns to «دور ۲»
const BIT_MOVE = L('L4'); // Bit leaves the loop for his corner
const RING_SIDE = L('L4') + 14; // the loop shrinks to the right
const TILE0 = 413; // «ده» — ten tiles, 4 frames apart
const LENS_AT = 456;
const RED_AT = 538; // «پیداش»
const L5 = L('L5');
const ONE_AT = L5 + 8; // the red tile moves to the centre
const PILL_AT = 640; // «دقیقاً»
const TAP_AT = 674; // «خرابش»
const MINT_AT = TAP_AT + 6;
const L6 = L('L6');
const RING_BACK = L6 + 8;
const LINE_AT = L6 + 18;
/** L6: four flags, right to left; each lands when the dot comes round to «ذخیره کن». */
const FLAG_AT = [740, 762, 784, 806];
const FLAG_X = [830, 670, 510, 350];
const ARROW_AT = 836;
const BACK_AT = 857; // «برگردی»

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: 0, text: 'دور به دور' },
  { at: L('L2'), text: 'بخواه · بساز · ببین · نظر بده · ذخیره', size: 46 },
  { at: L('L3'), text: 'دورِ بعدی' },
  { at: L('L4'), text: 'ده تا با هم؟ بگرد' },
  { at: L5, text: 'هر دور، یه چیز' },
  { at: L6, text: 'نقطه‌ی امن' },
];

/* ───────── the five-station loop ───────── */

const RC = { x: 540, y: 460 };
const R = 260;
const ST = [
  { label: 'بخواه', bg: C.butter },
  { label: 'بساز', bg: C.sky },
  { label: 'ببین', bg: C.blush },
  { label: 'نظر بده', bg: C.coralSoft },
  { label: 'ذخیره کن', bg: C.mint },
];
/** Point on the loop at angle `deg`, clockwise from the top. */
const at = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return { x: RC.x + r * Math.sin(a), y: RC.y - r * Math.cos(a) };
};
/** Full turns use a gentler in-out (sine): with INOUT the dot would jump ~80° a frame in the middle of a turn. */
const TURN = Easing.inOut(Easing.sin);
/** Angle of the glowing dot (degrees, clockwise from the top; may run past 360). */
function dotAngle(f: number) {
  if (f >= L6) {
    // one turn per flag, ending on «ذخیره کن» (288°)
    let a = 288;
    FLAG_AT.forEach((t) => (a += 360 * prog(f, t - 20, 20, TURN)));
    return a;
  }
  let a = 0;
  for (let i = 1; i < 5; i++) a += 72 * prog(f, ST_AT[i] - 14, 14, INOUT);
  a += 432 * prog(f, LOOP3.from, LOOP3.to - LOOP3.from, TURN);
  return a;
}

function Ring({ f }: { f: number }) {
  if (f < RING_AT) return null;
  const back = f >= L6;
  if (!back && f >= L5 + 16) return null;
  if (back && f < RING_BACK) return null;
  // L4: shrink to the right. L5: fade. L6: back, small, at the top.
  const side = prog(f, RING_SIDE, 18, INOUT);
  const pIn = prog(f, RING_BACK, 16);
  const tx = back ? 0 : 270 * side;
  const ty = back ? -80 + (1 - pIn) * 24 : 10 * side;
  const s = back ? 0.65 : 1 - 0.35 * side;
  const op = back ? pIn : fade(f, L5, L5 + 14);
  const deg = dotAngle(f);
  const dot = at(deg);
  const dotOn = back ? 1 : f >= ST_AT[0] ? prog(f, ST_AT[0], 8) * fade(f, L('L4'), L('L4') + 10) : 0;
  // the station the dot is resting on gets a soft halo (L2 only)
  let halo = -1;
  for (let i = 0; i < 5; i++) if (f >= ST_AT[i] && (i === 4 || f < ST_AT[i + 1] - 14)) halo = i;
  if (f >= LOOP3.from) halo = -1;
  const segs = 72;
  return (
    <div style={{ position: 'absolute', inset: 0, transformOrigin: `${RC.x}px ${RC.y}px`, transform: `translate(${tx}px, ${ty}px) scale(${s})`, opacity: op }}>
      <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {/* the loop, drawn clockwise from the top in 72 pieces (opacity only) */}
        {Array.from({ length: segs }, (_, i) => {
          const a0 = (i * 360) / segs;
          const p0 = at(a0);
          const p1 = at(a0 + 360 / segs + 0.4);
          const o = back ? 1 : prog(f, RING_AT + (i * 20) / segs, 3);
          return <path key={i} d={`M ${p0.x} ${p0.y} A ${R} ${R} 0 0 1 ${p1.x} ${p1.y}`} fill="none" stroke={C.ink} strokeWidth={7} opacity={o} />;
        })}
        {/* direction chevrons between the stations */}
        {[36, 108, 180, 252, 324].map((a) => {
          const p = at(a);
          return (
            <g key={a} transform={`translate(${p.x} ${p.y}) rotate(${a})`} opacity={back ? 1 : prog(f, RING_AT + 20, 10)}>
              <path d="M -9 -14 L 9 0 L -9 14" fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        {/* the glowing dot (under the stations) */}
        <g opacity={dotOn}>
          <circle cx={dot.x} cy={dot.y} r={30} fill={C.butter} opacity={0.5} />
          <circle cx={dot.x} cy={dot.y} r={17} fill={C.butter} stroke={C.ink} strokeWidth={5} />
        </g>
      </svg>
      {halo >= 0 && (
        <Box cx={at(halo * 72).x} cy={at(halo * 72).y} w={204} h={204} style={{ borderRadius: '50%', background: C.butter, opacity: 0.45 * prog(f, ST_AT[halo], 8) * (halo === 4 ? fade(f, LOOP3.from - 6, LOOP3.from) : 1), transform: `scale(${pop(f, ST_AT[halo], 10, 1.06)})` }} />
      )}
      {ST.map((st, i) => {
        const p = at(i * 72);
        // in L6 «ذخیره کن» bumps each time the dot comes round
        const bump = back && i === 4 ? FLAG_AT.reduce((k, t) => k * interpolate(f - t, [0, 4, 8], [1, 1.1, 1], clamp), 1) : undefined;
        return (
          <Badge key={i} f={f} cx={p.x} cy={p.y} d={160} bg={st.bg} color={C.ink} size={40} at={back ? undefined : ST_AT[i]} scale={bump} style={{ whiteSpace: 'nowrap', lineHeight: 1 }}>
            <span dir="rtl">{st.label}</span>
          </Badge>
        );
      })}
    </div>
  );
}

/* ───────── L3 · the round counter ───────── */

function Counter({ f }: { f: number }) {
  const a = L('L3');
  if (f < a || f >= L('L4') + 12) return null;
  const out = fade(f, L('L4'), L('L4') + 10);
  const flip = f >= LOOP3.to;
  return (
    <div style={{ opacity: out }}>
      {!flip ? (
        <Pill f={f} cx={540} cy={330} at={a + 2} text={`دور ${fa(1)}`} bg={C.card} size={48} />
      ) : (
        <Pill f={f} cx={540} cy={330} at={LOOP3.to} text={`دور ${fa(2)}`} bg={C.butter} size={48} />
      )}
    </div>
  );
}

/* ───────── L4–L5 · ten changes, the magnifier, the one tile ───────── */

const TILE = 72;
const COLS = [480, 390, 300, 210, 120]; // right to left
const ROWS = [425, 515];
const TILES = ROWS.flatMap((y) => COLS.map((x) => ({ x, y })));
const BAD = 8; // second row, fourth from the right: (210, 515)

function TileFace({ kind }: { kind: 'ok' | 'bad' | 'fixed' }) {
  if (kind === 'bad')
    return (
      <svg width={34} height={34} viewBox="0 0 34 34">
        <path d="M8 8 L26 26 M26 8 L8 26" stroke={C.card} strokeWidth={6} strokeLinecap="round" />
      </svg>
    );
  if (kind === 'fixed') return <Tick p={1} size={38} />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
      <div style={{ width: 34, height: 5, borderRadius: 3, background: C.ink2 }} />
      <div style={{ width: 24, height: 5, borderRadius: 3, background: C.ink2 }} />
    </div>
  );
}

function Tiles({ f }: { f: number }) {
  if (f < TILE0 || f >= L6 + 16) return null;
  const others = fade(f, L5, L5 + 12);
  const move = prog(f, ONE_AT, 18, INOUT);
  const leave = prog(f, L6, 14);
  return (
    <>
      {TILES.map((t, i) => {
        const a = TILE0 + i * 4;
        if (f < a) return null;
        const bad = i === BAD;
        if (!bad && others <= 0) return null;
        const red = bad && f >= RED_AT;
        const mint = bad && f >= MINT_AT;
        const cx = bad ? t.x + (540 - t.x) * move : t.x;
        const cy = bad ? t.y + (470 - t.y) * move - leave * 24 : t.y;
        const sc = (bad ? 1 + 1.4 * move : 1) * pop(f, a, 10, 1.08) * (red && !mint ? interpolate(f - RED_AT, [0, 4, 8], [1, 1.12, 1], clamp) : 1) * (mint ? press(f, TAP_AT) : 1);
        return (
          <Box
            key={i}
            cx={cx}
            cy={cy}
            w={TILE}
            h={TILE}
            style={{ ...sticker(mint ? C.mint : red ? C.coral : C.butter, 18, 5), boxShadow: `5px 5px 0 ${C.ink}`, ...center, opacity: prog(f, a, 6) * (bad ? 1 - leave : others), transform: `scale(${sc})` }}
          >
            <TileFace kind={mint ? 'fixed' : red ? 'bad' : 'ok'} />
          </Box>
        );
      })}
    </>
  );
}

/** The magnifier wanders over the ten tiles and ends on the broken one. */
const LENS = [
  { x: 480, y: 425, at: LENS_AT },
  { x: 300, y: 515, at: 478 },
  { x: 120, y: 425, at: 498 },
  { x: 390, y: 515, at: 518 },
  { x: TILES[BAD].x, y: TILES[BAD].y, at: RED_AT - 2 },
];
function Lens({ f }: { f: number }) {
  if (f < LENS_AT || f >= L5 + 12) return null;
  let x = LENS[0].x;
  let y = LENS[0].y;
  for (let i = 1; i < LENS.length; i++) {
    const p = prog(f, LENS[i].at - 16, 16, INOUT);
    x += (LENS[i].x - LENS[i - 1].x) * p;
    y += (LENS[i].y - LENS[i - 1].y) * p;
  }
  const o = prog(f, LENS_AT, 10) * fade(f, L5 - 2, L5 + 8);
  return (
    <svg width={170} height={170} viewBox="0 0 170 170" style={{ position: 'absolute', left: x - 60, top: y - 60, opacity: o, transform: `translateY(${(1 - prog(f, LENS_AT, 14)) * 24}px)` }}>
      <line x1={102} y1={102} x2={150} y2={150} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
      <circle cx={60} cy={60} r={52} fill={C.card} fillOpacity={0.25} stroke={C.ink} strokeWidth={9} />
    </svg>
  );
}

/* ───────── L6 · save points ───────── */

const LINE_Y = 760;
function Flag({ f, x, at: a, glow }: { f: number; x: number; at: number; glow: number }) {
  if (f < a) return null;
  const s = pop(f, a, 10, 1.12) * glow;
  return (
    <div style={{ position: 'absolute', left: x - 20, top: LINE_Y - 92, width: 84, height: 112, opacity: prog(f, a, 6), transformOrigin: '20px 92px', transform: `scale(${s})` }}>
      <svg width={84} height={112} viewBox="0 0 84 112">
        <line x1={20} y1={92} x2={20} y2={6} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
        <path d="M 20 8 L 72 22 L 20 38 Z" fill={C.mint} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={20} cy={92} r={11} fill={C.mint} stroke={C.ink} strokeWidth={5} />
      </svg>
    </div>
  );
}

/** Quadratic curve under the line from the last flag back to the one before it. */
const ARC = { x0: FLAG_X[3], x1: FLAG_X[2], y0: LINE_Y + 34, cy: LINE_Y + 110 };
const qpt = (t: number) => ({
  x: (1 - t) * (1 - t) * ARC.x0 + 2 * (1 - t) * t * ((ARC.x0 + ARC.x1) / 2) + t * t * ARC.x1,
  y: (1 - t) * (1 - t) * ARC.y0 + 2 * (1 - t) * t * ARC.cy + t * t * ARC.y0,
});
function Timeline({ f }: { f: number }) {
  if (f < LINE_AT) return null;
  const line = prog(f, LINE_AT, 16, INOUT);
  const n = 18;
  const head = prog(f, ARROW_AT + 16, 6);
  const end = qpt(1);
  const prev = qpt(0.92);
  const ang = (Math.atan2(end.y - prev.y, end.x - prev.x) * 180) / Math.PI;
  const glow = interpolate(f - BACK_AT, [0, 5, 12], [1, 1.25, 1], clamp);
  return (
    <>
      <div style={{ position: 'absolute', left: 250, top: LINE_Y - 3, width: 680, height: 7, borderRadius: 4, background: C.ink, transformOrigin: 'right center', transform: `scaleX(${line})` }} />
      {FLAG_X.map((x, i) => (
        <Flag key={x} f={f} x={x} at={FLAG_AT[i]} glow={i === 2 ? glow : 1} />
      ))}
      <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {Array.from({ length: n }, (_, i) => {
          const a = qpt(i / n);
          const b = qpt((i + 1.15) / n);
          return <line key={i} x1={a.x} y1={a.y} x2={Math.min(b.x, end.x)} y2={b.y} stroke={C.ink} strokeWidth={7} strokeLinecap="round" opacity={prog(f, ARROW_AT + (i * 16) / n, 3)} />;
        })}
        <g transform={`translate(${end.x} ${end.y}) rotate(${ang})`} opacity={head}>
          <path d="M -20 -14 L 0 0 L -20 14" fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  // Bit: in the middle of the loop from L2, to his corner at L4, one cheer with a hop on «برگردی».
  const mv = prog(f, BIT_MOVE, 16, INOUT);
  const bx = 540 + (130 - 540) * mv;
  const by = 500 + (810 - 500) * mv;
  const bitStyle: CSSProperties = { position: 'absolute', left: bx - 75, top: by - 82, ...enter(f, L('L2') + 4, 14) };
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <BigLine f={f} at={4} text="دور به دور" underline="دور" underlineAt={UNDER_AT} rise={{ at: RISE_AT, dy: -130, scale: 0.45 }} outAt={L('L3')} />
      <Ring f={f} />
      <Counter f={f} />
      <Tiles f={f} />
      <Lens f={f} />
      {f >= PILL_AT && f < L6 + 16 && (
        <div style={{ opacity: fade(f, L6, L6 + 12) }}>
          <Pill f={f} cx={540} cy={300} at={PILL_AT} text="همین" bg={C.butter} size={48} />
        </div>
      )}
      <Pointer
        f={f}
        path={[
          { x: 800, y: 700, at: 650 },
          { x: 560, y: 490, at: TAP_AT },
        ]}
        move={18}
        outAt={TAP_AT + 14}
      />
      <Timeline f={f} />

      {showBit && f >= L('L2') + 4 && (
        <div style={bitStyle}>
          <Bit size={150} mood={f >= BACK_AT ? 'cheer' : 'happy'} hopAt={f >= BACK_AT ? BACK_AT : undefined} seed={3} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      <Audio src={staticFile('vo/clip14-fa.wav')} />

      <Sfx at={RING_AT} name="whoosh" />
      {ST_AT.map((t) => (
        <Sfx key={t} at={t} name="click" volume={0.45} />
      ))}
      <Sfx at={LOOP3.from} name="whoosh" />
      <Sfx at={RED_AT} name="error" volume={0.4} />
      <Sfx at={TAP_AT} name="click" volume={0.45} />
      <Sfx at={MINT_AT} name="check" volume={0.4} />
      {FLAG_AT.map((t) => (
        <Sfx key={t} at={t} name="pop" volume={0.4} />
      ))}
      <Sfx at={BACK_AT} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP14_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip14({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={14}
      label="حلقه‌ی ساخت"
      bodyFrames={T.bodyFrames}
      star={L('L5')}
      // rows in the order the outro voice says them: «مِنو و رزروِ کافه رو، دور به دور می‌سازی»
      outroLines={['منو و رزروِ کافه', 'دور به دور']}
      outroVoice="vo/clip14-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
