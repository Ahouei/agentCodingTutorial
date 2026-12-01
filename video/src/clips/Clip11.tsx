import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip11.json';
import {
  Badge,
  Box,
  C,
  Caption,
  ChapterClip,
  DISPLAY,
  INOUT,
  MONO,
  Part,
  Pill,
  RequestBubble,
  Sfx,
  Window,
  center,
  clamp,
  clipFrames,
  enter,
  fade,
  lineStart,
  pop,
  prog,
  sticker,
  typed,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 11 opener: «تعریف پروژه». Built to docs/content-v3/clips/scenarios-11-20.md (section «کلیپ ۱۱») and timed
 * to public/vo/clip11-fa.wav. Line starts come from timing/clip11.json; word frames (W) from
 * raw-vo/words/clip11-body.json (body frame = round(seconds × 30)).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** The one colour outside the palette, allowed by the scenario for the cliché page of L2 only. */
const PURPLE = '#7b5cf0';

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  ask: 25, // L1 «یه سایتِ …»: the request is typed while it is said (to «بساز», 106)
  page: 157, // L2 «صفحه‌ی بنفش»: the purple fills the browser
  shiny: 187, // L2 «براق»: sparkles
  button: 224, // L2 «دکمه‌ی …»
  second: 301, // L2 second sentence «کافه‌ی تو …»: the «؟!» badge lands on the button
  mind: 418, // L3 «ذهنت»
  reads: 439, // L3 «نمی‌خونه»: the dashed line runs and is cut
  goal: 616, // L4 «هدف»
  who: 644, // L4 «برای کیه»
  pages: 674, // L4 «چه صفحه‌هایی»
  feel: 713, // L4 «چه حسی»
  done: 762, // L4 «کِی می‌گیم تموم شد»
  first: 855, // L5 «اول»: «منو» falls into Must
  things: 874, // L5 «چیزایی»: «رزرو میز» falls into Must
  without: 892, // L5 «بدونِ»: «گالری» falls into Later
  cant: 911, // L5 «نمی‌شه»: Must is ringed mint, Bit cheers
};
const STAR = L('L4');

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L('L1') + 2, text: '«یه سایتِ قشنگ بساز»' },
  { at: L('L2'), text: 'این کافه‌ی تو نیست' },
  { at: L('L3'), text: 'Agent ذهن‌خوان نیست' },
  { at: L('L4'), text: 'Brief: یه صفحه' },
  { at: L('L5'), text: 'اول فقط Mustها' },
];

/* ───────── L1–L2 · the chat window that turns into a browser ───────── */

const WIN = { cy: 470, w: 860, h: 640, bar: 84 };
const WIN_TOP = WIN.cy - WIN.h / 2; // 150
const ASK = 'یه سایتِ قشنگ برای کافه‌م بساز.';
/** Morph: the chat content fades (113–123), the window grows from 0.82 (113–131, INOUT), the address appears. */
const MORPH = L('L2');
const WIN_OUT = 389; // end of L2: the browser slides aside (14 frames)

/** A four-point sparkle (the "shiny" of the cliché page). */
const Sparkle = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M20 2 Q23 17 38 20 Q23 23 20 38 Q17 23 2 20 Q17 17 20 2 Z" fill={C.card} />
  </svg>
);

