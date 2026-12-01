import type { CSSProperties } from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip07.json';
import {
  BODY,
  BigLine,
  Box,
  Browser,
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
  center,
  clipFrames,
  enter,
  fade,
  pop,
  prog,
  sticker,
  typed,
  lineStart,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 7 opener: «Codex و Lovable». Built to docs/content-v3/clips/scenarios-02-10.md (section «کلیپ ۰۷») and
 * timed to public/vo/clip07-fa.wav. Line starts come from timing/clip07.json; word frames (W) from
 * raw-vo/words/clip07-body.json (body frame = round(seconds × 30)).
 * The frame has two halves: right (centre x = 790) for Codex, left (centre x = 290) for Lovable, split by a dashed
 * line at x = 540. In L6 the halves give way to a balance under the two title pills.
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  path: 93, // L1 «مسیر»: underline under «مسیر»
  codex: 173, // L2 «کدکس»
  agent: 211, // L2 «ایجنت»
  repo: 265, // L2 «مخزن»
  change: 328, // L2 «هر تغییر»
  review: 366, // L2 «بازبینی» (the PR card leaves the folder and lands on «می‌فرسته», 383)
  hosting: 467, // L3 «میزبانی»
  lovable: 562, // L4 «لاوبل»
  browser: 595, // L4 «مرورگر»
  say: 613, // L4 «می‌گی چی می‌خوای»: the request is typed
  instant: 650, // L4 «همون لحظه»: «منو» appears in the preview
  hosting2: 724, // L5 «میزبانی»
  database: 743, // L5 «دیتابیس»
  control: 807, // L6 «کنترل»
  speed: 863, // L6 «سرعت»
  choose: 903, // L6 «یکی رو انتخاب کن»
};
const STAR = L('L4');
/** The two halves leave (fade, 14 frames) just before L6; the balance enters after them. */
const HALVES_OUT = L('L6') - 16;
const SCALE_IN = HALVES_OUT + 12;

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L('L1') + 2, text: 'دو تا مسیر' },
  { at: L('L2'), text: 'Codex: توی کدِ خودت' },
  { at: L('L3'), text: 'کنترلِ کامل' },
  { at: L('L4'), text: 'Lovable: بگو و ببین' },
  { at: L('L5'), text: 'همه‌چی آماده' },
  { at: L('L6'), text: 'یکی رو خوب یاد بگیر' },
];

/* ───────── small drawings (not in the kit) ───────── */

/** The repository: a butter folder with three small files sticking out of it; the middle file rises and turns mint at `changeAt`. 260 × 180. */
function Folder({ f, changeAt }: { f: number; changeAt: number }) {
  const k = prog(f, changeAt, 10);
  const back = 'M8 172 V24 a10 10 0 0 1 10 -10 h66 l14 16 h146 a10 10 0 0 1 10 10 V172 Z';
  const files = [
    { x: 176, r: 7 },
    { x: 100, r: 0 },
    { x: 24, r: -7 },
  ];
  return (
    <svg width={268} height={188} viewBox="0 0 268 188" style={{ overflow: 'visible' }}>
      <path d={back} transform="translate(8 8)" fill={C.ink} />
      <path d={back} fill={C.butter} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      {files.map((p, i) => {
        const mid = i === 1;
        const dy = mid ? -16 * k : 0;
        return (
          <g key={i} transform={`translate(${p.x + 30} ${dy}) rotate(${p.r} 30 80)`}>
            <rect x="-30" y="38" width="60" height="80" rx="7" fill={mid && k > 0.5 ? C.mintSoft : C.card} stroke={C.ink} strokeWidth="4" />
            {[54, 68, 82].map((y, j) => (
              <rect key={y} x={-18} y={y} width={j === 1 ? 26 : 36} height="5" rx="2.5" fill={mid && k > 0.5 ? C.ink : C.ink2} />
            ))}
          </g>
        );
      })}
      <rect x="8" y="78" width="244" height="94" rx="10" fill={C.butter} stroke={C.ink} strokeWidth="5" />
      <text x="130" y="140" textAnchor="middle" fontFamily="Lalezar, Vazir, serif" fontSize="40" fill={C.ink} direction="rtl">
        مخزن
      </text>
    </svg>
  );
}

/** The pull-request icon: two branch dots joined into a third. */
const PrIcon = () => (
  <svg width={40} height={48} viewBox="0 0 40 48" style={{ flex: 'none' }}>
    <path d="M10 10 V38 M30 38 V20 a8 8 0 0 0 -8 -8 h-8" fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="10" cy="9" r="6" fill={C.mint} stroke={C.ink} strokeWidth="4" />
    <circle cx="10" cy="39" r="6" fill={C.mint} stroke={C.ink} strokeWidth="4" />
    <circle cx="30" cy="39" r="6" fill={C.mint} stroke={C.ink} strokeWidth="4" />
  </svg>
);

