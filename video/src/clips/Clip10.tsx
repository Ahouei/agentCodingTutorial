import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip10.json';
import {
  Box,
  Browser,
  C,
  Caption,
  Card,
  ChapterClip,
  ChatWindow,
  DISPLAY,
  INOUT,
  MONO,
  Part,
  Pill,
  Sfx,
  Strike,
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
  typed,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 10 opener: «وصل کردن Agent». Scenario: docs/content-v3/clips/scenarios-02-10.md, «کلیپ ۱۰ · وصل کردن Agent».
 * Timed to public/vo/clip10-fa.wav through timing/clip10.json (line starts) and raw-vo/words/clip10-body.json
 * (words inside a line, body frame = round(seconds × 30)). All frames below are body frames.
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

const L1 = L('L1'); // 0
const L2 = L('L2'); // 173 ★
const L3 = L('L3'); // 326
const L4 = L('L4'); // 460
const L5 = L('L5'); // 684
const L6 = L('L6'); // 813
const STAR = L2;

/* Words inside lines (from the word timestamps). */
const W = {
  code: 68, // L1 «کُد» 2.28 s
  hand: 94, // L1 «می‌ده دستت» 3.13 s
  rest: 127, // L1 «بقیه‌ش با خودته» 4.24 s
  github: 188, // L2 «گیت‌هاب» 6.26 s
  cloudflare: 206, // L2 «کلودفلر» 6.86 s
  sends: 256, // L2 «خودش کُد رو می‌فرسته» 8.52 s
  site: 293, // L2 «سایت رو بالا میاره» 9.76 s
  howMuch: 349, // L3 «دسترسی» 11.64 s
  give: 373, // L3 «بدی؟» 12.44 s
  only: 395, // L3 «فقط همون‌قدر» 13.16 s
  ghRepo: 464, // L4 «گیت‌هاب» 15.46 s
  thisOne: 500, // L4 «همین یه مخزن» 16.66 s
  key: 582, // L4 «کلیدِ» 19.40 s
  domain: 654, // L4 «یه دامنه» 21.80 s
  chat: 734, // L5 «تو چت» 24.46 s
  notSend: 742, // L5 «نمی‌فرستی» 24.74 s
  inCode: 773, // L5 «تو کُد» 25.76 s
  notPut: 793, // L5 «نمی‌ذاری» 26.42 s
  minutes: 878, // L6 «چند دقیقه» 29.26 s
  address: 902, // L6 «یه نشونی» 30.06 s
  site6: 940, // L6 «سایتِ کافه» 31.34 s
  open: 970, // L6 «بازه» 32.34 s
};

/** Bit's single cheer with a hop: the live café site (L6, «بازه»). */
const CHEER = 966;

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L1, text: 'بدونِ اتصال: فقط کد' },
  { at: L2, text: 'وصل: خودش می‌فرسته' },
  { at: L3, text: 'فقط همون‌قدر که لازمه' },
  { at: L4, text: 'یه مخزن · یه دامنه' },
  { at: L5, text: 'کلید: فقط توی Secrets' },
  { at: L6, text: 'اولین نسخه، زنده' },
];

/* ───────── geometry ───────── */

/** The agent window (top centre). */
const WIN = { cx: 540, cy: 215, w: 400, h: 190 };
/** The two cards: GitHub on the right (first, Persian order), Cloudflare on the left. Sockets sit on their top edge. */
const CARD = { cy: 500, w: 290, h: 300 };
const GH_X = 870;
const CF_X = 210;
const SOCKET_Y = CARD.cy - CARD.h / 2 + 2; // 352
/** Where the scenario's leaving frame for scene 1 (window, cables, cards) starts. */
const S1_OUT = L5;

