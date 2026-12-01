import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit, type BitMood } from '../Bit';
import { C, INOUT, OUT, clamp, rise, useFonts } from '../theme';

/**
 * Clip 01 · chapter "welcome" (49 s, 30 fps, 1080 × 1080).
 * Built from docs/content-v3/clips/clip-01-fa.md. Every size, place and frame number below comes from that document;
 * where a number was changed after measuring the voice-over (or because the document's own numbers collide), the
 * line says so. Only transform and opacity move.
 */
export type Clip01Props = { lang: 'fa'; showBit?: boolean };

const T = {
  fa: {
    tables: ['۱', '۲', '۳', '۴', '۵', '۶'],
    call: 'تماس',
    message: 'پیام',
    missed: 'بی‌پاسخ',
    counts: ['۱', '۲', '۳'],
    table: 'میز',
    hours: ['۱۹', '۲۰', '۲۱'],
    rows: ['میز ۳', 'میز ۴', 'میز ۵'],
    twice: '×۲',
    cafe: 'کافه سحر',
    menu: 'منو',
    openHours: 'ساعت کاری',
    booking: 'رزرو میز',
    book: 'رزرو',
    company: 'شرکتِ طراحی',
    tooDear: 'خیلی گرون',
    friend: 'برنامه‌نویسِ آشنا',
    noTime: 'وقت نداره',
    third: 'راهِ سوم',
    yourself: 'خودت',
    build: 'بسازیش!',
    agent: 'AI Agent',
    request: 'یه وب‌سایت برای کافه می‌خوام.',
    steps: ['طرح', 'ساخت', 'تست', 'انتشار'],
    approve: 'تأیید',
    url: 'cafe-sahar.ir',
    captions: [
      { at: 8, text: 'یه کافه‌ی کوچیک' },
      { at: 48, text: 'شیش تا میز' },
      { at: 90, text: 'رزرو فقط با تلفن و پیام' },
      { at: 160, text: 'تماس‌ها بی‌جواب می‌مونه' },
      { at: 280, text: 'یه میز، یه ساعت…' },
      { at: 350, text: '…دو تا رزرو' },
      { at: 394, text: 'راه‌حلش معلومه' },
      { at: 436, text: 'یه وب‌سایت' },
      { at: 478, text: 'منو · ساعت کاری · رزرو میز', size: 46 },
      { at: 578, text: 'ولی چطوری؟' },
      { at: 620, text: 'شرکت: خیلی گرون' },
      { at: 766, text: 'برنامه‌نویس: وقت نداره' },
      { at: 868, text: 'یه راهِ سوم هم هست' },
      { at: 896, text: null }, // the big line speaks for itself
      { at: 970, text: 'با یه AI Agent' },
      { at: 1026, text: 'تو می‌گی چی می‌خوای' },
      { at: 1085, text: 'Agent می‌سازه' },
      { at: 1210, text: 'تو هر قدم رو تأیید می‌کنی' },
      { at: 1298, text: 'از صفر…' },
      { at: 1354, text: '…تا یه سایتِ زنده' },
      { at: 1398, text: 'از صفر تا قهرمان', size: 64, bg: C.butter },
    ] as Caption[],
  },
};
type Caption = { at: number; text: string | null; size?: number; bg?: string };

/* ───────── timing (frames) ─────────
 * Word onsets were measured on the voice-over (energy envelope + word-level alignment). Where the document's frame
 * was more than 5 frames away from the word it names, the measured frame is used instead. */
const AT = {
  siteFrame: 440, // doc 410, "on «یه وب‌سایت»": the word starts at 440 (after the pause at 428–440)
  sections: [478, 498, 534], // doc 478 / 506 / 534: «ساعتِ کاری» starts at 497
  priceTag: 713, // doc 704: «خیلی» starts at 713
  timeTag: 819, // doc 806: «وقت» starts at 819
  strikeLeft: 829, // doc 822: moved with the tag it follows
  steps: [1082, 1109, 1133, 1163], // doc ≈1085 / 1115 / 1145 / 1175 ("tune by ear"): measured verb onsets
};
const CHEER_AT = AT.steps[3] + 8; // doc 1183 = last tick; the last tick moved with its row

/* The café group's corner. Doc: scale 0.45, centre (830, 220). At that size the group covers the phone's top-right
 * corner and badge (scene 3) and the booking card's header (scene 4), which the delivery checklist forbids; 0.3 at
 * (920, 140) is the closest corner position that touches neither. */
const GROUP = { scale: 0.3, cx: 920, cy: 140 };

const FD = 'Lalezar, Vazir, serif';
const FB = 'Vazir, sans-serif';
const FM = 'Mono, monospace';
const SHADOW = `8px 8px 0 ${C.ink}`;

/* Vertical nudges (em) that put the ink in the optical centre with line-height 1, measured on rendered frames:
 * Lalezar digits (and ×۲) sit 0.09 em high, so numbers in circles and cells move down; Lalezar words average out
 * (descenders of ر و against the marks above ت أ), Vazirmatn 600 and JetBrains Mono measured within 1 px. */
const DY = { digits: 0.09, lalezar: 0, vazir: 0, mono: 0 };
/** Horizontal nudges (em) for digits whose ink is off-centre in their advance: «۶» measured 1 px right at 48 px. */
const DX: Record<string, number> = { '۶': -0.02 };