/** The «Pull Request» card with its «تأیید» button (420 × 110). */
function PrCard({ style }: { style?: CSSProperties }) {
  return (
    <div dir="rtl" style={{ width: 420, height: 110, boxSizing: 'border-box', ...sticker(C.card), display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', ...style }}>
      <PrIcon />
      <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.ink, whiteSpace: 'nowrap', flex: 1, textAlign: 'right' }}>
        Pull Request
      </span>
      <div style={{ width: 112, height: 56, borderRadius: 18, border: `4px solid ${C.ink}`, background: C.butter, boxSizing: 'border-box', ...center, fontFamily: DISPLAY, fontSize: 30, color: C.ink, paddingTop: 4, flex: 'none' }}>تأیید</div>
    </div>
  );
}

/* ───────── L1 · the title and the dashed divider ───────── */

const TITLE_RISE = 108;
const LINE_AT = 116;

function Divider({ f }: { f: number }) {
  const p = prog(f, LINE_AT, 18, INOUT);
  return (
    <svg width={20} height={610} viewBox="0 0 20 610" style={{ position: 'absolute', left: 530, top: 240, transformOrigin: '10px 0', transform: `scaleY(${p})`, opacity: p > 0 ? 1 : 0 }}>
      <line x1="10" y1="5" x2="10" y2="605" stroke={C.ink2} strokeWidth="5" strokeLinecap="round" strokeDasharray="18 16" />
    </svg>
  );
}

/* ───────── L2–L3 · Codex (right half, x = 790) ───────── */

const RX = 790;
const LX = 290;
const ROW1 = 715;
const ROW2 = 800;

function CodexHalf({ f }: { f: number }) {
  const prT = prog(f, W.review - 4, 18, INOUT);
  const prY = 460 + (590 - 460) * prT;
  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 0 }}>
        <div dir="rtl" style={{ position: 'absolute', left: RX - 240, width: 480, top: 300, textAlign: 'center', fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink2, ...enter(f, W.agent, 14, 16) }}>
          <bdi dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26 }}>Agent</bdi> برنامه‌نویس
        </div>
      </div>
      {/* the PR card is drawn first, so it slides out from behind the folder */}
      {f >= W.review - 4 && (
        <Box cx={RX} cy={prY} w={420} h={110} style={{ opacity: prog(f, W.review - 4, 8), transform: `scale(${0.9 + 0.1 * prT})` }}>
          <PrCard />
        </Box>
      )}
      <Box cx={RX} cy={432} w={268} h={188} style={enter(f, W.repo, 16, 24)}>
        <Folder f={f} changeAt={W.change} />
      </Box>
      <Pill f={f} cx={RX} cy={ROW1} at={L('L3')} text="کد: مالِ تو" bg={C.skySoft} />
      <Pill f={f} cx={RX} cy={ROW2} at={W.hosting} text="میزبانی: دستِ تو" bg={C.skySoft} />
    </>
  );
}

/* ───────── L4–L5 · Lovable (left half, x = 290) ───────── */

const BROWSER_K = 0.72;
const REQUEST = 'منو اضافه کن';

function LovableHalf({ f }: { f: number }) {
  const inAt = W.browser - 14;
  const p = prog(f, inAt, 16);
  if (f < inAt) return null;
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `${LX}px 480px`, transform: `translateY(${(1 - p) * 24}px) scale(${BROWSER_K})`, opacity: p }}>
        <Browser f={f} cx={LX} cy={480} w={640} h={420} address={{ text: 'lovable.dev' }}>
          <div style={{ position: 'relative', height: 420 - 84 - 10 }}>
            {/* preview pane (left) */}
            <div style={{ position: 'absolute', left: 0, top: 0, width: 318, bottom: 0, background: C.paper }}>
              <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink2 }}>پیش‌نمایش</div>
              {f >= W.instant && (
                <Box cx={159} cy={196} w={230} h={190} style={{ opacity: prog(f, W.instant, 6), transform: `scale(${pop(f, W.instant, 10, 1.08)})` }}>
                  <Part kind="menu" w={230} h={190} vertical />
                </Box>
              )}
            </div>
            <div style={{ position: 'absolute', left: 318, top: 0, width: 4, bottom: 0, background: C.ink }} />
            {/* chat pane (right) */}
            <RequestBubble f={f} cx={473} cy={163} w={270} h={84} text={typed(f, W.say, REQUEST, 2.5)} full={REQUEST} style={{ opacity: prog(f, W.say - 6, 8) }} />
          </div>
        </Browser>
      </div>
      <Pill f={f} cx={LX} cy={ROW1} at={W.hosting2} text="میزبانی: آماده" bg={C.coralSoft} />
      <Pill f={f} cx={LX} cy={ROW2} at={W.database} text="Database: آماده" bg={C.coralSoft} />
    </>
  );
}

