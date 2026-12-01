import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip13.json';
import {
  BODY,
  Box,
  Browser,
  C,
  Caption,
  Card,
  ChapterClip,
  DISPLAY,
  INOUT,
  Part,
  Phone,
  Pill,
  Sfx,
  Tick,
  center,
  clamp,
  clipFrames,
  enter,
  fade,
  lineStart,
  pop,
  prog,
  shake,
  sticker,
  type Cap,
  type ClipTiming,
  type PartKind,
} from './kit';

/**
 * Chapter 13 opener: «اول طراحی». Built to docs/content-v3/clips/scenarios-11-20.md (section «کلیپ ۱۳») and timed
 * to public/vo/clip13-fa.wav. Line starts come from timing/clip13.json; word frames (W) from
 * raw-vo/words/clip13-body.json (body frame = round(seconds × 30)).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  company: 145, // L1 «شرکتِ نرم‌افزاری»: the «شرکت؟» pill
  wall: 218, // L2 «دیوارِ آجری» (215–249): the brick swatch, once the browser has moved (195–215)
  lamp: 260, // L2 «چراغِ»: the pendant lamp drops in
  yellow: 274, // L2 «زرد»: the lamp lights up
  notYou: 304, // L2 «این، شما نیستین»: the «≠»
  still: 378, // L3 «هنوز» (381): the «کد: صفر خط» pill
  written: 421, // L3 «نوشته نشده»: its tick
  five: 493, // L4 «پنج دقیقه»: the mint tag
  code: 538, // L4 second sentence «عوض کردنِ کُدِ …»: the left card
  brick: 556, // L4 «کُدِ ساخته‌شده»: the brick is pulled out of the wall
  day: 608, // L4 «یه روز»: the coral tag
  mobile: 687, // L5 «رو موبایل»
  text: 731, // L5 «با متن»: the real text replaces the grey bars
  photo: 755, // L5 «عکسِ واقعی»: the real photo replaces the grey box
  approved: 863, // L5 «تأیید شد»: the stamp, Bit cheers
};
const STAR = L('L4');

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L('L1') + 2, text: 'تمیز، ولی' },
  { at: L('L2'), text: 'این شما نیستین' },
  { at: L('L3'), text: 'هنوز کدی نیست' },
  { at: L('L4'), text: 'طرح: ۵ دقیقه، کد: ۱ روز', size: 46 },
  { at: L('L5'), text: 'اول طرح، بعد «تأیید شد»', size: 46 },
];

/* ───────── shared drawings: the brick wall and the pendant lamp ───────── */

/**
 * A brick wall (sticker outline), `cols` × `rows` bricks of `bw` × `bh` with paper2 mortar, every other row offset by
 * half a brick. Coffee and coral bricks. `hole` (row, col) is left dark (a brick pulled out).
 */
function BrickWall({ w, h, bw, bh, hole }: { w: number; h: number; bw: number; bh: number; hole?: [number, number] }) {
  const rows = Math.ceil(h / bh) + 1;
  const cols = Math.ceil(w / bw) + 2;
  const gap = 6;
  const bricks: { x: number; y: number; c: string; hole: boolean }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * bw - (r % 2 ? bw / 2 : 0);
      bricks.push({ x, y: r * bh, c: (r * 3 + c * 5) % 7 < 2 ? C.coral : C.coffee, hole: !!hole && hole[0] === r && hole[1] === c });
    }
  }
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      <rect x="0" y="0" width={w} height={h} fill={C.paper2} />
      {bricks.map((b, i) => (
        <rect key={i} x={b.x + gap / 2} y={b.y + gap / 2} width={bw - gap} height={bh - gap} rx="3" fill={b.hole ? C.ink : b.c} />
      ))}
    </svg>
  );
}