/** The cliché page inside the browser (content area 850 × 543, window-local coordinates). */
function PurplePage({ f }: { f: number }) {
  const bg = prog(f, W.page, 10);
  const cards = [675, 425, 175]; // centres of three equal cards (window-local); first on the right
  const sparkles = [
    { x: 175, y: 70, s: 44, d: 0 },
    { x: 690, y: 46, s: 34, d: 4 },
    { x: 760, y: 130, s: 26, d: 8 },
    { x: 120, y: 150, s: 28, d: 12 },
  ];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: WIN.bar + 3, bottom: 0, background: PURPLE, opacity: bg }}>
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: DISPLAY, fontSize: 64, color: C.card, ...enter(f, W.page + 8, 14, 20) }}>
        بهترین قهوه‌ی شهر
      </div>
      {sparkles.map((s, i) => {
        const a = W.shiny + s.d;
        const tw = interpolate((f - a) % 40, [0, 20, 40], [1, 0.8, 1], clamp);
        return (
          <div key={i} style={{ position: 'absolute', left: s.x - 4 - s.s / 2, top: s.y - s.s / 2, opacity: prog(f, a, 6), transform: `scale(${f < a ? 0.9 : pop(f, a, 10, 1.15) * tw})` }}>
            <Sparkle size={s.s} />
          </div>
        );
      })}
      {cards.map((x, i) => {
        const a = W.shiny - 14 + i * 6;
        return (
          <div key={x} style={{ position: 'absolute', left: x - 115, top: 170, width: 230, height: 170, ...sticker(C.card, 18, 4, false), ...enter(f, a, 14, 20) }}>
            <div style={{ position: 'absolute', right: 22, top: 22, width: 56, height: 56, borderRadius: '50%', background: C.line }} />
            {[0, 1].map((j) => (
              <div key={j} style={{ position: 'absolute', right: 22, top: 98 + j * 26, width: j ? 120 : 170, height: 10, borderRadius: 5, background: C.line }} />
            ))}
          </div>
        );
      })}
      {f >= W.button && (
        <div style={{ position: 'absolute', left: 425 - 270, top: 400, width: 540, height: 100, ...sticker(C.butter, 18), ...center, fontFamily: DISPLAY, fontSize: 52, color: C.ink, paddingTop: 6, opacity: prog(f, W.button, 6), transform: `scale(${pop(f, W.button, 10, 1.06)})` }}>
          <span dir="rtl">همین حالا سفارش بده</span>
        </div>
      )}
    </div>
  );
}

function AgentToBrowser({ f }: { f: number }) {
  if (f > WIN_OUT + 16) return null;
  const inP = prog(f, 0, 16);
  const grow = prog(f, MORPH, 18, INOUT);
  const k = 0.82 + 0.18 * grow;
  const chat = fade(f, MORPH, MORPH + 10);
  const out = prog(f, WIN_OUT, 14);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: `540px ${WIN.cy}px`,
        opacity: inP * (1 - out),
        transform: `translate(${-140 * out}px, ${(1 - inP) * 24}px) scale(${k})`,
      }}
    >
      <Window f={f} cy={WIN.cy} w={WIN.w} h={WIN.h} bar={WIN.bar} title="AI Agent" titleOpacity={chat} address={{ text: 'cafe-sahar.ir', opacity: prog(f, MORPH + 8, 10) }}>
        <PurplePage f={f} />
      </Window>
      {chat > 0 && (
        <div style={{ position: 'absolute', inset: 0, opacity: chat }}>
          <RequestBubble f={f} cx={600} cy={WIN_TOP + WIN.bar + 80} w={640} text={typed(f, W.ask, ASK, 2.4)} full={ASK} />
        </div>
      )}
      {/* the red «؟!» on the button (second sentence of L2) */}
      <Badge f={f} cx={790} cy={WIN_TOP + WIN.bar + 3 + 400} d={96} size={50} at={W.second}>
        <span dir="rtl">؟!</span>
      </Badge>
    </div>
  );
}

/* ───────── L3 · the empty thought, and «ذهنِ تو» that never reaches it ───────── */

const L3_OUT = L('L4') - 15; // 555: L3 leaves in 14 frames
const CLOUD = { cx: 335, cy: 455 };
const PUFFS = [
  { x: 0, y: 0, r: 105 },
  { x: -115, y: 25, r: 78 },
  { x: 118, y: 25, r: 80 },
  { x: -62, y: -68, r: 78 },
  { x: 70, y: -66, r: 84 },
  { x: -10, y: 70, r: 82 },
];

