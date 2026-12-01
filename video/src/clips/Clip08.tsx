import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip08.json';
import {
  Box,
  C,
  Caption,
  Card,
  ChapterClip,
  Clock,
  DISPLAY,
  INOUT,
  MONO,
  OUT,
  Pill,
  Sfx,
  center,
  clamp,
  clipFrames,
  enter,
  fade,
  lineStart,
  pop,
  prog,
  sticker,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 8 opener («کدوم ابزار؟»). Scenario: docs/content-v3/clips/scenarios-02-10.md, «## کلیپ ۰۸ · کدوم ابزار؟».
 * Timed to public/vo/clip08-fa.wav through timing/clip08.json (line starts) and raw-vo/words/clip08-body.json (words).
 * All frames below are body frames (0 = first sample of the voice).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);
/** Body frame of a word timestamp in seconds (raw-vo/words/clip08-body.json). */
const W = (s: number) => Math.round(s * 30);

/* ───────── when things happen ───────── */

const AT = {
  codex: L('L1') + 3, // «کدکس»
  or: W(0.72), // «یا»
  lovable: W(1.24), // «لاوبل؟»
  question: W(2.0), // end of «لاوبل؟»
  up: L('L2'), // the two pills rise to y = 220
  card1: L('L2') + 16, // «معرفی»: the «صفحه‌ی معرفی» card
  yesCodex: W(6.94), // «هر»
  yesLovable: W(7.18), // «دو»
  card2: L('L3') + 12, // «همین هفته»
  pickLovable: W(12.04), // «لاوبل.»
  card3: L('L4') + 14, // «کد از روز اول»
  pickCodex: W(17.18), // «کدکس.»
  chain: L('L5') + 14, // «ترکیب»
  lit: [W(20.56), W(21.42), W(21.86), W(21.86) + 13], // «لاوبل»، «ادامه»، «کدکس»، end of the line
  bit: L('L5') + 33,
  rise: L('L6'), // the chain dims and moves up
  github: W(25.84) - 18, // GitHub arrives at the centre on «گیت‌هاب»
  folder: W(26.84) - 2, // «نگه دار»
  lock: W(27.2), // the shackle closes
  keep: W(28.98), // «کدِ تو می‌مونه»
};

/* ───────── caption bar (the scenario's «نوار متن», from the start of each line) ───────── */

const CAPS: Cap[] = [
  { at: L('L1'), text: 'Codex یا Lovable؟' },
  { at: L('L2'), text: 'ساده؟ هر دو' },
  { at: L('L3'), text: 'سریع؟ Lovable' },
  { at: L('L4'), text: 'کنترل؟ Codex' },
  { at: L('L5'), text: null }, // L5 is drawn by ChainCaption (drawn arrows; Lalezar has no «←»)
  { at: L('L6'), text: 'کدت رو خودت نگه دار' },
];

/* ───────── small drawings (not in the kit) ───────── */