/** The pendant lamp: cord from the top of the scene, a butter shade, a bulb that lights at `litAt` (flat halo and rays). */
function Lamp({ f, cx, top, cordTo, litAt }: { f: number; cx: number; top: number; cordTo: number; litAt: number }) {
  const lit = prog(f, litAt, 8);
  const shadeTop = cordTo;
  const shadeH = 86;
  const bulbY = shadeTop + shadeH + 12;
  const rays = [-60, -30, 0, 30, 60];
  return (
    <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {/* halo: a flat butterSoft disc that pops in when the lamp lights */}
      <circle cx={cx} cy={bulbY + 6} r={118} fill={C.butterSoft} opacity={lit} transform={`translate(${cx} ${bulbY + 6}) scale(${f < litAt ? 0.9 : pop(f, litAt, 12, 1.06)}) translate(${-cx} ${-bulbY - 6})`} />
      {rays.map((a) => {
        const r = (a * Math.PI) / 180;
        const x1 = cx + Math.sin(r) * 62;
        const y1 = bulbY + 6 + Math.cos(r) * 62;
        const x2 = cx + Math.sin(r) * 96;
        const y2 = bulbY + 6 + Math.cos(r) * 96;
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.butter} strokeWidth="9" strokeLinecap="round" opacity={lit} />;
      })}
      <line x1={cx} y1={top} x2={cx} y2={shadeTop + 4} stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      {/* bulb */}
      <circle cx={cx} cy={bulbY} r={24} fill={lit > 0.5 ? C.butter : C.card} stroke={C.ink} strokeWidth="5" />
      {/* shade (with the sticker shadow) */}
      <path d={`M${cx - 30 + 8} ${shadeTop + 8} h60 l60 ${shadeH} h-180 z`} fill={C.ink} />
      <path d={`M${cx - 30} ${shadeTop} h60 l60 ${shadeH} h-180 z`} fill={C.butter} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}

/* ───────── L1–L2 · the cold first design in a browser ───────── */

const BR = { cx: 540, cy: 510, w: 860, h: 600, bar: 84 };
/** L2: the browser shrinks to 0.5 and moves to the left spot (300, 480). */
const MOVE = L('L2');
const SMALL = { k: 0.5, cx: 300, cy: 480 };
const L2_OUT = L('L3'); // everything of L1–L2 fades out in 14 frames

/** The cold "software company" page (content area 850 × 503): sky bar, centred headline, three equal sharp cards. */
function CorporatePage({ f }: { f: number }) {
  const sharp = { border: `3px solid ${C.ink}`, borderRadius: 0, boxSizing: 'border-box' as const };
  return (
    <div style={{ position: 'relative', height: BR.h - 10 - BR.bar - 3, background: C.card }}>
      {/* sky top bar: a square logo on the right, three grey menu items on the left */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: C.sky, borderBottom: `3px solid ${C.ink}`, ...enter(f, 4, 14, 12) }}>
        <div style={{ position: 'absolute', right: 30, top: 14, width: 36, height: 36, background: C.ink2 }} />
        <div style={{ position: 'absolute', right: 80, top: 25, width: 110, height: 12, background: C.card }} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: 'absolute', left: 30 + i * 100, top: 26, width: 76, height: 10, background: C.card }} />
        ))}
      </div>
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', fontFamily: DISPLAY, fontSize: 52, color: C.ink, whiteSpace: 'nowrap', ...enter(f, 10, 14, 16) }}>
        راه‌حل‌های نرم‌افزاری یکپارچه
      </div>
      <div style={{ position: 'absolute', left: 425 - 190, top: 182, width: 380, height: 12, background: C.line, ...enter(f, 14, 14, 12) }} />
      <div style={{ position: 'absolute', left: 425 - 130, top: 204, width: 260, height: 12, background: C.line, ...enter(f, 14, 14, 12) }} />
      <div style={{ position: 'absolute', left: 425 - 105, top: 236, width: 210, height: 50, background: C.sky, ...sharp, ...center, fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.ink, ...enter(f, 18, 14, 12) }}>
        <span dir="rtl">درخواست دمو</span>
      </div>
      {[690, 425, 160].map((x, i) => (
        <div key={x} style={{ position: 'absolute', left: x - 115, top: 312, width: 230, height: 160, background: C.card, ...sharp, ...enter(f, 22 + i * 4, 14, 16) }}>
          <div style={{ position: 'absolute', right: 20, top: 20, width: 48, height: 48, background: C.line }} />
          <div style={{ position: 'absolute', right: 20, top: 90, width: 170, height: 10, background: C.line }} />
          <div style={{ position: 'absolute', right: 20, top: 114, width: 120, height: 10, background: C.line }} />
        </div>
      ))}
    </div>
  );
}