type Pt = { x: number; y: number };
type Curve = { pts: Pt[]; len: number[]; total: number };
/** A cubic Bézier sampled into `n` segments with cumulative lengths, so things can travel along it at even speed. */
function curve(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 60): Curve {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    pts.push({
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
    });
  }
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { pts, len, total: len[len.length - 1] };
}
/** Point and heading (degrees) at fraction `s` (0…1) of the curve's length. */
function along(c: Curve, s: number): Pt & { a: number } {
  const d = Math.max(0, Math.min(1, s)) * c.total;
  let i = 1;
  while (i < c.len.length - 1 && c.len[i] < d) i++;
  const a = c.pts[i - 1];
  const b = c.pts[i];
  const k = (d - c.len[i - 1]) / Math.max(1e-6, c.len[i] - c.len[i - 1]);
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, a: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
}
/** SVG points of the curve from its start to fraction `s`. */
function upTo(c: Curve, s: number) {
  const d = Math.max(0, Math.min(1, s)) * c.total;
  const out: Pt[] = [];
  for (let i = 0; i < c.pts.length && c.len[i] <= d; i++) out.push(c.pts[i]);
  out.push(along(c, s));
  return out.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}
/** The cables leave the window's sides (their start is hidden under it) and come down onto the sockets. */
const PLUG_END = SOCKET_Y - 24; // the plug's front edge, where its prongs enter the socket
const CABLE_R = curve({ x: 720, y: 240 }, { x: 830, y: 240 }, { x: GH_X, y: 262 }, { x: GH_X, y: PLUG_END });
const CABLE_L = curve({ x: 360, y: 240 }, { x: 250, y: 240 }, { x: CF_X, y: 262 }, { x: CF_X, y: PLUG_END });

/** Cable growth (plug travelling to the socket) and the moment it clicks in. */
const PLUG_R = { at: W.github, dur: 12 };
const PLUG_L = { at: W.cloudflare, dur: 12 };
const CLICK_R = PLUG_R.at + PLUG_R.dur; // 200
const CLICK_L = PLUG_L.at + PLUG_L.dur; // 218

/* ───────── small drawings (not in the kit) ───────── */

