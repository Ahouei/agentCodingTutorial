import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip15.json';
import {
  BODY,
  Badge,
  Box,
  C,
  Caption,
  ChapterClip,
  DISPLAY,
  INOUT,
  MONO,
  Phone,
  Pill,
  RequestBubble,
  Sfx,
  StepRow,
  Strike,
  Tick,
  center,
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
} from './kit';

/**
 * Chapter 15 opener («تست و رفع اشکال»). Scenario: docs/content-v3/clips/scenarios-11-20.md, «کلیپ ۱۵».
 * Timed to public/vo/clip15-fa.wav (timing/clip15.json; words from raw-vo/words/clip15-body.json, body frame = s × 30).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);
const L1 = L('L1');
const L2 = L('L2');
const L3 = L('L3');
const L4 = L('L4');
const L5 = L('L5');
const STAR = L3;

/** Word moments (body frames, from the word timestamps). */
const W = {
  done: 35, // L1 «انجام شد»
  but: 75, // L1 «ولی» (the second sentence)
  laptop: 224, // L2 «لپ‌تاپِ»
  works: 280, // L2 «کار می‌کنه»
  iphone: 315, // L2 «آیفونِ»
  spins: 359, // L2 «فقط می‌چرخه»
  proof: 399, // L3 «مدرک»
  red: 463, // L3 «قرمز»
  fix: 520, // L3 «اصلاح»
  green: 538, // L3 «سبز»
  dont: 619, // L4 «نگو»
  where: 692, // L5 «کجا»
  did: 720, // L5 «چی کار کردی»
  expect: 761, // L5 «انتظار»
  saw: 802, // L5 «چی دیدی»
  first: 878, // L5 «اول علت رو بگو»
};

/** L1 → L2: the bubble fades and Bit walks to his corner (on «لپ‌تاپِ»). */
const MOVE = 212;
const MOVE_LEN = 16;
/** L2 → L3: laptop and phone slide away. */
const AWAY = L3;
/** L3 → L4 and L4 → L5. */
const BAR_OUT = 554;
const ASK_OUT = 674;

/* ───────── small drawings (not in the kit) ───────── */

/** A cross drawn by `p` (0 → 1), the twin of the kit's Tick. */
const Cross = ({ p = 1, size = 30, color = C.ink }: { p?: number; size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <path d="M8 8 L22 22 M22 8 L8 22" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray="42" strokeDashoffset={42 * (1 - p)} />
  </svg>
);

/** Round icon: a tick or a cross in a coloured circle (geometric, so it is exactly centred). */
function Dot({ kind, d, bg, p = 1 }: { kind: 'tick' | 'cross'; d: number; bg: string; p?: number }) {
  return (
    <div style={{ width: d, height: d, borderRadius: '50%', background: bg, border: `4px solid ${C.ink}`, boxSizing: 'border-box', ...center, flex: 'none' }}>
      {kind === 'tick' ? <Tick p={p} size={d * 0.62} /> : <Cross p={p} size={d * 0.62} />}
    </div>
  );
}

/** The Persian question mark «؟» in a butter circle, drawn as a path (mirrored «?»), so it is exactly centred. */
function QuestionDot({ d }: { d: number }) {
  return (
    <div style={{ width: d, height: d, borderRadius: '50%', background: C.butter, border: `4px solid ${C.ink}`, boxSizing: 'border-box', ...center, flex: 'none' }}>
      <svg width={d * 0.6} height={d * 0.6} viewBox="0 0 30 30">
        {/* «؟» is «?» mirrored: the hook opens to the right; nudged 1.1 units right (measured ink centre) */}
        <g transform="translate(1.1 0)">
        <path d="M20 9.5 a5.5 5.5 0 1 0 -7 5.3 c-1.2 0.5 -2 1.5 -2 3 v1.6" fill="none" stroke={C.ink} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="25" r="2.6" fill={C.ink} />
        </g>
      </svg>
    </div>
  );
}

/** Open-end wrench (butter, ink outline), drawn upright; rotate it with the wrapper. */
const Wrench = ({ size = 110 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
    <g transform="rotate(-40 50 50)">
      <rect x="41" y="34" width="18" height="62" rx="9" fill={C.butter} stroke={C.ink} strokeWidth="5" />
      <path d="M41 4.2 A20 20 0 1 0 59 4.2 L56 17 H44 Z" fill={C.butter} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    </g>
  </svg>
);

/** A spinner: a light ring with an ink arc that really turns (12° a frame). */
const Spinner = ({ f, size = 40 }: { f: number; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ transform: `rotate(${f * 12}deg)`, flex: 'none' }}>
    <circle cx="20" cy="20" r="15" fill="none" stroke={C.card} strokeWidth="6" opacity={0.7} />
    <path d="M20 5 A15 15 0 0 1 35 20" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** A small bug (the bug report's icon). */
const Bug = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ overflow: 'visible' }}>
    <path d="M14 26 L4 20 M14 36 H3 M15 46 L5 54 M50 26 L60 20 M50 36 H61 M49 46 L59 54 M26 12 L21 4 M38 12 L43 4" stroke={C.ink} strokeWidth="4.5" strokeLinecap="round" />
    <ellipse cx="32" cy="38" rx="19" ry="22" fill={C.coral} stroke={C.ink} strokeWidth="5" />
    <path d="M32 18 V59" stroke={C.ink} strokeWidth="4" />
    <circle cx="32" cy="17" r="9" fill={C.ink} />
  </svg>
);