/** «≠», drawn (Lalezar has no such glyph): coral strokes on an ink outline, with the sticker shadow. */
const NotEqual = ({ size = 120 }: { size?: number }) => {
  const d = 'M22 44 H98 M22 76 H98 M80 18 L40 102';
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{ overflow: 'visible' }}>
      <path d={d} transform="translate(8 8)" stroke={C.ink} strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d={d} stroke={C.ink} strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d={d} stroke={C.coral} strokeWidth="15" strokeLinecap="round" fill="none" />
    </svg>
  );
};

const SWATCH = { cx: 820, cy: 595, w: 300, h: 230 };
const LAMP = { cx: 820, top: 120, cordTo: 226 };
const NE = { cx: 588, cy: 480 };

function FirstDesign({ f }: { f: number }) {
  if (f > L2_OUT + 16) return null;
  const inP = prog(f, 0, 16);
  const m = prog(f, MOVE, 20, INOUT);
  const k = 1 + (SMALL.k - 1) * m;
  const dx = (SMALL.cx - BR.cx) * m;
  const dy = (SMALL.cy - BR.cy) * m + (1 - inP) * 24;
  const out = fade(f, L2_OUT, L2_OUT + 14);
  const pillOut = fade(f, MOVE, MOVE + 10);
  const wobble = shake(f, W.notYou, 0.8);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      <div style={{ position: 'absolute', inset: 0, opacity: inP, transformOrigin: `${BR.cx}px ${BR.cy}px`, transform: `translate(${dx + wobble}px, ${dy}px) scale(${k})` }}>
        <Browser f={f} cx={BR.cx} cy={BR.cy} w={BR.w} h={BR.h} address={{ text: 'cafe-sahar.ir' }}>
          <CorporatePage f={f} />
        </Browser>
      </div>
      {/* «شرکت؟» above the browser, on «شرکتِ نرم‌افزاری» */}
      {pillOut > 0 && (
        <div style={{ position: 'absolute', inset: 0, opacity: pillOut }}>
          <Pill f={f} cx={540} cy={156} at={W.company} text="شرکت؟" bg={C.coralSoft} size={48} style={{ transform: `scale(${pop(f, W.company, 10, 1.08)}) rotate(-3deg)` }} />
        </div>
      )}
      {/* L2: the café's own texture and light, on the right */}
      {f >= W.lamp && (
        <div style={{ position: 'absolute', inset: 0, ...enter(f, W.lamp, 16, -24) }}>
          <Lamp f={f} cx={LAMP.cx} top={LAMP.top} cordTo={LAMP.cordTo} litAt={W.yellow} />
        </div>
      )}
      {f >= W.wall && (
        <Box cx={SWATCH.cx} cy={SWATCH.cy} w={SWATCH.w} h={SWATCH.h} style={{ ...sticker(C.paper2), overflow: 'hidden', ...enter(f, W.wall, 16) }}>
          <BrickWall w={SWATCH.w - 10} h={SWATCH.h - 10} bw={96} bh={44} />
        </Box>
      )}
      {f >= W.notYou && (
        <Box cx={NE.cx} cy={NE.cy} w={120} h={120} style={{ opacity: prog(f, W.notYou, 6), transform: `scale(${pop(f, W.notYou, 12, 1.15)})` }}>
          <NotEqual />
        </Box>
      )}
    </div>
  );
}

/* ───────── L3 · «کد: صفر خط» ───────── */

const L3_OUT = L('L4') - 14; // 442: leaves in 14 frames, before the first card