/** Folder (a GitHub repository). */
const Folder = ({ w = 72, fill = C.butter }: { w?: number; fill?: string }) => (
  <svg width={w} height={(w * 56) / 72} viewBox="0 0 72 56" style={{ overflow: 'visible' }}>
    <path d="M3 10 a6 6 0 0 1 6 -6 h18 l7 8 h29 a6 6 0 0 1 6 6 v31 a6 6 0 0 1 -6 6 h-54 a6 6 0 0 1 -6 -6 z" fill={fill} stroke={C.ink} strokeWidth={(5 * 72) / w} strokeLinejoin="round" />
    <path d="M3 20 H69" stroke={C.ink} strokeWidth={(4.5 * 72) / w} />
  </svg>
);
/** Cloud (Cloudflare). */
const Cloud = ({ w = 120, fill = C.sky }: { w?: number; fill?: string }) => (
  <svg width={w} height={(w * 54) / 80} viewBox="0 0 80 54" style={{ overflow: 'visible' }}>
    <path d="M18 50 a15 15 0 0 1 -2 -30 a19 19 0 0 1 36 -6 a14 14 0 0 1 14 14 a11 11 0 0 1 -2 22 z" fill={fill} stroke={C.ink} strokeWidth={(5 * 80) / w} strokeLinejoin="round" />
  </svg>
);
/** A key, `w` px wide, bow on the right, with a hard ink shadow (viewBox 200 × 90). */
function Key({ w, color = C.butter }: { w: number; color?: string }) {
  const k = w / 200;
  const sw = 5 / k;
  const sh = 6 / k;
  const body = 'M122 35 H12 a6 6 0 0 0 -6 6 V49 a6 6 0 0 0 6 6 H14 V80 H28 V55 H36 V74 H50 V55 H122 Z';
  return (
    <svg width={w} height={w * 0.45} viewBox="0 0 200 90" style={{ overflow: 'visible', display: 'block' }}>
      <g transform={`translate(${sh} ${sh})`} fill={C.ink}>
        <path d={body} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round" />
        <circle cx="155" cy="45" r="36" stroke={C.ink} strokeWidth={sw} />
      </g>
      <path d={body} fill={color} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round" />
      <circle cx="155" cy="45" r="36" fill={color} stroke={C.ink} strokeWidth={sw} />
      <circle cx="160" cy="45" r="12" fill={C.paper} stroke={C.ink} strokeWidth={sw * 0.8} />
    </svg>
  );
}
/** The sheet of code (card, «</>» and four lines of code), 150 × 190. */
const SHEET = { w: 150, h: 190 };
function Sheet({ style }: { style?: CSSProperties }) {
  return (
    <div style={{ width: SHEET.w, height: SHEET.h, ...sticker(C.card, 18), boxSizing: 'border-box', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14, ...style }}>
      <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, lineHeight: 1, color: C.coral }}>
        {'</>'}
      </span>
      {[0.9, 0.6, 0.78, 0.5].map((k, i) => (
        <div key={i} style={{ width: 104 * k, height: 7, borderRadius: 4, background: i === 2 ? C.sky : C.ink2, marginLeft: i === 1 || i === 2 ? 14 : 0 }} />
      ))}
    </div>
  );
}
/** The parcel that goes to Cloudflare (the site, ready to put up): blush box with an ink band, 64 × 56. */
const Parcel = () => (
  <svg width={64} height={56} viewBox="0 0 64 56" style={{ overflow: 'visible', display: 'block' }}>
    <rect x="9" y="9" width="54" height="46" rx="7" fill={C.ink} />
    <rect x="3" y="3" width="54" height="46" rx="7" fill={C.blush} stroke={C.ink} strokeWidth="5" />
    <path d="M30 3 V49 M3 20 H57" stroke={C.ink} strokeWidth="5" />
  </svg>
);
/** A wall socket (two slots), 84 × 48, on a card's top edge. `live`: mint once the plug is in. */
function Socket({ cx, live }: { cx: number; live: number }) {
  return (
    <Box cx={cx} cy={SOCKET_Y} w={84} h={48} style={{ background: live > 0.5 ? C.mintSoft : C.paper2, border: `5px solid ${C.ink}`, borderRadius: 14, ...center, gap: 12 }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ width: 8, height: 18, borderRadius: 3, background: C.ink }} />
      ))}
    </Box>
  );
}
/** A plug with two prongs, pointing along +x of its own frame; the prongs' root sits at (0, 0). */
const Plug = ({ x, y, a }: { x: number; y: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x="0" y="-15" width="22" height="8" rx="2" fill={C.ink} />
    <rect x="0" y="7" width="22" height="8" rx="2" fill={C.ink} />
    <rect x="-46" y="-22" width="48" height="44" rx="10" fill={C.butter} stroke={C.ink} strokeWidth="5" />
  </g>
);
/** An hourglass (the kit's `Hourglass` at 3 × size, with a 5 px outline and butter sand), 96 × 124. */
const BigHourglass = () => (
  <svg width={96} height={124} viewBox="0 0 96 124" style={{ overflow: 'visible', display: 'block' }}>
    <path d="M10 5 H86 L56 62 L86 119 H10 L40 62 Z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M30 104 L48 76 L66 104 Z" fill={C.butter} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
    <path d="M26 20 H70 L58 42 H38 Z" fill={C.butter} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
  </svg>
);
/** A chat bubble (card, with three dots), 240 × 180, with its own hard shadow. */
const ChatBubble = () => {
  const d = 'M20 6 H220 a16 16 0 0 1 16 16 V112 a16 16 0 0 1 -16 16 H96 L60 160 V128 H20 a16 16 0 0 1 -16 -16 V22 a16 16 0 0 1 16 -16 z';
  return (
    <svg width={240} height={180} viewBox="0 0 240 180" style={{ overflow: 'visible', display: 'block' }}>
      <path d={d} transform="translate(8 8)" fill={C.ink} />
      <path d={d} fill={C.skySoft} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      {[80, 120, 160].map((x) => (
        <circle key={x} cx={x} cy={67} r={11} fill={C.ink2} />
      ))}
    </svg>
  );
};

/* ───────── scene 1 (L1–L4): the agent, two cards, two cables ───────── */

/** The cards' "colour": 0 = grey and faded (no connection), 1 = connected. */
const lit = (f: number, at: number) => prog(f, at, 10);

/** The changing picture inside a card (fixed 270 × 150 slot): the logo, then the L4 detail. */
function GhSlot({ f }: { f: number }) {
  const c = lit(f, CLICK_R);
  const logo = 1 - prog(f, L4, 10);
  const dimSides = prog(f, W.thisOne, 8);
  return (
    <div style={{ position: 'relative', width: 270, height: 150 }}>
      {logo > 0 && (
        <div style={{ position: 'absolute', inset: 0, ...center, opacity: logo }}>
          <div style={{ position: 'absolute', opacity: 1 - c }}>
            <Folder w={120} fill={C.line} />
          </div>
          <div style={{ position: 'absolute', opacity: c }}>
            <Folder w={120} />
          </div>
        </div>
      )}
      {[-1, 0, 1].map((k, i) => {
        // Right to left (Persian order): 1, 0, -1 → appear at W.ghRepo + 2, + 8, + 14.
        const at = W.ghRepo + 2 + (1 - k) * 6;
        if (f < at) return null;
        const keep = k === 0;
        return (
          <div key={i} style={{ position: 'absolute', left: 135 + k * 86 - 34, top: 8, opacity: prog(f, at, 6) * (keep ? 1 : 1 - 0.7 * dimSides), transform: `scale(${pop(f, at, 10)})` }}>
            <Folder w={68} fill={keep || dimSides < 0.5 ? C.butter : C.line} />
          </div>
        );
      })}
      <Pill f={f} cx={135} cy={110} at={W.thisOne} text="cafe-sahar" mono size={26} bg={C.butterSoft} />
    </div>
  );
}
/** Screen position of the small key on the Cloudflare card (measured from a still). */
const CARD_KEY = { x: CF_X, y: 417, w: 120 };
function CfSlot({ f }: { f: number }) {
  const c = lit(f, CLICK_L);
  const logo = 1 - prog(f, W.key - 6, 10);
  return (
    <div style={{ position: 'relative', width: 270, height: 150 }}>
      {logo > 0 && (
        <div style={{ position: 'absolute', inset: 0, ...center, opacity: logo }}>
          <div style={{ position: 'absolute', opacity: 1 - c }}>
            <Cloud w={150} fill={C.line} />
          </div>
          <div style={{ position: 'absolute', opacity: c }}>
            <Cloud w={150} />
          </div>
        </div>
      )}
      {f >= W.key && f < L5 && (
        <div style={{ position: 'absolute', left: 135 - CARD_KEY.w / 2, top: 6, opacity: prog(f, W.key, 6), transform: `scale(${pop(f, W.key, 10)})` }}>
          <Key w={CARD_KEY.w} />
        </div>
      )}
      <Pill f={f} cx={135} cy={110} at={W.domain} text="cafe-sahar.ir" mono size={26} bg={C.skySoft} />
    </div>
  );
}

const Mono = ({ children, size }: { children: ReactNode; size: number }) => (
  <bdi dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: size }}>
    {children}
  </bdi>
);

