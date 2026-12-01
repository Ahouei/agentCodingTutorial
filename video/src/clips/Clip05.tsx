import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip05.json';
import {
  Box,
  C,
  Caption,
  ChapterClip,
  DISPLAY,
  BODY,
  INOUT,
  MONO,
  Pill,
  Sfx,
  Strike,
  center,
  clipFrames,
  enter,
  fade,
  pop,
  prog,
  shake,
  sticker,
  lineStart,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 5 opener («Cloudflare»). Scenario: docs/content-v3/clips/scenarios-02-10.md, «## کلیپ ۰۵ · Cloudflare».
 * Timed to public/vo/clip05-fa.wav through timing/clip05.json (line starts) and raw-vo/words/clip05-body.json (words).
 * All frames below are body frames (0 = first sample of the voice).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);
/** Body frame of a word timestamp in seconds (raw-vo/words/clip05-body.json). */
const W = (s: number) => Math.round(s * 30);

/* ───────── when things happen ───────── */

const AT = {
  server: L('L1') + 6,
  no: W(4.9), // «نه»
  serverOut: L('L2') - 14,
  map: L('L2'), // «کلودفلر مثلِ یه شهره»
  bit: L('L2') + 24,
  sign: W(7.94), // «تابلوی»
  dns: W(9.74), // «دی‌اِن‌اِس»
  shield: W(10.66), // «نگهبان»
  hits: [W(11.6), W(12.15), W(12.7)], // three attacks land around «جلوی حمله‌ها»
  workers: W(13.94), // «کارگاه»
  live: W(15.84), // «اجرا می‌شه»
  plots: W(18.12), // «سه تا انبار»
  d1: W(19.84), // «جدول‌ها»
  kv: W(22.36), // «تنظیم‌های»
  r2: W(24.4), // «فایل‌ها»
  links: W(26.7) + 3, // «همه تو یه شهر»
  free: W(29.64), // «رایگانش»
};

/* ───────── caption bar (the scenario's «نوار متن», from the start of each line) ───────── */

const CAPS: Cap[] = [
  { at: L('L1'), text: 'سرور بخری؟ نه.' },
  { at: L('L2'), text: 'Cloudflare: یه شهر' },
  { at: L('L3'), text: 'نگهبان دمِ در' },
  { at: L('L4'), text: 'Workers: کارگاه' },
  { at: L('L5'), text: 'D1 · KV · R2: سه انبار', size: 46 },
  { at: L('L6'), text: 'همه یه‌جا' },
];

/* ───────── small icons (SVG, sticker line style) ───────── */

const Gear = ({ size = 60 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x="25" y="2" width="10" height="14" rx="3" fill={C.ink} transform={`rotate(${i * 45} 30 30)`} />
    ))}
    <circle cx="30" cy="30" r="19" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <circle cx="30" cy="30" r="7" fill={C.butter} stroke={C.ink} strokeWidth="4" />
  </svg>
);
/** A small table: header row and a 3 × 3 grid. */
const TableIcon = () => (
  <svg width={50} height={44} viewBox="0 0 50 44">
    <rect x="3" y="3" width="44" height="38" rx="6" fill={C.card} stroke={C.ink} strokeWidth="4" />
    <rect x="5" y="5" width="40" height="9" fill={C.sky} />
    <path d="M3 15 H47 M3 28 H47 M18 3 V41 M32 3 V41" stroke={C.ink} strokeWidth="3.5" />
  </svg>
);
const KeyIcon = () => (
  <svg width={54} height={44} viewBox="0 0 54 44">
    <circle cx="15" cy="22" r="11" fill={C.butter} stroke={C.ink} strokeWidth="4.5" />
    <circle cx="15" cy="22" r="3.5" fill={C.ink} />
    <path d="M26 22 H50 M42 22 V32 M50 22 V30" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
  </svg>
);
const ImageIcon = () => (
  <svg width={50} height={44} viewBox="0 0 50 44">
    <rect x="3" y="3" width="44" height="38" rx="6" fill={C.skySoft} stroke={C.ink} strokeWidth="4" />
    <circle cx="35" cy="14" r="5" fill={C.butter} stroke={C.ink} strokeWidth="3" />
    <path d="M5 37 L18 20 L28 31 L33 26 L45 38" fill={C.mint} stroke={C.ink} strokeWidth="3.5" strokeLinejoin="round" />
  </svg>
);