function ZeroCode({ f }: { f: number }) {
  if (f < W.still || f > L3_OUT + 16) return null;
  const out = fade(f, L3_OUT, L3_OUT + 14);
  const tick = prog(f, W.written, 10);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      <Pill
        f={f}
        cx={540}
        cy={470}
        at={W.still}
        bg={C.mint}
        size={96}
        style={{ padding: '22px 52px 14px', borderRadius: 28, borderWidth: 5, boxShadow: `8px 8px 0 ${C.ink}` }}
        text={
          <span dir="rtl" style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
            <span>کد: صفر خط</span>
            <span style={{ width: 96, height: 96, borderRadius: '50%', background: tick > 0 ? C.card : C.mintSoft, border: `5px solid ${C.ink}`, boxSizing: 'border-box', ...center, marginTop: -8, transform: `scale(${f < W.written ? 1 : pop(f, W.written, 10, 1.12)})` }}>
              <Tick p={tick} size={58} />
            </span>
          </span>
        }
      />
    </div>
  );
}

/* ───────── L4 ★ · design 5 minutes, built code 1 day ───────── */

const CARDS_OUT = L('L5'); // the cards fade (14 frames) before the phone comes in
const CARD = { cy: 455, w: 400, h: 480 };

/** Right card icon: a design sheet, an eraser rubbing out the top block, a new block drawn in its place. */
function EraserSheet({ f, at }: { f: number; at: number }) {
  const rub = interpolate(f, [at + 14, at + 60], [0, 1], clamp);
  const swing = rub > 0 && rub < 1 ? Math.sin((f - at) / 2.2) * 34 : 0;
  const oldBlock = 1 - prog(f, at + 22, 18);
  const newBlock = prog(f, at + 44, 14);
  return (
    <div style={{ position: 'relative', width: 230, height: 180 }}>
      <div style={{ position: 'absolute', left: 30, top: 10, width: 170, height: 166, ...sticker(C.card, 14, 4, false) }}>
        <div style={{ position: 'absolute', left: 16, right: 16, top: 16, height: 46, borderRadius: 8, background: C.sky, opacity: oldBlock }} />
        <div style={{ position: 'absolute', left: 16, right: 16, top: 16, height: 46, borderRadius: 8, background: C.butter, border: `3px solid ${C.ink}`, boxSizing: 'border-box', opacity: newBlock }} />
        <div style={{ position: 'absolute', right: 16, top: 78, width: 110, height: 9, borderRadius: 5, background: C.line }} />
        <div style={{ position: 'absolute', right: 16, top: 98, width: 80, height: 9, borderRadius: 5, background: C.line }} />
        <div style={{ position: 'absolute', left: 16, right: 16, top: 122, height: 28, borderRadius: 8, background: C.mintSoft, border: `3px solid ${C.ink}`, boxSizing: 'border-box' }} />
      </div>
      {/* the eraser */}
      <div style={{ position: 'absolute', left: 130, top: 6, width: 92, height: 50, transform: `translateX(${-50 * rub + swing}px) rotate(-18deg)`, opacity: interpolate(f, [at + 60, at + 70], [1, 0], clamp) }}>
        <div style={{ position: 'absolute', inset: 0, ...sticker(C.blush, 12, 4, false), overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 34, background: C.sky, borderRight: `4px solid ${C.ink}` }} />
        </div>
      </div>
    </div>
  );
}