function Cards({ f }: { f: number }) {
  if (f >= S1_OUT + 16) return null;
  const gone = fade(f, S1_OUT, S1_OUT + 14);
  // «بقیه‌ش با خودته»: the two empty sockets give a small shake.
  const wob = shake(f, W.rest, 0.8);
  const cards = [
    { cx: GH_X, at: 6, from: 140, title: 'GitHub', slot: <GhSlot f={f} />, click: CLICK_R },
    { cx: CF_X, at: 12, from: -140, title: 'Cloudflare', slot: <CfSlot f={f} />, click: CLICK_L },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: gone }}>
      {cards.map((c) => (
        <div key={c.title} style={{ position: 'absolute', inset: 0, opacity: 0.45 + 0.55 * lit(f, c.click), transform: `translateX(${wob}px)` }}>
          <Card f={f} cx={c.cx} cy={CARD.cy} w={CARD.w} h={CARD.h} at={c.at} from={c.from} icon={c.slot} title={<Mono size={36}>{c.title}</Mono>} titleSize={40} />
        </div>
      ))}
    </div>
  );
}
function Sockets({ f }: { f: number }) {
  if (f >= S1_OUT + 16) return null;
  const wob = shake(f, W.rest, 0.8);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fade(f, S1_OUT, S1_OUT + 14) }}>
      {[
        { cx: GH_X, at: 6, from: 140, click: CLICK_R },
        { cx: CF_X, at: 12, from: -140, click: CLICK_L },
      ].map((s) => {
        const p = prog(f, s.at, 18);
        return (
          <div key={s.cx} style={{ position: 'absolute', inset: 0, opacity: p * (0.45 + 0.55 * lit(f, s.click)), transform: `translateX(${(1 - p) * s.from + wob}px)` }}>
            <Socket cx={s.cx} live={lit(f, s.click)} />
          </div>
        );
      })}
    </div>
  );
}
function Cables({ f }: { f: number }) {
  if (f < PLUG_R.at || f >= S1_OUT + 16) return null;
  const sr = prog(f, PLUG_R.at, PLUG_R.dur, INOUT);
  const sl = prog(f, PLUG_L.at, PLUG_L.dur, INOUT);
  const cables = [
    { c: CABLE_R, s: sr },
    { c: CABLE_L, s: sl },
  ].filter((x) => x.s > 0);
  return (
    <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0, opacity: fade(f, S1_OUT, S1_OUT + 14) }}>
      {cables.map(({ c, s }, i) => {
        const p = along(c, s);
        return (
          <g key={i}>
            <polyline points={upTo(c, s)} fill="none" stroke={C.ink} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            <Plug x={p.x} y={p.y} a={p.a} />
          </g>
        );
      })}
    </svg>
  );
}
function AgentWin({ f }: { f: number }) {
  if (f >= S1_OUT + 16) return null;
  const p = prog(f, 0, 16);
  const gone = fade(f, S1_OUT, S1_OUT + 14);
  // L1 «کُد می‌نویسه»: three lines of code are written in the window.
  const bars = [
    { w: 210, c: C.ink2, at: W.code - 4 },
    { w: 150, c: C.sky, at: W.code + 4, x: 26 },
    { w: 250, c: C.ink2, at: W.code + 12 },
  ];
  return (
    <ChatWindow f={f} cx={WIN.cx} cy={WIN.cy} w={WIN.w} h={WIN.h} style={{ opacity: p * gone, transform: `translateY(${(1 - p) * 24}px)` }}>
      <div style={{ padding: '22px 30px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {bars.map((b, i) => (
          <div key={i} style={{ width: b.w, height: 9, borderRadius: 5, background: b.c, marginLeft: b.x ?? 0, transformOrigin: 'left center', transform: `scaleX(${prog(f, b.at, 10)})` }} />
        ))}
      </div>
    </ChatWindow>
  );
}

