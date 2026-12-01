import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip03.json';
import {
  BODY,
  Badge,
  Box,
  Bubble,
  C,
  Caption,
  Card,
  Handset,
  ChapterClip,
  DISPLAY,
  INOUT,
  MONO,
  Pill,
  Pointer,
  Sfx,
  Tick,
  center,
  clipFrames,
  enter,
  fa,
  fade,
  lineStart,
  pop,
  press,
  prog,
  shake,
  sticker,
  typed,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 3 opener (domains and DNS). Scenario: docs/content-v3/clips/scenarios-02-10.md, «کلیپ ۰۳ · دامنه و DNS».
 * Timed to public/vo/clip03-fa.wav through timing/clip03.json (line starts) and raw-vo/words/clip03-body.json
 * (words inside a line, body frame = round(seconds × 30)). All frames below are body frames.
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

const L1 = L('L1'); // 0
const L2 = L('L2'); // 189
const L3 = L('L3'); // 353
const L4 = L('L4'); // 544
const L5 = L('L5'); // 817
const L6 = L('L6'); // 1045 ★

/* Words inside lines (from the word timestamps). */
const W = {
  forget: 158, // L1 «یادش نمی‌مونه» 5.26 s
  domain: 260, // L2 «دامنه» 8.66 s
  connect: 409, // L3 «وصل می‌کنه» 13.64 s
  dns: 464, // L3 «دی‌اِن‌اِس» 15.48 s
  sells: 609, // L4 «یکی اسم رو بهت می‌فروشه» 20.30 s
  registry: 668, // L4 «یکی فهرستِ رسمی …» 22.28 s
  answers: 746, // L4 «و یکی به هر کی بپرسه …» 24.86 s
  rent: 903, // L5 «اجاره می‌کنی» 30.10 s
  renew: 950, // L5 «تمدیدش» 31.66 s
  forgot: 967, // L5 «یادت بره» 32.22 s
  another: 1000, // L5 «یکی دیگه» 33.32 s
  takes: 1013, // L5 «برش می‌داره» 33.78 s
  on: 1090, // L6 «روشن» 36.32 s
};

const IP = '203.0.113.10';
const DOMAIN = 'cafe-sahar.ir';

/* ───────── caption bar (scenario «نوار متن», from the start of each line) ───────── */

const CAPS: Cap[] = [
  { at: L1 + 4, text: 'کامپیوترها: عدد' },
  { at: L2, text: 'آدم‌ها: اسم' },
  { at: L3, text: 'DNS: دفترچه‌تلفنِ اینترنت', size: 46 },
  { at: L4, text: 'سه نقش، سه کار' },
  { at: L5, text: 'دامنه اجاره‌ایه' },
  { at: L6, text: 'تمدیدِ خودکار: روشن' },
];

/* ───────── small icons (sticker style) ───────── */

/** A price tag (the registrar sells the name). */
const PriceTag = () => (
  <svg width={84} height={84} viewBox="0 0 84 84">
    <path d="M44 8 H74 a4 4 0 0 1 4 4 V42 L40 80 L6 46 Z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <circle cx="62" cy="24" r="7" fill={C.butter} stroke={C.ink} strokeWidth="4" />
    <path d="M30 46 l12 -12 M36 54 l8 -8" stroke={C.ink2} strokeWidth="5" strokeLinecap="round" />
  </svg>
);
/** An official register (the registry keeps the list). */
const Ledger = () => (
  <svg width={84} height={84} viewBox="0 0 84 84">
    <rect x="12" y="8" width="60" height="70" rx="6" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <path d="M24 8 V78" stroke={C.ink} strokeWidth="5" />
    <path d="M34 26 H62 M34 38 H62 M34 50 H54" stroke={C.ink2} strokeWidth="5" strokeLinecap="round" />
    <circle cx="58" cy="64" r="8" fill={C.coral} stroke={C.ink} strokeWidth="4" />
  </svg>
);
/** Icon in a coloured disc, the top of each role card. */
const Disc = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <div style={{ width: 124, height: 124, borderRadius: '50%', background: bg, border: `5px solid ${C.ink}`, boxSizing: 'border-box', ...center }}>{children}</div>
);
const Latin = ({ children, size = 34 }: { children: ReactNode; size?: number }) => (
  <bdi dir="ltr" style={{ display: 'block', fontFamily: MONO, fontWeight: 700, fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>
    {children}
  </bdi>
);

/* ───────── L1–L3 · the number ───────── */

function IpNumber({ f }: { f: number }) {
  if (f >= L4 + 16) return null;
  const shown = typed(f, 6, IP, 3.5);
  const typing = f < 6 + IP.length * 3.5 + 10;
  const caretOn = typing && Math.floor(f / 8) % 2 === 0;
  const dim = fade(f, W.forget, W.forget + 14, 1, 0.4);
  const up = prog(f, L2, 16, INOUT); // to (540, 260), smaller
  const top = prog(f, L3, 16, INOUT); // to (540, 130), out of the notebook's way
  const gone = fade(f, L4, L4 + 14);
  const y = 480 - 220 * up - 130 * top + 24 * (1 - gone);
  const s = 1 - 0.4 * up;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, height: 0, ...center, opacity: dim * gone, transform: `translateX(${shake(f, W.forget, 1.6)}px) scale(${s})` }}>
      <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 84, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1 }}>
        {shown}
        <span style={{ display: 'inline-block', width: 0, position: 'relative' }}>
          <span style={{ position: 'absolute', left: -2, top: -66, width: 6, height: 78, background: C.ink, opacity: caretOn ? 1 : 0 }} />
        </span>
        <span style={{ visibility: 'hidden' }}>{IP.slice(shown.length)}</span>
      </span>
    </div>
  );
}