/** Left card icon: a brick wall; one brick is pulled out (sliding left), leaving a dark hole, and the wall shakes. */
function PulledBrick({ f, at }: { f: number; at: number }) {
  const p = prog(f, at, 22, INOUT);
  const hole = f >= at + 2;
  const wob = shake(f, at + 20, 0.6);
  // wall 240 × 156: bricks 80 × 39; the pulled brick is row 2, column 1 (x 40 … 120, y 78 … 117)
  return (
    <div style={{ position: 'relative', width: 250, height: 180 }}>
      <div style={{ position: 'absolute', left: 5, top: 8, width: 240, height: 166, ...sticker(C.paper2, 12, 4, false), overflow: 'hidden', transform: `translateX(${wob}px)` }}>
        <BrickWall w={232} h={158} bw={80} bh={39} hole={hole ? [2, 1] : undefined} />
      </div>
      <div style={{ position: 'absolute', left: 5 + 4 + 40 + 3, top: 8 + 4 + 78 + 3, width: 74, height: 33, background: C.coral, border: `4px solid ${C.ink}`, borderRadius: 4, boxSizing: 'border-box', boxShadow: `6px 6px 0 ${C.ink}`, opacity: hole ? 1 : 0, transform: `translate(${-62 * p}px, ${30 * p}px) rotate(${-14 * p}deg)` }} />
    </div>
  );
}

/* ───────── L5 · the warm design on a phone, and the stamp ───────── */

const PH = { cx: 540, cy: 478, w: 360, h: 640 };
const PHONE_IN = CARDS_OUT + 12;
const STAMP = { cx: 668, cy: 650, d: 220 };

/** The real café "photo": a brick wall with the yellow lamp (a drawing, as everywhere in the course). */
function CafePhoto({ w, h }: { w: number; h: number }) {
  return (
    <div style={{ position: 'relative', width: w, height: h, overflow: 'hidden' }}>
      <BrickWall w={w} h={h} bw={64} bh={30} />
      <svg width={w} height={h} style={{ position: 'absolute', left: 0, top: 0 }}>
        <circle cx={w / 2} cy={86} r={48} fill={C.butterSoft} />
        <line x1={w / 2} y1={0} x2={w / 2} y2={46} stroke={C.ink} strokeWidth="4" />
        <circle cx={w / 2} cy={80} r={13} fill={C.butter} stroke={C.ink} strokeWidth="4" />
        <path d={`M${w / 2 - 16} 44 h32 l32 36 h-96 z`} fill={C.butter} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function WarmScreen({ f }: { f: number }) {
  const sw = PH.w - 48 - 6; // inner width of the screen (306)
  const txt = prog(f, W.text, 12);
  const pic = prog(f, W.photo, 12);
  const parts: PartKind[] = ['menu', 'hours', 'book'];
  return (
    <div dir="rtl" style={{ position: 'relative', width: sw, height: PH.h - 80 - 6 }}>
      {/* coffee bar */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 70, background: C.coffee, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '0 22px', ...enter(f, PHONE_IN + 6, 14, 12) }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 38, color: C.card, paddingTop: 6 }}>کافه سحر</span>
      </div>
      {/* photo: grey placeholder, then the real one */}
      <div style={{ position: 'absolute', left: 14, right: 14, top: 84, height: 140, borderRadius: 14, border: `3px solid ${C.ink}`, overflow: 'hidden', background: C.line, ...enter(f, PHONE_IN + 10, 14, 12) }}>
        <svg width={sw - 34} height={134} style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - pic }}>
          <path d={`M${(sw - 34) / 2 - 40} 96 l26 -34 l18 22 l12 -14 l24 26 z`} fill={C.card} />
          <circle cx={(sw - 34) / 2 + 24} cy={46} r={10} fill={C.card} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, opacity: pic }}>
          <CafePhoto w={sw - 34} h={134} />
        </div>
      </div>
      {/* text: grey bars, then the real line */}
      <div style={{ position: 'absolute', left: 14, right: 14, top: 236, height: 40, ...enter(f, PHONE_IN + 14, 14, 12) }}>
        <div style={{ position: 'absolute', right: 0, top: 8, width: 230, height: 10, borderRadius: 5, background: C.line, opacity: 1 - txt }} />
        <div style={{ position: 'absolute', right: 0, top: 26, width: 160, height: 10, borderRadius: 5, background: C.line, opacity: 1 - txt }} />
        <div style={{ position: 'absolute', right: 0, left: 0, top: 0, fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.ink, whiteSpace: 'nowrap', opacity: txt }}>
          قهوه‌ی دمی، کیکِ خونگی
        </div>
      </div>
      {/* the three café parts (drawn at 400 × 112 and scaled to 0.68) */}
      {parts.map((k, i) => (
        <div key={k} style={{ position: 'absolute', right: 14 - (400 * 0.32) / 2 + 2, top: 290 + i * 86 - (112 * 0.32) / 2, width: 400, height: 112, transform: 'scale(0.68)', ...{ opacity: prog(f, PHONE_IN + 18 + i * 4, 14) } }}>
          <Part kind={k} w={400} h={112} />
        </div>
      ))}
    </div>
  );
}