/** A thought cloud (sticker outline and shadow), 440 × 340 around its centre, with three soft dots. */
function Cloud({ f }: { f: number }) {
  const w = 460;
  const h = 340;
  const o = { x: w / 2, y: h / 2 };
  return (
    <svg width={w + 20} height={h + 20} viewBox={`0 0 ${w + 20} ${h + 20}`} style={{ overflow: 'visible' }}>
      <g transform="translate(8 8)">
        {PUFFS.map((p, i) => (
          <circle key={i} cx={o.x + p.x} cy={o.y + p.y} r={p.r + 2.5} fill={C.ink} />
        ))}
      </g>
      {PUFFS.map((p, i) => (
        <circle key={i} cx={o.x + p.x} cy={o.y + p.y} r={p.r + 2.5} fill={C.ink} />
      ))}
      {PUFFS.map((p, i) => (
        <circle key={i} cx={o.x + p.x} cy={o.y + p.y} r={p.r - 2.5} fill={C.card} />
      ))}
      {[-62, 0, 62].map((dx, i) => {
        const a = interpolate((f + 40 - i * 8) % 40, [0, 12, 24, 40], [0.35, 1, 0.35, 0.35], clamp);
        return <circle key={dx} cx={o.x + dx} cy={o.y + 8} r={16} fill={C.ink2} opacity={a} />;
      })}
    </svg>
  );
}

/** Dashes from «ذهنِ تو» toward the cloud: each dash appears in turn (opacity only); the run stops halfway with a coral cut. */
const DASH_FROM = 752;
const DASH_TO = 652; // about halfway between the pill (left edge x ≈ 772) and the cloud (right edge x ≈ 535)
const DASH_Y = 455;

function DashedRun({ f }: { f: number }) {
  const n = 4;
  const step = (DASH_FROM - DASH_TO) / n;
  const cutAt = W.reads + 16;
  return (
    <>
      <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {Array.from({ length: n }, (_, i) => {
          const x1 = DASH_FROM - i * step;
          return <line key={i} x1={x1} y1={DASH_Y} x2={x1 - step * 0.55} y2={DASH_Y} stroke={C.ink2} strokeWidth="7" strokeLinecap="round" opacity={prog(f, W.reads - 4 + i * 3, 4)} />;
        })}
      </svg>
      {f >= cutAt && (
        <Box cx={DASH_TO - 22} cy={DASH_Y} w={60} h={70} style={{ opacity: prog(f, cutAt, 6), transform: `scale(${pop(f, cutAt, 10, 1.15)})` }}>
          <svg width={60} height={70} viewBox="0 0 60 70">
            <path d="M22 8 L10 62 M48 8 L36 62" stroke={C.coral} strokeWidth="8" strokeLinecap="round" />
          </svg>
        </Box>
      )}
    </>
  );
}

function MindScene({ f }: { f: number }) {
  if (f < L('L3') || f > L3_OUT + 16) return null;
  const out = fade(f, L3_OUT, L3_OUT + 14);
  const cloudAt = L('L3') + 12;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      {/* trail from Bit's head to the cloud */}
      {[
        { x: 205, y: 708, r: 11, d: 0 },
        { x: 238, y: 664, r: 17, d: 3 },
      ].map((t, i) => (
        <Box key={i} cx={t.x} cy={t.y} w={t.r * 2} h={t.r * 2} style={{ ...sticker(C.card, t.r, 4, false), opacity: prog(f, cloudAt - 6 + t.d, 6) }} />
      ))}
      {f >= cloudAt && (
        <Box cx={CLOUD.cx} cy={CLOUD.cy} w={480} h={360} style={{ opacity: prog(f, cloudAt, 6), transform: `scale(${pop(f, cloudAt, 12, 1.05)})` }}>
          <Cloud f={f} />
        </Box>
      )}
      <Pill f={f} cx={860} cy={DASH_Y} at={W.mind} text="ذهنِ تو" bg={C.blush} size={46} />
      <DashedRun f={f} />
    </div>
  );
}

/* ───────── L4 · the Brief sheet (560 × 660) ───────── */

const SHEET = { cx: 540, cy: 480, w: 560, h: 660 };
/** L5: the sheet shrinks to 0.35 and moves right (its 76 px header stays 27 px). */
const SHRINK = L('L5');
const SHEET_SMALL = { k: 0.35, cx: 960, cy: 460 };