/* ───────── L2–L6 · the domain pill ───────── */

function DomainPill({ f }: { f: number }) {
  let dx = 0;
  let dy = 0;
  let at: number;
  let cy: number;
  let op = 1;
  let scale = 1;
  if (f < L4 + 16) {
    // L2: hops in under the number on «دامنه»; L3: moves down so the notebook opens between name and number.
    if (f < W.domain) return null;
    at = W.domain;
    cy = 470 + 300 * prog(f, L3, 16, INOUT);
    const hop = prog(f, W.domain + 2, 12, (t) => t);
    dy = -22 * Math.sin(Math.PI * hop) + 24 * (1 - fade(f, L4, L4 + 14));
    op = fade(f, L4, L4 + 14);
  } else if (f < W.takes + 18) {
    // L5: falls from above, the pointer takes it out of the frame.
    if (f < W.another - 15) return null;
    at = W.another - 15;
    cy = 760;
    dy = -880 * (1 - prog(f, at, 14));
    dx = 800 * prog(f, W.takes + 4, 14, INOUT);
    scale = press(f, W.another + 5);
  } else {
    // L6: comes back to the middle.
    if (f < L6 + 1) return null;
    at = -100;
    cy = 330;
    dx = 800 * (1 - prog(f, L6 + 1, 18, INOUT));
  }
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op, transform: `translate(${dx}px, ${dy}px)` }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `540px ${cy}px`, transform: `scale(${scale})` }}>
        <Pill f={f} cx={540} cy={cy} at={at} text={DOMAIN} mono size={64} bg={C.butter} />
      </div>
    </div>
  );
}

/* ───────── L3 · the notebook (DNS = the internet's phone book) ───────── */

const BOOK = { cx: 540, cy: 470, w: 640, h: 300 };
const BOOK_IN = L3 + 13; // closed book rises in
const BOOK_OPEN = L3 + 25; // the cover swings to the left

function Page({ label, text, side, at, f }: { label: string; text: string; side: 'right' | 'left'; at: number; f: number }) {
  const p = prog(f, at, 10);
  const r = 26;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: C.card,
        border: `5px solid ${C.ink}`,
        borderRadius: side === 'right' ? `0 ${r}px ${r}px 0` : `${r}px 0 0 ${r}px`,
        boxSizing: 'border-box',
        backfaceVisibility: 'hidden',
      }}
    >
      {/* ruled lines */}
      {[96, 196].map((y) => (
        <div key={y} style={{ position: 'absolute', left: 24, right: 24, top: y, height: 3, background: C.line }} />
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 54, height: 0, ...center, opacity: p }}>
        <span dir="rtl" style={{ fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink2 }}>
          {label}
        </span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 144, height: 0, ...center, opacity: p, transform: `translateY(${(1 - p) * 12}px)` }}>
        <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.ink, whiteSpace: 'nowrap' }}>
          {text}
        </span>
      </div>
    </div>
  );
}

