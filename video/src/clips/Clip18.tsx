import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip18.json';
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
  Sfx,
  StepRow,
  Tick,
  center,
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
 * Chapter 18 opener («پیدا شدن»). Scenario: docs/content-v3/clips/scenarios-11-20.md, «کلیپ ۱۸».
 * Timed to public/vo/clip18-fa.wav (timing/clip18.json; words from raw-vo/words/clip18-body.json, body frame = s × 30).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);
const L1 = L('L1');
const L2 = L('L2');
const L3 = L('L3');
const L4 = L('L4');
const L5 = L('L5');
const L6 = L('L6');
const STAR = L4;

/** Word moments (body frames, from the word timestamps). */
const W = {
  send: 65, // L1 «می‌فرستی»
  under: 98, // L1 «زیرش»
  ask: [243, 260, 275], // L2 «می‌پرسن»، «این»، «لینک»
  labels: 437, // L3 «برچسبِ»
  title: 512, // L4 «عنوان»
  desc: 544, // L4 «توضیحِ»
  image: 590, // L4 «عکس»
  like: 748, // L5 «این شکلی»
  google: 813, // L6 «گوگل»
  found: 854, // L6 «پیدات»
};

/* ───────── layout ───────── */

/** The phone: centre (540, 490), 420 × 720; screen 372 × 640 (inner 366 × 634). */
const PH = { cx: 540, cy: 490, w: 420, h: 720 };
/** L3: the phone slides right; L5: back to the centre; L6: small and up. */
const RIGHT_X = 780;
const MOVE_R = L3; // 18 frames
const ROWS_OUT = L5 - 2; // rows leave 14 frames, then the phone comes back
const MOVE_C = L5 + 12; // 18 frames
const SHRINK = L6; // 18 frames
const SMALL = { cx: 540, cy: 258, s: 0.36 };
/** L3 code sheet. */
const SHEET = { cx: 300, cy: 480, w: 440, h: 380, in: L3 + 18, out: 488 };
const LINE_Y = [410, 500, 590];
const LENS_AT = [W.labels, W.labels + 20, W.labels + 40];
/** L4 rows. */
const ROWS = [
  { label: 'عنوان', at: 500, done: W.title + 1, cy: 345 },
  { label: 'توضیح', at: 504, done: W.desc + 1, cy: 480 },
  { label: 'عکس', at: 508, done: W.image + 1, cy: 615 },
];
/** L5 hearts. */
const HEARTS = [760, 764, 768];
/** L6 search. */
const SEARCH = { cx: 540, cy: 480, w: 720, h: 108, at: L6 + 14 };
const TYPE_AT = W.google - 1;
const QUERY = 'کافه سحر';
const RESULT = { cx: 560, cy: 678, w: 660, h: 196, at: W.found - 4 };

/* ───────── small drawings (not in the kit) ───────── */

/** The Persian question mark «؟» drawn as a path (mirrored «?», as in clip 15), so it is exactly centred. */
const Question = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <g transform="translate(1.1 0)">
      <path d="M20 9.5 a5.5 5.5 0 1 0 -7 5.3 c-1.2 0.5 -2 1.5 -2 3 v1.6" fill="none" stroke={C.ink} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="11" cy="25" r="2.6" fill={C.ink} />
    </g>
  </svg>
);

/** A coral heart. */
const Heart = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <path d="M15 26 C5 19 2.5 13 5.5 8.5 C8.5 4.5 13 5.5 15 9.5 C17 5.5 21.5 4.5 24.5 8.5 C27.5 13 25 19 15 26 Z" fill={C.coral} stroke={C.ink} strokeWidth="2.8" strokeLinejoin="round" />
  </svg>
);

/** A small house (the neighbourhood group's icon). */
const House = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <path d="M5 14 L15 5 L25 14 V25 H5 Z" fill={C.card} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
    <rect x="12.5" y="17" width="5" height="8" fill={C.ink} />
  </svg>
);

/** A cup on a saucer (the café picture in the link preview). */
const Cup = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90">
    <path d="M38 14 q-5 6 0 12 M50 12 q-5 6 0 12" fill="none" stroke={C.card} strokeWidth="4" strokeLinecap="round" />
    <path d="M60 42 h6 a9 9 0 0 1 0 18 h-6" fill="none" stroke={C.ink} strokeWidth="5" />
    <path d="M18 34 H62 V52 a18 18 0 0 1 -18 18 h-8 a18 18 0 0 1 -18 -18 Z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <rect x="10" y="72" width="62" height="9" rx="4.5" fill={C.card} stroke={C.ink} strokeWidth="4.5" />
  </svg>
);