const box = (cx: number, cy: number, w: number, h: number): CSSProperties => ({ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, boxSizing: 'border-box' });
const sticker = (bg: string, r: number): CSSProperties => ({ background: bg, border: `5px solid ${C.ink}`, borderRadius: r, boxShadow: SHADOW });
const centred: CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center' };
const ease = (f: number, a: number, b: number, from: number, to: number, easing = OUT) => interpolate(f, [a, b], [from, to], { ...clamp, easing });
/** 1 → 1+k → 1 in `dur` frames (a press or a pop). */
const pulse = (f: number, at: number, dur: number, peak: number, base = 1) =>
  interpolate(f, [at, at + dur / 2, at + dur], [base, peak, 1], { ...clamp, easing: OUT });

function Lz({ s, children, color = C.ink, digits, style }: { s: number; children: ReactNode; color?: string; digits?: boolean; style?: CSSProperties }) {
  const dx = digits && typeof children === 'string' ? (DX[children] ?? 0) : 0;
  return <span style={{ fontFamily: FD, fontSize: s, lineHeight: 1, color, whiteSpace: 'nowrap', display: 'block', transform: `translate(${dx * s}px, ${(digits ? DY.digits : DY.lalezar) * s}px)`, ...style }}>{children}</span>;
}

/** Latin runs inside Persian text keep their own order. Lalezar draws «…» as one dot, so it comes from Vazirmatn. */
function Txt({ s }: { s: string }) {
  const parts = s.split(/([A-Za-z][A-Za-z0-9 .\-]*[A-Za-z0-9]|[A-Za-z]|…)/g);
  return (
    <>
      {parts.map((p, i) =>
        p === '…' ? (
          <span key={i} style={{ fontFamily: FB, fontWeight: 800 }}>
            {p}
          </span>
        ) : /[A-Za-z]/.test(p) ? (
          <bdi key={i} dir="ltr">
            {p}
          </bdi>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** One sound effect. `until` cuts it (with a 6-frame fade) so nothing rings into a silence. */
function Sfx({ at, name, volume, until }: { at: number; name: string; volume: number; until?: number }) {
  const len = until ? until - at : 60;
  return (
    <Sequence from={at} durationInFrames={len} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={(i) => volume * interpolate(i, [len - 6, len], [1, 0], clamp)} />
    </Sequence>
  );
}

/* ───────── icons ───────── */

function Handset({ size, slash }: { size: number; slash?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52">
      <path d="M18 14c-3 0-5 2-5 5 0 11 9 20 20 20 3 0 5-2 5-5l-6-3-3 3c-4-2-7-5-9-9l3-3-3-6z" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      {slash && <path d="M12 40 40 12" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />}
    </svg>
  );
}

function Speech({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52">
      <path d="M14 15h24a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H24l-7 6v-6h-3a4 4 0 0 1-4-4V19a4 4 0 0 1 4-4z" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}

function Clock({ d }: { d: number }) {
  return (
    <svg width={d} height={d} viewBox="0 0 90 90" style={{ flex: 'none', overflow: 'visible' }}>
      <circle cx="45" cy="45" r="42.5" fill={C.card} stroke={C.ink} strokeWidth="5" />
      <path d="M45 45V20M45 45l17 10" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** The menu: three name lines and a short price line in front of each. `k` scales the lengths. */
function MenuLines({ k = 1 }: { k?: number }) {
  return (
    <div style={{ display: 'grid', gap: 17 * k }}>
      {[220, 180, 200].map((w) => (
        <div key={w} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 * k, direction: 'rtl' }}>
          <span style={{ width: w * k, height: 5, borderRadius: 3, background: C.ink2 }} />
          <span style={{ width: 50 * k, height: 5, borderRadius: 3, background: C.ink2 }} />
        </div>
      ))}
    </div>
  );
}

function BookButton({ w, h, s, t }: { w: number; h: number; s: number; t: string }) {
  return (
    <div style={{ flex: 'none', width: w, height: h, borderRadius: 18, border: `4px solid ${C.ink}`, background: C.coral, boxSizing: 'border-box', ...centred }}>
      <Lz s={s}>{t}</Lz>
    </div>
  );
}

function Building() {
  return (
    <svg width="150" height="180" viewBox="-5 -5 150 180">
      <rect x="0" y="0" width="140" height="170" rx="6" fill={C.sky} stroke={C.ink} strokeWidth="5" />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={28 + c * 54} y={24 + r * 44} width="30" height="30" rx="3" fill={C.card} stroke={C.ink} strokeWidth="4" />))}
    </svg>
  );
}

function Laptop() {
  return (
    <svg width="210" height="160" viewBox="-20 -5 210 160" style={{ overflow: 'visible' }}>
      <rect x="0" y="0" width="170" height="110" rx="10" fill={C.ink} stroke={C.ink} strokeWidth="5" />
      <text x="85" y="57" textAnchor="middle" dominantBaseline="central" fill={C.card} style={{ fontFamily: FM, fontWeight: 600, fontSize: 44 }}>
        {'</>'}
      </text>
      <path d="M-8 118h186l-14 26H6z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}

function Coins() {
  return (
    <div style={{ position: 'relative', width: 84, height: 44, flex: 'none' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ position: 'absolute', right: i * 20, top: 0, width: 44, height: 44, borderRadius: '50%', background: C.card, border: `4px solid ${C.ink}`, boxSizing: 'border-box' }} />
      ))}
    </div>
  );
}

function Hourglass() {
  return (
    <svg width="44" height="52" viewBox="0 0 44 52" style={{ flex: 'none' }}>
      <path d="M8 4h28M8 48h28M11 4c0 13 22 15 22 22S11 35 11 48M33 4c0 13-22 15-22 22s22 9 22 22" fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 44c0-5 10-5 10 0z" fill={C.ink} />
    </svg>
  );
}

function Tick({ size, p }: { size: number; p: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ position: 'absolute', inset: 0 }}>
      <path d="M14 25l7 7 13-15" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
    </svg>
  );
}

