import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { AbsoluteFill, Audio, Easing, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';

/**
 * Chapter 1 opener (49 s, 30 fps, 1080 × 1080).
 * Built to the frame-by-frame scenario in docs/content-v3/clips/clip-01-fa.md and timed to
 * public/vo/clip01-fa.mp3. Every number here (positions, sizes, frames) comes from that document;
 * change the document first, then this file.
 */
export type Clip01Props = { showBit?: boolean };

const C = {
  paper: '#fbf6ee',
  paper2: '#f4ebdd',
  card: '#fffdf9',
  ink: '#2a211b',
  ink2: '#6b5e52',
  line: '#e6d9c6',
  coral: '#ef6a4c',
  coralSoft: '#fde3da',
  mint: '#8fd5b5',
  mintSoft: '#ddf3e8',
  butter: '#ffd36a',
  butterSoft: '#fff2cc',
  sky: '#a6cdf3',
  skySoft: '#e1eefb',
  blush: '#f6bccb',
  coffee: '#8a5a3b',
};
const OUT = Easing.bezier(0.23, 1, 0.32, 1);
const INOUT = Easing.bezier(0.77, 0, 0.175, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const DISPLAY = 'Lalezar, Vazir, serif';
const BODY = 'Vazir, sans-serif';
const MONO = 'Mono, monospace';
const STICKER = `8px 8px 0 ${C.ink}`;
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

function useFonts() {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const ar = 'U+0600-06FF, U+200C-200E, U+FB50-FDFF, U+FE70-FEFF';
    const lat = 'U+0000-00FF, U+2010-2027';
    const faces = [
      new FontFace('Lalezar', `url(${staticFile('fonts/lalezar-arabic-400-normal.woff2')})`, { unicodeRange: ar }),
      new FontFace('Lalezar', `url(${staticFile('fonts/lalezar-latin-400-normal.woff2')})`, { unicodeRange: lat }),
      new FontFace('Vazir', `url(${staticFile('fonts/vazirmatn-arabic-wght-normal.woff2')})`, { weight: '100 900', unicodeRange: ar }),
      new FontFace('Vazir', `url(${staticFile('fonts/vazirmatn-latin-wght-normal.woff2')})`, { weight: '100 900', unicodeRange: lat }),
      new FontFace('Mono', `url(${staticFile('fonts/jetbrains-mono-latin-wght-normal.woff2')})`, { weight: '100 900' }),
    ];
    Promise.all(faces.map((f) => f.load().then((l) => document.fonts.add(l))))
      .then(() => continueRender(handle))
      .catch((e) => {
        console.error(e);
        continueRender(handle);
      });
  }, [handle]);
}

/* ───────── helpers ───────── */