/** A drawn arrow pointing left (the flow of a right-to-left chain). */
const ArrowLeft = ({ w = 52, h = 28, stroke = 5, color = C.ink }: { w?: number; h?: number; stroke?: number; color?: string }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible', display: 'block' }}>
    <path d={`M${w - stroke} ${h / 2} H${stroke} M${stroke + h / 2 - 2} ${stroke / 2 + 1} L${stroke} ${h / 2} L${stroke + h / 2 - 2} ${h - stroke / 2 - 1}`} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The caption bar of L5 («Lovable ← GitHub ← Codex»): the kit Caption's look and motion, with drawn arrows. */
function ChainCaption({ f, at, until }: { f: number; at: number; until: number }) {
  if (f < at || f >= until) return null;
  const p = prog(f, at, 14);
  const out = fade(f, until - 8, until);
  const word = (s: string) => <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 52 * 0.78 }}>{s}</span>;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center }}>
      <div dir="rtl" style={{ ...sticker(C.card, 18), padding: '14px 36px 10px', fontFamily: DISPLAY, fontSize: 52, lineHeight: 1.25, color: C.ink, whiteSpace: 'nowrap', opacity: p * out, transform: `translateY(${(1 - p) * 16}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, height: 65, marginTop: -2 }}>
          {word('Lovable')}
          <ArrowLeft w={44} h={26} />
          {word('GitHub')}
          <ArrowLeft w={44} h={26} />
          {word('Codex')}
        </div>
      </div>
    </div>
  );
}

/** The big coral question mark (clip 01 scene 6, clip 02). */
const Question = ({ size = 200 }: { size?: number }) => (
  <span style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color: C.coral, WebkitTextStroke: `5px ${C.ink}`, paintOrder: 'stroke fill' }}>؟</span>
);

/** A one-page sheet with a folded corner, a title bar and text lines (a landing page). */
const PageIcon = () => (
  <svg width={96} height={116} viewBox="0 0 96 116" style={{ overflow: 'visible' }}>
    <path d="M10 4 H64 L90 30 V110 H10 Z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M64 4 V30 H90" fill={C.paper2} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <rect x="22" y="40" width="56" height="16" rx="4" fill={C.butter} stroke={C.ink} strokeWidth="3.5" />
    <path d="M22 70 H78 M22 84 H78 M22 98 H58" stroke={C.ink2} strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const KeyIcon = () => (
  <svg width={150} height={88} viewBox="0 0 120 70">
    <circle cx="32" cy="35" r="24" fill={C.butter} stroke={C.ink} strokeWidth="5" />
    <circle cx="32" cy="35" r="7" fill={C.ink} />
    <path d="M56 35 H112 M96 35 V54 M112 35 V50" fill="none" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
  </svg>
);

/** A folder (butter, sticker shadow) with a mint padlock whose shackle drops shut by `shut` (0 → 1). */
function LockedFolder({ shut }: { shut: number }) {
  const body = 'M10 30 V22 a12 12 0 0 1 12 -12 H86 l18 20 H222 a12 12 0 0 1 12 12 V168 a12 12 0 0 1 -12 12 H22 a12 12 0 0 1 -12 -12 Z';
  return (
    <svg width={260} height={200} viewBox="0 0 260 200" style={{ overflow: 'visible' }}>
      <path d={body} fill={C.ink} transform="translate(8 8)" />
      <path d={body} fill={C.butter} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M10 54 H234" stroke={C.ink} strokeWidth="5" />
      {/* padlock: shackle above, body in front */}
      <g transform={`translate(0 ${-16 * (1 - shut)})`}>
        <path d="M100 122 V100 a22 22 0 0 1 44 0 V122" fill="none" stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
      </g>
      <rect x="86" y="110" width="72" height="56" rx="12" fill={C.mint} stroke={C.ink} strokeWidth="5" />
      <circle cx="122" cy="134" r="6" fill={C.ink} />
      <path d="M122 136 V150" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** A hop: up 34 px and back (12 frames) from `at`. */
const hop = (f: number, at: number) => interpolate(f - at, [0, 6, 12], [0, -34, 0], { ...clamp, easing: INOUT });

/* ───────── L1–L4 · Codex or Lovable, three questions ───────── */

const PILLS = [
  { key: 'codex', text: 'Codex', x: 780, bg: C.sky, at: AT.codex },
  { key: 'lovable', text: 'Lovable', x: 300, bg: C.blush, at: AT.lovable },
] as const;
const PILL_Y = 480;
const PILL_TOP = 220;

/** Line ends: from the top of the card to the bottom of each pill (at y = 220). */
const LINK = {
  codex: { x1: 640, y1: 400, x2: 760, y2: 286 },
  lovable: { x1: 440, y1: 400, x2: 320, y2: 286 },
};

/** A line from the card to a pill, drawn from the card outwards. `kind`: green (thin), green thick, or grey dashed. */
function Link({ f, to, at, kind, out, dur = 8, dy = 0 }: { f: number; to: 'codex' | 'lovable'; at: number; kind: 'green' | 'thick' | 'grey'; out: number; dur?: number; dy?: number }) {
  if (f < at || f >= out + 14) return null;
  const { x1, y1, x2 } = LINK[to];
  const y2 = LINK[to].y2 + dy; // the pill end follows the pill's hop
  const len = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
  const k = kind === 'grey' ? 1 : prog(f, at, dur, INOUT);
  const op = (kind === 'grey' ? prog(f, at, 18) : 1) * fade(f, out, out + 12);
  const d = `M${x1} ${y1} L${x2} ${y2}`;
  return (
    <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0, opacity: op }}>
      {kind === 'grey' ? (
        <path d={d} stroke={C.ink2} strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" opacity={0.6} />
      ) : (
        <>
          <path d={d} stroke={C.ink} strokeWidth={kind === 'thick' ? 26 : 18} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
          <path d={d} stroke={C.mint} strokeWidth={kind === 'thick' ? 15 : 8} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
        </>
      )}
    </svg>
  );
}

function Choice({ f }: { f: number }) {
  if (f >= AT.chain) return null;
  const gone = fade(f, L('L5'), AT.chain);
  const up = prog(f, AT.up, 16, INOUT);
  const intro = fade(f, AT.up, AT.up + 12); // «یا» and the question mark leave as the pills rise
  // the pill that is not chosen dims while the other one is picked
  const dim = {
    codex: 1 - 0.55 * (prog(f, AT.pickLovable + 4, 8) - prog(f, L('L4'), 12)),
    lovable: 1 - 0.55 * prog(f, AT.pickCodex + 4, 8),
  };
  const hops = { codex: hop(f, AT.pickCodex + 4), lovable: hop(f, AT.pickLovable + 4) };
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: gone }}>
      {/* lines first, so they run under the card and the pills */}
      <Link f={f} to="codex" at={AT.yesCodex} kind="green" out={L('L3')} />
      <Link f={f} to="lovable" at={AT.yesLovable} kind="green" out={L('L3')} />
      <Link f={f} to="codex" at={AT.card2} kind="grey" out={L('L5')} />
      <Link f={f} to="lovable" at={AT.card2} kind="grey" out={L('L5')} />
      <Link f={f} to="lovable" at={AT.pickLovable} kind="thick" out={L('L4')} dy={hops.lovable} />
      <Link f={f} to="codex" at={AT.pickCodex} kind="thick" out={L('L5')} dy={hops.codex} />

      {intro > 0 && (
        <>
          {f >= AT.or && (
            <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: PILL_Y, height: 0, ...center, opacity: intro }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 72, color: C.ink, paddingTop: 10, opacity: prog(f, AT.or, 8), transform: `scale(${pop(f, AT.or, 10, 1.08)})` }}>یا</span>
            </div>
          )}
          {f >= AT.question && (
            <Box cx={540} cy={270} w={200} h={220} style={{ ...center, opacity: prog(f, AT.question, 6) * intro, transform: `scale(${pop(f, AT.question, 12, 1.1)})` }}>
              <Question />
            </Box>
          )}
        </>
      )}

      {PILLS.map((p) => (
        <div key={p.key} style={{ position: 'absolute', inset: 0, opacity: dim[p.key], transform: `translateY(${(PILL_TOP - PILL_Y) * up + hops[p.key]}px)` }}>
          <Pill f={f} cx={p.x} cy={PILL_Y} at={p.at} text={p.text} bg={p.bg} size={64} mono />
        </div>
      ))}

      <Card f={f} cx={540} cy={560} w={420} h={330} at={AT.card1} outAt={L('L3')} icon={<PageIcon />} title="صفحه‌ی معرفی" titleSize={52} />
      <Card f={f} cx={540} cy={560} w={420} h={330} at={AT.card2} outAt={L('L4')} icon={<Clock size={110} />} title="همین هفته، زنده" titleSize={52} />
      <Card f={f} cx={540} cy={560} w={420} h={330} at={AT.card3} outAt={L('L5')} icon={<KeyIcon />} title="همه‌چی دستِ خودم" titleSize={52} />
    </div>
  );
}

/* ───────── L5–L6 · the chain Lovable ← GitHub ← Codex ← Cloudflare ───────── */

const CHAIN_Y = 480;
const CHAIN_SIZE = 34;
const CHAIN_PAD = '10px 20px';
const GAP = 72;
/** Pill widths: JetBrains Mono advances 0.6 em; padding 2 × 20, border 2 × 4. */
const chainW = (s: string) => s.length * CHAIN_SIZE * 0.6 + 48;
const CHAIN = (() => {
  const items = [
    { text: 'Lovable', bg: C.blush },
    { text: 'GitHub', bg: C.mint },
    { text: 'Codex', bg: C.sky },
    { text: 'Cloudflare', bg: C.butter },
  ];
  const total = items.reduce((s, it) => s + chainW(it.text), 0) + GAP * (items.length - 1);
  let right = 540 + total / 2; // first item on the right (Persian order)
  return items.map((it, i) => {
    const w = chainW(it.text);
    const x = right - w / 2;
    right -= w + GAP;
    return { ...it, w, x, lit: AT.lit[i] };
  });
})();
const GH = CHAIN[1];
const MID = { x: 540, y: 410, scale: 1.8 };

/** One link of the chain: a faded grey pill that lights up (pops in its colour) at `lit`. */
function ChainPill({ f, x, text, bg, lit, style }: { f: number; x: number; text: string; bg: string; lit: number; style?: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', inset: 0, ...style }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.4 * fade(f, lit, lit + 6) }}>
        <Pill f={f} cx={x} cy={CHAIN_Y} text={text} bg={C.paper2} size={CHAIN_SIZE} mono shadow={false} style={{ padding: CHAIN_PAD }} />
      </div>
      <Pill f={f} cx={x} cy={CHAIN_Y} at={lit} text={text} bg={bg} size={CHAIN_SIZE} mono style={{ padding: CHAIN_PAD }} />
    </div>
  );
}

function Chain({ f }: { f: number }) {
  if (f < AT.chain) return null;
  const p = prog(f, AT.chain, 16);
  const rise = prog(f, AT.rise, 18, INOUT);
  const dim = 1 - 0.68 * prog(f, AT.rise, 14);
  const lift = (1 - p) * 24 - 280 * rise; // enter (24 px rise), then the whole chain moves up to y = 200
  // GitHub leaves its slot for the centre, growing
  const m = prog(f, AT.github, 18, INOUT);
  const gx = (MID.x - GH.x) * m;
  const gy = lift + (MID.y - (CHAIN_Y - 280)) * m;
  const gs = 1 + (MID.scale - 1) * m;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: p }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${lift}px)` }}>
        <div style={{ position: 'absolute', inset: 0, opacity: dim }}>
          {/* arrows between neighbours, pointing left: faint until the next item lights */}
          {CHAIN.slice(1).map((it, i) => {
            const prev = CHAIN[i];
            const x0 = prev.x - prev.w / 2 - 10;
            const x1 = it.x + it.w / 2 + 14;
            const on = prog(f, it.lit - 6, 8);
            return (
              <div key={it.text} style={{ position: 'absolute', left: x1, top: CHAIN_Y - 14, opacity: 0.3 + 0.7 * on }}>
                <ArrowLeft w={x0 - x1} h={28} stroke={6} />
              </div>
            );
          })}
          {CHAIN.filter((it) => it !== GH).map((it) => (
            <ChainPill key={it.text} f={f} x={it.x} text={it.text} bg={it.bg} lit={it.lit} />
          ))}
        </div>
        {/* GitHub's empty slot once it has left */}
        {m > 0 && <Box cx={GH.x} cy={CHAIN_Y} w={GH.w} h={68} style={{ border: `4px dashed ${C.ink2}`, borderRadius: 18, opacity: 0.45 * prog(f, AT.github + 6, 10) }} />}
      </div>
      <ChainPill f={f} x={GH.x} text={GH.text} bg={GH.bg} lit={GH.lit} style={{ transform: `translate(${gx}px, ${gy}px) scale(${gs})`, transformOrigin: `${GH.x}px ${CHAIN_Y}px` }} />
    </div>
  );
}

