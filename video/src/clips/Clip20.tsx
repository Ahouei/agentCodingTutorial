import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip20.json';
import {
  Badge,
  BigLine,
  Browser,
  C,
  Caption,
  Card,
  Caret,
  ChapterClip,
  DISPLAY,
  Handset,
  INOUT,
  MONO,
  Notif,
  Phone,
  Sfx,
  center,
  clamp,
  clipFrames,
  enter,
  fa,
  fade,
  lineStart,
  pop,
  prog,
  shake,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 20 opener («قهرمان شدی!»). Scenario: docs/content-v3/clips/scenarios-11-20.md, «کلیپ ۲۰».
 * Timed to public/vo/clip20-fa.wav (timing/clip20.json; words from raw-vo/words/clip20-body.json, body frame = s × 30).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);
const L1 = L('L1');
const L2 = L('L2');
const L3 = L('L3');
const L4 = L('L4');
const L5 = L('L5');
const STAR = L4;

/** Word moments (body frames, from the word timestamps). */
const W = {
  phone: 107, // L1 «تلفن»
  site: 191, // L2 «سایت»
  code: 244, // L2 «کُدش»
  run: 289, // L2 «و کجا اجرا می‌شه» (sentence start)
  tell: 384, // L3 «بگی»
  measure: 449, // L3 «بسنجی»
  safe: 499, // L3 «امن»
  not: 607, // L4 «نیست»
  decide: 634, // L4 «تصمیم»
  making: 649, // L4 «گرفتنه»
  turn: 697, // L5 «نوبتِ»
  yours: 722, // L5 «خودته»
};

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L1, text: 'از اینجا شروع کردیم' },
  { at: L2, text: 'می‌دونی از چی ساخته شده' },
  { at: L3, text: 'می‌دونی چطوری بسازی' },
  { at: L4, text: 'مهارتِ تو: تصمیم' },
  { at: L5, text: 'نوبتِ توئه' },
];

/* ───────── L1 · the phone of clip 01, as a memory (opacity 0.7) ───────── */

const PH_CY = 480; // clip 01's phone is at 520; here it is centred
const DY = PH_CY - 520;
const NOTIF_AT = [12, 20, 28];
const COUNT_AT = 36;

function MemoryPhone({ f }: { f: number }) {
  const out = L2; // fades with the start of L2 (14 frames)
  if (f >= out + 14) return null;
  const inP = prog(f, L1, 18);
  const gone = fade(f, out, out + 14);
  const wobble = shake(f, W.phone);
  return (
    <Phone cy={PH_CY} style={{ opacity: 0.7 * inP * gone, transform: `translate(${wobble}px, ${(1 - inP) * 24}px)` }}>
      {[320, 424, 528].map((cy, i) => (
        <Notif key={cy} cy={cy + DY} bg={C.coralSoft} dot={C.coral} icon={<Handset slash />} label="بی‌پاسخ" style={enter(f, NOTIF_AT[i], 12, -20)} />
      ))}
      <Badge f={f} cx={702} cy={216 + DY} d={76} size={48} at={COUNT_AT} scale={f >= W.phone ? interpolate(f - W.phone, [0, 4, 8], [1, 1.15, 1], clamp) : undefined}>
        {fa(3)}
      </Badge>
    </Phone>
  );
}

/* ───────── small drawings for the six cards (not in the kit) ───────── */

/** Three stacked layers (clip 02): Frontend, Backend, Database. */
const LayersIcon = () => (
  <svg width={140} height={124} viewBox="0 0 140 124">
    {[C.butterSoft, C.skySoft, C.mintSoft].map((c, i) => (
      <g key={c}>
        <rect x={14} y={8 + i * 40} width={118} height={30} rx={10} fill={C.ink} />
        <rect x={8} y={3 + i * 40} width={118} height={30} rx={10} fill={c} stroke={C.ink} strokeWidth={5} />
      </g>
    ))}
  </svg>
);

/** A folder with a timeline of commits on it (GitHub, clip 04). */
const FolderIcon = () => (
  <svg width={150} height={124} viewBox="0 0 150 124">
    <path d="M6 22 Q6 8 20 8 H52 L64 22 Z" fill={C.butter} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <rect x={14} y={28} width={130} height={90} rx={14} fill={C.ink} />
    <rect x={6} y={20} width={130} height={90} rx={14} fill={C.butter} stroke={C.ink} strokeWidth={5} />
    <path d="M30 66 H112" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
    {[30, 71, 112].map((x, i) => (
      <circle key={x} cx={x} cy={66} r={11} fill={i === 2 ? C.mint : C.card} stroke={C.ink} strokeWidth={4.5} />
    ))}
  </svg>
);