/* ───────── L6 · the balance ───────── */

const PIVOT = { x: 540, y: 430 };
const ARM = 250;
const HANG = 150;
const TILT = 7;

function tiltAt(f: number) {
  const a = prog(f, W.control, 16, INOUT);
  const b = prog(f, W.speed, 20, INOUT);
  const c = prog(f, W.choose, 18, INOUT);
  return TILT * a - 2 * TILT * b + TILT * c;
}

function Balance({ f }: { f: number }) {
  if (f < SCALE_IN) return null;
  const deg = tiltAt(f);
  const rad = (deg * Math.PI) / 180;
  const ends = [1, -1].map((s) => ({ x: PIVOT.x + s * ARM * Math.cos(rad), y: PIVOT.y + s * ARM * Math.sin(rad) }));
  const pans = [
    { text: 'کنترل', bg: C.sky, at: W.control },
    { text: 'سرعت', bg: C.blush, at: W.speed },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, SCALE_IN, 16, 24) }}>
      {/* pole and foot */}
      <Box cx={PIVOT.x} cy={(PIVOT.y + 780) / 2} w={26} h={780 - PIVOT.y} style={{ ...sticker(C.coffee, 13, 5) }} />
      <Box cx={PIVOT.x} cy={790} w={230} h={44} style={{ ...sticker(C.coffee, 18, 5) }} />
      {/* strings */}
      <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {ends.map((e, i) => (
          <g key={i} stroke={C.ink} strokeWidth="4" strokeLinecap="round">
            <line x1={e.x} y1={e.y} x2={e.x - 104} y2={e.y + HANG} />
            <line x1={e.x} y1={e.y} x2={e.x + 104} y2={e.y + HANG} />
          </g>
        ))}
      </svg>
      {/* pans and their labels */}
      {ends.map((e, i) => (
        <div key={i}>
          <Box cx={e.x} cy={e.y + HANG + 8} w={240} h={22} style={{ ...sticker(C.coffee, 11, 5) }} />
          <Pill f={f} cx={e.x} cy={e.y + HANG - 36} at={pans[i].at} text={pans[i].text} bg={pans[i].bg} size={44} />
        </div>
      ))}
      {/* beam and pivot */}
      <Box cx={PIVOT.x} cy={PIVOT.y} w={2 * ARM + 40} h={26} style={{ ...sticker(C.coffee, 13, 5), transform: `rotate(${deg}deg)` }} />
      <Box cx={PIVOT.x} cy={PIVOT.y} w={50} h={50} style={{ ...sticker(C.butter, 25, 5, false) }} />
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const halves = fade(f, HALVES_OUT, HALVES_OUT + 14);
  const bitIn = SCALE_IN + 28;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <BigLine f={f} at={4} text="دو تا مسیر" underline="مسیر" underlineAt={W.path} rise={{ at: TITLE_RISE, dy: 170 - 460, scale: 0.55 }} />

      {f < HALVES_OUT + 14 && (
        <div style={{ position: 'absolute', inset: 0, opacity: halves }}>
          <Divider f={f} />
          <CodexHalf f={f} />
          <LovableHalf f={f} />
        </div>
      )}

      {/* the two titles stay on into L6, above the pans of the balance */}
      <Pill f={f} cx={RX} cy={260} at={W.codex} text="Codex" mono bg={C.sky} size={40} />
      <Pill f={f} cx={LX} cy={260} at={W.lovable} text="Lovable" mono bg={C.blush} size={40} />

      <Balance f={f} />

      {showBit && f >= bitIn && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, bitIn, 14, 30) }}>
          <Bit size={150} mood={f >= W.choose ? 'cheer' : 'happy'} hopAt={f >= W.choose ? W.choose : undefined} seed={7} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip07-fa.wav')} />

      {/* effects */}
      <Sfx at={TITLE_RISE} name="whoosh" volume={0.35} />
      <Sfx at={W.codex} name="pop" volume={0.45} />
      <Sfx at={W.review} name="paper" volume={0.4} />
      <Sfx at={L('L3')} name="click" volume={0.45} />
      <Sfx at={W.hosting} name="click" volume={0.45} />
      <Sfx at={W.lovable} name="pop" volume={0.45} />
      <Sfx at={W.say} name="typing" volume={0.45} dur={30} />
      <Sfx at={W.instant} name="pop" volume={0.45} />
      <Sfx at={W.hosting2} name="click" volume={0.45} />
      <Sfx at={W.database} name="click" volume={0.45} />
      <Sfx at={W.control} name="pop" volume={0.4} />
      <Sfx at={W.speed} name="pop" volume={0.4} />
      <Sfx at={W.choose} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP07_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip07({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={7}
      label="Codex و Lovable"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['Codex چطوری کار می‌کنه', 'Lovable چطوری کار می‌کنه']}
      outroVoice="vo/clip07-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