const IconGoal = () => (
  <svg width={44} height={44} viewBox="0 0 44 44">
    <circle cx="22" cy="22" r="18" fill="none" stroke={C.ink} strokeWidth="4.5" />
    <circle cx="22" cy="22" r="9" fill="none" stroke={C.ink} strokeWidth="4.5" />
    <circle cx="22" cy="22" r="3" fill={C.ink} />
  </svg>
);
const IconCup = () => (
  <svg width={46} height={44} viewBox="0 0 46 44">
    <path d="M6 14 H32 V28 a10 10 0 0 1 -10 10 h-6 a10 10 0 0 1 -10 -10 Z" fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M32 18 h4 a5 5 0 0 1 0 10 h-4" fill="none" stroke={C.ink} strokeWidth="4.5" />
    <path d="M14 4 v5 M22 4 v5" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
  </svg>
);
const IconPages = () => (
  <svg width={44} height={44} viewBox="0 0 44 44">
    <rect x="14" y="4" width="24" height="30" rx="4" fill={C.card} stroke={C.ink} strokeWidth="4" />
    <rect x="6" y="10" width="24" height="30" rx="4" fill={C.card} stroke={C.ink} strokeWidth="4" />
    <path d="M12 20 h12 M12 28 h8" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);
const IconFeel = () => (
  <svg width={46} height={44} viewBox="0 0 46 44">
    <circle cx="16" cy="16" r="10" fill={C.coral} stroke={C.ink} strokeWidth="3.5" />
    <circle cx="30" cy="16" r="10" fill={C.butter} stroke={C.ink} strokeWidth="3.5" />
    <circle cx="23" cy="29" r="10" fill={C.sky} stroke={C.ink} strokeWidth="3.5" />
  </svg>
);
const IconFlag = () => (
  <svg width={44} height={44} viewBox="0 0 44 44">
    <path d="M10 40 V5" stroke={C.ink} strokeWidth="4.5" strokeLinecap="round" />
    <path d="M10 6 H36 L30 14 L36 22 H10 Z" fill={C.mint} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
  </svg>
);

const ROWS: { label: string; icon: ReactNode; bg: string; at: number }[] = [
  { label: 'هدف', icon: <IconGoal />, bg: C.coralSoft, at: W.goal },
  { label: 'مخاطب', icon: <IconCup />, bg: C.butterSoft, at: W.who },
  { label: 'صفحه‌ها', icon: <IconPages />, bg: C.skySoft, at: W.pages },
  { label: 'حس و ظاهر', icon: <IconFeel />, bg: C.paper2, at: W.feel },
  { label: 'معیارِ تموم شدن', icon: <IconFlag />, bg: C.mintSoft, at: W.done },
];

function Sheet({ f }: { f: number }) {
  if (f < L('L4')) return null;
  const inP = prog(f, L('L4'), 16);
  const m = prog(f, SHRINK, 20, INOUT);
  const k = 1 + (SHEET_SMALL.k - 1) * m;
  const dx = (SHEET_SMALL.cx - SHEET.cx) * m;
  const dy = (SHEET_SMALL.cy - SHEET.cy) * m + (1 - inP) * 24;
  /** At 0.35 the row titles would be 16 px: they fade while the sheet shrinks, so the thumbnail keeps icons and lines only. */
  const labels = fade(f, SHRINK, SHRINK + 12);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inP, transformOrigin: `${SHEET.cx}px ${SHEET.cy}px`, transform: `translate(${dx}px, ${dy}px) scale(${k})` }}>
      <Box cx={SHEET.cx} cy={SHEET.cy} w={SHEET.w} h={SHEET.h} style={{ ...sticker(C.card), overflow: 'hidden' }}>
        <div style={{ height: 118, ...center, borderBottom: `4px solid ${C.line}` }}>
          <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 800, fontSize: 76, color: C.ink, letterSpacing: 1 }}>
            Brief
          </span>
        </div>
        {ROWS.map((r, i) => (
          <div
            key={r.label}
            dir="rtl"
            style={{ position: 'absolute', left: 30, right: 30, top: 140 + i * 100, height: 88, display: 'flex', alignItems: 'center', gap: 20, ...enter(f, r.at, 14, 20) }}
          >
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: r.bg, border: `4px solid ${C.ink}`, boxSizing: 'border-box', ...center, flex: 'none' }}>{r.icon}</div>
            <span style={{ fontFamily: DISPLAY, fontSize: 46, color: C.ink, paddingTop: 6, whiteSpace: 'nowrap', opacity: labels }}>{r.label}</span>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end', paddingLeft: 6 }}>
              <div style={{ width: '100%', height: 8, borderRadius: 4, background: C.line }} />
              <div style={{ width: '62%', height: 8, borderRadius: 4, background: C.line }} />
            </div>
          </div>
        ))}
      </Box>
    </div>
  );
}