/** The workshop building (Cloudflare Workers, clip 05): sawtooth roof, a gear and a door. */
const WorkshopIcon = () => (
  <svg width={150} height={130} viewBox="0 0 150 130">
    <path d="M14 126 V34 L52 56 V34 L90 56 V34 L144 60 V126 Z" fill={C.ink} />
    <path d="M6 118 V26 L44 48 V26 L82 48 V26 L136 52 V118 Z" fill={C.butter} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <rect x={88} y={78} width={30} height={40} rx={4} fill={C.card} stroke={C.ink} strokeWidth={4.5} />
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={42} y={60} width={8} height={12} rx={2.5} fill={C.ink} transform={`rotate(${i * 45} 46 84)`} />
    ))}
    <circle cx={46} cy={84} r={15} fill={C.card} stroke={C.ink} strokeWidth={4.5} />
    <circle cx={46} cy={84} r={5} fill={C.ink} />
  </svg>
);

/** The Brief sheet (clip 11): a page with a butter header and lines. */
const BriefIcon = () => (
  <svg width={120} height={140} viewBox="0 0 120 140">
    <rect x={14} y={12} width={100} height={124} rx={12} fill={C.ink} />
    <rect x={6} y={4} width={100} height={124} rx={12} fill={C.card} stroke={C.ink} strokeWidth={5} />
    <path d="M8.5 30 V16 Q8.5 6.5 18 6.5 H94 Q103.5 6.5 103.5 16 V30 Z" fill={C.butter} />
    <path d="M6 32 H106" stroke={C.ink} strokeWidth={4.5} />
    {[54, 74, 94, 112].map((y, i) => (
      <rect key={y} x={i % 2 ? 40 : 24} y={y} width={i % 2 ? 58 : 74} height={8} rx={4} fill={i === 0 ? C.ink2 : C.line} />
    ))}
  </svg>
);

/** The green test bar (clip 15): a mint bar with a ticked circle. */
const TestIcon = () => (
  <svg width={160} height={84} viewBox="0 0 160 84">
    <rect x={12} y={14} width={144} height={64} rx={18} fill={C.ink} />
    <rect x={4} y={6} width={144} height={64} rx={18} fill={C.mint} stroke={C.ink} strokeWidth={5} />
    <circle cx={112} cy={38} r={19} fill={C.card} stroke={C.ink} strokeWidth={4.5} />
    <path d="M103 39 l6 6 l12 -13" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <rect x={24} y={33} width={58} height={9} rx={4.5} fill={C.ink} opacity={0.55} />
  </svg>
);

/** A closed padlock (mint body). */
const LockIcon = () => (
  <svg width={120} height={140} viewBox="0 0 120 140">
    <path d="M32 62 V42 a28 28 0 0 1 56 0 V62" fill="none" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
    <rect x={20} y={62} width={92} height={74} rx={16} fill={C.ink} />
    <rect x={12} y={54} width={92} height={74} rx={16} fill={C.mint} stroke={C.ink} strokeWidth={5} />
    <circle cx={58} cy={85} r={9} fill={C.ink} />
    <rect x={54} y={88} width={8} height={20} rx={4} fill={C.ink} />
  </svg>
);

const Latin = ({ children, size = 34 }: { children: ReactNode; size?: number }) => (
  <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: size }}>
    {children}
  </span>
);

/* ───────── L2–L4 · six cards ───────── */

const XS = [800, 540, 280]; // first on the right
const CARD = { w: 240, h: 340 };
const SMALL = 0.85;
/** L3: the first row shrinks and rises to y = 260 (16 frames, INOUT), a beat before the line. */
const SHRINK = L3 - 4;
const ROW1_Y = 260;
const ROW2_Y = 600;
/** L4 ★: all six dim, then leave before the big line comes in. */
const DIM = STAR + 2;
const CARDS_OUT = W.not;

type CardDef = { icon: ReactNode; title: ReactNode; at: number; titleSize?: number };
const ROW1: CardDef[] = [
  { icon: <LayersIcon />, title: 'سه لایه', at: W.site },
  { icon: <FolderIcon />, title: <Latin>GitHub</Latin>, at: W.code },
  { icon: <WorkshopIcon />, title: <Latin size={32}>Cloudflare</Latin>, at: W.run },
];
const ROW2: CardDef[] = [
  { icon: <BriefIcon />, title: <Latin>Brief</Latin>, at: W.tell },
  { icon: <TestIcon />, title: 'تست', at: W.measure },
  { icon: <LockIcon />, title: 'انتشارِ امن', at: W.safe, titleSize: 42 },
];

