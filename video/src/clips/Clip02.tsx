import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip02.json';
import {
  BODY,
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
  Sfx,
  center,
  clamp,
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
  type PartKind,
} from './kit';

/**
 * Chapter 2 opener: «وب چطور کار می‌کنه؟». Built to docs/content-v3/clips/scenarios-02-10.md (section «کلیپ ۰۲») and
 * timed to public/vo/clip02-fa.wav. Line starts come from timing/clip02.json; word frames (W) from
 * raw-vo/words/clip02-body.json (body frame = round(seconds × 30)).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  browserWord: 26, // L1 «مرورگر»: the address starts typing
  what: 155, // L1 «چی می‌شه؟»: the big question mark
  request: 202, // L2 «درخواست»
  answer: 308, // L2 «جواب»
  see: 397, // L3 «اون چیزی که می‌بینی»
  frontend: 439, // L3 «فرانت‌اند»
  notSee: 469, // L4 «اون چیزی که نمی‌بینی»
  backendWord: 557, // L4 «بک‌اند»
  where: 586, // L5 «و جایی که…»
  databaseWord: 659, // L5 «دیتابیس»
  menu: 809, // L6 «منو»
  hours: 821, // L6 «ساعت کاری»
  booking: 927, // L7 «رزرو»
  backend2: 977, // L7 «بک‌اند»
  database2: 991, // L7 «دیتابیس»
};
const STAR = L('L6');

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L('L1') + 2, text: 'نشونی رو می‌زنی، بعدش؟' },
  { at: L('L2'), text: 'درخواست ← جواب' },
  { at: L('L3'), text: 'Frontend: چیزی که می‌بینی' },
  { at: L('L4'), text: 'Backend: پشتِ صحنه' },
  { at: L('L5'), text: 'Database: انبار' },
  { at: L('L6'), text: 'منو و ساعت: فقط Frontend' },
  { at: L('L7'), text: 'رزرو: هر سه لایه' },
];

/* ───────── small drawings (not in the kit) ───────── */

/** The big coral question mark of clip 01 scene 6. */
const Question = ({ size = 260 }: { size?: number }) => (
  <span style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color: C.coral, WebkitTextStroke: `5px ${C.ink}`, paintOrder: 'stroke fill' }}>؟</span>
);

/** An envelope (120 × 80) in the sticker style. */
const Envelope = () => (
  <svg width={120} height={80} viewBox="0 0 120 80" style={{ overflow: 'visible' }}>
    <rect x="8" y="8" width="112" height="72" rx="10" fill={C.ink} />
    <rect x="2.5" y="2.5" width="112" height="72" rx="10" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <path d="M6 8 L58.5 46 L111 8" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

/** Eye (Frontend). */
const Eye = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    <path d="M4 32 Q32 6 60 32 Q32 58 4 32 Z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <circle cx="32" cy="32" r="10" fill={C.ink} />
  </svg>
);
/** Gear (Backend). */
const Gear = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x="27" y="2" width="10" height="16" rx="3" fill={C.ink} transform={`rotate(${i * 45} 32 32)`} />
    ))}
    <circle cx="32" cy="32" r="19" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <circle cx="32" cy="32" r="7" fill={C.card} stroke={C.ink} strokeWidth="5" />
  </svg>
);
/** Cylinder (Database). */
const Cylinder = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    <path d="M10 14 V50 A22 8 0 0 0 54 50 V14" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <path d="M10 32 A22 8 0 0 0 54 32" fill="none" stroke={C.ink} strokeWidth="5" />
    <ellipse cx="32" cy="14" rx="22" ry="8" fill={C.card} stroke={C.ink} strokeWidth="5" />
  </svg>
);

/* ───────── L1–L2 · browser, server, request and response ───────── */

const ADDRESS = 'cafe-sahar.ir/menu';
/** Browser at full size: 800 × 560 at (540, 480); in L2 it shrinks to 0.45 and moves to (800, 480). */
const SHRINK = 0.45;