/* ───────── the booking form (same on the laptop and the phone) ───────── */

function Field({ label, h }: { label: string; h: number }) {
  return (
    <div style={{ height: h, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 16px' }}>
      <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.ink2, lineHeight: 1 }}>{label}</span>
    </div>
  );
}

/** «رزرو میز»: two fields and the coral «رزرو» button; `spinner` puts a turning circle on the button. */
function BookingForm({ f, field, button, gap, pad, spinner }: { f: number; field: number; button: number; gap: number; pad: string; spinner?: boolean }) {
  return (
    <div dir="rtl" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap, padding: pad, boxSizing: 'border-box' }}>
      <span style={{ fontFamily: DISPLAY, fontSize: 38, color: C.ink, lineHeight: 1.2, textAlign: 'center' }}>رزرو میز</span>
      <Field label="نام" h={field} />
      <Field label="ساعت" h={field} />
      <div style={{ height: button, background: C.coral, border: `4px solid ${C.ink}`, borderRadius: 18, boxSizing: 'border-box', ...center, gap: 16 }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 34, color: C.ink, paddingTop: 4 }}>رزرو</span>
        {spinner && <Spinner f={f} size={38} />}
      </div>
    </div>
  );
}

/** The laptop (right): card bezel with a paper screen (like the kit's Phone), and a base. */
const LAP = { cx: 765, cy: 410, w: 460, h: 320 };
function LaptopForm({ f, style }: { f: number; style?: CSSProperties }) {
  const top = LAP.cy + LAP.h / 2;
  return (
    <div style={{ position: 'absolute', inset: 0, ...style }}>
      <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        {/* hard shadow, then the base */}
        <path d={`M${LAP.cx - 235 + 8} ${top + 10} H${LAP.cx + 235 + 8} L${LAP.cx + 270 + 8} ${top + 44} H${LAP.cx - 270 + 8} Z`} fill={C.ink} />
        <path d={`M${LAP.cx - 235} ${top + 2} H${LAP.cx + 235} L${LAP.cx + 270} ${top + 36} H${LAP.cx - 270} Z`} fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
        <path d={`M${LAP.cx - 50} ${top + 2} V${top + 10} H${LAP.cx + 50} V${top + 2}`} fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <Box cx={LAP.cx} cy={LAP.cy} w={LAP.w} h={LAP.h} style={sticker(C.card, 28)} />
      <Box cx={LAP.cx} cy={LAP.cy} w={LAP.w - 40} h={LAP.h - 40} style={{ background: C.paper, border: `3px solid ${C.ink}`, borderRadius: 14, overflow: 'hidden' }}>
        <BookingForm f={f} field={46} button={56} gap={12} pad="8px 22px 12px" />
      </Box>
    </div>
  );
}

const PH = { cx: 285, cy: 460, w: 290, h: 520 };

/* ───────── the test bar (L3) ───────── */

const BAR = { cx: 540, cy: 450, w: 720, h: 140 };