/* ───────── a resizable window, transform-only ─────────
 * A rounded rectangle made of two scaled bars and four corner discs, so its size can change with transform alone. */

function RR({ x, y, w, h, r, color, bottom = true }: { x: number; y: number; w: number; h: number; r: number; color: string; bottom?: boolean }) {
  const bar = (px: number, py: number, pw: number, ph: number): CSSProperties => ({ position: 'absolute', left: 0, top: 0, width: 100, height: 100, background: color, transformOrigin: '0 0', transform: `translate(${px}px, ${py}px) scale(${pw / 100}, ${ph / 100})` });
  const disc = (px: number, py: number): CSSProperties => ({ position: 'absolute', left: 0, top: 0, width: 2 * r, height: 2 * r, borderRadius: '50%', background: color, transform: `translate(${px}px, ${py}px)` });
  const rb = bottom ? r : 0;
  return (
    <>
      <div style={bar(x + r, y, w - 2 * r, h)} />
      <div style={bar(x, y + r, w, h - r - rb)} />
      <div style={disc(x, y)} />
      <div style={disc(x + w - 2 * r, y)} />
      {bottom && <div style={disc(x, y + h - 2 * r)} />}
      {bottom && <div style={disc(x + w - 2 * r, y + h - 2 * r)} />}
    </>
  );
}

/** `bh`: the title bar's height from the window's outer top edge, its 3 px line included. */
type Geo = { x: number; y: number; w: number; h: number; bh: number };
function Panel({ g }: { g: Geo }) {
  const { x, y, w, h, bh } = g;
  return (
    <>
      <RR x={x + 8} y={y + 8} w={w} h={h} r={28} color={C.ink} />
      <RR x={x} y={y} w={w} h={h} r={28} color={C.ink} />
      <RR x={x + 5} y={y + 5} w={w - 10} h={h - 10} r={23} color={C.card} />
      <RR x={x + 5} y={y + 5} w={w - 10} h={bh - 8} r={23} color={C.paper2} bottom={false} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 100, height: 3, background: C.ink, transformOrigin: '0 0', transform: `translate(${x + 5}px, ${y + bh - 3}px) scaleX(${(w - 10) / 100})` }} />
    </>
  );
}

/** The chat window (scenes 7–9) that becomes the browser (scene 10). */
function winGeo(f: number): Geo {
  const m1 = ease(f, 1022, 1038, 0, 1, INOUT);
  const m2 = ease(f, 1295, 1313, 0, 1, INOUT);
  const cx = 540;
  const cy = 620 - 150 * m1 - 20 * m2;
  const w = 800 + 60 * m2;
  const h = 440 + 200 * m1 + 40 * m2;
  return { x: cx - w / 2, y: cy - h / 2, w, h, bh: 72 + 12 * m2 };
}

/* ───────── scene 1 · the café (0–85), then a small corner group until scene 5 ───────── */

const TABLES = [
  { x: 810, y: 360 },
  { x: 540, y: 360 },
  { x: 270, y: 360 },
  { x: 810, y: 640 },
  { x: 540, y: 640 },
  { x: 270, y: 640 },
];

function Cafe({ f, t }: { f: number; t: (typeof T)['fa'] }) {
  if (f >= 404) return null;
  const g = ease(f, 85, 100, 0, 1, INOUT);
  const out = rise(f, 388, 16);
  const s = 1 - g * (1 - GROUP.scale);
  return (
    <AbsoluteFill style={{ transformOrigin: '540px 500px', transform: `translate(${(GROUP.cx - 540) * g}px, ${(GROUP.cy - 500) * g + out * 24}px) scale(${s})`, opacity: (1 - 0.65 * g) * (1 - out) }}>
      {TABLES.map((p, i) => {
        const start = 4 + i * 6;
        const tin = rise(f, start, 14);
        const chairs = rise(f, start + 4, 10);
        return (
          <Fragment key={i}>
            {[-115, 115].map((dy) => (
              <div key={dy} style={{ ...box(p.x, p.y + dy, 44, 44), borderRadius: '50%', background: C.card, border: `5px solid ${C.ink}`, opacity: chairs }} />
            ))}
            <div style={{ ...box(p.x, p.y, 150, 150), ...sticker(C.coffee, 75), ...centred, opacity: tin, transform: `scale(${0.9 + 0.1 * tin})` }}>
              <Lz s={48} color={C.card} digits>
                {t.tables[i]}
              </Lz>
            </div>
          </Fragment>
        );
      })}
    </AbsoluteFill>
  );
}

/* ───────── scenes 2–3 · the phone (85–282) ───────── */