/** The sheet of code. L1: it comes out from under the window and down to the viewer. L2: it rides the right cable. */
const SHEET_OUT = W.hand - 2; // 92
const SHEET_AT = { x: 540, y: 520 };
function SheetL1({ f }: { f: number }) {
  if (f < SHEET_OUT || f >= W.sends) return null;
  const p = prog(f, SHEET_OUT, 18, INOUT);
  const y = 300 + (SHEET_AT.y - 300) * p;
  return (
    <div style={{ position: 'absolute', left: SHEET_AT.x - SHEET.w / 2, top: y - SHEET.h / 2, opacity: prog(f, SHEET_OUT, 8), transform: 'rotate(-3deg)' }}>
      <Sheet />
    </div>
  );
}
function SheetRide({ f }: { f: number }) {
  if (f < W.sends || f >= W.sends + 46) return null;
  const start = along(CABLE_R, 0.14);
  const p1 = prog(f, W.sends, 14, INOUT); // to the cable
  const p2 = prog(f, W.sends + 14, 18, INOUT); // along it
  const p3 = prog(f, W.sends + 32, 12); // into the card
  const ride = along(CABLE_R, 0.14 + 0.86 * p2);
  const x = p2 > 0 ? ride.x : SHEET_AT.x + (start.x - SHEET_AT.x) * p1;
  const y = (p2 > 0 ? ride.y : SHEET_AT.y + (start.y - SHEET_AT.y) * p1) + 70 * p3;
  const s = 1 - 0.58 * p1;
  return (
    <div style={{ position: 'absolute', left: x - SHEET.w / 2, top: y - SHEET.h / 2, opacity: 1 - p3, transform: `scale(${s}) rotate(${-3 * (1 - p1)}deg)` }}>
      <Sheet />
    </div>
  );
}
function ParcelRide({ f }: { f: number }) {
  if (f < W.site || f >= W.site + 34) return null;
  const p2 = prog(f, W.site + 4, 18, INOUT);
  const p3 = prog(f, W.site + 22, 12);
  const at = along(CABLE_L, 0.14 + 0.86 * p2);
  return (
    <div style={{ position: 'absolute', left: at.x - 32, top: at.y - 28 + 70 * p3, opacity: prog(f, W.site, 6) * (1 - p3), transform: `scale(${pop(f, W.site, 10)})` }}>
      <Parcel />
    </div>
  );
}