function TestBar({ f }: { f: number }) {
  if (f < W.proof || f >= BAR_OUT + 16) return null;
  const red = prog(f, W.red, 8);
  const green = prog(f, W.green, 8);
  const gone = fade(f, BAR_OUT, BAR_OUT + 14);
  const sx = shake(f, W.red);
  const state = (show: number, child: ReactNode, at: number) => (
    <div style={{ position: 'absolute', top: 0, bottom: 0, left: 30, right: 230, ...center, gap: 22, flexDirection: 'row', direction: 'rtl', opacity: show, transform: `scale(${at ? pop(f, at, 10, 1.06) : 1})` }}>{child}</div>
  );
  return (
    <Box cx={BAR.cx} cy={BAR.cy} w={BAR.w} h={BAR.h} style={{ ...sticker(C.card), overflow: 'hidden', opacity: prog(f, W.proof, 16) * gone, transform: `translate(${sx}px, ${(1 - prog(f, W.proof, 16)) * 24}px)` }}>
      <div style={{ position: 'absolute', inset: 0, background: C.coral, opacity: red * (1 - green) }} />
      <div style={{ position: 'absolute', inset: 0, background: C.mint, opacity: green }} />
      {/* the label «Test» on the right */}
      <div style={{ position: 'absolute', right: 26, top: 0, bottom: 0, display: 'flex', alignItems: 'center' }}>
        <div dir="ltr" style={{ background: C.ink, color: C.card, borderRadius: 14, padding: '10px 22px', fontFamily: MONO, fontWeight: 700, fontSize: 40, lineHeight: 1 }}>Test</div>
      </div>
      {/* running: three dots */}
      {state(
        1 - red,
        [0, 1, 2].map((i) => <div key={i} style={{ width: 22, height: 22, borderRadius: '50%', background: C.ink2, opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f - W.proof) / 5 - i * 1.1)) }} />),
        0,
      )}
      {state(
        red * (1 - green),
        <>
          <Dot kind="cross" d={80} bg={C.card} p={prog(f, W.red + 2, 8)} />
          <span style={{ fontFamily: DISPLAY, fontSize: 64, color: C.ink, paddingTop: 8, whiteSpace: 'nowrap' }}>رد شد</span>
        </>,
        W.red,
      )}
      {state(
        green,
        <>
          <Dot kind="tick" d={80} bg={C.card} p={prog(f, W.green + 2, 8)} />
          <span style={{ fontFamily: DISPLAY, fontSize: 64, color: C.ink, paddingTop: 8, whiteSpace: 'nowrap' }}>قبول شد</span>
        </>,
        W.green,
      )}
    </Box>
  );
}

/** The wrench under the bar: pops in, turns once on «اصلاح», leaves after «سبز». */
function WrenchTurn({ f }: { f: number }) {
  const at = W.fix - 12;
  const out = W.green + 8;
  if (f < at || f >= out + 12) return null;
  const turn = prog(f, W.fix - 2, 20, INOUT);
  return (
    <div style={{ position: 'absolute', left: 540 - 75, top: 660 - 75, width: 150, height: 150, opacity: prog(f, at, 8) * fade(f, out, out + 10), transform: `scale(${pop(f, at, 10, 1.08)}) rotate(${turn * 360}deg)` }}>
      <Wrench size={150} />
    </div>
  );
}

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L1, text: '«انجام شد» مدرک نیست' },
  { at: L2, text: null }, // drawn by IconCaption: «لپ‌تاپ ✓ · گوشی ✗» (Lalezar has no ✓ / ✗)
  { at: L3, text: 'اول قرمز، بعد سبز' },
  { at: L4, text: '«خرابه» کافی نیست' },
  { at: L5, text: 'کجا · چی · انتظار · واقعیت' },
];