function Notif({ cy, bg, dot, icon, text, style }: { cy: number; bg: string; dot: string; icon: ReactNode; text: string; style?: CSSProperties }) {
  return (
    <div style={{ ...box(540, cy, 280, 84), background: bg, border: `3px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', direction: 'rtl', ...style }}>
      <span style={{ flex: 'none', width: 52, height: 52, borderRadius: '50%', background: dot, ...centred }}>{icon}</span>
      <span style={{ fontFamily: FB, fontWeight: 600, fontSize: 34, lineHeight: 1, color: C.ink, transform: `translateY(${DY.vazir * 34}px)` }}>{text}</span>
    </div>
  );
}

const MISSED_AT = [170, 196, 222];

function Phone({ f, t }: { f: number; t: (typeof T)['fa'] }) {
  if (f < 92 || f >= 282) return null;
  const pin = rise(f, 92, 18);
  const out = ease(f, 268, 282, 0, 1);
  const shake = MISSED_AT.reduce((acc, s) => acc + interpolate(f, [s, s + 2, s + 4, s + 6, s + 8, s + 10], [0, 7, -6, 4, -2, 0], clamp), 0);
  const first = 1 - ease(f, 155, 163, 0, 1);
  const count = MISSED_AT.filter((s) => f >= s).length;
  const badge = count ? Math.max(...MISSED_AT.map((s) => pulse(f, s, 8, 1.15))) : 1;
  return (
    <AbsoluteFill style={{ transform: `translate(${shake - out * 700}px, ${(1 - pin) * 120}px)`, opacity: pin * (1 - out) }}>
      <div style={{ ...box(540, 520, 360, 640), ...sticker(C.card, 44) }} />
      <div style={{ ...box(540, 520, 312, 560), background: C.paper, borderRadius: 24, border: `3px solid ${C.ink}` }} />
      {first > 0 && (
        <>
          <Notif cy={340} bg={C.card} dot={C.mint} icon={<Handset size={52} />} text={t.call} style={{ opacity: rise(f, 112, 12) * first, transform: `translateY(${-(1 - rise(f, 112, 12)) * 20}px)` }} />
          <Notif cy={444} bg={C.card} dot={C.sky} icon={<Speech size={52} />} text={t.message} style={{ opacity: rise(f, 126, 12) * first, transform: `translateY(${-(1 - rise(f, 126, 12)) * 20}px)` }} />
        </>
      )}
      {MISSED_AT.map((s, i) => {
        const p = rise(f, s, 12);
        return f >= s ? <Notif key={s} cy={320 + i * 104} bg={C.coralSoft} dot={C.coral} icon={<Handset size={52} slash />} text={t.missed} style={{ opacity: p, transform: `translateY(${-(1 - p) * 20}px)` }} /> : null;
      })}
      {count > 0 && (
        <div style={{ ...box(702, 216, 76, 76), borderRadius: '50%', background: C.coral, border: `5px solid ${C.ink}`, ...centred, opacity: rise(f, MISSED_AT[0], 4), transform: `scale(${badge})` }}>
          <Lz s={48} color={C.card} digits>
            {t.counts[count - 1]}
          </Lz>
        </div>
      )}
    </AbsoluteFill>
  );
}

/* ───────── scene 4 · one table, two bookings (268–404) ───────── */

function Slip({ cx, cy, rot = 0, style }: { cx: number; cy: number; rot?: number; style?: CSSProperties }) {
  return (
    <div style={{ ...box(cx, cy, 180, 96), background: C.butterSoft, border: `4px solid ${C.ink}`, borderRadius: 18, display: 'grid', alignContent: 'center', justifyItems: 'end', gap: 18, padding: '0 26px', transform: `rotate(${rot}deg)`, ...style }}>
      <span style={{ width: 110, height: 5, borderRadius: 3, background: C.ink2 }} />
      <span style={{ width: 70, height: 5, borderRadius: 3, background: C.ink2 }} />
    </div>
  );
}

/* Grid: columns from the right «میز» 180, «۱۹» «۲۰» «۲۱» 220 each (they fill the card's 840 exactly); rows 80 + 3 × 140
 * with 10 px above and below. The target cell (table 4 at 20:00) therefore sits at (450, 550). The doc's (470, 550)
 * is 20 px off its own column; the grid wins so the slips sit in their cell. */
const COLS = [870, 670, 450, 230];
const ROWS = [410, 550, 690];
const TARGET = { x: 450, y: 550 };

function Booking({ f, t }: { f: number; t: (typeof T)['fa'] }) {
  if (f < 276 || f >= 404) return null;
  const p = rise(f, 276, 18);
  const out = rise(f, 388, 16);
  const s1 = rise(f, 312, 12);
  const s2 = rise(f, 338, 12);
  const hot = rise(f, 350, 6);
  const ring = ease(f, 350, 362, 0, 1);
  return (
    <AbsoluteFill style={{ opacity: p * (1 - out), transform: `translateY(${(1 - p) * 24 + out * 24}px)` }}>
      <div style={{ ...box(540, 510, 840, 520), ...sticker(C.card, 28) }} />
      {[340, 480, 620].map((y) => (
        <div key={y} style={{ ...box(540, y, 830, 3), background: C.line }} />
      ))}
      {[340, 560, 780].map((x) => (
        <div key={x} style={{ ...box(x, 510, 3, 510), background: C.line }} />
      ))}
      {[t.table, ...t.hours].map((h, i) => (
        <div key={h} style={{ ...box(COLS[i], 300, 200, 80), ...centred }}>
          <Lz s={40} color={C.ink2} digits={i > 0}>
            {h}
          </Lz>
        </div>
      ))}
      {t.rows.map((r, i) => (
        <div key={r} style={{ ...box(COLS[0], ROWS[i], 180, 140), ...centred, direction: 'rtl' }}>
          <Lz s={44}>{r}</Lz>
        </div>
      ))}
      <Slip cx={COLS[1]} cy={ROWS[0]} />
      <Slip cx={COLS[3]} cy={ROWS[2]} />
      <div style={{ ...box(TARGET.x, TARGET.y, 217, 137), background: C.coralSoft, opacity: hot }} />
      {f >= 312 && <Slip cx={TARGET.x} cy={TARGET.y} rot={-4} style={{ opacity: s1, translate: `0 ${-(1 - s1) * 40}px` }} />}
      {f >= 338 && <Slip cx={TARGET.x + 14} cy={TARGET.y + 10} rot={5} style={{ opacity: s2, translate: `0 ${-(1 - s2) * 40}px` }} />}
      {f >= 350 && (
        <>
          <svg style={{ ...box(TARGET.x, TARGET.y, 226, 146), overflow: 'visible' }} viewBox="0 0 226 146">
            <rect x="3" y="3" width="220" height="140" rx="10" fill="none" stroke={C.coral} strokeWidth="6" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - ring} />
          </svg>
          <div style={{ ...box(TARGET.x - 110, TARGET.y - 70, 64, 64), borderRadius: '50%', background: C.coral, ...centred, direction: 'ltr', opacity: rise(f, 350, 4), transform: `scale(${interpolate(f, [350, 355, 360], [0.9, 1.1, 1], { ...clamp, easing: OUT })})` }}>
            <Lz s={36} color={C.card} digits>
              {t.twice}
            </Lz>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
}

/* ───────── scene 5 · the website (388–575), small and faded behind scene 6 ───────── */

function Section({ cy, bg, children, f, at }: { cy: number; bg: string; children: ReactNode; f: number; at: number }) {
  const p = rise(f, at, 14);
  if (f < at) return null;
  return (
    <div style={{ ...box(540, cy, 396, 150), background: bg, border: `4px solid ${C.ink}`, borderRadius: 18, padding: '0 24px', direction: 'rtl', opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
      {children}
    </div>
  );
}

function Site({ f, t }: { f: number; t: (typeof T)['fa'] }) {
  if (f < AT.siteFrame || f >= 866) return null;
  const p = rise(f, AT.siteFrame, 18);
  const sh = ease(f, 575, 592, 0, 1, INOUT);
  const out = rise(f, 850, 14);
  return (
    <AbsoluteFill style={{ transformOrigin: '540px 480px', transform: `translateY(${(1 - p) * 60 - 40 * sh}px) scale(${1 - 0.3 * sh})`, opacity: p * (1 - 0.7 * sh) * (1 - out) }}>
      <div style={{ ...box(540, 480, 460, 700), ...sticker(C.card, 44), overflow: 'hidden' }}>
        <div style={{ height: 80, background: C.paper2, borderBottom: `3px solid ${C.ink}`, boxSizing: 'border-box', ...centred }}>
          <Lz s={40}>{t.cafe}</Lz>
        </div>
      </div>
      <Section cy={340} bg={C.butterSoft} f={f} at={AT.sections[0]}>
        <div style={{ display: 'grid', gap: 22, paddingTop: 18 }}>
          <Lz s={40}>{t.menu}</Lz>
          <MenuLines />
        </div>
      </Section>
      <Section cy={510} bg={C.skySoft} f={f} at={AT.sections[1]}>
        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Lz s={40}>{t.openHours}</Lz>
          <Clock d={90} />
        </div>
      </Section>
      <Section cy={680} bg={C.mintSoft} f={f} at={AT.sections[2]}>
        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Lz s={40}>{t.booking}</Lz>
          <BookButton w={150} h={64} s={34} t={t.book} />
        </div>
      </Section>
    </AbsoluteFill>
  );
}

/* ───────── scene 6 · the two usual ways (575–864) ───────── */

function WayCard({ f, cx, rot, from, at, tagAt, strikeAt, mirror, icon, title, tag }: { f: number; cx: number; rot: number; from: number; at: number; tagAt: number; strikeAt: number; mirror?: boolean; icon: ReactNode; title: string; tag: ReactNode }) {
  if (f < at) return null;
  const p = rise(f, at, 18);
  const strike = ease(f, strikeAt, strikeAt + 14, 0, 1);
  const dim = ease(f, strikeAt + 14, strikeAt + 22, 1, 0.45);
  const out = 1 - rise(f, 850, 14);
  const tp = f >= tagAt ? interpolate(f, [tagAt, tagAt + 5, tagAt + 10], [0.9, 1.08, 1], { ...clamp, easing: OUT }) : 0;
  return (
    <div style={{ ...box(cx, 460, 420, 460), ...sticker(C.card, 28), opacity: p * dim * out, transform: `translateX(${(1 - p) * from}px) rotate(${rot}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, direction: 'rtl' }}>
      {icon}
      <Lz s={48}>{title}</Lz>
      <div style={{ width: 260, height: 80, opacity: f >= tagAt ? rise(f, tagAt, 4) : 0, transform: `scale(${tp || 1})` }}>{tag}</div>
      {f >= strikeAt && (
        <svg style={{ position: 'absolute', inset: -5, width: 420, height: 460, overflow: 'visible' }} viewBox="0 0 420 460">
          <path d={mirror ? 'M30 30L390 430' : 'M390 30L30 430'} stroke={C.coral} strokeWidth="14" strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - strike} />
        </svg>
      )}
    </div>
  );
}