function Notebook({ f }: { f: number }) {
  if (f < BOOK_IN || f >= L4 + 16) return null;
  const half = BOOK.w / 2;
  const open = prog(f, BOOK_OPEN, 18, INOUT);
  const gone = fade(f, L4, L4 + 14);
  const shift = -(half / 2) * (1 - open); // closed: the right half sits in the middle
  // The arrow: from under the name (right page) to under the number (left page), drawn on «وصل».
  const arrow = prog(f, W.connect, 16, INOUT);
  const len = 400;
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, BOOK_IN, 14), opacity: prog(f, BOOK_IN, 14) * gone }}>
      <div style={{ position: 'absolute', left: BOOK.cx - half + shift, top: BOOK.cy - BOOK.h / 2, width: BOOK.w, height: BOOK.h, perspective: 1600 }}>
        {/* right page: the name */}
        <div style={{ position: 'absolute', left: half, top: 0, width: half, height: BOOK.h, boxShadow: `8px 8px 0 ${C.ink}`, borderRadius: '0 26px 26px 0' }}>
          <Page f={f} side="right" label="اسم" text={DOMAIN} at={BOOK_OPEN + 16} />
        </div>
        {/* left leaf: the cover on its back, the number on its front; it swings open around the spine */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: half, height: BOOK.h, transformOrigin: 'right center', transformStyle: 'preserve-3d', transform: `rotateY(${180 * (1 - open)}deg)` }}>
          <div style={{ position: 'absolute', inset: 0, boxShadow: open > 0.5 ? `8px 8px 0 ${C.ink}` : 'none', borderRadius: '26px 0 0 26px', backfaceVisibility: 'hidden' }}>
            <Page f={f} side="left" label="عدد" text={IP} at={BOOK_OPEN + 22} />
          </div>
          <div style={{ position: 'absolute', inset: 0, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', background: C.coffee, border: `5px solid ${C.ink}`, borderRadius: '26px 0 0 26px', boxSizing: 'border-box', boxShadow: `-8px 8px 0 ${C.ink}`, ...center }}>
            <Handset size={64} color={C.card} />
          </div>
        </div>
      </div>
      {/* the arrow name → number (frame coordinates) */}
      <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <path d="M700 520 Q540 610 386 526" fill="none" stroke={C.coral} strokeWidth={9} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - arrow)} opacity={arrow > 0 ? 1 : 0} />
        <path d="M399 553 L386 526 L416 523" fill="none" stroke={C.coral} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={prog(f, W.connect + 12, 4)} />
      </svg>
      {/* the «DNS» label above the notebook, on the word */}
      <Pill f={f} cx={540} cy={250} at={W.dns} text="DNS" mono size={48} bg={C.butter} />
    </div>
  );
}

/* ───────── L4 · three roles ───────── */

const ROLES = [
  { cx: 800, at: W.sells, title: <Latin>Registrar</Latin>, icon: <PriceTag />, disc: C.butter, tag: 'می‌فروشه', tagBg: C.butterSoft },
  { cx: 540, at: W.registry, title: <Latin>Registry</Latin>, icon: <Ledger />, disc: C.sky, tag: 'فهرستِ رسمی', tagBg: C.skySoft },
  {
    cx: 280,
    at: W.answers,
    title: (
      <>
        <Latin>DNS</Latin>
        <Latin>Provider</Latin>
      </>
    ),
    icon: <Bubble size={78} />,
    disc: C.mint,
    tag: 'جواب می‌ده',
    tagBg: C.mintSoft,
  },
];

