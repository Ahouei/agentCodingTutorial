import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip16.json';
import {
  BODY,
  Box,
  C,
  Caption,
  ChapterClip,
  DISPLAY,
  INOUT,
  MONO,
  Phone,
  Pill,
  Pointer,
  Sfx,
  Tick,
  center,
  clamp,
  clipFrames,
  enter,
  fade,
  lineStart,
  pop,
  press,
  prog,
  shake,
  sticker,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 16 opener: «انتشار خودکار». Built to docs/content-v3/clips/scenarios-11-20.md (section «کلیپ ۱۶») and timed
 * to public/vo/clip16-fa.wav. Line starts come from timing/clip16.json; word frames (W) from
 * raw-vo/words/clip16-body.json (body frame = round(seconds × 30)).
 * L1–L3: the café menu on a phone shows a wrong price; a Rollback lever brings the previous version back.
 * L4–L5: a conveyor with three gates (Build, Test, Deploy) that lets good packages through and stops a bad one.
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  change: 47, // L1 «عوض»: the latte price changes
  latte: 145, // L1 «لاته»: the latte row lights up
  zero: 216, // L1 «یه صفر» («یه» 216, «صفر» 224): ring + error
  buzz: 224, // L1 «صفر»: the phone shakes
  hurry: 314, // L2 «عجله نه»: the pointer appears
  goBack: 353, // L2 «برمی‌گردی»: the lever is pulled
  version: 379, // L2 «نسخه‌ی»: «نسخه ۱۱» turns mint
  previous: 389, // L2 «قبلی»: the price goes back
  rollback: 434, // L2 «رُول‌بَک»: the lever label pulses
  calm: 483, // L3 «خیالِ راحت»: «زنده» turns green
  line: 626, // L4 «خطِ تولید»: the gates come in
  every: 671, // L4 «هر تغییر»: the first package comes in
  built: 710, // L4 «ساخته»
  tested: 755, // L4 «تست»
  only: 788, // L4 «فقط»: the bad package comes in
  healthy: 811, // L4 «سالم»: Test turns red and stops it
  deploy: 832, // L4 «منتشر»
  auto: 864, // L5 «خودکار»
};
const STAR = L('L2');

/* ───────── caption bar ───────── */

/** L4's caption has arrows, which Lalezar lacks: it is drawn by `ArrowCaption` while the kit bar is hidden. */
const CAPS: Cap[] = [
  { at: L('L1') + 2, text: 'لاته: ۹٬۰۰۰ ؟!' },
  { at: L('L2'), text: 'اول: Rollback' },
  { at: L('L3'), text: 'حالا با خیالِ راحت' },
  { at: L('L4'), text: null },
  { at: L('L5'), text: 'خودکار، هر بار' },
];

/** A left arrow in ink (the flow goes right to left). */
const Arrow = () => (
  <svg width={46} height={30} viewBox="0 0 46 30" style={{ flex: 'none' }}>
    <path d="M42 15 H8 M18 5 L6 15 L18 25" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Mono = ({ children }: { children: ReactNode }) => (
  <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 52 * 0.78 }}>
    {children}
  </span>
);

/** The kit caption bar, drawn with the same look and motion, holding «Build ← Test ← Deploy» (arrows drawn). */
function ArrowCaption({ f, from, to }: { f: number; from: number; to: number }) {
  if (f < from || f >= to) return null;
  const p = prog(f, from, 14);
  const out = fade(f, to - 8, to);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center }}>
      <div
        dir="rtl"
        style={{
          ...sticker(C.card, 18),
          padding: '14px 36px 10px',
          height: 81,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          color: C.ink,
          whiteSpace: 'nowrap',
          opacity: p * out,
          transform: `translateY(${(1 - p) * 16}px)`,
        }}
      >
        <Mono>Build</Mono>
        <Arrow />
        <Mono>Test</Mono>
        <Arrow />
        <Mono>Deploy</Mono>
      </div>
    </div>
  );
}

/* ───────── L1–L3 · the phone with the menu ───────── */