/** The L2 caption, drawn like the kit's Caption (same box, font, enter and leave) with a drawn tick and cross. */
function IconCaption({ f, at, until }: { f: number; at: number; until: number }) {
  if (f < at || f >= until) return null;
  const p = prog(f, at, 14);
  const out = fade(f, until - 8, until);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center }}>
      <div dir="rtl" style={{ ...sticker(C.card, 18), padding: '14px 36px 10px', fontFamily: DISPLAY, fontSize: 52, lineHeight: 1.25, color: C.ink, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 14, opacity: p * out, transform: `translateY(${(1 - p) * 16}px)` }}>
        <span>لپ‌تاپ</span>
        <span style={{ display: 'inline-flex', marginTop: -6 }}>
          <Tick p={1} size={46} />
        </span>
        <span>·</span>
        <span>گوشی</span>
        <span style={{ display: 'inline-flex', marginTop: -6 }}>
          <Cross p={1} size={44} color={C.coral} />
        </span>
      </div>
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();

  // L1: Bit large in the middle (drawn at 300 px, centre (540, 610)) with his bubble; at MOVE he walks to his corner
  // (scale 0.5 = 150 px, centre (130, 810)).
  const m = prog(f, MOVE, MOVE_LEN, INOUT);
  const bx = interpolate(m, [0, 1], [540 - 130, 0]);
  const by = interpolate(m, [0, 1], [610 - 810, 0]);
  const bs = interpolate(m, [0, 1], [1, 0.5]);
  const cheer = f >= W.first;
  const mood = cheer ? 'cheer' : f >= W.but && f < MOVE + MOVE_LEN ? 'think' : 'happy';

  // L1 bubble
  const bubbleOn = f >= W.done - 4 && f < MOVE + 12;
  const bp = prog(f, W.done - 4, 12);
  const tilt = prog(f, W.but, 12, INOUT);
  const q = prog(f, W.but, 8);

  // L2 → L3: laptop right, phone left; both slide away at AWAY.
  const away = prog(f, AWAY, 14);
  const lapIn = prog(f, W.laptop + 4, 16);
  const phIn = prog(f, W.iphone, 16);

  // L4: the request bubble, struck on «نگو»
  const askIn = L4 + 6;
  const ask = { cx: 540, cy: 460, w: 720, h: 130 };

  // L5: the bug report
  const repIn = L5;
  const rows = [
    { label: 'کجا', at: W.where },
    { label: 'چی کار کردم', at: W.did },
    { label: 'انتظار', at: W.expect },
    { label: 'واقعیت', at: W.saw },
  ];

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      {/* L1 · «انجام شد ✓» → «؟» */}
      {bubbleOn && (
        <div style={{ position: 'absolute', inset: 0, opacity: bp * fade(f, MOVE, MOVE + 12) }}>
          <div style={{ position: 'absolute', left: 540 - 250, top: 280 - 85, width: 500, height: 170, transformOrigin: '250px 85px', transform: `translateY(${(1 - bp) * 24}px) rotate(${-6 * tilt}deg)` }}>
            {/* tail towards Bit: its shadow behind the bubble, its fill (hiding the bubble's border) and sides on top */}
            <svg width={500} height={240} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
              <path d="M222 164 L250 214 L280 164 Z" fill={C.ink} transform="translate(8 8)" />
            </svg>
            <div dir="rtl" style={{ ...sticker(C.card), position: 'absolute', inset: 0, ...center, gap: 26 }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 76, color: C.ink, paddingTop: 10, whiteSpace: 'nowrap' }}>انجام شد</span>
              <div style={{ position: 'relative', width: 90, height: 90, flex: 'none' }}>
                <div style={{ position: 'absolute', inset: 0, opacity: 1 - q }}>
                  <Dot kind="tick" d={90} bg={C.mint} p={prog(f, W.done + 4, 8)} />
                </div>
                <div style={{ position: 'absolute', inset: 0, opacity: q, transform: `scale(${f >= W.but ? pop(f, W.but, 10, 1.1) : 0.9})` }}>
                  <QuestionDot d={90} />
                </div>
              </div>
            </div>
            <svg width={500} height={240} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
              <path d="M224 162 L250 210 L278 162 Z" fill={C.card} />
              <path d="M222 165 L250 214 L280 165" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}

      {/* L2 · laptop ✓ (right) and phone with a spinning button ✗ (left) */}
      {f >= W.laptop + 4 && f < AWAY + 16 && (
        <div style={{ position: 'absolute', inset: 0, opacity: lapIn * (1 - away), transform: `translate(${away * 260}px, ${(1 - lapIn) * 24}px)` }}>
          <LaptopForm f={f} />
          <Badge f={f} cx={LAP.cx + LAP.w / 2 - 6} cy={LAP.cy - LAP.h / 2 + 6} d={84} bg={C.mint} at={W.works}>
            <Tick p={prog(f, W.works + 2, 8)} size={44} />
          </Badge>
        </div>
      )}
      {f >= W.iphone && f < AWAY + 16 && (
        <div style={{ position: 'absolute', inset: 0, opacity: phIn * (1 - away), transform: `translate(${-away * 260}px, ${(1 - phIn) * 24}px)` }}>
          <Phone
            cx={PH.cx}
            cy={PH.cy}
            w={PH.w}
            h={PH.h}
            screen={<BookingForm f={f} field={56} button={66} gap={16} pad="16px 16px 30px" spinner />}
          />
          <Badge f={f} cx={PH.cx + PH.w / 2 - 8} cy={PH.cy - PH.h / 2 + 8} d={84} bg={C.coral} at={W.spins}>
            <Cross p={prog(f, W.spins + 2, 8)} size={44} />
          </Badge>
        </div>
      )}

      {/* L3 ★ · the test: red, the wrench turns, green */}
      <TestBar f={f} />
      <WrenchTurn f={f} />

      {/* L4 · «خرابه، درستش کن.» struck on «نگو» */}
      {f >= askIn && f < ASK_OUT + 14 && (
        <div style={{ position: 'absolute', inset: 0, ...enter(f, askIn, 16), opacity: prog(f, askIn, 16) * fade(f, ASK_OUT, ASK_OUT + 12) }}>
          <RequestBubble f={f} cx={ask.cx} cy={ask.cy} w={ask.w} h={ask.h} text="خرابه، درستش کن." full="خرابه، درستش کن." style={{ fontSize: 60, justifyContent: 'center', fontFamily: BODY, boxShadow: `8px 8px 0 ${C.ink}`, opacity: fade(f, W.dont + 14, W.dont + 22, 1, 0.7) }} />
          <div style={{ position: 'absolute', left: ask.cx - ask.w / 2, top: ask.cy - ask.h / 2, width: ask.w, height: ask.h }}>
            <Strike f={f} at={W.dont} w={ask.w} h={ask.h} />
          </div>
        </div>
      )}

      {/* L5 · the bug report: four rows tick one by one; «اول علت رو بگو» under it */}
      {f >= repIn && (
        <>
          <Box cx={540} cy={418} w={740} h={520} style={{ ...sticker(C.card), ...enter(f, repIn, 16) }}>
            <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 20, ...center, gap: 18 }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 60, color: C.ink, paddingTop: 8 }}>گزارشِ باگ</span>
              <Bug size={58} />
            </div>
            <div style={{ position: 'absolute', left: 40, right: 40, top: 102, height: 4, borderRadius: 2, background: C.line }} />
          </Box>
          {rows.map((r, i) => (
            <StepRow key={r.label} f={f} cx={540} cy={332 + i * 90} w={640} h={76} label={r.label} size={42} at={repIn + 2 + i * 2} doneAt={r.at + 1} />
          ))}
          <Pill f={f} cx={560} cy={768} at={W.first} text="اول علت رو بگو" bg={C.butter} size={46} />
        </>
      )}

      {showBit && (
        <div style={{ position: 'absolute', left: 130 - 150, top: 810 - 165, transformOrigin: '150px 165px', transform: `translate(${bx}px, ${by}px) scale(${bs})`, opacity: prog(f, 0, 12) }}>
          <Bit size={300} mood={mood} hopAt={cheer ? W.first : undefined} seed={15} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />
      <IconCaption f={f} at={L2} until={L3} />

      {/* voice */}
      <Audio src={staticFile('vo/clip15-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={W.done + 4} name="check" volume={0.4} />
      <Sfx at={W.but} name="pop" volume={0.4} />
      <Sfx at={W.works} name="check" volume={0.4} />
      <Sfx at={W.spins} name="error" volume={0.4} />
      <Sfx at={W.red} name="error" volume={0.4} />
      <Sfx at={W.fix} name="click" volume={0.4} />
      <Sfx at={W.green} name="success" volume={0.4} />
      <Sfx at={W.dont} name="scratch" volume={0.4} />
      {rows.map((r) => (
        <Sfx key={r.label} at={r.at + 1} name="check" volume={0.35} />
      ))}
      <Sfx at={W.first} name="pop" volume={0.45} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP15_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip15({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={15}
      label="تست و رفع اشکال"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['مدرکِ واقعی بخواه', 'باگ رو از ریشه حل کن']}
      outroVoice="vo/clip15-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