/** The round mint stamp «تأیید شد»: lands with a small turn (1.25 → 1, −30° → −12°). */
function Stamp({ f }: { f: number }) {
  if (f < W.approved) return null;
  const p = prog(f, W.approved, 10);
  const k = interpolate(p, [0, 0.7, 1], [1.25, 0.96, 1], clamp);
  return (
    <Box cx={STAMP.cx} cy={STAMP.cy} w={STAMP.d} h={STAMP.d} style={{ opacity: prog(f, W.approved, 4), transform: `scale(${k}) rotate(${-30 + 18 * p}deg)` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', ...sticker(C.mint, 110), ...center }}>
        <div style={{ position: 'absolute', inset: 12, borderRadius: '50%', border: `4px dashed ${C.ink}` }} />
        <span dir="rtl" style={{ fontFamily: DISPLAY, fontSize: 50, color: C.ink, paddingTop: 8, whiteSpace: 'nowrap' }}>
          تأیید شد
        </span>
      </div>
    </Box>
  );
}

function PhoneScene({ f }: { f: number }) {
  if (f < PHONE_IN) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, PHONE_IN, 16) }}>
      <Phone cx={PH.cx} cy={PH.cy} w={PH.w} h={PH.h} screenBg={C.paper} screen={<WarmScreen f={f} />} />
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const bitIn = L('L3') + 2;
  const mood = f >= W.approved ? 'cheer' : 'happy';
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <FirstDesign f={f} />
      <ZeroCode f={f} />

      {/* L4 ★: right card on the first sentence, left card on the second */}
      <Card
        f={f}
        cx={780}
        cy={CARD.cy}
        w={CARD.w}
        h={CARD.h}
        at={L('L4')}
        from={60}
        icon={<EraserSheet f={f} at={L('L4')} />}
        title="طرح"
        tag="۵ دقیقه"
        tagBg={C.mint}
        tagAt={W.five}
        tagW={250}
        outAt={CARDS_OUT}
      />
      <Card
        f={f}
        cx={300}
        cy={CARD.cy}
        w={CARD.w}
        h={CARD.h}
        at={W.code}
        from={-60}
        icon={<PulledBrick f={f} at={W.brick} />}
        title="کدِ ساخته‌شده"
        tag="۱ روز"
        tagBg={C.coral}
        tagAt={W.day}
        tagW={250}
        outAt={CARDS_OUT}
      />

      <PhoneScene f={f} />
      <Stamp f={f} />

      {showBit && f >= bitIn && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, bitIn, 14, 30) }}>
          <Bit size={150} mood={mood} hopAt={f >= W.approved ? W.approved : undefined} seed={13} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip13-fa.wav')} />

      {/* effects */}
      <Sfx at={0} name="whoosh" volume={0.35} />
      <Sfx at={W.wall} name="pop" volume={0.4} />
      <Sfx at={W.lamp} name="pop" volume={0.4} />
      <Sfx at={W.notYou} name="error" volume={0.4} />
      <Sfx at={W.written} name="check" volume={0.45} />
      <Sfx at={L('L4')} name="whoosh" volume={0.35} />
      <Sfx at={W.code} name="whoosh" volume={0.35} />
      <Sfx at={PHONE_IN} name="whoosh" volume={0.35} />
      <Sfx at={W.approved} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP13_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip13({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={13}
      label="اول طراحی"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['طرح، قبل از کد', 'نقد و تأیید']}
      outroVoice="vo/clip13-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