const PH = { cx: 540, cy: 510, w: 380, h: 600 };
const SCR = { w: PH.w - 48, h: PH.h - 80 };
/** L2: the phone (with its «زنده» pill) moves right and shrinks. */
const MOVE = L('L2');
const SIDE = { x: 790, y: 480, s: 0.82 };
/** The latte price goes back to ۹۰٬۰۰۰. */
const REVERT = W.previous + 2;
/** L4: the whole first scene leaves. */
const SCENE_OUT = L('L4');

const ROWS = [
  { name: 'اسپرسو', price: '۷۰٬۰۰۰', y: 162 },
  { name: 'لاته', price: '۹۰٬۰۰۰', y: 254 },
  { name: 'چای', price: '۴۵٬۰۰۰', y: 346 },
  { name: 'کیک', price: '۱۲۰٬۰۰۰', y: 438 },
];
const PRICE_X = 96; // centre of the price column (screen coordinates)

function Price({ text, y, style }: { text: string; y: number; style?: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', left: PRICE_X - 80, top: y, width: 160, height: 0, ...center, ...style }}>
      <span dir="ltr" style={{ fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.ink, whiteSpace: 'nowrap' }}>
        {text}
      </span>
    </div>
  );
}

/** The menu page drawn inside the phone screen. */
function MenuScreen({ f }: { f: number }) {
  const toWrong = prog(f, W.change, 10);
  const back = prog(f, REVERT, 10);
  const wrong = toWrong * (1 - back); // 1 while ۹٬۰۰۰ shows
  const light = prog(f, W.latte, 8) * (1 - back);
  const ring = prog(f, W.zero, 12) * (1 - back);
  const latte = ROWS[1];
  return (
    <>
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 54, height: 0, ...center, fontFamily: DISPLAY, fontSize: 46, color: C.ink, whiteSpace: 'nowrap' }}>
        منوی کافه
      </div>
      <div style={{ position: 'absolute', left: 24, right: 24, top: 98, height: 4, borderRadius: 2, background: C.line }} />
      {/* the latte row lights up */}
      <Box cx={SCR.w / 2} cy={latte.y} w={SCR.w - 24} h={78} style={{ background: C.butterSoft, borderRadius: 16, opacity: light }} />
      {ROWS.map((r, i) => (
        <div key={r.name}>
          <div dir="rtl" style={{ position: 'absolute', right: 26, top: r.y, height: 0, display: 'flex', alignItems: 'center', fontFamily: DISPLAY, fontSize: 40, color: C.ink, whiteSpace: 'nowrap' }}>
            {r.name}
          </div>
          {i === 1 ? (
            <>
              <Price text={r.price} y={r.y} style={{ opacity: 1 - wrong, transform: `translateY(${-18 * wrong}px)` }} />
              <Price text="۹٬۰۰۰" y={r.y} style={{ opacity: wrong, transform: `translateY(${18 * (1 - wrong) * (back > 0 ? -1 : 1)}px)` }} />
            </>
          ) : (
            <Price text={r.price} y={r.y} />
          )}
          {i < ROWS.length - 1 && <div style={{ position: 'absolute', left: 24, right: 24, top: r.y + 45, height: 3, borderRadius: 2, background: C.line }} />}
        </div>
      ))}
      {/* the red ring around the wrong price */}
      <svg width={SCR.w} height={110} viewBox={`0 0 ${SCR.w} 110`} style={{ position: 'absolute', left: 0, top: latte.y - 55 }}>
        <ellipse cx={PRICE_X} cy="55" rx="82" ry="40" fill="none" stroke={C.coral} strokeWidth="6" pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - ring)} />
      </svg>
    </>
  );
}

/** «زنده»: a small round dot and the word. */
const LiveLabel = () => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
    <span style={{ width: 20, height: 20, borderRadius: '50%', background: C.card, border: `4px solid ${C.ink}`, boxSizing: 'border-box', display: 'inline-block', marginBottom: 4 }} />
    زنده
  </span>
);