const prog = (f: number, start: number, dur = 16, ease = OUT) => interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: ease });
/** Enter: fade in while rising `dy` px (or sliding `dx`). */
const enter = (f: number, start: number, dur = 16, dy = 24, dx = 0): CSSProperties => {
  const p = prog(f, start, dur);
  return { opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)` };
};
/** A small "pop": 0.9 → over → 1. */
const pop = (f: number, start: number, dur = 10, over = 1.1) => interpolate(f, [start, start + dur * 0.5, start + dur], [0.9, over, 1], clamp);
const fade = (f: number, a: number, b: number, from = 1, to = 0) => interpolate(f, [a, b], [from, to], clamp);

/** Absolutely placed box, addressed by its centre. */
function Box({ cx, cy, w, h, style, children }: { cx: number; cy: number; w: number; h: number; style?: CSSProperties; children?: ReactNode }) {
  return <div style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, boxSizing: 'border-box', ...style }}>{children}</div>;
}
const sticker = (bg: string, radius = 28, stroke = 5, shadow = true): CSSProperties => ({
  background: bg,
  border: `${stroke}px solid ${C.ink}`,
  borderRadius: radius,
  boxShadow: shadow ? STICKER : 'none',
});
const center: CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center' };

/**
 * The pause after «خودت بسازیش!» was shortened by 0.7 s in the voice file (owner request).
 * Scene code keeps the scenario's frame numbers; the clip skips CUT_LEN frames of the picture at
 * CUT_AT, in the middle of that pause, where nothing moves.
 */
const CUT_AT = 939;
const CUT_LEN = 21;

function Sfx({ at, name, volume = 0.35, dur = 70, abs = false }: { at: number; name: string; volume?: number; dur?: number; abs?: boolean }) {
  return (
    <Sequence from={!abs && at > CUT_AT ? at - CUT_LEN : at} durationInFrames={dur} layout="none">
      <Audio src={staticFile(`fx/${name}.mp3`)} volume={volume} />
    </Sequence>
  );
}

/* ───────── caption bar ───────── */

type Cap = { at: number; text: string | null; size?: number; bg?: string };
const CAPS: Cap[] = [
  { at: 8, text: 'یه کافه‌ی کوچیک' },
  { at: 48, text: 'شیش تا میز' },
  { at: 90, text: 'رزرو فقط با تلفن و پیام' },
  { at: 160, text: 'تماس‌ها بی‌جواب می‌مونه' },
  { at: 280, text: 'یه میز، یه ساعت' },
  { at: 350, text: 'دو تا رزرو!' },
  { at: 394, text: 'راه‌حلش معلومه' },
  { at: 436, text: 'یه وب‌سایت' },
  { at: 478, text: 'منو · ساعت کاری · رزرو میز', size: 46 },
  { at: 578, text: 'ولی چطوری؟' },
  { at: 620, text: 'شرکت: خیلی گرون' },
  { at: 766, text: 'برنامه‌نویس: وقت نداره' },
  { at: 868, text: 'یه راهِ سوم هم هست' },
  { at: 896, text: null },
  { at: 970, text: 'با یه AI Agent' },
  { at: 1026, text: 'تو می‌گی چی می‌خوای' },
  { at: 1085, text: 'Agent می‌سازه' },
  { at: 1210, text: 'تو هر قدم رو تأیید می‌کنی' },
  { at: 1298, text: 'از صفر' },
  { at: 1354, text: 'تا یه سایتِ زنده' },
  { at: 1398, text: 'از صفر تا قهرمان', size: 64, bg: C.butter },
];

function Bidi({ s }: { s: string }) {
  const parts = s.split(/([A-Za-z][A-Za-z0-9 .\-]*[A-Za-z0-9]|[A-Za-z])/g);
  return (
    <>
      {parts.map((p, i) =>
        /[A-Za-z]/.test(p) ? (
          <bdi key={i} dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: '0.78em' }}>
            {p}
          </bdi>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function Caption({ f }: { f: number }) {
  let i = -1;
  for (let k = 0; k < CAPS.length; k++) if (CAPS[k].at <= f) i = k;
  if (i < 0) return null;
  const cap = CAPS[i];
  if (!cap.text) return null;
  const next = CAPS[i + 1];
  const p = prog(f, cap.at, 14);
  const out = next ? fade(f, next.at - 8, next.at) : 1;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center }}>
      <div
        dir="rtl"
        style={{
          ...sticker(cap.bg ?? C.card, 18),
          padding: '14px 36px 10px',
          fontFamily: DISPLAY,
          fontSize: cap.size ?? 52,
          lineHeight: 1.25,
          color: C.ink,
          whiteSpace: 'nowrap',
          opacity: p * out,
          transform: `translateY(${(1 - p) * 16}px)`,
        }}
      >
        <Bidi s={cap.text} />
      </div>
    </div>
  );
}

/* ───────── small glyphs ───────── */

const Handset = ({ size = 30, color = C.ink, slash = false }: { size?: number; color?: string; slash?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M10 8 q-3 14 7 23 q8 6 15 2" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <path d="M9 7 l5 6 M27 28 l6 5" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    {slash && <path d="M6 34 L34 6" stroke={color} strokeWidth="4.5" strokeLinecap="round" />}
  </svg>
);
const Bubble = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M6 8 h28 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-14 l-8 7 v-7 h-6 a4 4 0 0 1 -4 -4 v-12 a4 4 0 0 1 4 -4 z" fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
  </svg>
);
const Clock = ({ size = 90 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90">
    <circle cx="45" cy="45" r="40" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <path d="M45 45 V22 M45 45 L61 54" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
  </svg>
);
const Tick = ({ p, size = 30 }: { p: number; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <path d="M6 16 l6 6 l12 -13" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - p)} />
  </svg>
);

/* ───────── scene pieces ───────── */

const TABLES = [
  { n: 1, x: 810, y: 360 },
  { n: 2, x: 540, y: 360 },
  { n: 3, x: 270, y: 360 },
  { n: 4, x: 810, y: 640 },
  { n: 5, x: 540, y: 640 },
  { n: 6, x: 270, y: 640 },
];

function Tables({ f }: { f: number }) {
  // Scene 2 onward: the group shrinks into the top-right corner, then leaves with scene 5.
  const k = prog(f, 85, 15, INOUT);
  const gone = fade(f, 388, 404);
  if (f >= 404) return null;
  const scale = 1 - 0.62 * k;
  const dx = (900 - 540) * k;
  const dy = (150 - 500) * k + (1 - gone) * 24;
  return (
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 500px', transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: (1 - 0.65 * k) * gone }}>
      {TABLES.map((t, i) => {
        const at = 4 + i * 6;
        const p = prog(f, at, 14);
        const chairs = prog(f, at + 4, 10);
        return (
          <div key={t.n}>
            {[-115, 115].map((off) => (
              <Box key={off} cx={t.x} cy={t.y + off} w={44} h={44} style={{ background: C.card, border: `5px solid ${C.ink}`, borderRadius: '50%', opacity: chairs }} />
            ))}
            <Box cx={t.x} cy={t.y} w={150} h={150} style={{ ...sticker(C.coffee, 999), ...center, opacity: p, transform: `scale(${0.9 + 0.1 * p})`, fontFamily: DISPLAY, fontSize: 48, color: C.card, paddingTop: 6 }}>
              {fa(t.n)}
            </Box>
          </div>
        );
      })}
    </div>
  );
}

function Notif({ cy, bg, dot, icon, label, style }: { cy: number; bg: string; dot: string; icon: ReactNode; label: string; style?: CSSProperties }) {
  return (
    <Box cx={540} cy={cy} w={280} h={84} style={{ background: bg, border: `3px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', direction: 'rtl', ...style }}>
      <div style={{ width: 52, height: 52, borderRadius: '50%', background: dot, border: `3px solid ${C.ink}`, ...center, flex: 'none' }}>{icon}</div>
      <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink }}>{label}</span>
    </Box>
  );
}