/* ───────── L3: how much access? the slider ───────── */

const SLIDER = { y: 750, x0: 250, x1: 950, mid: 600, left: 466, right: 734 };
function Slider({ f }: { f: number }) {
  const IN = L3 + 4;
  const OUT_AT = L4 - 6;
  if (f < IN || f >= OUT_AT + 16) return null;
  const toAll = prog(f, W.howMuch, 20, INOUT);
  const toNeed = prog(f, W.only + 3, 22, INOUT);
  const x = SLIDER.mid + (SLIDER.left - SLIDER.mid) * toAll + (SLIDER.right - SLIDER.left) * toNeed + shake(f, W.give, 1.6);
  const bad = prog(f, W.give, 6) * (1 - prog(f, W.only + 3, 8));
  const good = prog(f, W.only + 25, 6);
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, IN, 16), opacity: prog(f, IN, 16) * fade(f, OUT_AT, OUT_AT + 14) }}>
      <Box cx={(SLIDER.x0 + SLIDER.x1) / 2} cy={SLIDER.y} w={SLIDER.x1 - SLIDER.x0} h={22} style={{ background: C.line, border: `5px solid ${C.ink}`, borderRadius: 11 }} />
      <Pill f={f} cx={322} cy={SLIDER.y} text="همه‌چیز" bg={C.coral} size={38} />
      <Pill f={f} cx={872} cy={SLIDER.y} text="فقط لازم" bg={C.mint} size={38} />
      <Box cx={x} cy={SLIDER.y} w={72} h={72} style={{ ...sticker(C.card, 36), overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: C.coral, opacity: bad }} />
        <div style={{ position: 'absolute', inset: 0, background: C.mint, opacity: good }} />
      </Box>
    </div>
  );
}

/* ───────── L5: the key goes nowhere but the safe ───────── */

const OBJ_Y = 540;
const BUBBLE = { x: 800, w: 240, h: 180, at: L5 + 16 };
const CODE = { x: 540, at: L5 + 22 };
const SAFE = { x: 280, w: 230, h: 220, at: L5 + 28 };
const STRIKE_CHAT = W.notSend - 2; // 740
const STRIKE_CODE = W.notPut - 4; // 789
const DOOR = { at: W.notPut + 13, dur: 8 }; // 806–814
const LOCK_AT = DOOR.at + 6; // 812
/** L6 «همه کوچک می‌شوند و بالا می‌روند». */
const SHRINK = L6 + 3;