function PhoneScene({ f }: { f: number }) {
  if (f >= SCENE_OUT + 16) return null;
  const k = prog(f, MOVE, 18, INOUT);
  const x = PH.cx + (SIDE.x - PH.cx) * k;
  const y = PH.cy + (SIDE.y - PH.cy) * k;
  const s = 1 + (SIDE.s - 1) * k;
  const sx = shake(f, W.buzz, 1.6);
  const green = f >= W.calm;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fade(f, SCENE_OUT, SCENE_OUT + 14), transform: `translateY(${-24 * prog(f, SCENE_OUT, 14)}px)` }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `${PH.cx}px ${PH.cy}px`, transform: `translate(${x - PH.cx + sx}px, ${y - PH.cy}px) scale(${s})` }}>
        <div style={{ position: 'absolute', inset: 0, ...enter(f, 0, 16, 24) }}>
          <Phone cx={PH.cx} cy={PH.cy} w={PH.w} h={PH.h} screen={<MenuScreen f={f} />} />
        </div>
        <div style={{ opacity: fade(f, W.calm + 6, W.calm + 10) }}>
          <Pill f={f} cx={PH.cx} cy={158} at={10} text={<LiveLabel />} bg={C.coral} size={40} />
        </div>
        {green && <Pill f={f} cx={PH.cx} cy={158} at={W.calm} text={<LiveLabel />} bg={C.mint} size={40} />}
      </div>
    </div>
  );
}

/* ───────── L2 · the Rollback lever and the three versions (left) ───────── */

const LEVER_IN = MOVE + 18;
const HOUSING = { cx: 220, cy: 340, w: 260, h: 150 };
const PIVOT = { x: 350, y: 340 };
const ARM = 170;
const UP = -62;
const DOWN = 40;
const PULL = W.goBack;
const PULL_LEN = 18;
const GRAB = PULL - 3;
const leverAngle = (f: number) => UP + (DOWN - UP) * prog(f, PULL, PULL_LEN, INOUT);
const knobAt = (f: number) => {
  const a = (leverAngle(f) * Math.PI) / 180;
  return { x: PIVOT.x + ARM * Math.cos(a), y: PIVOT.y + ARM * Math.sin(a) };
};
/** The pointer: from above, onto the knob by `GRAB`, then down with it; one point per frame (move = 1). */
const PTR_IN = W.hurry + 8;
const PTR_FROM = { x: 540, y: 150 };
const PTR_OUT = PULL + PULL_LEN + 10;
const PTR_PATH = (() => {
  const pts: { x: number; y: number; at: number }[] = [];
  const k0 = knobAt(0);
  for (let t = PTR_IN; t <= PTR_OUT; t++) {
    if (t < GRAB) {
      const p = interpolate(t, [PTR_IN + 6, GRAB], [0, 1], { ...clamp, easing: INOUT });
      pts.push({ x: PTR_FROM.x + (k0.x - PTR_FROM.x) * p, y: PTR_FROM.y + (k0.y - PTR_FROM.y) * p, at: t });
    } else {
      pts.push({ ...knobAt(t), at: t });
    }
  }
  return pts;
})();

const VERSIONS = [
  { label: 'نسخه ۱۲', y: 537 },
  { label: 'نسخه ۱۱', y: 607, good: true },
  { label: 'نسخه ۱۰', y: 677 },
];
const ROW_W = 300;
const ROW_H = 56;
const MINT_AT = W.version;