function Phone({ f }: { f: number }) {
  if (f < 92 || f >= 284) return null;
  const inP = prog(f, 92, 18);
  const outP = prog(f, 268, 14);
  // Three short shakes, one per missed call.
  const shakes = [170, 196, 222];
  let shake = 0;
  for (const s of shakes) shake += interpolate(f - s, [0, 2, 4, 6, 8, 10], [0, 7, -6, 4, -2, 0], clamp);
  const missed = shakes.filter((s) => f >= s).length;
  const oldOut = fade(f, 155, 163);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inP * (1 - outP), transform: `translate(${shake - outP * 700}px, ${(1 - inP) * 120}px)` }}>
      <Box cx={540} cy={520} w={360} h={640} style={sticker(C.card, 44)} />
      <Box cx={540} cy={520} w={312} h={560} style={{ background: C.paper, border: `3px solid ${C.ink}`, borderRadius: 24 }} />
      {f < 163 && (
        <>
          <Notif cy={340} bg={C.card} dot={C.mint} icon={<Handset />} label="تماس" style={{ ...enter(f, 112, 12, -20), opacity: prog(f, 112, 12) * oldOut }} />
          <Notif cy={444} bg={C.card} dot={C.sky} icon={<Bubble />} label="پیام" style={{ ...enter(f, 126, 12, -20), opacity: prog(f, 126, 12) * oldOut }} />
        </>
      )}
      {[320, 424, 528].map((cy, i) => (
        <Notif key={cy} cy={cy} bg={C.coralSoft} dot={C.coral} icon={<Handset slash />} label="بی‌پاسخ" style={enter(f, shakes[i], 12, -20)} />
      ))}
      {missed > 0 && (
        <Box cx={702} cy={216} w={76} h={76} style={{ background: C.coral, border: `5px solid ${C.ink}`, borderRadius: '50%', ...center, fontFamily: DISPLAY, fontSize: 48, color: C.card, paddingTop: 6, transform: `scale(${interpolate(f - shakes[missed - 1], [0, 4, 8], [1, 1.15, 1], clamp)})` }}>
          {fa(missed)}
        </Box>
      )}
    </div>
  );
}

const Slip = ({ style }: { style?: CSSProperties }) => (
  <div style={{ width: 180, height: 96, background: C.butterSoft, border: `4px solid ${C.ink}`, borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: 12, padding: '0 22px', boxSizing: 'border-box', ...style }}>
    <div style={{ width: 110, height: 5, borderRadius: 3, background: C.ink2 }} />
    <div style={{ width: 70, height: 5, borderRadius: 3, background: C.ink2 }} />
  </div>
);

function Grid({ f }: { f: number }) {
  if (f < 276 || f >= 404) return null;
  const gone = fade(f, 388, 404);
  const L = 120;
  const T = 250;
  // Right to left: «میز» (180), then 19, 20, 21 (220 each).
  const colX = { 19: 670, 20: 450, 21: 230 } as const;
  const rowY = { 3: 400, 4: 540, 5: 680 } as const;
  const bad = prog(f, 350, 6);
  const slip = (at: number, rot: number, dx = 0, dy = 0): CSSProperties => {
    const p = prog(f, at, 12);
    return { position: 'absolute', left: colX[20] - 90 + dx, top: rowY[4] - 48 + dy, opacity: p, transform: `translateY(${(1 - p) * -40}px) rotate(${rot}deg)` };
  };
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, 276, 18), opacity: prog(f, 276, 18) * gone }}>
      <Box cx={540} cy={510} w={840} h={520} style={sticker(C.card)} />
      {/* target cell turns red */}
      <div style={{ position: 'absolute', left: 340, top: 470, width: 220, height: 140, background: C.coralSoft, opacity: bad }} />
      {/* grid lines */}
      {[330, 470, 610].map((y) => (
        <div key={y} style={{ position: 'absolute', left: L + 5, top: y, width: 830, height: 3, background: C.line }} />
      ))}
      {[340, 560, 780].map((x) => (
        <div key={x} style={{ position: 'absolute', left: x, top: T + 5, width: 3, height: 505, background: C.line }} />
      ))}
      {/* headers */}
      {(['میز', '19', '20', '21'] as const).map((h, i) => (
        <Box key={h} cx={[870, 670, 450, 230][i]} cy={292} w={180} h={70} style={{ ...center, fontFamily: DISPLAY, fontSize: 40, color: C.ink2 }}>
          {i ? fa(h) : h}
        </Box>
      ))}
      {([3, 4, 5] as const).map((n) => (
        <Box key={n} cx={870} cy={rowY[n]} w={180} h={80} style={{ ...center, fontFamily: DISPLAY, fontSize: 44, color: C.ink, direction: 'rtl' }}>
          میز {fa(n)}
        </Box>
      ))}
      <Slip style={{ position: 'absolute', left: colX[19] - 90, top: rowY[3] - 48 }} />
      <Slip style={{ position: 'absolute', left: colX[21] - 90, top: rowY[5] - 48 }} />
      <Slip style={slip(312, -4)} />
      <Slip style={slip(338, 5, 14, 10)} />
      {/* red outline + ×2 badge */}
      <div style={{ position: 'absolute', left: 340, top: 470, width: 220, height: 140, border: `6px solid ${C.coral}`, borderRadius: 10, boxSizing: 'border-box', opacity: bad }} />
      {f >= 350 && (
        <Box cx={352} cy={478} w={64} h={64} style={{ background: C.coral, border: `5px solid ${C.ink}`, borderRadius: '50%', ...center, fontFamily: DISPLAY, fontSize: 34, color: C.card, paddingTop: 4, transform: `scale(${pop(f, 350)})` }}>
          ×{fa(2)}
        </Box>
      )}
    </div>
  );
}