/** A small magnifier (search bar). */
const Glass = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 44 44">
    <circle cx="18" cy="18" r="12" fill="none" stroke={C.ink} strokeWidth="5" />
    <path d="M27 27 L38 38" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/* ───────── the phone's screen: the neighbourhood group ───────── */

function GroupScreen({ f }: { f: number }) {
  // L6: the phone becomes a thumbnail; its words would be ~12 px, so they fade while it shrinks.
  const words = fade(f, SHRINK, SHRINK + 10);
  const filled = prog(f, W.like, 10);
  const linkIn = prog(f, W.send, 14);
  const cardIn = prog(f, W.under, 14);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* header */}
      <div dir="rtl" style={{ height: 76, background: C.paper2, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px' }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: C.sky, border: `3px solid ${C.ink}`, boxSizing: 'border-box', ...center, flex: 'none' }}>
          <House size={28} />
        </div>
        <span style={{ fontFamily: DISPLAY, fontSize: 38, color: C.ink, paddingTop: 6, opacity: words }}>گروهِ محله</span>
      </div>

      {/* the link (sent, on the right) */}
      {f >= W.send && (
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            right: 18,
            top: 98,
            height: 58,
            padding: '0 18px',
            background: C.sky,
            border: `3px solid ${C.ink}`,
            borderRadius: '18px 18px 4px 18px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 32,
            color: C.ink,
            whiteSpace: 'nowrap',
            opacity: linkIn,
            transform: `translateY(${(1 - linkIn) * 24}px)`,
          }}
        >
          <span style={{ opacity: words }}>cafe-sahar.ir</span>
        </div>
      )}

      {/* the link preview: grey and empty, then (L5) the café's picture, title and description */}
      {f >= W.under && (
        <div style={{ position: 'absolute', right: 18, top: 170, width: 300, height: 236, borderRadius: 16, border: `3px solid ${C.ink}`, boxSizing: 'border-box', overflow: 'hidden', background: C.card, opacity: cardIn, transform: `translateY(${(1 - cardIn) * 24}px) scale(${f >= W.like ? pop(f, W.like, 10, 1.05) : 1})` }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 128, background: C.coffee, borderBottom: `3px solid ${C.ink}`, ...center }}>
            <Cup size={92} />
          </div>
          <div dir="rtl" style={{ position: 'absolute', left: 16, right: 16, top: 138, fontFamily: DISPLAY, fontSize: 42, lineHeight: 1.1, color: C.ink, opacity: words, whiteSpace: 'nowrap' }}>
            کافه سحر
          </div>
          <div dir="rtl" style={{ position: 'absolute', left: 16, right: 16, top: 188, fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.ink2, opacity: words, whiteSpace: 'nowrap' }}>
            قهوه‌ی دمی، کیک خانگی
          </div>
          {/* the grey cover; it lifts on «این شکلی» */}
          <div style={{ position: 'absolute', inset: 0, background: C.line, opacity: 1 - filled }} />
        </div>
      )}

      {/* three neighbours ask «؟» (L2), which turn into hearts (L5) */}
      {W.ask.map((a, i) => {
        if (f < a) return null;
        const p = prog(f, a, 14);
        const h = prog(f, HEARTS[i], 8);
        return (
          <div key={a} style={{ position: 'absolute', left: 16, top: 426 + i * 66, display: 'flex', alignItems: 'center', gap: 10, opacity: p, transform: `translateX(${(1 - p) * -40}px) scale(${pop(f, a, 10, 1.08)})`, transformOrigin: 'left center' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: [C.butter, C.mint, C.blush][i], border: `3px solid ${C.ink}`, boxSizing: 'border-box', flex: 'none' }} />
            <div style={{ width: 92, height: 54, background: h > 0.5 ? C.coralSoft : C.card, border: `3px solid ${C.ink}`, borderRadius: '18px 18px 18px 4px', boxSizing: 'border-box', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, ...center, opacity: 1 - h }}>
                <Question size={34} />
              </div>
              {f >= HEARTS[i] && (
                <div style={{ position: 'absolute', inset: 0, ...center, opacity: h, transform: `scale(${pop(f, HEARTS[i], 10, 1.15)})` }}>
                  <Heart size={36} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GroupPhone({ f }: { f: number }) {
  const r = prog(f, MOVE_R, 18, INOUT);
  const c = prog(f, MOVE_C, 18, INOUT);
  const s6 = prog(f, SHRINK, 18, INOUT);
  const x = PH.cx + (RIGHT_X - PH.cx) * (r - c) + (SMALL.cx - PH.cx) * s6;
  const y = PH.cy + (SMALL.cy - PH.cy) * s6;
  const s = 1 + (SMALL.s - 1) * s6;
  const inP = prog(f, 0, 16);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inP, transformOrigin: `${PH.cx}px ${PH.cy}px`, transform: `translate(${x - PH.cx}px, ${y - PH.cy + (1 - inP) * 24}px) scale(${s})` }}>
      <Phone cx={PH.cx} cy={PH.cy} w={PH.w} h={PH.h} screen={<GroupScreen f={f} />} />
    </div>
  );
}

/* ───────── L3 · the dark code sheet: only the tags are readable; a magnifier reads them ───────── */

const TAGS = [
  { text: 'title', color: C.butter, after: 150 },
  { text: 'description', color: C.mint, after: 60 },
  { text: 'og:image', color: C.sky, after: 110 },
];

function CodeSheet({ f }: { f: number }) {
  if (f < SHEET.in || f >= SHEET.out + 16) return null;
  const p = prog(f, SHEET.in, 16);
  const o = fade(f, SHEET.out, SHEET.out + 14);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: p * o, transform: `translateY(${(1 - p) * 24 - (1 - o) * 24}px)` }}>
      <Box cx={SHEET.cx} cy={SHEET.cy} w={SHEET.w} h={SHEET.h} style={sticker(C.ink)}>
        <div style={{ position: 'absolute', left: 24, top: 22, display: 'flex', gap: 10 }}>
          {[C.coral, C.butter, C.mint].map((c) => (
            <div key={c} style={{ width: 16, height: 16, borderRadius: '50%', background: c }} />
          ))}
        </div>
      </Box>
      {TAGS.map((t, i) => {
        const lit = prog(f, LENS_AT[i], 8);
        return (
          <div key={t.text} dir="ltr" style={{ position: 'absolute', left: SHEET.cx - SHEET.w / 2 + 34, top: LINE_Y[i] - 25, height: 50, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 44, height: 16, borderRadius: 8, background: C.ink2 }} />
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: t.color, display: 'inline-block', transform: `scale(${f >= LENS_AT[i] ? pop(f, LENS_AT[i], 10, 1.12) : 1})`, opacity: 0.75 + 0.25 * lit }}>{t.text}</span>
            <div style={{ width: t.after, height: 16, borderRadius: 8, background: C.ink2 }} />
          </div>
        );
      })}
      <Lens f={f} />
    </div>
  );
}