function Lever({ f }: { f: number }) {
  const a = leverAngle(f);
  const k = knobAt(f);
  const pulse = interpolate(f - W.rollback, [0, 5, 12], [1, 1.1, 1], clamp);
  const knobScale = press(f, GRAB + 1);
  return (
    <>
      <Box cx={HOUSING.cx} cy={HOUSING.cy} w={HOUSING.w} h={HOUSING.h} style={{ ...sticker(C.card), ...center, paddingRight: 34 }}>
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.ink, transform: `scale(${pulse})` }}>Rollback</span>
      </Box>
      <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <g transform={`rotate(${a} ${PIVOT.x} ${PIVOT.y})`}>
          <line x1={PIVOT.x} y1={PIVOT.y} x2={PIVOT.x + ARM} y2={PIVOT.y} stroke={C.ink} strokeWidth="16" strokeLinecap="round" />
        </g>
        <circle cx={PIVOT.x} cy={PIVOT.y} r="24" fill={C.ink} />
        <circle cx={PIVOT.x} cy={PIVOT.y} r="9" fill={C.card} />
        <g transform={`translate(${k.x} ${k.y}) scale(${knobScale})`}>
          <circle cx="5" cy="5" r="34" fill={C.ink} />
          <circle cx="0" cy="0" r="34" fill={C.coral} stroke={C.ink} strokeWidth="5" />
        </g>
      </svg>
    </>
  );
}

function VersionList({ f }: { f: number }) {
  const mint = prog(f, MINT_AT, 8);
  return (
    <>
      {VERSIONS.map((v, i) => (
        <Box key={v.label} cx={HOUSING.cx} cy={v.y} w={ROW_W} h={ROW_H} style={{ ...sticker(C.card, 18, 4), overflow: 'hidden' }}>
          {i === 0 && <div style={{ position: 'absolute', inset: 0, background: C.coralSoft, opacity: 1 - mint }} />}
          {v.good && <div style={{ position: 'absolute', inset: 0, background: C.mint, opacity: mint }} />}
          <div dir="rtl" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 36, color: C.ink, paddingTop: 4, whiteSpace: 'nowrap' }}>{v.label}</span>
            {v.good && <Tick p={1} size={36} />}
          </div>
        </Box>
      ))}
    </>
  );
}

function RollbackScene({ f }: { f: number }) {
  if (f < LEVER_IN || f >= SCENE_OUT + 16) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fade(f, SCENE_OUT, SCENE_OUT + 14), transform: `translateY(${-24 * prog(f, SCENE_OUT, 14)}px)` }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, LEVER_IN, 16, 24) }}>
        <VersionList f={f} />
        <Lever f={f} />
      </div>
      <Pointer f={f} path={PTR_PATH} outAt={PTR_OUT} move={1} />
    </div>
  );
}

/* ───────── L4–L5 · the conveyor with Build, Test, Deploy ───────── */

const BELT_IN = SCENE_OUT + 16;
const BELT = { top: 535, h: 46 };
/** Gates, first on the right (Persian order): the package travels right to left. */
const GATES = [
  { x: 840, label: 'Build', at: W.line },
  { x: 540, label: 'Test', at: W.line + 9 },
  { x: 240, label: 'Deploy', at: W.line + 18 },
];
const OPEN = 62; // half the opening between the posts
const POST = 22;
const BEAM = { top: 301, h: 64, w: 196 };
const PKG = { w: 104, h: 84 };
const PKG_Y = BELT.top - PKG.h / 2 - 1;

/** Moves of the packages in L4 (x of the package centre; each move INOUT, arriving at `at`). */
type Move = { to: number; at: number; dur: number };
const pathX = (f: number, x0: number, moves: Move[]) => {
  let x = x0;
  for (const m of moves) {
    const p = prog(f, m.at - m.dur, m.dur, INOUT);
    x += (m.to - x) * p;
    if (p < 1) break;
  }
  return x;
};
const AT_BUILD = W.built + 2;
const AT_TEST = W.tested + 3;
const AT_DEPLOY = W.deploy + 1;
const BLOCK = W.healthy;
const PKG1: Move[] = [
  { to: 990, at: W.every + 18, dur: 18 },
  { to: 840, at: AT_BUILD, dur: 16 },
  { to: 540, at: AT_TEST, dur: 16 },
  { to: 390, at: AT_TEST + 22, dur: 16 },
  { to: 240, at: AT_DEPLOY, dur: 16 },
];
const PKG2: Move[] = [{ to: 690, at: BLOCK - 3, dur: 22 }];