/* ───────── L1 · a server for sale (struck out) ───────── */

const SW = 280;
const SH = 360;

function Server({ f }: { f: number }) {
  if (f >= L('L2')) return null;
  const p = prog(f, AT.server, 14);
  const gone = fade(f, AT.serverOut, L('L2'));
  return (
    <Box cx={480} cy={480} w={SW} h={SH} style={{ opacity: p * gone, transform: `translateY(${(1 - p) * 24}px) scale(${0.9 + 0.1 * p})` }}>
      <div style={{ ...sticker(C.card), position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', padding: '0 26px' }}>
        {[0, 1, 2].map((r) => (
          <div key={r} style={{ height: 76, background: C.paper2, border: `4px solid ${C.ink}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', boxSizing: 'border-box' }}>
            {[0, 1].map((k) => {
              // the lights blink slowly, each on its own beat (opacity only)
              const on = Math.floor((f + r * 11 + k * 7) / 18) % 3 !== 0;
              return <div key={k} style={{ width: 18, height: 18, borderRadius: '50%', background: k ? C.butter : C.mint, border: `3px solid ${C.ink}`, opacity: on ? 1 : 0.35 }} />;
            })}
            <div style={{ flex: 1 }} />
            <div style={{ width: 80, height: 6, borderRadius: 3, background: C.ink2 }} />
          </div>
        ))}
      </div>
      {/* price tag on the top-right corner: a butter tag with a hole and three coins */}
      <svg width={180} height={90} style={{ position: 'absolute', left: SW - 40, top: -8, overflow: 'visible', transform: 'rotate(14deg)', transformOrigin: '30px 42px' }}>
        <path d="M42 12 H174 V88 H42 L12 50 Z" fill={C.ink} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
        <path d="M34 4 H166 V80 H34 L4 42 Z" fill={C.butter} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
        <circle cx="30" cy="42" r="7" fill={C.card} stroke={C.ink} strokeWidth="4" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={76 + i * 26} cy={42} r={18} fill={C.card} stroke={C.ink} strokeWidth="4" />
        ))}
      </svg>
      <Strike f={f} at={AT.no} w={SW} h={SH} />
    </Box>
  );
}

/* ───────── L2–L6 · the city map ───────── */

/** A building of the map: a sticker square centred on (cx, cy) that pops in at `at` (0.9 → 1.08 → 1). */
function Building({ f, cx, cy, w, h, at, bg, children }: { f: number; cx: number; cy: number; w: number; h: number; at: number; bg: string; children: ReactNode }) {
  if (f < at) return null;
  return (
    <Box cx={cx} cy={cy} w={w} h={h} style={{ ...sticker(bg, 28), opacity: prog(f, at, 6), transform: `scale(${pop(f, at, 10, 1.08)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </Box>
  );
}

/** DNS: a road sign (sky plate on a post) at the top right; the plate lands on «تابلوی», «DNS» on the word. */
function Sign({ f }: { f: number }) {
  if (f < AT.sign) return null;
  const p = prog(f, AT.sign, 6);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: p }}>
      <Box cx={780} cy={330} w={16} h={70} style={{ background: C.ink, borderRadius: 6 }} />
      <svg width={230} height={100} style={{ position: 'absolute', left: 780 - 115, top: 248 - 50, overflow: 'visible', transform: `scale(${pop(f, AT.sign, 10, 1.08)})` }}>
        <path d="M50 10 H238 V106 H50 L12 58 Z" fill={C.ink} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
        <path d="M42 2 H230 V98 H42 L4 50 Z" fill={C.sky} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      </svg>
      {f >= AT.dns && (
        <Box cx={795} cy={250} w={190} h={96} style={{ ...center, opacity: prog(f, AT.dns, 6), transform: `scale(${pop(f, AT.dns, 10, 1.12)})` }}>
          <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 56, color: C.ink }}>DNS</span>
        </Box>
      )}
    </div>
  );
}

/** The guard: a mint shield at the top left, with three red dots that fly in from outside the frame and break on it. */
const SX = 300;
const SY = 256;
const ATTACKS = [
  { from: [-60, 120], to: [SX - 62, SY - 30] },
  { from: [-60, 420], to: [SX - 64, SY + 22] },
  { from: [150, -60], to: [SX - 34, SY - 74] },
];

function Guard({ f }: { f: number }) {
  if (f < AT.shield) return null;
  const wobble = AT.hits.reduce((s, at) => s + shake(f, at, 0.7), 0);
  return (
    <>
      <div style={{ position: 'absolute', left: SX - 75, top: SY - 85, width: 150, height: 170, opacity: prog(f, AT.shield, 6), transform: `translateX(${wobble}px) scale(${pop(f, AT.shield, 10, 1.08)})` }}>
        <svg width={150} height={170} style={{ overflow: 'visible' }}>
          <path d="M83 14 L148 36 V88 Q148 140 83 172 Q18 140 18 88 V36 Z" fill={C.ink} />
          <path d="M75 6 L140 28 V80 Q140 132 75 164 Q10 132 10 80 V28 Z" fill={C.mint} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
          <path d="M50 86 l18 18 l34 -38" fill="none" stroke={C.ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <Pill f={f} cx={SX} cy={SY + 118} at={AT.shield + 4} text="نگهبان" bg={C.card} size={36} />
      {ATTACKS.map((a, i) => {
        const hit = AT.hits[i];
        const start = hit - 14;
        if (f < start || f >= hit + 8) return null;
        const k = prog(f, start, 14, INOUT);
        const x = a.from[0] + (a.to[0] - a.from[0]) * k;
        const y = a.from[1] + (a.to[1] - a.from[1]) * k;
        const after = prog(f, hit, 8);
        return <Box key={i} cx={x} cy={y} w={36} h={36} style={{ background: C.coral, border: `4px solid ${C.ink}`, borderRadius: '50%', opacity: 1 - after, transform: `scale(${1 - 0.4 * after})` }} />;
      })}
    </>
  );
}

/** Workers: the bigger building in the middle; its «کافه سحر» sign lights up when the code runs. */
function Workers({ f }: { f: number }) {
  const lit = prog(f, AT.live, 8);
  return (
    <Building f={f} cx={540} cy={480} w={240} h={200} at={AT.workers} bg={C.butter}>
      <div style={{ position: 'relative', width: 190, height: 52, marginBottom: 10 }}>
        <div dir="rtl" style={{ position: 'absolute', inset: 0, background: C.paper2, border: `4px solid ${C.ink}`, borderRadius: 14, ...center, fontFamily: DISPLAY, fontSize: 32, color: C.ink2, paddingTop: 4, boxSizing: 'border-box', opacity: 0.55 * (1 - lit) }}>
          کافه سحر
        </div>
        <div dir="rtl" style={{ position: 'absolute', inset: 0, background: C.coffee, border: `4px solid ${C.ink}`, borderRadius: 14, ...center, fontFamily: DISPLAY, fontSize: 32, color: C.card, paddingTop: 4, boxSizing: 'border-box', opacity: lit, transform: `scale(${pop(f, AT.live, 10, 1.1)})` }}>
          کافه سحر
        </div>
      </div>
      <Gear size={58} />
      <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.ink, lineHeight: 1.2 }}>Workers</span>
    </Building>
  );
}

/** The three stores along y = 700, first on the right (Persian order). */
const STORES = [
  { name: 'D1', label: 'رزروها', cx: 800, at: AT.d1, icon: <TableIcon />, bg: C.skySoft },
  { name: 'KV', label: 'تنظیم‌ها', cx: 540, at: AT.kv, icon: <KeyIcon />, bg: C.butterSoft },
  { name: 'R2', label: 'فایل‌ها', cx: 280, at: AT.r2, icon: <ImageIcon />, bg: C.mintSoft },
];
const STORE_Y = 700;
const STORE_W = 180;

function Stores({ f }: { f: number }) {
  if (f < AT.plots) return null;
  const plots = prog(f, AT.plots, 12);
  return (
    <>
      {/* three empty plots on «سه تا انبار», filled one by one */}
      {STORES.map((s) => (f < s.at + 6 ? <Box key={`p${s.name}`} cx={s.cx} cy={STORE_Y} w={STORE_W} h={150} style={{ border: `5px dashed ${C.ink2}`, borderRadius: 28, opacity: 0.6 * plots * fade(f, s.at, s.at + 6), transform: `scale(${0.9 + 0.1 * plots})` }} /> : null))}
      {STORES.map((s) => (
        <Building key={s.name} f={f} cx={s.cx} cy={STORE_Y} w={STORE_W} h={150} at={s.at} bg={s.bg}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {s.icon}
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.ink, lineHeight: 1 }}>{s.name}</span>
          </div>
          <span dir="rtl" style={{ fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink2, marginTop: 8 }}>
            {s.label}
          </span>
        </Building>
      ))}
    </>
  );
}

/** L6: dashed links from every building to Workers, drawn outward from the middle (behind the buildings). */
const LINK_TO = [
  [780, 260],
  [SX, SY],
  ...STORES.map((s) => [s.cx, STORE_Y]),
];

function Links({ f }: { f: number }) {
  if (f < AT.links) return null;
  const k = prog(f, AT.links, 22, INOUT);
  return (
    <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <mask id="c05-links" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1080">
          {LINK_TO.map(([x, y], i) => {
            const len = Math.hypot(x - 540, y - 480);
            return <line key={i} x1={540} y1={480} x2={x} y2={y} stroke="#fff" strokeWidth={20} strokeDasharray={len} strokeDashoffset={len * (1 - k)} />;
          })}
        </mask>
      </defs>
      <g mask="url(#c05-links)">
        {LINK_TO.map(([x, y], i) => (
          <line key={i} x1={540} y1={480} x2={x} y2={y} stroke={C.ink2} strokeWidth={7} strokeDasharray="16 14" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
}

function City({ f }: { f: number }) {
  if (f < AT.map) return null;
  const p = prog(f, AT.map, 16);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${0.94 + 0.06 * p})`, transformOrigin: '540px 480px' }}>
      {/* the map: a paper2 card with two crossing streets */}
      <Box cx={540} cy={480} w={920} h={680} style={{ ...sticker(C.paper2), overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 405 - 80 - 5 - 7, top: 0, width: 14, height: '100%', background: C.line }} />
        <div style={{ position: 'absolute', left: 0, top: 603 - 140 - 5 - 7, width: '100%', height: 14, background: C.line }} />
      </Box>
      <Links f={f} />
      <Sign f={f} />
      <Guard f={f} />
      <Workers f={f} />
      <Stores f={f} />
      <Pill f={f} cx={540} cy={205} at={AT.free} text="شروع: رایگان" bg={C.mint} size={36} />
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= AT.free;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Server f={f} />
      <City f={f} />

      {showBit && f >= AT.bit && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, AT.bit, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={cheer ? AT.free : undefined} seed={5} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      <Audio src={staticFile('vo/clip05-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={AT.server} name="pop" volume={0.45} />
      <Sfx at={AT.no} name="scratch" volume={0.45} />
      <Sfx at={AT.map} name="whoosh" />
      <Sfx at={AT.sign} name="pop" volume={0.45} />
      <Sfx at={AT.shield} name="pop" volume={0.45} />
      {AT.hits.map((t) => (
        <Sfx key={t} at={t} name="click" volume={0.4} />
      ))}
      <Sfx at={AT.workers} name="pop" volume={0.45} />
      <Sfx at={AT.live} name="check" volume={0.4} />
      {[AT.d1, AT.kv, AT.r2].map((t) => (
        <Sfx key={t} at={t} name="pop" volume={0.45} />
      ))}
      <Sfx at={AT.free} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP05_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip05({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={5}
      label="Cloudflare"
      bodyFrames={T.bodyFrames}
      star={L('L2')}
      outroLines={['کلودفلر چی داره', 'هر چیزِ کافه کجاش می‌ره']}
      outroVoice="vo/clip05-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