function Roles({ f }: { f: number }) {
  if (f < L4 || f >= L5 + 18) return null;
  const gone = fade(f, L5, L5 + 14);
  return (
    <>
      {ROLES.map((r) => (
        <Card
          key={r.cx}
          f={f}
          cx={r.cx}
          cy={500}
          w={240}
          h={360}
          at={r.at}
          icon={<Disc bg={r.disc}>{r.icon}</Disc>}
          title={r.title}
          tag={<span style={{ fontSize: 32 }}>{r.tag}</span>}
          tagBg={r.tagBg}
          tagAt={r.at + 6}
          tagW={204}
          outAt={L5}
        />
      ))}
      {/* «سه نفر»: the three places are numbered first, right to left */}
      {ROLES.map((r, i) => (
        <div key={i} style={{ position: 'absolute', inset: 0, opacity: gone }}>
          <Badge f={f} cx={r.cx} cy={278} d={68} bg={C.ink} color={C.card} size={38} at={L4 + 16 + i * 6}>
            {fa(i + 1)}
          </Badge>
        </div>
      ))}
    </>
  );
}

/* ───────── L5 · rented, not bought ───────── */

const CAL = { cx: 540, cy: 440, w: 420, h: 420, head: 96 };
const CAL_IN = L5 + 18;

function Calendar({ f }: { f: number }) {
  if (f < CAL_IN || f >= L6 + 6) return null;
  const gone = fade(f, L6 - 10, L6 + 4);
  const flip = prog(f, W.renew, 14, INOUT);
  const stamp = prog(f, W.forgot, 8);
  const under = prog(f, W.rent, 12, INOUT);
  const sheet = (children: ReactNode, style?: CSSProperties) => (
    <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: CAL.head - 5, bottom: 0, background: C.card, borderRadius: '0 0 23px 23px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, ...style }}>
      {children}
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, CAL_IN, 16), opacity: prog(f, CAL_IN, 16) * gone, transform: `translate(${shake(f, W.forgot + 6, 1.4)}px, ${(1 - prog(f, CAL_IN, 16)) * 24}px)` }}>
      <Box cx={CAL.cx} cy={CAL.cy} w={CAL.w} h={CAL.h} style={{ ...sticker(C.card), perspective: 1400 }}>
        {/* the sheet underneath: next year */}
        {sheet(<span style={{ fontFamily: DISPLAY, fontSize: 72, color: C.ink, lineHeight: 1.2 }}>سالِ بعد</span>, { justifyContent: 'flex-start', paddingTop: 34 })}
        {/* the top sheet: «تمدید: هر سال»; it turns over on «تمدیدش» */}
        {flip < 1 &&
          sheet(
            <>
              <span style={{ fontFamily: DISPLAY, fontSize: 76, color: C.ink, lineHeight: 1.2 }}>تمدید</span>
              <span style={{ position: 'relative', display: 'inline-block', fontFamily: DISPLAY, fontSize: 60, color: C.ink, lineHeight: 1.2 }}>
                هر سال
                <span style={{ position: 'absolute', left: -6, right: -6, bottom: 4, height: 12, borderRadius: 6, background: C.coral, transformOrigin: 'right center', transform: `scaleX(${under})`, zIndex: -1 }} />
              </span>
            </>,
            { transformOrigin: 'center top', transform: `rotateX(${-160 * flip}deg)`, backfaceVisibility: 'hidden', borderTop: `3px solid ${C.line}`, boxShadow: `0 4px 0 ${C.line}`, zIndex: 1, isolation: 'isolate' },
          )}
        {/* header strip with two rings */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: CAL.head, background: C.coral, borderBottom: `5px solid ${C.ink}`, borderRadius: '23px 23px 0 0', boxSizing: 'border-box', zIndex: 2 }} />
        {[130, 290].map((x) => (
          <div key={x} style={{ position: 'absolute', left: x - 5 - 15, top: -24, width: 30, height: 52, borderRadius: 15, background: C.card, border: `5px solid ${C.ink}`, boxSizing: 'border-box', zIndex: 3 }} />
        ))}
      </Box>
      {/* the red stamp «منقضی», on «یادت بره» */}
      {f >= W.forgot && (
        <Box cx={540} cy={548} w={300} h={124} style={{ border: `8px solid ${C.coral}`, borderRadius: 18, ...center, opacity: stamp, transform: `rotate(-12deg) scale(${1.3 - 0.3 * stamp})` }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 76, color: C.coral, paddingTop: 2 }}>منقضی</span>
        </Box>
      )}
    </div>
  );
}

/* ───────── L6 · auto-renew on ───────── */