function Tag({ bg, icon, text }: { bg: string; icon: ReactNode; text: string }) {
  return (
    <div style={{ width: 260, height: 80, boxSizing: 'border-box', background: bg, border: `4px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', direction: 'rtl' }}>
      {icon}
      <Lz s={38}>{text}</Lz>
    </div>
  );
}

function Ways({ f, t }: { f: number; t: (typeof T)['fa'] }) {
  if (f < 578 || f >= 866) return null;
  const q = rise(f, 578, 12);
  const qOut = 1 - ease(f, 606, 616, 0, 1);
  return (
    <AbsoluteFill>
      {f < 616 && (
        <div style={{ ...box(540, 440, 400, 400), ...centred, opacity: q * qOut, transform: `scale(${0.9 + 0.1 * q})` }}>
          <span style={{ fontFamily: FD, fontSize: 260, lineHeight: 1, color: C.coral, WebkitTextStroke: `10px ${C.ink}`, paintOrder: 'stroke fill', transform: `translateY(${DY.lalezar * 260}px)` }}>؟</span>
        </div>
      )}
      <WayCard f={f} cx={780} rot={3} from={300} at={618} tagAt={AT.priceTag} strikeAt={730} icon={<Building />} title={t.company} tag={<Tag bg={C.butter} icon={<Coins />} text={t.tooDear} />} />
      <WayCard f={f} cx={300} rot={-3} from={-300} at={764} tagAt={AT.timeTag} strikeAt={AT.strikeLeft} mirror icon={<Laptop />} title={t.friend} tag={<Tag bg={C.blush} icon={<Hourglass />} text={t.noTime} />} />
    </AbsoluteFill>
  );
}

/* ───────── scenes 7–10 · the third way, the agent, the live site (850–1470) ───────── */

function ThirdWay({ f, t }: { f: number; t: (typeof T)['fa'] }) {
  if (f < 866 || f >= 1032) return null;
  const out = 1 - ease(f, 1022, 1032, 0, 1);
  const lp = rise(f, 866, 14);
  const bp = rise(f, 894, 14);
  const up = ease(f, 967, 983, 0, 1, INOUT);
  const line = ease(f, 910, 922, 0, 1);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div style={{ ...box(540, 200, 320, 96), ...sticker(C.butter, 18), ...centred, opacity: lp, transform: `translateY(${(1 - lp) * 24}px)` }}>
        <Lz s={56}>{t.third}</Lz>
      </div>
      {f >= 894 && (
        <div style={{ position: 'absolute', left: 540, top: 460 - 130 * up, width: 'max-content', transform: `translate(-50%, -50%) scale(${(0.9 + 0.1 * bp) * (1 - 0.4 * up)})`, opacity: bp, direction: 'rtl', whiteSpace: 'nowrap', fontFamily: FD, fontSize: 120, lineHeight: 1.2, color: C.ink }}>
          <span style={{ position: 'relative', display: 'inline-block' }}>
            {t.yourself}
            {/* the underline: a round-ended bar that slides in from the right inside a round-ended slot, so it grows right to left */}
            <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, borderRadius: 7, overflow: 'hidden' }}>
              <span style={{ position: 'absolute', inset: 0, borderRadius: 7, background: C.coral, transform: `translateX(${(1 - line) * 100}%)` }} />
            </span>
          </span>{' '}
          {t.build}
        </div>
      )}
    </AbsoluteFill>
  );
}

function Window({ f, t, typed }: { f: number; t: (typeof T)['fa']; typed: number }) {
  if (f < 967) return null;
  const g = winGeo(f);
  const p = rise(f, 967, 18);
  const ym = g.y + 1 + g.bh / 2; // middle of the title bar
  const chatOut = 1 - ease(f, 1295, 1303, 0, 1);
  const off = `translate(${g.x - 140}px, ${g.y - 150}px)`; // scene-8 layout rides with the window's top-left
  // the cursor: blinks in the empty window, rides up into the request bubble, stays solid while typing, then fades
  const typingFrom = 1034;
  const blink = f < 1022 ? (Math.floor((f - 967) / 15) % 2 === 0 ? 1 : 0) : 1;
  const caretOut = 1 - ease(f, 1074, 1082, 0, 1);
  const caretRelY = ease(f, 1022, typingFrom, 96, 150, INOUT);
  const bubble = rise(f, 1030, 8);
  const lockOn = ease(f, 1346, 1354, 0, 1);
  const url = Math.floor(interpolate(f, [1316, 1340], [1, t.url.length], clamp));
  return (
    <AbsoluteFill style={{ opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
      <Panel g={g} />
      {/* window bar: three dots on the left, the agent on the right */}
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${g.x + 30}px, ${ym - 8}px)`, display: 'flex', gap: 10 }}>
        {[C.coral, C.butter, C.mint].map((c) => (
          <span key={c} style={{ width: 16, height: 16, boxSizing: 'border-box', borderRadius: '50%', background: c, border: `2.5px solid ${C.ink}` }} />
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${g.x + g.w - 30}px, ${ym}px)`, opacity: chatOut }}>
        <div style={{ position: 'absolute', right: 0, top: 0, transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: 14, direction: 'ltr', whiteSpace: 'nowrap' }}>
          <span style={{ fontFamily: FM, fontWeight: 600, fontSize: 34, lineHeight: 1, color: C.ink, transform: `translateY(${DY.mono * 34}px)` }}>{t.agent}</span>
          <span style={{ width: 44, height: 44, boxSizing: 'border-box', borderRadius: '50%', background: C.mint, border: `3px solid ${C.ink}` }} />
        </div>
      </div>
      {/* the free cursor (before typing) */}
      {f < typingFrom && <div style={{ position: 'absolute', left: 0, top: 0, width: 4, height: 40, background: C.ink, opacity: blink, transform: `translate(${g.x + 740 - 2}px, ${g.y + caretRelY - 20}px)` }} />}
      {/* scene 8–9 content */}
      {f >= 1030 && chatOut > 0 && (
        <AbsoluteFill style={{ transform: off, opacity: chatOut }}>
          <div style={{ ...box(630, 300, 560, 88), background: C.butterSoft, border: `4px solid ${C.ink}`, borderRadius: 18, padding: '0 24px', display: 'flex', alignItems: 'center', direction: 'rtl', opacity: bubble }}>
            <span style={{ fontFamily: FB, fontWeight: 600, fontSize: 36, lineHeight: 1, color: C.ink, whiteSpace: 'nowrap', transform: `translateY(${DY.vazir * 36}px)` }}>{Array.from(t.request).slice(0, typed).join('')}</span>
            {f >= typingFrom && <span style={{ flex: 'none', width: 4, height: 40, background: C.ink, opacity: caretOut }} />}
          </div>
          {AT.steps.map((s, i) => (f >= s ? <StepRow key={s} f={f} at={s} y={420 + i * 90} label={t.steps[i]} t={t} /> : null))}
        </AbsoluteFill>
      )}
      {/* scene 10: the address bar and the café's page */}
      {f >= 1306 && (
        <div style={{ ...box(540, ym, 540, 52), background: C.card, border: `3px solid ${C.ink}`, borderRadius: 26, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', direction: 'ltr', opacity: rise(f, 1306, 8) }}>
          <svg width="28" height="32" viewBox="0 0 28 32" style={{ flex: 'none', overflow: 'visible', transform: `scale(${pulse(f, 1346, 8, 1.2)})` }}>
            <path d="M7 15V10a7 7 0 0 1 14 0v5" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" transform={`translate(0 ${-6 * (1 - lockOn)})`} />
            <rect x="2" y="14" width="24" height="17" rx="4" fill={C.line} stroke={C.ink} strokeWidth="2.5" />
            <rect x="2" y="14" width="24" height="17" rx="4" fill={C.mint} stroke={C.ink} strokeWidth="2.5" opacity={lockOn} />
          </svg>
          {f >= 1316 && <span style={{ fontFamily: FM, fontWeight: 600, fontSize: 34, lineHeight: 1, color: C.ink, whiteSpace: 'nowrap', transform: `translateY(${DY.mono * 34}px)` }}>{t.url.slice(0, url)}</span>}
        </div>
      )}
      {f >= 1354 && <LivePage f={f} t={t} />}
    </AbsoluteFill>
  );
}

function StepRow({ f, at, y, label, t }: { f: number; at: number; y: number; label: string; t: (typeof T)['fa'] }) {
  const p = rise(f, at, 12);
  const done = ease(f, at + 8, at + 16, 0, 1);
  const btnAt = 1212;
  const click = CLICKS[AT.steps.indexOf(at)];
  const pressed = f >= click ? 1 : 0;
  const swap = ease(f, click + 2, click + 6, 0, 1);
  return (
    <>
      <div style={{ ...box(540, y, 680, 76), background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: C.mintSoft, opacity: done }} />
        <div style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: 16, direction: 'rtl' }}>
          <span style={{ position: 'relative', flex: 'none', width: 48, height: 48, boxSizing: 'border-box', borderRadius: '50%', border: `4px solid ${C.ink}`, background: C.card, overflow: 'hidden' }}>
            <span style={{ position: 'absolute', inset: 0, background: C.mint, opacity: done }} />
          </span>
          <Lz s={40}>{label}</Lz>
        </div>
      </div>
      {/* the tick sits over the circle, outside the row's clip so the stroke's round ends are not cut */}
      <div style={{ ...box(836, y, 48, 48), opacity: p }}>
        <Tick size={48} p={done} />
      </div>
      {f >= btnAt && (
        <div style={{ ...box(290, y, 130, 56), borderRadius: 18, border: `4px solid ${C.ink}`, background: C.butter, overflow: 'hidden', ...centred, opacity: rise(f, btnAt, 10), transform: `scale(${pressed ? interpolate(f, [click, click + 3, click + 6], [1, 0.94, 1], { ...clamp, easing: OUT }) : 1})` }}>
          <span style={{ position: 'absolute', inset: 0, background: C.mint, opacity: swap }} />
          <span style={{ position: 'relative', opacity: 1 - swap }}>
            <Lz s={30}>{t.approve}</Lz>
          </span>
          <svg width="34" height="34" viewBox="0 0 34 34" style={{ position: 'absolute', left: 44, top: 7, opacity: swap }}>
            <path d="M7 18l7 7 13-15" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </>
  );
}

/* scene 9: the pointer reaches each button at these frames; moves take 10 frames (INOUT), a click takes 6 */
const CLICKS = [1226, 1242, 1258, 1274];
function Pointer({ f }: { f: number }) {
  if (f < 1212 || f >= 1290) return null;
  const ys = AT.steps.map((_, i) => 420 + i * 90);
  let x = 290;
  let y = ys[0];
  if (f < CLICKS[0]) {
    const k = ease(f, 1212, CLICKS[0], 0, 1);
    x = -50 + (290 + 50) * k;
    y = 700 + (ys[0] - 700) * k;
  } else {
    for (let i = 1; i < CLICKS.length; i++) {
      if (f >= CLICKS[i - 1] + 6) y = ys[i - 1] + (ys[i] - ys[i - 1]) * ease(f, CLICKS[i - 1] + 6, CLICKS[i], 0, 1, INOUT);
    }
  }
  const out = 1 - ease(f, 1282, 1290, 0, 1);
  return <div style={{ ...box(x, y, 36, 36), borderRadius: '50%', background: C.ink, opacity: 0.85 * out }} />;
}

function LivePage({ f, t }: { f: number; t: (typeof T)['fa'] }) {
  // the browser has finished its morph by now: 860 × 680 at (540, 450) → inner x 115–965, title bar to y 194
  const bar = rise(f, 1354, 10);
  const cards = [
    { cx: 800, bg: C.butterSoft, title: t.menu, at: 1364, art: <MenuLines k={0.62} /> },
    { cx: 540, bg: C.skySoft, title: t.openHours, at: 1372, art: <Clock d={90} /> },
    { cx: 280, bg: C.mintSoft, title: t.booking, at: 1380, art: <BookButton w={150} h={64} s={34} t={t.book} /> },
  ];
  return (
    <>
      <div style={{ position: 'absolute', left: 115, top: 194, width: 850, height: 90, background: C.coffee, display: 'flex', alignItems: 'center', padding: '0 34px', direction: 'rtl', boxSizing: 'border-box', opacity: bar }}>
        <Lz s={50} color={C.card}>
          {t.cafe}
        </Lz>
      </div>
      {cards.map((c) =>
        f >= c.at ? (
          <div key={c.cx} style={{ ...box(c.cx, 560, 240, 300), background: c.bg, border: `4px solid ${C.ink}`, borderRadius: 18, direction: 'rtl', opacity: rise(f, c.at, 14), transform: `translateY(${(1 - rise(f, c.at, 14)) * 24}px)` }}>
            {/* title and art on the same lines in all three cards */}
            <div style={{ position: 'absolute', insetInline: 0, top: 30, height: 60, ...centred }}>
              <Lz s={40}>{c.title}</Lz>
            </div>
            <div style={{ position: 'absolute', insetInline: 0, top: 110, bottom: 20, ...centred }}>{c.art}</div>
          </div>
        ) : null,
      )}
    </>
  );
}

function Captions({ f, list }: { f: number; list: Caption[] }) {
  return (
    <>
      {list.map((c, i) => {
        const next = list[i + 1]?.at ?? 1e6;
        if (!c.text || f < c.at || f >= next) return null;
        const p = rise(f, c.at, 14);
        const out = 1 - ease(f, next - 8, next, 0, 1);
        const size = c.size ?? 52;
        return (
          <div key={c.at} style={{ position: 'absolute', left: 540, top: 950, width: 'max-content', transform: `translate(-50%, -50%) translateY(${(1 - p) * 16}px)`, opacity: p * out }}>
            <div style={{ ...sticker(c.bg ?? C.card, 18), padding: '20px 36px', direction: 'rtl', whiteSpace: 'nowrap' }}>
              <Lz s={size}>
                <Txt s={c.text} />
              </Lz>
            </div>
          </div>
        );
      })}
    </>
  );
}

export const Clip01 = ({ lang, showBit = true }: Clip01Props) => {
  useFonts();
  const f = useCurrentFrame();
  const t = T[lang];
  const typed = f < 1034 ? 0 : Math.floor(interpolate(f, [1034, 1074], [1, Array.from(t.request).length], clamp));
  // Bit: enters at 980 beside the window, follows it in scene 8, cheers on the last tick and on the title
  const bitIn = rise(f, 980, 14);
  const bitY = 810 + 30 * ease(f, 1022, 1038, 0, 1, INOUT);
  const moods: [number, BitMood][] = [
    [980, 'happy'],
    [CHEER_AT, 'cheer'],
    [1295, 'happy'],
    [1398, 'cheer'],
  ];
  const [moodAt, mood] = moods.reduce((acc, m) => (f >= m[0] ? m : acc), moods[0]);
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Audio src={staticFile(`vo/clip01-${lang}.mp3`)} volume={1} />
      <Cafe f={f} t={t} />
      <Phone f={f} t={t} />
      <Booking f={f} t={t} />
      <Site f={f} t={t} />
      <Ways f={f} t={t} />
      <Window f={f} t={t} typed={typed} />
      {/* the big line stays in front while it rises past the window's top edge (967–983) */}
      <ThirdWay f={f} t={t} />
      <Pointer f={f} />
      {showBit && f >= 980 && (
        <div style={{ position: 'absolute', left: 150 - 80, top: bitY - 88, opacity: bitIn, transform: `translateY(${(1 - bitIn) * 30}px)` }}>
          <Bit size={160} mood={mood} hopAt={moodAt > 980 ? moodAt : undefined} />
        </div>
      )}
      <Captions f={f} list={t.captions} />

      {/* sound effects: frame, file, volume (never above 0.3; the voice stays in front) */}
      {TABLES.map((_, i) => (
        <Sfx key={`pop${i}`} at={4 + i * 6} name="pop" volume={0.25} />
      ))}
      <Sfx at={92} name="whoosh" volume={0.2} />
      <Sfx at={112} name="ding" volume={0.25} />
      <Sfx at={126} name="ding" volume={0.25} />
      {MISSED_AT.map((s, i) => (
        <Sfx key={`thud${s}`} at={s} name="thud" volume={[0.25, 0.2, 0.15][i]} />
      ))}
      <Sfx at={312} name="snap" volume={0.25} />
      <Sfx at={338} name="snap" volume={0.25} />
      <Sfx at={350} name="thud" volume={0.3} />
      <Sfx at={AT.siteFrame} name="whoosh" volume={0.2} />
      {AT.sections.map((s) => (
        <Sfx key={`sec${s}`} at={s} name="tick" volume={0.25} />
      ))}
      <Sfx at={618} name="whoosh" volume={0.2} />
      <Sfx at={730} name="draw" volume={0.3} />
      <Sfx at={764} name="whoosh" volume={0.2} />
      <Sfx at={AT.strikeLeft} name="draw" volume={0.3} />
      <Sfx at={894} name="chime" volume={0.3} until={932} /> {/* the pause (932–967) is silent */}
      <Sfx at={967} name="whoosh" volume={0.2} />
      {Array.from({ length: 7 }, (_, i) => (
        <Sfx key={`type${i}`} at={1034 + i * 6} name="tick" volume={0.1} />
      ))}
      {AT.steps.map((s) => (
        <Sfx key={`chk${s}`} at={s + 8} name="check" volume={0.3} />
      ))}
      {CLICKS.map((c) => (
        <Sfx key={`clk${c}`} at={c} name="pop" volume={0.25} />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <Sfx key={`url${i}`} at={1316 + i * 6} name="tick" volume={0.1} />
      ))}
      <Sfx at={1346} name="check" volume={0.3} />
      <Sfx at={1398} name="sparkle" volume={0.3} />
    </AbsoluteFill>
  );
};