function Exchange({ f }: { f: number }) {
  const l2 = L('L2');
  const l3 = L('L3');
  if (f >= l3 + 14) return null;
  const gone = fade(f, l3, l3 + 14); // L3: everything fades away
  const k = prog(f, l2, 16, INOUT); // browser shrinks and moves right
  const s = 1 - (1 - SHRINK) * k;
  const arrive = W.answer + 15; // the response reaches the browser
  const q = prog(f, W.what, 10) * fade(f, arrive - 3, arrive + 3);
  const page = prog(f, arrive, 8);
  const serverIn = l2 + 11;
  // Request: pops at the browser on «درخواست», crosses to the server, goes in.
  const reqX = interpolate(f, [W.request + 8, W.request + 34], [660, 400], { ...clamp, easing: INOUT });
  const reqO = prog(f, W.request, 8) * fade(f, W.request + 34, W.request + 42);
  // Response: pops at the server just before «جواب», leaves on it, goes into the browser.
  const resX = interpolate(f, [W.answer, arrive], [400, 660], { ...clamp, easing: INOUT });
  const resO = prog(f, W.answer - 8, 8) * fade(f, arrive - 4, arrive + 2);
  // Server lights blink while it works (request in → response out).
  const working = f >= W.request + 36 && f < W.answer;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: gone, transform: `translateY(${(1 - gone) * -24}px)` }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, 2, 16) }}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 480px', transform: `translate(${260 * k}px, 0px) scale(${s})` }}>
          <Browser f={f} cx={540} cy={480} w={800} h={560} address={{ text: ADDRESS, chars: typed(f, W.browserWord, ADDRESS, 2).length }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 84, bottom: 0, ...center }}>
              <div style={{ opacity: q, transform: `scale(${f >= W.what ? pop(f, W.what, 10, 1.08) : 0.9})`, paddingTop: 30 }}>
                <Question />
              </div>
            </div>
            {f >= arrive && (
              <div style={{ position: 'absolute', left: 0, right: 0, top: 84, opacity: page }}>
                <div dir="rtl" style={{ height: 96, background: C.coffee, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '6px 44px 0', fontFamily: DISPLAY, fontSize: 52, color: C.card }}>
                  کافه سحر
                </div>
                <div style={{ height: 380, ...center }}>
                  <Part kind="menu" w={620} h={190} />
                </div>
              </div>
            )}
          </Browser>
        </div>
      </div>

      {/* the server (L2), at (280, 480), 260 × 340, three rows of lights */}
      {f >= serverIn && (
        <div style={{ position: 'absolute', inset: 0, ...enter(f, serverIn, 16) }}>
          <Pill f={f} cx={280} cy={258} text="سرور" bg={C.sky} size={40} />
          <Box cx={280} cy={480} w={260} h={340} style={{ ...sticker(C.card), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 22 }}>
            {[0, 1, 2].map((r) => {
              const blink = working ? (Math.floor((f - r * 3) / 5) % 2 === 0 ? 1 : 0.25) : 1;
              return (
                <div key={r} style={{ width: 196, height: 70, background: C.paper2, border: `4px solid ${C.ink}`, borderRadius: 14, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px' }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: C.mint, border: `3px solid ${C.ink}`, opacity: blink }} />
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: C.butter, border: `3px solid ${C.ink}`, opacity: r === 1 ? 1 : blink }} />
                  </div>
                  <div style={{ width: 70, height: 6, borderRadius: 3, background: C.ink2 }} />
                </div>
              );
            })}
          </Box>
        </div>
      )}

      {/* the request (right → left) and the response (left → right) */}
      {f >= W.request && f < W.request + 42 && (
        <Letter x={reqX} y={420} opacity={reqO} scale={pop(f, W.request, 10, 1.08)} label="Request" bg={C.butter} above />
      )}
      {f >= W.answer - 8 && f < arrive + 2 && <Letter x={resX} y={548} opacity={resO} scale={pop(f, W.answer - 8, 10, 1.08)} label="Response" bg={C.mint} />}
    </div>
  );
}

/** An envelope with its label pill (above or below), centred on (x, y). */
function Letter({ x, y, opacity, scale, label, bg, above }: { x: number; y: number; opacity: number; scale: number; label: string; bg: string; above?: boolean }) {
  const tag = (
    <div dir="ltr" style={{ ...sticker(bg, 18, 4, false), padding: '6px 18px', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.ink, whiteSpace: 'nowrap' }}>
      {label}
    </div>
  );
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, opacity }}>
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(-50%, -50%) scale(${scale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        {above && tag}
        <Envelope />
        {!above && tag}
      </div>
    </div>
  );
}

/* ───────── L3–L7 · the three layers ───────── */

type Layer = { cy: number; bg: string; title: string; sub: string; icon: ReactNode; lit: number; titleAt: number; dim?: number; relit?: number };
const LAYERS: Layer[] = [
  { cy: 300, bg: C.butterSoft, title: 'Frontend', sub: 'چیزی که می‌بینی', icon: <Eye />, lit: W.see, titleAt: W.frontend },
  { cy: 480, bg: C.skySoft, title: 'Backend', sub: 'کارها رو انجام می‌ده', icon: <Gear />, lit: W.notSee, titleAt: W.backendWord, dim: STAR, relit: W.backend2 },
  { cy: 660, bg: C.mintSoft, title: 'Database', sub: 'اطلاعات رو نگه می‌داره', icon: <Cylinder />, lit: W.where, titleAt: W.databaseWord, dim: STAR, relit: W.database2 },
];
const BARS_IN = L('L3') + 14;