/** L6: the folder with the padlock under GitHub; the shackle drops shut on «نگه دار». */
function Folder({ f }: { f: number }) {
  if (f < AT.folder) return null;
  const shut = prog(f, AT.lock, 6, OUT);
  return (
    <Box cx={540} cy={640} w={260} h={200} style={{ ...enter(f, AT.folder, 16) }}>
      <div style={{ transform: `scale(${pop(f, AT.keep, 12, 1.06)})` }}>
        <LockedFolder shut={shut} />
      </div>
    </Box>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }): ReactNode {
  const f = useCurrentFrame();
  const cheer = f >= AT.keep;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Choice f={f} />
      <Chain f={f} />
      <Folder f={f} />

      {showBit && f >= AT.bit && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, AT.bit, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={cheer ? AT.keep : undefined} seed={8} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />
      <ChainCaption f={f} at={L('L5')} until={L('L6')} />

      <Audio src={staticFile('vo/clip08-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={AT.codex} name="pop" volume={0.45} />
      <Sfx at={AT.lovable} name="pop" volume={0.45} />
      <Sfx at={AT.card1} name="paper" volume={0.4} />
      <Sfx at={AT.yesCodex} name="check" volume={0.4} />
      <Sfx at={AT.yesLovable} name="check" volume={0.4} />
      <Sfx at={AT.card2} name="paper" volume={0.4} />
      <Sfx at={AT.pickLovable} name="check" volume={0.4} />
      <Sfx at={AT.card3} name="paper" volume={0.4} />
      <Sfx at={AT.pickCodex} name="check" volume={0.4} />
      {AT.lit.map((t) => (
        <Sfx key={t} at={t} name="click" volume={0.4} />
      ))}
      <Sfx at={AT.lock} name="lock" volume={0.45} />
      <Sfx at={AT.keep} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP08_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip08({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={8}
      label="کدوم ابزار؟"
      bodyFrames={T.bodyFrames}
      star={L('L5')}
      outroLines={['پنج ابزار، کنارِ هم', 'مسیرِ خودت']}
      outroVoice="vo/clip08-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