function Cards({ f }: { f: number }) {
  if (f < W.site || f >= CARDS_OUT + 16) return null;
  const k = prog(f, SHRINK, 16, INOUT);
  const all = fade(f, DIM, DIM + 14, 1, 0.3) * fade(f, CARDS_OUT, CARDS_OUT + 14);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: all }}>
      {ROW1.map((c, i) => (
        <div key={i} style={{ position: 'absolute', inset: 0, transformOrigin: `${XS[i]}px 480px`, transform: `translateY(${(ROW1_Y - 480) * k}px) scale(${1 - (1 - SMALL) * k})` }}>
          <Card f={f} cx={XS[i]} cy={480} w={CARD.w} h={CARD.h} at={c.at} icon={c.icon} title={c.title} titleSize={c.titleSize ?? 48} />
        </div>
      ))}
      {ROW2.map((c, i) => (
        <div key={i} style={{ position: 'absolute', inset: 0, transformOrigin: `${XS[i]}px ${ROW2_Y}px`, transform: `scale(${SMALL})` }}>
          <Card f={f} cx={XS[i]} cy={ROW2_Y} w={CARD.w} h={CARD.h} at={c.at} icon={c.icon} title={c.title} titleSize={c.titleSize ?? 48} />
        </div>
      ))}
    </div>
  );
}

/* ───────── L5 · your own site ───────── */

const BR = { cx: 540, cy: 470, w: 760, h: 420, bar: 84 };
const BR_IN = W.turn - 2; // after the big line has risen (L5 … L5 + 16)

function YourSite({ f }: { f: number }) {
  if (f < BR_IN) return null;
  const p = prog(f, BR_IN, 16);
  const top = BR.cy - BR.h / 2;
  // The kit's address pill: 500 wide, centred; the caret sits where the text would start (after the padlock).
  const pillLeft = BR.cx - 250;
  const frame = prog(f, W.yours, 6);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>
      <Browser f={f} cx={BR.cx} cy={BR.cy} w={BR.w} h={BR.h} address={{ text: '', chars: 0 }}>
        <div style={{ position: 'absolute', left: 36, right: 36, top: BR.bar + 30, bottom: 30, opacity: frame, transform: `scale(${f >= W.yours ? pop(f, W.yours, 10, 1.05) : 0.9})` }}>
          <div dir="rtl" style={{ position: 'absolute', inset: 0, border: `5px dashed ${C.ink2}`, borderRadius: 28, boxSizing: 'border-box', ...center, fontFamily: DISPLAY, fontSize: 84, color: C.ink2, paddingTop: 10 }}>
            سایتِ تو
          </div>
        </div>
      </Browser>
      {/* blink phase chosen so the caret is on at the poster frame */}
      <Caret f={f - BR_IN + 10} x={pillLeft + 3 + 22 + 28 + 14} y={top + 5 + BR.bar / 2 - 20} />
    </div>
  );
}

/* ───────── the body ───────── */

/** Bit: enters centre-bottom on ★ (after the cards leave), cheers and hops once the underline is drawn. */
const BIT = { x: 540, y: 780 };
const BIT_IN = CARDS_OUT + 12;
const HOP = W.making + 12;

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= HOP;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <MemoryPhone f={f} />
      <Cards f={f} />

      {/* L4 ★ · the big line; L5 · it rises to the top label */}
      <BigLine f={f} at={W.decide} text="تصمیم گرفتن" underline="تصمیم" underlineAt={W.making} rise={{ at: L5, dy: -270, scale: 0.5 }} />

      <YourSite f={f} />

      {showBit && f >= BIT_IN && (
        <div style={{ position: 'absolute', left: BIT.x - 75, top: BIT.y - 82, ...enter(f, BIT_IN, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={cheer ? HOP : undefined} seed={20} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip20-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={W.phone} name="buzz" volume={0.35} />
      {ROW1.map((c) => (
        <Sfx key={c.at} at={c.at} name="pop" volume={0.4} />
      ))}
      {ROW2.map((c) => (
        <Sfx key={c.at} at={c.at} name="pop" volume={0.4} />
      ))}
      <Sfx at={W.decide} name="whoosh" volume={0.35} />
      <Sfx at={W.making} name="check" volume={0.4} />
      <Sfx at={BR_IN} name="pop" volume={0.4} />
      <Sfx at={W.yours} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP20_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip20({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={20}
      label="قهرمان شدی!"
      variant="finale"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['مرورِ کلِ مسیر', 'اولین پروژه‌ی واقعی']}
      outroVoice="vo/clip20-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