const ROW = { cx: 540, cy: 590, w: 700, h: 170 };
const SW = { cx: 340, w: 220, h: 110 }; // the switch, on the left of the row (the label is on the right, RTL)

function RenewRow({ f }: { f: number }) {
  const at = L6 + 10;
  if (f < at) return null;
  const on = prog(f, W.on + 2, 10, INOUT);
  const knob = 86;
  const travel = SW.w - knob - 24;
  // Right-to-left switch: off = knob on the right, on = knob on the left.
  const knobX = SW.w / 2 + travel / 2 - travel * on;
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, at, 16) }}>
      <Box cx={ROW.cx} cy={ROW.cy} w={ROW.w} h={ROW.h} style={{ ...sticker(C.card), background: on > 0.5 ? C.mintSoft : C.card }} />
      <div dir="rtl" style={{ position: 'absolute', left: ROW.cx, top: ROW.cy, height: 0, width: ROW.w / 2 - 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 60, color: C.ink, whiteSpace: 'nowrap', paddingTop: 8 }}>تمدیدِ خودکار</span>
      </div>
      <Box cx={SW.cx} cy={ROW.cy} w={SW.w} h={SW.h} style={{ borderRadius: SW.h / 2, border: `5px solid ${C.ink}`, background: on > 0 ? C.mint : C.line, transform: `scale(${press(f, W.on)})` }}>
        <div style={{ position: 'absolute', left: knobX - knob / 2 - 5, top: (SW.h - knob) / 2 - 5, width: knob, height: knob, borderRadius: '50%', background: C.card, border: `5px solid ${C.ink}`, boxSizing: 'border-box' }} />
      </Box>
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const done = W.on + 10;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <IpNumber f={f} />
      <Notebook f={f} />
      <Roles f={f} />
      <Calendar f={f} />
      <RenewRow f={f} />
      <DomainPill f={f} />
      {/* the domain stays yours: a mint tick on the pill when the switch is on */}
      <Badge f={f} cx={806} cy={284} d={64} bg={C.mint} at={done}>
        <Tick p={prog(f, done + 2, 8)} size={34} />
      </Badge>

      {/* L5: someone else takes the name; L6: the switch is pressed */}
      <Pointer
        f={f}
        path={[
          { x: 1110, y: 620, at: W.another - 6 },
          { x: 700, y: 770, at: W.another + 5 },
          { x: 700, y: 770, at: W.takes + 4 },
          { x: 1500, y: 770, at: W.takes + 18 },
        ]}
        move={14}
        outAt={W.takes + 18}
      />
      <Pointer
        f={f}
        path={[
          { x: 760, y: 840, at: W.on - 20 },
          { x: SW.cx + 50, y: ROW.cy + 10, at: W.on },
        ]}
        move={16}
        outAt={W.on + 4}
      />

      {showBit && f >= L6 + 6 && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, L6 + 6, 14, 30) }}>
          <Bit size={150} mood={f >= W.on + 2 ? 'cheer' : 'happy'} hopAt={f >= W.on + 2 ? W.on + 2 : undefined} seed={3} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip03-fa.wav')} />

      {/* effects (README §3), always under the voice */}
      <Sfx at={6} name="typing" volume={0.4} dur={44} />
      <Sfx at={W.domain} name="pop" volume={0.45} />
      <Sfx at={BOOK_OPEN} name="paper" volume={0.4} />
      <Sfx at={W.connect + 14} name="check" volume={0.4} />
      {ROLES.map((r) => (
        <Sfx key={r.cx} at={r.at} name="whoosh" volume={0.35} />
      ))}
      <Sfx at={W.renew} name="paper" volume={0.4} />
      <Sfx at={W.forgot + 4} name="error" volume={0.4} />
      <Sfx at={W.takes + 4} name="whoosh" volume={0.35} />
      <Sfx at={W.on} name="click" volume={0.45} />
      <Sfx at={done} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP03_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip03({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={3}
      label="دامنه و DNS"
      bodyFrames={T.bodyFrames}
      star={L6}
      outroLines={['اسم چطوری به سرور می‌رسه', 'چطوری از دستش ندی']}
      outroVoice="vo/clip03-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