/** Key path: from the card to a staging point, to the chat, to the code, into the safe. */
const KEY_STOPS = [
  { at: L5, dur: 16, x: 540, y: 290, s: 1.3 },
  { at: W.chat - 16, dur: 16, x: 800, y: 410, s: 1.3 },
  { at: W.inCode - 11, dur: 14, x: 540, y: 395, s: 1.3 },
  { at: W.notPut + 1, dur: 12, x: SAFE.x + 10, y: OBJ_Y, s: 0.8 },
];
function FlyingKey({ f }: { f: number }) {
  if (f < L5 || f >= DOOR.at + DOOR.dur) return null;
  let x = CARD_KEY.x;
  let y = CARD_KEY.y;
  let s = 1;
  for (const st of KEY_STOPS) {
    const p = prog(f, st.at, st.dur, INOUT);
    x += (st.x - x) * p;
    y += (st.y - y) * p;
    s += (st.s - s) * p;
  }
  const w = CARD_KEY.w;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - (w * 0.45) / 2, opacity: fade(f, DOOR.at - 1, DOOR.at + 5), transform: `scale(${s})` }}>
      <Key w={w} />
    </div>
  );
}
function Vault({ f }: { f: number }) {
  // Open: the door stands out to the left of its hinge (mirrored, 40 % wide); it swings shut over DOOR.dur frames.
  const door = interpolate(f, [DOOR.at, DOOR.at + DOOR.dur], [-0.4, 1], { ...clamp, easing: INOUT });
  return (
    <Box cx={SAFE.x} cy={OBJ_Y} w={SAFE.w} h={SAFE.h} style={{ ...sticker(C.sky, 28) }}>
      {/* the opening, then the door hinged on its left edge */}
      <div style={{ position: 'absolute', left: 30, top: 26, width: 160, height: 158, background: C.ink, borderRadius: 14 }} />
      <div style={{ position: 'absolute', left: 30, top: 26, width: 160, height: 158, background: C.skySoft, border: `5px solid ${C.ink}`, borderRadius: 14, boxSizing: 'border-box', transformOrigin: 'left center', transform: `scaleX(${door})`, ...center }}>
        <div style={{ width: 70, height: 70, borderRadius: '50%', background: C.card, border: `5px solid ${C.ink}`, boxSizing: 'border-box', ...center, opacity: door > 0.6 ? 1 : 0 }}>
          <div style={{ width: 6, height: 26, background: C.ink, borderRadius: 3, transform: `translateY(-8px) rotate(${interpolate(f, [DOOR.at + 4, DOOR.at + 14], [0, 120], { ...clamp, easing: INOUT })}deg)`, transformOrigin: '50% 100%' }} />
        </div>
      </div>
    </Box>
  );
}
function Vaults({ f }: { f: number }) {
  if (f < BUBBLE.at || f >= SHRINK + 18) return null;
  const k = prog(f, SHRINK, 16);
  const dimChat = fade(f, STRIKE_CHAT + 14, STRIKE_CHAT + 22, 1, 0.45);
  const dimCode = fade(f, STRIKE_CODE + 14, STRIKE_CODE + 22, 1, 0.45);
  return (
    <div style={{ position: 'absolute', inset: 0, transformOrigin: `540px ${OBJ_Y}px`, transform: `translateY(${-150 * k}px) scale(${1 - 0.35 * k})`, opacity: 1 - k }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, BUBBLE.at, 16) }}>
        <Box cx={BUBBLE.x} cy={OBJ_Y} w={BUBBLE.w} h={BUBBLE.h}>
          <div style={{ opacity: dimChat }}>
            <ChatBubble />
          </div>
          <Strike f={f} at={STRIKE_CHAT} w={BUBBLE.w} h={BUBBLE.h} />
        </Box>
      </div>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, CODE.at, 16) }}>
        <Box cx={CODE.x} cy={OBJ_Y} w={SHEET.w} h={SHEET.h}>
          <Sheet style={{ opacity: dimCode }} />
          <Strike f={f} at={STRIKE_CODE} w={SHEET.w} h={SHEET.h} flip />
        </Box>
      </div>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, SAFE.at, 16) }}>
        <Vault f={f} />
        <Pill f={f} cx={SAFE.x} cy={OBJ_Y - SAFE.h / 2 - 44} text="Secrets" mono size={30} bg={C.mint} />
      </div>
    </div>
  );
}