/** L5: the belt runs on its own; the bad package falls; three good ones pass. */
const RUN = W.auto + 2;
const SPEED = 12;
/** Three good packages, one gate apart: at the poster frame they sit between the gates. */
const TRAIN = [1326, 1626, 1926];
const run = (f: number) => Math.max(0, f - RUN) * SPEED;
/** Frame at which a train package starting at `x0` reaches gate `g`. */
const passAt = (x0: number, g = 0) => RUN + Math.round((x0 - GATES[g].x) / SPEED);
const FALL = W.auto + 2;
const RESET = W.auto;
const DONE = passAt(TRAIN[0], 2) + 3; // the first good package is out through Deploy

function Package({ x, y = PKG_Y, label, style }: { x: number; y?: number; label?: string; style?: CSSProperties }) {
  return (
    <Box cx={x} cy={y} w={PKG.w} h={PKG.h} style={{ ...sticker(C.butter, 14, 5), ...style }}>
      <div style={{ position: 'absolute', left: PKG.w / 2 - 5 - 9, top: 0, bottom: 0, width: 18, background: C.butterSoft, borderLeft: `3px solid ${C.ink}`, borderRight: `3px solid ${C.ink}`, boxSizing: 'border-box' }} />
      {label && (
        <div style={{ position: 'absolute', left: 4, right: 4, top: 18, height: 40, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 10, ...center }}>
          <span dir="ltr" style={{ fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink, whiteSpace: 'nowrap', paddingTop: 2 }}>
            {label}
          </span>
        </div>
      )}
    </Box>
  );
}

/** One gate: two posts and a beam with the stage name; `layer` paints its fill (card, mint or coral). */
function GateShape({ x, label, bg, shadow, opacity }: { x: number; label: string; bg: string; shadow: boolean; opacity: number }) {
  if (opacity <= 0) return null;
  const postH = BELT.top - (BEAM.top + BEAM.h) + 6;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      {[-1, 1].map((side) => (
        <Box key={side} cx={x + side * (OPEN + POST / 2)} cy={BEAM.top + BEAM.h - 6 + postH / 2} w={POST} h={postH} style={{ ...sticker(bg, 8, 4, shadow) }} />
      ))}
      <Box cx={x} cy={BEAM.top + BEAM.h / 2} w={BEAM.w} h={BEAM.h} style={{ ...sticker(bg, 18, 5, shadow), ...center }}>
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.ink }}>{label}</span>
      </Box>
    </div>
  );
}

function Gate({ f, i }: { f: number; i: number }) {
  const g = GATES[i];
  const passed = [AT_BUILD, AT_TEST, AT_DEPLOY][i];
  const mint = prog(f, passed, 8);
  const red = i === 1 ? prog(f, BLOCK, 6) * (1 - prog(f, RESET, 10)) : 0;
  const s = f >= passed && f < passed + 12 ? pop(f, passed, 12, 1.06) : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, g.at, 16, 24) }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `${g.x}px ${BEAM.top + BEAM.h / 2}px`, transform: `scale(${s})` }}>
        <GateShape x={g.x} label={g.label} bg={C.card} shadow opacity={1} />
        <GateShape x={g.x} label={g.label} bg={C.mint} shadow={false} opacity={mint * (1 - red)} />
        <GateShape x={g.x} label={g.label} bg={C.coral} shadow={false} opacity={red} />
      </div>
    </div>
  );
}

/** The red barrier of the Test gate: swings down across the opening at «سالم», back up in L5. */
function Barrier({ f }: { f: number }) {
  if (f < BLOCK || f >= RESET + 14) return null;
  const down = prog(f, BLOCK, 10, INOUT) * (1 - prog(f, RESET, 12, INOUT));
  const px = GATES[1].x + OPEN;
  const py = BELT.top - 108;
  const len = OPEN * 2 + 4;
  return (
    <div style={{ position: 'absolute', left: px - len, top: py - 11, width: len, height: 22, transformOrigin: `${len}px 11px`, transform: `rotate(${90 * (1 - down)}deg)`, opacity: Math.min(1, prog(f, BLOCK, 4)) * fade(f, RESET + 8, RESET + 14) }}>
      <div style={{ width: '100%', height: '100%', ...sticker(C.coral, 11, 4, false) }} />
    </div>
  );
}