/** The three parts of the café page, reused by the wireframe (scene 5) and the live site (scene 10). */
function Part({ kind, w, h, vertical = false, style }: { kind: 'menu' | 'hours' | 'book'; w: number; h: number; vertical?: boolean; style?: CSSProperties }) {
  const bg = kind === 'menu' ? C.butterSoft : kind === 'hours' ? C.skySoft : C.mintSoft;
  const title = kind === 'menu' ? 'منو' : kind === 'hours' ? 'ساعت کاری' : 'رزرو میز';
  const art =
    kind === 'menu' ? (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
        {[1, 0.82, 0.9].map((k, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, flexDirection: 'row-reverse' }}>
            <div style={{ width: (vertical ? 120 : 150) * k, height: 5, borderRadius: 3, background: C.ink2 }} />
            <div style={{ width: 40, height: 5, borderRadius: 3, background: C.ink2 }} />
          </div>
        ))}
      </div>
    ) : kind === 'hours' ? (
      <Clock size={vertical ? 110 : 90} />
    ) : (
      <div style={{ width: 150, height: 64, background: C.coral, border: `4px solid ${C.ink}`, borderRadius: 18, ...center, fontFamily: DISPLAY, fontSize: 34, color: C.ink, paddingTop: 4, boxSizing: 'border-box' }}>رزرو</div>
    );
  return (
    <div
      dir="rtl"
      style={{ width: w, height: h, background: bg, border: `4px solid ${C.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', justifyContent: vertical ? 'space-evenly' : 'space-between', padding: vertical ? '10px 16px' : '0 26px', ...style }}
    >
      <span style={{ fontFamily: DISPLAY, fontSize: 40, color: C.ink }}>{title}</span>
      {art}
    </div>
  );
}

function Wireframe({ f }: { f: number }) {
  if (f < 410 || f >= 620) return null;
  const k = prog(f, 575, 17, INOUT);
  const parts: { kind: 'menu' | 'hours' | 'book'; at: number; cy: number }[] = [
    { kind: 'menu', at: 478, cy: 340 },
    { kind: 'hours', at: 506, cy: 510 },
    { kind: 'book', at: 534, cy: 680 },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 480px', transform: `translateY(${-40 * k}px) scale(${1 - 0.3 * k})`, opacity: (1 - 0.7 * k) * fade(f, 606, 620) }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, 410, 18, 60) }}>
        <Box cx={540} cy={480} w={460} h={700} style={{ ...sticker(C.card, 44), overflow: 'hidden' }}>
          <div style={{ height: 80, background: C.paper2, borderBottom: `3px solid ${C.ink}`, ...center, fontFamily: DISPLAY, fontSize: 40, color: C.ink, paddingTop: 4 }}>کافه سحر</div>
        </Box>
        {parts.map((p) => (
          <Box key={p.kind} cx={540} cy={p.cy} w={396} h={150} style={enter(f, p.at, 14, 20)}>
            <Part kind={p.kind} w={396} h={150} />
          </Box>
        ))}
      </div>
    </div>
  );
}

function Strike({ f, at, flip }: { f: number; at: number; flip?: boolean }) {
  const p = prog(f, at, 14, INOUT);
  const len = 620;
  return (
    <svg width={420} height={460} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
      <line x1={flip ? 20 : 400} y1={20} x2={flip ? 400 : 20} y2={440} stroke={C.coral} strokeWidth={14} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} opacity={p > 0 ? 1 : 0} />
    </svg>
  );
}

function OptionCard({ f, side }: { f: number; side: 'right' | 'left' }) {
  const right = side === 'right';
  const at = right ? 618 : 764;
  const tagAt = right ? 704 : 806;
  const strikeAt = right ? 730 : 822;
  if (f < at || f >= 866) return null;
  const p = prog(f, at, 18);
  const dim = fade(f, strikeAt + 14, strikeAt + 22, 1, 0.45);
  const gone = fade(f, 850, 864);
  return (
    <Box cx={right ? 780 : 300} cy={460} w={420} h={460} style={{ opacity: p * gone, transform: `translateX(${(1 - p) * (right ? 300 : -300)}px) rotate(${right ? 3 : -3}deg)` }}>
      <div dir="rtl" style={{ ...sticker(C.card), position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-evenly', padding: '18px 0', opacity: dim }}>
        {right ? (
          <svg width={140} height={170} viewBox="0 0 140 170">
            <rect x="3" y="3" width="134" height="164" rx="10" fill={C.sky} stroke={C.ink} strokeWidth="5" />
            {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={26 + c * 54} y={22 + r * 44} width="34" height="28" rx="5" fill={C.card} stroke={C.ink} strokeWidth="4" />))}
          </svg>
        ) : (
          <svg width={210} height={150} viewBox="0 0 210 150">
            <rect x="20" y="4" width="170" height="110" rx="12" fill={C.ink} />
            <text x="105" y="74" textAnchor="middle" fontFamily="Mono, monospace" fontWeight="700" fontSize="44" fill={C.card}>
              {'</>'}
            </text>
            <path d="M4 142 L24 118 H186 L206 142 Z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
          </svg>
        )}
        <span style={{ fontFamily: DISPLAY, fontSize: 48, color: C.ink }}>{right ? 'شرکتِ طراحی' : 'برنامه‌نویسِ آشنا'}</span>
        <div style={{ width: 290, height: 80, background: right ? C.butter : C.blush, border: `4px solid ${C.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: prog(f, tagAt, 6), transform: `scale(${pop(f, tagAt, 10, 1.08)})` }}>
          {right ? (
            <div style={{ display: 'flex', flexDirection: 'row-reverse' }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 40, height: 40, borderRadius: '50%', background: C.card, border: `4px solid ${C.ink}`, marginInlineStart: i ? -20 : 0, boxSizing: 'border-box' }} />
              ))}
            </div>
          ) : (
            <svg width={34} height={44} viewBox="0 0 34 44">
              <path d="M4 3 H30 L19 22 L30 41 H4 L15 22 Z" fill={C.card} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
            </svg>
          )}
          <span style={{ fontFamily: DISPLAY, fontSize: 38, color: C.ink, paddingTop: 4 }}>{right ? 'خیلی گرون' : 'وقت نداره'}</span>
        </div>
      </div>
      <Strike f={f} at={strikeAt} flip={!right} />
    </Box>
  );
}