/* ───────── L5 · Must / Should / Later ───────── */

const COLS = [
  { name: 'Must', cx: 700 },
  { name: 'Should', cx: 442 },
  { name: 'Later', cx: 184 },
];
const COL = { w: 240, top: 250, bottom: 670 };
/** The vertical `Part` needs 216 px: its menu lines are 174 px wide inside 16 px padding and a 4 px outline. */
const PART_W = 216;
const COL_IN = SHRINK + 20; // after the sheet has moved (one main motion at a time)

/** Falls into place from 34 px above (OUT, 14 frames). */
const fall = (f: number, at: number) => {
  const p = prog(f, at, 14);
  return { opacity: prog(f, at, 6), transform: `translateY(${-34 * (1 - p)}px)` };
};

function Columns({ f }: { f: number }) {
  if (f < COL_IN) return null;
  const ring = prog(f, W.cant, 10);
  const colH = COL.bottom - COL.top;
  const colCy = (COL.top + COL.bottom) / 2;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {COLS.map((c, i) => {
        const a = COL_IN + i * 4;
        const must = i === 0;
        return (
          <div key={c.name} style={{ position: 'absolute', inset: 0, ...enter(f, a, 14, 24) }}>
            <Box cx={c.cx} cy={colCy} w={COL.w} h={colH} style={{ ...sticker(must && ring > 0.5 ? C.mintSoft : C.card, 28, 4) }} />
            <Pill f={f} cx={c.cx} cy={COL.top - 42} text={c.name} mono bg={must ? C.mint : C.line} size={34} />
          </div>
        );
      })}
      {/* the mint ring around Must */}
      {f >= W.cant && (
        <Box
          cx={COLS[0].cx}
          cy={colCy}
          w={COL.w + 34}
          h={colH + 34}
          style={{ border: `9px solid ${C.mint}`, borderRadius: 40, opacity: ring, transform: `scale(${pop(f, W.cant, 12, 1.04)})` }}
        />
      )}
      <Box cx={COLS[0].cx} cy={365} w={PART_W} h={160} style={fall(f, W.first)}>
        <Part kind="menu" w={PART_W} h={160} vertical />
      </Box>
      <Box cx={COLS[0].cx} cy={555} w={PART_W} h={160} style={fall(f, W.things)}>
        <Part kind="book" w={PART_W} h={160} vertical />
      </Box>
      {f >= W.without && (
        <div style={{ position: 'absolute', inset: 0, ...fall(f, W.without) }}>
          <Pill f={f} cx={COLS[2].cx} cy={340} text="گالری" bg={C.skySoft} size={42} />
        </div>
      )}
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const bitIn = L('L3');
  const mood = f >= W.cant ? 'cheer' : f >= L('L4') ? 'happy' : 'think';
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <AgentToBrowser f={f} />
      <MindScene f={f} />
      <Sheet f={f} />
      <Columns f={f} />

      {showBit && f >= bitIn && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, bitIn, 14, 30) }}>
          <Bit size={150} mood={mood} hopAt={f >= W.cant ? W.cant : undefined} seed={11} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip11-fa.wav')} />

      {/* effects */}
      <Sfx at={W.ask} name="typing" volume={0.4} dur={78} />
      <Sfx at={MORPH} name="whoosh" volume={0.35} />
      <Sfx at={W.second} name="error" volume={0.4} />
      <Sfx at={L('L3') + 12} name="pop" volume={0.45} />
      <Sfx at={L('L4')} name="paper" volume={0.4} />
      {ROWS.map((r) => (
        <Sfx key={r.label} at={r.at} name="click" volume={0.4} />
      ))}
      <Sfx at={W.first} name="pop" volume={0.4} />
      <Sfx at={W.things} name="pop" volume={0.4} />
      <Sfx at={W.without} name="pop" volume={0.4} />
      <Sfx at={W.cant} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP11_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip11({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={11}
      label="تعریف پروژه"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['Brief کافه', 'دستورالعملِ همیشگیِ Agent']}
      outroVoice="vo/clip11-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