/** The belt: a long sticker strip with marks that run while the belt does (L5). */
function Belt({ f }: { f: number }) {
  const off = run(f) % 60;
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, BELT_IN, 16, 24) }}>
      <Box cx={540} cy={BELT.top + BELT.h / 2} w={1180} h={BELT.h} style={{ ...sticker(C.card, 18), overflow: 'hidden' }}>
        {Array.from({ length: 22 }, (_, i) => (
          <div key={i} style={{ position: 'absolute', top: 9, width: 6, height: BELT.h - 28, borderRadius: 3, background: C.ink2, opacity: 0.55, left: 20 + i * 60 - off }} />
        ))}
      </Box>
      {/* the stand under the belt */}
      {[120, 540, 960].map((x) => (
        <Box key={x} cx={x} cy={BELT.top + BELT.h + 22} w={30} h={44} style={{ background: C.ink2, border: `4px solid ${C.ink}`, borderRadius: 8 }} />
      ))}
    </div>
  );
}

function Line({ f }: { f: number }) {
  if (f < BELT_IN) return null;
  // the first package (L4), then away to the left with the belt (L5)
  const x1 = pathX(f, 1150, PKG1) - run(f);
  // the bad package: stopped at Test, falls off the belt in L5
  const x2 = pathX(f, 1150, PKG2);
  const fall = prog(f, FALL, 18, INOUT);
  const bump = shake(f, BLOCK, 0.8);
  return (
    <>
      <Belt f={f} />
      {GATES.map((g, i) => (
        <Gate key={g.label} f={f} i={i} />
      ))}
      <Barrier f={f} />
      {f >= W.every && x1 > -80 && <Package x={x1} />}
      {f >= PKG2[0].at - PKG2[0].dur && f < FALL + 20 && (
        <Package x={x2 + bump + 40 * fall} y={PKG_Y + 230 * fall * fall} label="۹٬۰۰۰" style={{ transform: `rotate(${32 * fall}deg)`, opacity: 1 - prog(f, FALL + 8, 10) }} />
      )}
      {TRAIN.map((x0) => {
        const x = x0 - run(f);
        return f >= RUN && x > -80 && x < 1160 ? <Package key={x0} x={x} /> : null;
      })}
    </>
  );
}

/* ───────── the body ───────── */

const BIT_IN = L('L3') + 2;

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= DONE;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <RollbackScene f={f} />
      <PhoneScene f={f} />
      <Line f={f} />

      {showBit && f >= BIT_IN && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, BIT_IN, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={cheer ? DONE : undefined} seed={16} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />
      <ArrowCaption f={f} from={L('L4')} to={L('L5')} />

      {/* voice */}
      <Audio src={staticFile('vo/clip16-fa.wav')} />

      {/* effects */}
      <Sfx at={W.change} name="click" volume={0.45} />
      <Sfx at={W.zero} name="error" volume={0.4} />
      <Sfx at={W.buzz} name="buzz" volume={0.4} />
      <Sfx at={MOVE} name="whoosh" volume={0.35} />
      <Sfx at={GRAB + 1} name="click" volume={0.45} />
      <Sfx at={MINT_AT + 2} name="check" volume={0.4} />
      <Sfx at={W.calm} name="pop" volume={0.45} />
      <Sfx at={AT_BUILD} name="check" volume={0.4} />
      <Sfx at={AT_TEST} name="check" volume={0.4} />
      <Sfx at={BLOCK} name="error" volume={0.4} />
      <Sfx at={AT_DEPLOY} name="check" volume={0.4} />
      {TRAIN.map((x0) => (
        <Sfx key={x0} at={passAt(x0)} name="pop" volume={0.4} />
      ))}
      <Sfx at={DONE} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP16_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip16({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={16}
      label="انتشار خودکار"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['خطِ تولیدِ خودکار', 'برگشتن به عقب']}
      outroVoice="vo/clip16-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