/* ───────── L6: the first version, live ───────── */

const URL = 'cafe-sahar.workers.dev';
const BROWSER = { cx: 540, cy: 450, w: 860, h: 500, at: SHRINK + 10 };
function LiveSite({ f }: { f: number }) {
  if (f < BROWSER.at) return null;
  const top = BROWSER.cy - BROWSER.h / 2;
  const glass = prog(f, W.minutes, 10) * fade(f, W.site6 - 6, W.site6 + 2);
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, BROWSER.at, 16) }}>
      <Browser f={f} cx={BROWSER.cx} cy={BROWSER.cy} w={BROWSER.w} h={BROWSER.h} address={{ text: URL, chars: typed(f, W.address, URL, 1.5).length, lockAt: W.address + 36 }}>
        {glass > 0 && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 84, bottom: 0, ...center, opacity: glass }}>
            <div style={{ transform: `scale(${pop(f, W.minutes, 10, 1.06)})` }}>
              <BigHourglass />
            </div>
          </div>
        )}
        {f >= W.site6 && (
          <div dir="rtl" style={{ height: 76, background: C.coffee, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '6px 40px 0', fontFamily: DISPLAY, fontSize: 46, color: C.card, opacity: prog(f, W.site6, 10) }}>
            کافه سحر
          </div>
        )}
      </Browser>
      {(['menu', 'hours', 'book'] as const).map((kind, i) => {
        const at = W.site6 + 6 + i * 6;
        if (f < at) return null;
        return (
          <Box key={kind} cx={[800, 540, 280][i]} cy={top + 84 + 76 + 172} w={236} h={232} style={enter(f, at, 14, 24)}>
            <Part kind={kind} w={236} h={232} vertical />
          </Box>
        );
      })}
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <SheetL1 f={f} />
      <Cards f={f} />
      <Cables f={f} />
      <Sockets f={f} />
      <AgentWin f={f} />
      <SheetRide f={f} />
      <ParcelRide f={f} />
      <Slider f={f} />
      <Vaults f={f} />
      <FlyingKey f={f} />
      <LiveSite f={f} />

      {showBit && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, 4, 14, 30) }}>
          <Bit size={150} mood={f >= CHEER ? 'cheer' : 'happy'} hopAt={f >= CHEER ? CHEER : undefined} seed={2} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      <Audio src={staticFile('vo/clip10-fa.wav')} />

      <Sfx at={SHEET_OUT} name="paper" volume={0.4} />
      <Sfx at={CLICK_R} name="click" volume={0.45} />
      <Sfx at={CLICK_L} name="click" volume={0.45} />
      <Sfx at={W.sends} name="whoosh" volume={0.35} />
      <Sfx at={W.give} name="error" volume={0.4} />
      <Sfx at={W.only + 25} name="check" volume={0.4} />
      <Sfx at={W.thisOne} name="click" volume={0.45} />
      <Sfx at={W.key} name="click" volume={0.45} />
      <Sfx at={STRIKE_CHAT} name="scratch" volume={0.45} />
      <Sfx at={STRIKE_CODE} name="scratch" volume={0.45} />
      <Sfx at={LOCK_AT} name="lock" volume={0.5} />
      <Sfx at={W.address} name="typing" volume={0.45} dur={34} />
      <Sfx at={CHEER} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP10_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip10({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={10}
      label="وصل کردن Agent"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['کمترین دسترسیِ لازم', 'اولین نسخه‌ی سایت']}
      outroVoice="vo/clip10-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