function ThirdWay({ f }: { f: number }) {
  if (f < 866 || f >= 1034) return null;
  // The big line shrinks and rises when the chat window comes in, then leaves in scene 8.
  const k = prog(f, 967, 16, INOUT);
  const gone = fade(f, 1022, 1032);
  const p = prog(f, 894, 14);
  const under = prog(f, 910, 12, INOUT);
  return (
    <>
      <Box cx={540} cy={200} w={320} h={96} style={{ ...sticker(C.butter, 18), ...center, fontFamily: DISPLAY, fontSize: 56, color: C.ink, paddingTop: 6, ...enter(f, 866, 14), opacity: prog(f, 866, 14) * fade(f, 967, 977) }}>
        راهِ سوم
      </Box>
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 460 - 130 * k, height: 0, ...center, opacity: p * gone, transform: `scale(${(0.9 + 0.1 * p) * (1 - 0.4 * k)})` }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 120, color: C.ink, whiteSpace: 'nowrap' }}>
          <span style={{ position: 'relative', display: 'inline-block' }}>
            خودت
            <span style={{ position: 'absolute', left: 0, right: 0, bottom: 8, height: 14, borderRadius: 7, background: C.coral, transformOrigin: 'right center', transform: `scaleX(${under})`, zIndex: -1 }} />
          </span>{' '}
          بسازیش!
        </span>
      </div>
    </>
  );
}

const STEPS = [
  { label: 'طرح', at: 1085, cy: 420 },
  { label: 'ساخت', at: 1115, cy: 510 },
  { label: 'تست', at: 1145, cy: 600 },
  { label: 'انتشار', at: 1175, cy: 690 },
];
const CLICKS = [1226, 1242, 1258, 1274];
const ASK = 'یه وب‌سایت برای کافه می‌خوام.';
const URL = 'cafe-sahar.ir';