/** The magnifier goes down over the three tags, one by one (handle to the right, along its own line, clear of the other tags). */
const LENS_X = [226, 290, 258];
function Lens({ f }: { f: number }) {
  if (f < LENS_AT[0] - 10) return null;
  let x = LENS_X[0];
  let y = LINE_Y[0];
  for (let i = 1; i < 3; i++) {
    const m = prog(f, LENS_AT[i] - 14, 14, INOUT);
    x += (LENS_X[i] - LENS_X[i - 1]) * m;
    y += (LINE_Y[i] - LINE_Y[i - 1]) * m;
  }
  const p = prog(f, LENS_AT[0] - 10, 12);
  return (
    <svg width={170} height={170} viewBox="0 0 170 170" style={{ position: 'absolute', left: x - 60, top: y - 110, opacity: p, transform: `translateY(${(1 - p) * -24}px)` }}>
      <line x1={113} y1={128} x2={160} y2={145} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
      <line x1={113} y1={128} x2={160} y2={145} stroke={C.butter} strokeWidth={8} strokeLinecap="round" />
      <circle cx={60} cy={110} r={52} fill="none" stroke={C.card} strokeWidth={9} />
      <circle cx={60} cy={110} r={57} fill="none" stroke={C.ink} strokeWidth={3} />
    </svg>
  );
}