function LayerBar({ f, l }: { f: number; l: Layer }) {
  const shown = prog(f, l.lit, 12);
  const on = Math.max(0, Math.min(1, shown - (l.dim !== undefined ? prog(f, l.dim, 14) : 0) + (l.relit !== undefined ? prog(f, l.relit, 10) : 0)));
  const content = shown * (0.35 + 0.65 * on);
  const bump = l.relit !== undefined ? interpolate(f - l.relit, [0, 5, 10], [1, 1.04, 1], clamp) : 1;
  return (
    <Box cx={540} cy={l.cy} w={760} h={150} style={{ transform: `scale(${bump})` }}>
      <div style={{ position: 'absolute', inset: 0, background: C.paper2, border: `5px solid ${C.line}`, borderRadius: 28, boxSizing: 'border-box' }} />
      <div style={{ position: 'absolute', inset: 0, ...sticker(l.bg), boxSizing: 'border-box', opacity: on }} />
      <div dir="rtl" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', opacity: content }}>
        <div style={{ width: 100, height: 100, borderRadius: '50%', background: C.card, border: `4px solid ${C.ink}`, boxSizing: 'border-box', ...center, flex: 'none' }}>{l.icon}</div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
          <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 50, lineHeight: 1.15, color: C.ink, opacity: prog(f, l.titleAt, 8), transform: `scale(${f >= l.titleAt ? pop(f, l.titleAt, 10, 1.08) : 0.9})`, transformOrigin: 'right center' }}>
            {l.title}
          </span>
          <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: C.ink2 }}>{l.sub}</span>
        </div>
      </div>
    </Box>
  );
}

/** Café parts sitting on the Frontend bar like on a shelf: right to left menu, hours, booking. */
const SHELF: { kind: PartKind; x: number; at: number }[] = [
  { kind: 'menu', x: 850, at: W.menu },
  { kind: 'hours', x: 540, at: W.hours },
  { kind: 'book', x: 230, at: W.booking - 2 },
];
const PART_W = 340;
const PART_H = 116;
const PART_K = 0.85;

/** The dashed line from «رزرو میز» down the left side to the Backend and Database bars, drawn on «بک‌اند» and «دیتابیس». */
function Wires({ f }: { f: number }) {
  if (f < W.backend2 - 14) return null;
  const a = prog(f, W.backend2 - 14, 14, INOUT);
  const b = prog(f, W.database2 - 12, 12, INOUT);
  const seg = (d: string, p: number, len: number, id: string, dotY: number) => (
    <>
      <mask id={id}>
        <path d={d} fill="none" stroke="#fff" strokeWidth="12" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      </mask>
      <path d={d} fill="none" stroke={C.ink} strokeWidth="5" strokeDasharray="12 10" strokeLinecap="round" mask={`url(#${id})`} />
      <circle cx={150} cy={dotY} r={9} fill={C.ink} opacity={p >= 0.98 ? 1 : 0} />
    </>
  );
  return (
    <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
      {seg('M118 232 V480 H150', a, 290, 'wire-a', 480)}
      {seg('M118 480 V660 H150', b, 220, 'wire-b', 660)}
    </svg>
  );
}

function Layers({ f }: { f: number }) {
  if (f < BARS_IN) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, BARS_IN, 16) }}>
      {LAYERS.map((l) => (
        <LayerBar key={l.title} f={f} l={l} />
      ))}
      <Wires f={f} />
      {SHELF.map((p) =>
        f >= p.at ? (
          <div key={p.kind} style={{ position: 'absolute', inset: 0, ...enter(f, p.at, 16, 0, 80) }}>
            <Box cx={p.x} cy={225 - (PART_H * PART_K) / 2} w={PART_W} h={PART_H} style={{ transform: `scale(${PART_K})` }}>
              <Part kind={p.kind} w={PART_W} h={PART_H} />
            </Box>
          </div>
        ) : null,
      )}
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= W.database2;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Exchange f={f} />
      <Layers f={f} />

      {showBit && f >= STAR && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, STAR, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={cheer ? W.database2 : undefined} seed={2} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip02-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={W.browserWord} name="typing" volume={0.45} dur={38} />
      <Sfx at={W.what} name="pop" volume={0.45} />
      <Sfx at={W.request + 8} name="whoosh" volume={0.35} />
      <Sfx at={W.answer} name="whoosh" volume={0.35} />
      <Sfx at={W.answer + 15} name="check" volume={0.4} />
      <Sfx at={BARS_IN} name="whoosh" volume={0.35} />
      <Sfx at={W.see} name="click" volume={0.45} />
      <Sfx at={W.notSee} name="click" volume={0.45} />
      <Sfx at={W.where} name="click" volume={0.45} />
      <Sfx at={W.menu} name="pop" volume={0.45} />
      <Sfx at={W.hours} name="pop" volume={0.45} />
      <Sfx at={W.booking} name="pop" volume={0.45} />
      <Sfx at={W.backend2} name="check" volume={0.4} />
      <Sfx at={W.database2} name="check" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP02_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip02({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={2}
      label="وب چطور کار می‌کنه؟"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['یه سایت از چی ساخته شده', 'کافه کدومش رو لازم داره']}
      outroVoice="vo/clip02-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