function Window({ f }: { f: number }) {
  if (f < 967) return null;
  // Comes in a beat after the big line has started to rise, so the two never cross.
  const inP = prog(f, 977, 16);
  const a = prog(f, 1022, 16, INOUT); // chat grows
  const b = prog(f, 1295, 18, INOUT); // becomes a browser
  const w = 800 + 60 * b;
  const h = 440 + 200 * a + 40 * b;
  const cy = 620 - 150 * a - 20 * b;
  const top = cy - h / 2;
  const bar = 72 + 12 * b;
  const chat = fade(f, 1295, 1303);
  const typed = Math.max(0, Math.min(ASK.length, Math.floor((f - 1034) / 1.5)));
  const caretOn = Math.floor(f / 15) % 2 === 0;
  const url = Math.max(0, Math.min(URL.length, Math.floor((f - 1316) / 2)));
  const locked = prog(f, 1346, 8);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inP, transform: `translateY(${(1 - inP) * 40}px)` }}>
      <Box cx={540} cy={cy} w={w} h={h} style={{ ...sticker(C.card), overflow: 'hidden' }}>
        {/* title bar: chat title, then the address bar */}
        <div style={{ height: bar, background: C.paper2, borderBottom: `3px solid ${C.ink}`, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            {[C.coral, C.butter, C.mint].map((c) => (
              <div key={c} style={{ width: 16, height: 16, borderRadius: '50%', background: c, border: `2px solid ${C.ink}` }} />
            ))}
          </div>
          <div style={{ position: 'absolute', right: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 14, flexDirection: 'row-reverse', opacity: chat }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: C.mint, border: `3px solid ${C.ink}`, boxSizing: 'border-box' }} />
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.ink }}>AI Agent</span>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, ...center, opacity: prog(f, 1303, 10) }}>
            <div dir="ltr" style={{ width: 540, height: 52, borderRadius: 26, background: C.card, border: `3px solid ${C.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px' }}>
              <svg width={28} height={34} viewBox="0 0 28 34" style={{ transform: `scale(${interpolate(f - 1346, [0, 4, 8], [1, 1.2, 1], clamp)})` }}>
                <path d={`M7 ${16 - 6 * (1 - locked)} v-5 a7 7 0 0 1 14 0 v${5}`} fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
                <rect x="2" y="14" width="24" height="18" rx="5" fill={locked > 0.5 ? C.mint : C.line} stroke={C.ink} strokeWidth="3.5" />
              </svg>
              <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.ink }}>{URL.slice(0, url)}</span>
            </div>
          </div>
        </div>
        {/* live site (scene 10) */}
        {f >= 1354 && (
          <div dir="rtl" style={{ height: 90, background: C.coffee, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '6px 40px 0', fontFamily: DISPLAY, fontSize: 50, color: C.card, opacity: prog(f, 1354, 10) }}>
            کافه سحر
          </div>
        )}
        {f >= 1358 && (
          <div dir="rtl" style={{ height: 110, ...center, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink2, opacity: prog(f, 1358, 10) }}>
            قهوه دمی، کیک خانگی · هر روز {fa(8)} تا {fa(23)}
          </div>
        )}
      </Box>

      {/* caret before typing starts */}
      {f < 1034 && caretOn && <div style={{ position: 'absolute', left: 880, top: top + bar + 36, width: 4, height: 40, background: C.ink }} />}

      {/* chat content (scenes 8 and 9) */}
      {f >= 1034 && f < 1303 && (
        <div style={{ position: 'absolute', inset: 0, opacity: chat }}>
          <Box cx={630} cy={300} w={560} h={88} style={{ background: C.butterSoft, border: `4px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', padding: '0 26px', direction: 'rtl', fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.ink, whiteSpace: 'nowrap' }}>
            {ASK.slice(0, typed)}
            {typed < ASK.length && caretOn && <span style={{ display: 'inline-block', width: 4, height: 40, background: C.ink, marginInlineStart: 4 }} />}
          </Box>
          {STEPS.map((s, i) => {
            const done = prog(f, s.at + 8, 8);
            const clicked = f >= CLICKS[i];
            const press = interpolate(f - CLICKS[i], [0, 3, 6], [1, 0.94, 1], clamp);
            return (
              <Box key={s.label} cx={540} cy={s.cy} w={680} h={76} style={{ background: done > 0.5 ? C.mintSoft : C.card, border: `4px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', direction: 'rtl', ...enter(f, s.at, 12, 16) }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', border: `4px solid ${C.ink}`, background: done > 0 ? C.mint : C.card, boxSizing: 'border-box', ...center, flex: 'none' }}>
                  <Tick p={done} size={28} />
                </div>
                <span style={{ fontFamily: DISPLAY, fontSize: 40, color: C.ink, paddingTop: 4, flex: 1 }}>{s.label}</span>
                <div style={{ width: 130, height: 56, borderRadius: 18, border: `4px solid ${C.ink}`, background: clicked ? C.mint : C.butter, boxSizing: 'border-box', ...center, fontFamily: DISPLAY, fontSize: 30, color: C.ink, paddingTop: 4, opacity: prog(f, 1212, 10), transform: `scale(${press})`, flex: 'none' }}>
                  {clicked ? <Tick p={1} size={34} /> : 'تأیید'}
                </div>
              </Box>
            );
          })}
          <Pointer f={f} />
        </div>
      )}

      {/* live site cards (scene 10) */}
      {(['menu', 'hours', 'book'] as const).map((kind, i) => (
        <Box key={kind} cx={[800, 540, 280][i]} cy={560} w={240} h={300} style={enter(f, 1364 + i * 8, 14, 24)}>
          <Part kind={kind} w={240} h={300} vertical />
        </Box>
      ))}
    </div>
  );
}

/** The pointer that presses the four «تأیید» buttons (the buttons sit at x = 290). */
function Pointer({ f }: { f: number }) {
  if (f < 1214 || f >= 1292) return null;
  const xs = [120, 290, 290, 290, 290];
  const ys = [900, ...STEPS.map((s) => s.cy + 14)];
  const ts = [1214, ...CLICKS];
  let x = xs[0];
  let y = ys[0];
  for (let i = 1; i < ts.length; i++) {
    const p = prog(f, ts[i] - 10, 10, INOUT);
    x += (xs[i] - xs[i - 1]) * p;
    y += (ys[i] - ys[i - 1]) * p;
  }
  return <div style={{ position: 'absolute', left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: '50%', background: C.ink, opacity: 0.85 * prog(f, 1214, 8) * fade(f, 1282, 1290) }} />;
}

/* ───────── the clip ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const raw = useCurrentFrame();
  const f = raw < CUT_AT ? raw : raw + CUT_LEN;
  const bitY = 810 + 30 * prog(f, 1022, 16, INOUT);
  const bitMood = (f >= 1183 && f < 1295) || f >= 1398 ? 'cheer' : 'happy';
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Tables f={f} />
      <Phone f={f} />
      <Grid f={f} />
      <Wireframe f={f} />

      {/* scene 6: the question mark and the two usual ways */}
      {f >= 578 && f < 616 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 440, height: 0, ...center, opacity: prog(f, 578, 12) * fade(f, 606, 616), transform: `scale(${0.9 + 0.1 * prog(f, 578, 12)})` }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 260, color: C.coral, WebkitTextStroke: `5px ${C.ink}`, paintOrder: 'stroke fill' }}>؟</span>
        </div>
      )}
      <OptionCard f={f} side="right" />
      <OptionCard f={f} side="left" />

      <ThirdWay f={f} />
      <Window f={f} />

      {showBit && f >= 980 && (
        <div style={{ position: 'absolute', left: 130 - 75, top: bitY - 82, ...enter(f, 980, 14, 30) }}>
          <Bit size={150} mood={bitMood} hopAt={f >= 1398 ? 1398 - CUT_LEN : f >= 1183 ? 1183 - CUT_LEN : undefined} seed={2} />
        </div>
      )}

      <Caption f={f} />

      {/* voice */}
      <Audio src={staticFile('vo/clip01-fa.wav')} />

      {/* effects: one sound per kind of motion, always under the voice */}
      {TABLES.map((_, i) => (
        <Sfx key={i} at={4 + i * 6} name="pop" volume={0.5} />
      ))}
      <Sfx at={92} name="whoosh" />
      <Sfx at={112} name="notify" volume={0.3} />
      <Sfx at={126} name="notify" volume={0.25} />
      <Sfx at={170} name="buzz" volume={0.4} />
      <Sfx at={196} name="buzz" volume={0.32} />
      <Sfx at={222} name="buzz" volume={0.25} />
      <Sfx at={312} name="paper" volume={0.4} />
      <Sfx at={338} name="paper" volume={0.4} />
      <Sfx at={350} name="error" volume={0.4} />
      <Sfx at={410} name="whoosh" />
      <Sfx at={478} name="click" volume={0.45} />
      <Sfx at={506} name="click" volume={0.45} />
      <Sfx at={534} name="click" volume={0.45} />
      <Sfx at={618} name="whoosh" />
      <Sfx at={730} name="scratch" volume={0.45} />
      <Sfx at={764} name="whoosh" />
      <Sfx at={822} name="scratch" volume={0.45} />
      <Sfx at={894} name="check" volume={0.4} />
      <Sfx at={977} name="whoosh" />
      <Sfx at={1034} name="typing" volume={0.5} dur={44} />
      {STEPS.map((s) => (
        <Sfx key={s.label} at={s.at + 8} name="check" volume={0.4} />
      ))}
      {CLICKS.map((t) => (
        <Sfx key={t} at={t} name="click" volume={0.5} />
      ))}
      <Sfx at={1316} name="typing" volume={0.5} dur={28} />
      <Sfx at={1346} name="lock" volume={0.5} />
      <Sfx at={1398} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── intro and outro: the same frame around every chapter clip ───────── */

const INTRO = 75;
const BODY_LEN = 1420;
const OUTRO = 225;
export const CLIP01_FRAMES = INTRO + BODY_LEN + OUTRO;

function Intro({ chapter, title }: { chapter: number; title: string }) {
  const f = useCurrentFrame();
  const out = fade(f, 64, 75);
  return (
    <AbsoluteFill style={{ background: C.paper, opacity: out, transform: `scale(${1 + 0.04 * (1 - out)})` }}>
      <div style={{ position: 'absolute', left: 540 - 120, top: 400 - 150 }}>
        <Bit size={240} mood={f >= 36 ? 'cheer' : 'happy'} assemble={prog(f, 4, 30)} hopAt={36} />
      </div>
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 640, height: 0, ...center, ...enter(f, 22, 16) }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 120, color: C.ink, whiteSpace: 'nowrap' }}>از صفر تا قهرمان</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 800, height: 0, ...center }}>
        <div dir="rtl" style={{ ...sticker(C.butter, 18), padding: '12px 40px 8px', fontFamily: DISPLAY, fontSize: 52, color: C.ink, whiteSpace: 'nowrap', ...enter(f, 38, 14) }}>
          فصل {fa(chapter)} · {title}
        </div>
      </div>
      <Sfx abs at={6} name="pop" volume={0.5} />
      <Sfx abs at={36} name="success" volume={0.3} />
    </AbsoluteFill>
  );
}

function Outro({ lines, showBit }: { lines: [string, string]; showBit: boolean }) {
  const f = useCurrentFrame();
  const rows = [
    { text: lines[0], at: 30, cy: 410 },
    { text: lines[1], at: 88, cy: 570 },
  ];
  return (
    <AbsoluteFill style={{ background: C.paper, opacity: prog(f, 0, 10) }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 240, height: 0, ...center }}>
        <div dir="rtl" style={{ ...sticker(C.butter, 18), padding: '12px 40px 8px', fontFamily: DISPLAY, fontSize: 56, color: C.ink, ...enter(f, 8, 14) }}>
          تو این فصل
        </div>
      </div>
      {rows.map((r) => {
        const done = prog(f, r.at + 8, 8);
        return (
          <Box key={r.text} cx={540} cy={r.cy} w={760} h={120} style={{ ...sticker(C.card), display: 'flex', alignItems: 'center', gap: 24, padding: '0 32px', direction: 'rtl', ...enter(f, r.at, 14, 20) }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', border: `4px solid ${C.ink}`, background: done > 0 ? C.mint : C.card, boxSizing: 'border-box', ...center, flex: 'none' }}>
              <Tick p={done} size={32} />
            </div>
            <span style={{ fontFamily: DISPLAY, fontSize: 54, color: C.ink, paddingTop: 6, whiteSpace: 'nowrap' }}>{r.text}</span>
          </Box>
        );
      })}
      <Box cx={showBit ? 610 : 540} cy={770} w={440} h={120} style={{ ...sticker(C.coral, 28), ...center, fontFamily: DISPLAY, fontSize: 64, color: C.ink, paddingTop: 6, opacity: prog(f, 146, 8), transform: `scale(${pop(f, 146, 12, 1.08)})` }}>
        شروع فصل
      </Box>
      {showBit && f >= 140 && (
        <div style={{ position: 'absolute', left: 270 - 85, top: 770 - 100, ...enter(f, 140, 12, 24) }}>
          <Bit size={170} mood="cheer" hopAt={150} seed={1} />
        </div>
      )}
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center, opacity: prog(f, 150, 14) }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 46, color: C.ink2 }}>از صفر تا قهرمان</span>
      </div>
      <Sequence from={6} layout="none">
        <Audio src={staticFile('vo/clip01-outro-fa.wav')} />
      </Sequence>
      <Sfx abs at={0} name="whoosh" />
      <Sfx abs at={38} name="check" volume={0.4} />
      <Sfx abs at={96} name="check" volume={0.4} />
      <Sfx abs at={146} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/**
 * Music. The narration must stay crystal clear, so two copies of the theme play in turn:
 * the full mix where nobody speaks (intro, the last seconds), and a "bed" copy under the voice
 * with the speech band (around 3 kHz) and the top end pulled down, at a much lower level.
 */
const THIRD = INTRO + 866;
const VOICE_END = INTRO + BODY_LEN + 175;
const musicFull = (f: number) =>
  interpolate(f, [0, 8, 58, 84, VOICE_END, VOICE_END + 14, CLIP01_FRAMES - 22, CLIP01_FRAMES - 2], [0, 0.5, 0.5, 0, 0, 0.45, 0.45, 0], clamp);
const musicBed = (f: number) => interpolate(f, [58, 84, THIRD, THIRD + 30, VOICE_END, VOICE_END + 14], [0, 0.07, 0.07, 0.11, 0.11, 0], clamp);

export function Clip01({ showBit = true }: Clip01Props) {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <Sequence durationInFrames={INTRO}>
        <Intro chapter={1} title="خوش‌آمد" />
      </Sequence>
      <Sequence from={INTRO} durationInFrames={BODY_LEN}>
        <Body showBit={showBit} />
      </Sequence>
      <Sequence from={INTRO + BODY_LEN - 8} durationInFrames={OUTRO + 8}>
        <Outro lines={['قراره چی بسازیم', 'نقشِ تو این وسط چیه']} showBit={showBit} />
      </Sequence>
      <Audio src={staticFile('music/theme.mp3')} volume={musicFull} />
      <Audio src={staticFile('music/theme-bed.mp3')} volume={musicBed} />
    </AbsoluteFill>
  );
}