/* ───────── L6 · the search bar and the result ───────── */

function Search({ f }: { f: number }) {
  if (f < SEARCH.at) return null;
  const q = typed(f, TYPE_AT, QUERY, 3);
  const caretOn = q.length < QUERY.length ? true : Math.floor(f / 15) % 2 === 0;
  return (
    <>
      <Box cx={SEARCH.cx} cy={SEARCH.cy} w={SEARCH.w} h={SEARCH.h} style={{ ...sticker(C.card, SEARCH.h / 2), display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px', direction: 'rtl', ...enter(f, SEARCH.at, 16) }}>
        <Glass size={46} />
        <span style={{ fontFamily: DISPLAY, fontSize: 52, color: C.ink, paddingTop: 8, whiteSpace: 'nowrap' }}>{q}</span>
        {caretOn && f >= TYPE_AT && <div style={{ width: 4, height: 50, background: C.ink, marginInlineStart: -12 }} />}
      </Box>
      {f >= RESULT.at && (
        <>
          <Box cx={RESULT.cx} cy={RESULT.cy} w={RESULT.w} h={RESULT.h} style={{ ...sticker(C.ink), padding: '20px 36px', direction: 'rtl', display: 'flex', flexDirection: 'column', gap: 6, ...enter(f, RESULT.at, 16) }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 54, lineHeight: 1.15, color: C.sky, whiteSpace: 'nowrap' }}>کافه سحر</span>
            <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.mint, textAlign: 'right', whiteSpace: 'nowrap' }}>cafe-sahar.ir</span>
            <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.paper2, whiteSpace: 'nowrap' }}>قهوه‌ی دمی، کیک خانگی</span>
          </Box>
          <Badge f={f} cx={RESULT.cx + RESULT.w / 2 - 6} cy={RESULT.cy - RESULT.h / 2 + 6} d={76} bg={C.mint} at={W.found}>
            <Tick p={prog(f, W.found + 2, 8)} size={42} />
          </Badge>
        </>
      )}
    </>
  );
}

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L1, text: 'یه مستطیلِ خاکستری' },
  { at: L2, text: '«این لینک امنه؟»' },
  { at: L3, text: 'فقط برچسب‌ها رو می‌خونن', size: 46 },
  { at: L4, text: 'عنوان · توضیح · عکس' },
  { at: L5, text: 'همون لینک، حالا' },
  { at: L6, text: 'حالا گوگل پیدات می‌کنه', size: 46 },
];

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const rowsOut = fade(f, ROWS_OUT, ROWS_OUT + 14);
  const cheer = f >= W.found;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <GroupPhone f={f} />
      <CodeSheet f={f} />

      {/* L4 ★ · three rows in place of the sheet, each ticked on its word */}
      {f >= ROWS[0].at && f < ROWS_OUT + 16 && (
        <div style={{ position: 'absolute', inset: 0, opacity: rowsOut, transform: `translateY(${-(1 - rowsOut) * 24}px)` }}>
          {ROWS.map((r) => (
            <StepRow key={r.label} f={f} cx={300} cy={r.cy} w={440} h={100} label={r.label} size={54} at={r.at} doneAt={r.done} />
          ))}
        </div>
      )}

      <Search f={f} />

      {showBit && f >= L4 && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, L4, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={cheer ? W.found : undefined} seed={18} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip18-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={W.send} name="notify" volume={0.35} />
      {W.ask.map((a) => (
        <Sfx key={a} at={a} name="pop" volume={0.4} />
      ))}
      <Sfx at={MOVE_R} name="whoosh" volume={0.35} />
      {ROWS.map((r) => (
        <Sfx key={r.label} at={r.done} name="check" volume={0.4} />
      ))}
      <Sfx at={W.like} name="pop" volume={0.4} />
      <Sfx at={HEARTS[0]} name="success" volume={0.4} />
      <Sfx at={TYPE_AT} name="typing" volume={0.4} dur={QUERY.length * 3 + 2} />
      <Sfx at={W.found} name="check" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP18_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip18({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={18}
      label="پیدا شدن"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['پیدا شدن تو گوگل', 'کارتِ قشنگ برای لینک']}
      outroVoice="vo/clip18-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
