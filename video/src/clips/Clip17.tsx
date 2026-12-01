import type { CSSProperties } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit, type BitMood } from '../Bit';
import timing from './timing/clip17.json';
import {
  Box,
  C,
  Caption,
  ChapterClip,
  DISPLAY,
  INOUT,
  MONO,
  Part,
  Phone,
  Pill,
  Sfx,
  StepRow,
  Window,
  center,
  clamp,
  clipFrames,
  enter,
  fade,
  lineStart,
  press,
  prog,
  sticker,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 17 opener: «دامنه‌ی خودت». Built to docs/content-v3/clips/scenarios-11-20.md (section «کلیپ ۱۷») and timed
 * to public/vo/clip17-fa.wav. Line starts come from timing/clip17.json; word frames (W) from
 * raw-vo/words/clip17-body.json (body frame = round(seconds × 30)).
 * Three scenes: the café site in a browser that moves to its own domain (L1–L3, with the three steps on the left in L2),
 * the mailbox whose mail stops at a missing-MX wall until a copy of the settings is taken (L4–L5), and two phones that
 * show the old and the new site until the clock has turned (L6).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  test: 89, // L1 «آزمایشیه»
  time: 134, // L1 «وقتشه»: the old address is erased
  add: 272, // L2 «اضافه»
  change: 339, // L2 «عوض»
  connect: 413, // L2 «وصل»
  lock: 449, // L3 «قفل»
  auto: 475, // L3 «خودکار»
  email: 567, // L4 «ایمیل.»
  settings: 644, // L4 «تنظیم‌هاش»
  behind: 662, // L4 «جا بمونه»
  emails: 695, // L4 «ایمیل‌هات»
  never: 723, // L4 «نمی‌رسه»
  from: 794, // L5 «از (تنظیم‌های فعلی)»
  current: 800, // L5 «تنظیم‌های فعلی»
  copy: 833, // L5 «یه نسخه»
  old: 907, // L6 «سایتِ قدیمی»
  broken: 963, // L6 «خراب نشده»
  wait: 1028, // L6 «صبر کن»
};
const STAR = L('L2');

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L('L1'), text: 'از آزمایشی به دامنه‌ی خودت', size: 46 },
  { at: L('L2'), text: 'سه قدم' },
  { at: L('L3'), text: 'HTTPS: خودکار' },
  { at: L('L4'), text: 'خطر: ایمیل' },
  { at: L('L5'), text: 'اول نسخه بگیر' },
  { at: L('L6'), text: 'صبر کن، خراب نشده' },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ───────── L1–L3 · the browser with the café site ───────── */

/** The browser at full size (L1). In L2 it moves right and shrinks to `BR_SIDE`. */
const BR = { cx: 540, cy: 470, w: 760, h: 540, bar: 84 };
const BR_SIDE = { x: 790, y: 470, s: 0.65 };
const MOVE = L('L2');

const OLD = 'cafe-sahar.workers.dev';
const NEW = 'cafe-sahar.ir';
const HTTPS = 'https://';
const ERASE = W.time; // one character per frame
const TYPE = ERASE + OLD.length + 2; // two frames per character
const TYPE_END = TYPE + NEW.length * 2;
const LOCK_AT = W.lock + 2;
const HTTPS_AT = W.auto - 9; // one character per frame, complete on «خودکار»
const ADDR_FONT = 40; // 26 px on screen when the browser is at 0.65

/** The padlock of the address bar (the kit's lock, 34 × 42): opens grey, closes and turns mint at `at`. */
function Padlock({ f, at }: { f: number; at: number }) {
  const locked = prog(f, at, 8);
  const pulse = interpolate(f - at, [0, 5, 12], [1, 1.35, 1], clamp);
  return (
    <svg width={34} height={42} viewBox="0 0 28 34" style={{ flex: 'none', transform: `scale(${pulse})` }}>
      <path d={`M7 ${16 - 6 * (1 - locked)} v-5 a7 7 0 0 1 14 0 v5`} fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
      <rect x="2" y="14" width="24" height="18" rx="5" fill={locked > 0.5 ? C.mint : C.line} stroke={C.ink} strokeWidth="3.5" />
    </svg>
  );
}

/**
 * The address bar, drawn over the browser's title bar (the kit's address bar holds one string at one size; here the
 * old address is underlined, erased and retyped, and «https://» is typed in front of it later).
 */
function AddressBar({ f, left, top, w }: { f: number; left: number; top: number; w: number }) {
  let text: string;
  let mark = 0; // how much of «.workers.dev» is underlined
  if (f < ERASE) {
    text = OLD;
    mark = prog(f, W.test, 10);
  } else if (f < TYPE) {
    text = OLD.slice(0, Math.max(0, OLD.length - (f - ERASE)));
  } else {
    text = NEW.slice(0, Math.max(0, Math.min(NEW.length, Math.floor((f - TYPE) / 2))));
  }
  const prefix = HTTPS.slice(0, Math.max(0, Math.min(HTTPS.length, f - HTTPS_AT)));
  const caret = f >= ERASE - 8 && f < TYPE_END + 14 && Math.floor(f / 12) % 2 === 0;
  const cut = 10; // «cafe-sahar» | «.workers.dev»
  const txt: CSSProperties = { fontFamily: MONO, fontWeight: 700, fontSize: ADDR_FONT, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1 };
  return (
    <div dir="ltr" style={{ position: 'absolute', left, top, width: w, height: 60, borderRadius: 30, background: C.card, border: `3px solid ${C.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', overflow: 'hidden' }}>
      <Padlock f={f} at={LOCK_AT} />
      <span style={txt}>
        {prefix}
        {text.slice(0, cut)}
        {text.length > cut && (
          <span style={{ position: 'relative', display: 'inline-block' }}>
            {text.slice(cut)}
            <span style={{ position: 'absolute', left: 0, right: 0, top: '100%', marginTop: 2, height: 5, borderRadius: 3, background: C.coral, transformOrigin: 'left center', transform: `scaleX(${mark})` }} />
          </span>
        )}
      </span>
      {caret && <span style={{ width: 4, height: 40, background: C.ink, flex: 'none', marginLeft: -8 }} />}
    </div>
  );
}

/** The café site inside the browser: coffee header and the three parts (first on the right). */
function CafePage() {
  return (
    <>
      <div dir="rtl" style={{ height: 96, background: C.coffee, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '6px 40px 0', fontFamily: DISPLAY, fontSize: 52, color: C.card }}>
        کافه سحر
      </div>
      <div dir="rtl" style={{ display: 'flex', justifyContent: 'center', gap: 22, paddingTop: 30 }}>
        {(['menu', 'hours', 'book'] as const).map((k) => (
          <Part key={k} kind={k} w={216} h={280} vertical />
        ))}
      </div>
    </>
  );
}

const STEPS = [
  { label: 'اضافه به Cloudflare', cy: 360, at: MOVE + 14, done: W.add },
  { label: 'تغییرِ Nameserver', cy: 470, at: MOVE + 21, done: W.change },
  { label: 'وصل به سایت', cy: 580, at: MOVE + 28, done: W.connect },
];
const SCENE1_OUT = L('L4');

function DomainScene({ f }: { f: number }) {
  if (f >= SCENE1_OUT + 14) return null;
  const k = prog(f, MOVE, 16, INOUT);
  const x = lerp(BR.cx, BR_SIDE.x, k);
  const y = lerp(BR.cy, BR_SIDE.y, k);
  const s = lerp(1, BR_SIDE.s, k);
  const left = BR.cx - BR.w / 2;
  const top = BR.cy - BR.h / 2;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fade(f, SCENE1_OUT, SCENE1_OUT + 14) }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, 0, 16, 24) }}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: `${BR.cx}px ${BR.cy}px`, transform: `translate(${x - BR.cx}px, ${y - BR.cy}px) scale(${s})` }}>
          <Window f={f} cx={BR.cx} cy={BR.cy} w={BR.w} h={BR.h} bar={BR.bar}>
            <CafePage />
          </Window>
          {/* window border 5 + bar 84: the address sits in the bar, right of the three dots */}
          <AddressBar f={f} left={left + 112} top={top + 5 + BR.bar / 2 - 30} w={BR.w - 112 - 24} />
        </div>
      </div>
      {STEPS.map((st) => (
        <StepRow key={st.label} f={f} cx={280} cy={st.cy} w={450} h={80} size={36} label={st.label} at={st.at} doneAt={st.done} />
      ))}
    </div>
  );
}

/* ───────── L4–L5 · the mailbox, the MX wall and the copy of the settings ───────── */

const MAIL_IN = SCENE1_OUT + 12;
/** Envelope lane (the mailbox slot) and the wall. */
const LANE = 560;
const SLOT_X = 470;
const WALL_X = 790;
const WALL_IN = W.settings;
const MX_AT = W.behind;
const START_X = 1170;
/** L5. */
const SHEET_IN = L('L5') + 2;
const CAM_IN = W.from;
const FLASH = W.current + 4;
const COPY = W.copy;
const COPY_PILL = COPY + 13;
const WALL_OUT = COPY + 5;
const SCENE2_OUT = L('L6') + 9;

/** Front view of a mailbox on a post: arched sky body, ink slot, butter flag on the left (0 down, 1 up). 300 × 330. */
function Mailbox({ flag, bump }: { flag: number; bump: number }) {
  const body = 'M20 220 V120 a100 100 0 0 1 200 0 V220 Z';
  return (
    <svg width={300} height={330} viewBox="-50 0 300 330" style={{ overflow: 'visible', transform: `scale(${bump})`, transformOrigin: '170px 130px' }}>
      <rect x="103" y="214" width="34" height="110" fill={C.coffee} stroke={C.ink} strokeWidth="5" />
      <path d={body} transform="translate(8 8)" fill={C.ink} />
      <path d={body} fill={C.sky} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      <rect x="58" y="120" width="124" height="22" rx="11" fill={C.ink} />
      <path d="M50 178 H190" stroke={C.ink} strokeWidth="4" strokeLinecap="round" opacity="0.35" />
      <g transform={`rotate(${-90 * (1 - flag)} 14 170)`}>
        <rect x="8" y="86" width="12" height="88" rx="6" fill={C.ink2} stroke={C.ink} strokeWidth="3" />
        <path d="M14 88 H-34 V120 H14 Z" fill={C.butter} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** An envelope, 110 × 74, centred on (x, y). */
function Envelope({ x, y, rot = 0, s = 1, opacity = 1 }: { x: number; y: number; rot?: number; s?: number; opacity?: number }) {
  return (
    <Box cx={x} cy={y} w={118} h={82} style={{ opacity, transform: `rotate(${rot}deg) scale(${s})` }}>
      <svg width={118} height={82} viewBox="0 0 118 82">
        <rect x="6" y="6" width="108" height="72" rx="8" fill={C.ink} />
        <rect x="2" y="2" width="108" height="72" rx="8" fill={C.card} stroke={C.ink} strokeWidth="4" />
        <path d="M6 8 L56 44 L106 8" fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </Box>
  );
}

/** One envelope's flight: launched at `at`, it either goes into the slot or hits the wall and falls. */
function Flight({ f, at, blocked, dur = 18 }: { f: number; at: number; blocked: boolean; dur?: number }) {
  if (f < at) return null;
  const go = prog(f, at, dur, INOUT);
  if (!blocked) {
    const end = at + dur;
    const x = lerp(START_X, SLOT_X + 50, go);
    const inSlot = prog(f, end - 2, 8);
    if (inSlot >= 1) return null;
    return <Envelope x={x - 30 * inSlot} y={LANE} s={1 - 0.1 * inSlot} opacity={1 - inSlot} />;
  }
  const hit = at + dur;
  const stop = WALL_X + 17 + 62;
  const x = lerp(START_X, stop, go) + interpolate(f - hit, [0, 4, 8], [0, 16, 12], clamp);
  const fall = prog(f, hit + 4, 22, INOUT);
  if (fall >= 1) return null;
  return <Envelope x={x + 20 * fall} y={LANE + 230 * fall} rot={38 * fall} opacity={1 - fade(f, hit + 16, hit + 26, 0, 1)} />;
}

/** L4 flights: the first arrives on «ایمیل», the next two hit the wall on «ایمیل‌هات … نمی‌رسه». */
const F1 = W.email;
const F2 = W.emails - 2;
const F3 = W.never - 6;
const HIT2 = F2 + 18;
const HIT3 = F3 + 18;
const ARRIVE1 = F1 + 22;
/** L5 flights: three new envelopes, all arrive. */
const L5F = [COPY + 13, COPY + 19, COPY + 25];
const L5_DUR = 16;

/** The settings sheet: three rows `MX`, `TXT`, `A` with value bars. 250 × 190. */
function Sheet({ bg = C.card }: { bg?: string }) {
  return (
    <div style={{ width: 250, height: 190, ...sticker(bg, 18, 5), boxSizing: 'border-box', padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {['MX', 'TXT', 'A'].map((r, i) => (
        <div key={r} dir="ltr" style={{ display: 'flex', alignItems: 'center', gap: 16, height: 40 }}>
          <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.ink, width: 66 }}>{r}</span>
          <div style={{ height: 10, borderRadius: 5, background: C.ink2, opacity: 0.45, width: [110, 84, 98][i] }} />
        </div>
      ))}
    </div>
  );
}

/** Camera frame: four ink corners around the sheet, with a flash at `FLASH`. */
function Camera({ f, cx, cy }: { f: number; cx: number; cy: number }) {
  if (f < CAM_IN || f > FLASH + 26) return null;
  const inP = prog(f, CAM_IN, 10);
  const out = fade(f, FLASH + 14, FLASH + 26);
  const w = 290;
  const h = 232;
  const arm = 46;
  const corner = (sx: number, sy: number) => `M${sx * (w / 2)} ${sy * (h / 2 - arm)} V${sy * (h / 2)} H${sx * (w / 2 - arm)}`;
  return (
    <>
      <svg width={w + 20} height={h + 20} viewBox={`${-w / 2 - 10} ${-h / 2 - 10} ${w + 20} ${h + 20}`} style={{ position: 'absolute', left: cx - w / 2 - 10, top: cy - h / 2 - 10, opacity: inP * out, transform: `scale(${1.12 - 0.12 * inP})` }}>
        {[
          [1, 1],
          [1, -1],
          [-1, 1],
          [-1, -1],
        ].map(([sx, sy]) => (
          <path key={`${sx}${sy}`} d={corner(sx, sy)} fill="none" stroke={C.ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
      <Box cx={cx} cy={cy} w={262} h={202} style={{ borderRadius: 18, background: C.card, opacity: interpolate(f - FLASH, [0, 2, 12], [0, 0.95, 0], clamp) }} />
    </>
  );
}

function MailScene({ f }: { f: number }) {
  if (f < MAIL_IN || f >= SCENE2_OUT + 14) return null;
  const out = fade(f, SCENE2_OUT, SCENE2_OUT + 14);
  const arrivals = [ARRIVE1, ...L5F.map((a) => a + L5_DUR)];
  const bump = arrivals.reduce((b, a) => b * (f >= a ? press(f, a) : 1), 1);
  const wallOut = fade(f, WALL_OUT, WALL_OUT + 12);
  const sheet = { cx: 835, cy: 235 };
  const copyGo = prog(f, COPY, 16, INOUT);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      {/* mailbox and its address */}
      <div style={{ position: 'absolute', inset: 0, ...enter(f, MAIL_IN, 16, 24) }}>
        <div style={{ position: 'absolute', left: SLOT_X - 170, top: LANE - 130 }}>
          <Mailbox flag={prog(f, ARRIVE1, 10, INOUT)} bump={bump} />
        </div>
        <Pill f={f} cx={SLOT_X} cy={800} text="info@cafe-sahar.ir" mono size={30} bg={C.card} />
      </div>

      {/* the dotted wall and «MX جا مونده» */}
      {f >= WALL_IN && wallOut > 0 && (
        <div style={{ position: 'absolute', inset: 0, opacity: wallOut }}>
          <div style={{ position: 'absolute', inset: 0, ...enter(f, WALL_IN, 14, 24) }}>
            <svg width={44} height={250} viewBox="0 0 44 250" style={{ position: 'absolute', left: WALL_X - 22, top: LANE - 125 }}>
              <rect x="5" y="5" width="34" height="240" rx="14" fill={C.coralSoft} stroke={C.coral} strokeWidth="7" strokeDasharray="2 14" strokeLinecap="round" />
            </svg>
          </div>
          <Pill f={f} cx={WALL_X} cy={LANE - 168} at={MX_AT} text="MX جا مونده" bg={C.coral} size={38} />
        </div>
      )}

      {/* envelopes */}
      <Flight f={f} at={F1} blocked={false} dur={22} />
      <Flight f={f} at={F2} blocked />
      <Flight f={f} at={F3} blocked />
      {L5F.map((a) => (
        <Flight key={a} f={f} at={a} blocked={false} dur={L5_DUR} />
      ))}

      {/* L5: the sheet, the camera, the copy */}
      {f >= SHEET_IN && (
        <>
          {f >= COPY && (
            <div style={{ position: 'absolute', left: lerp(sheet.cx, 560, copyGo) - 125, top: sheet.cy - 95 }}>
              <Sheet bg={C.mintSoft} />
            </div>
          )}
          <div style={{ position: 'absolute', left: sheet.cx - 125, top: sheet.cy - 95, ...enter(f, SHEET_IN, 16, 24) }}>
            <Sheet />
          </div>
          <Camera f={f} cx={sheet.cx} cy={sheet.cy} />
          <Pill f={f} cx={420} cy={350} at={COPY_PILL} text="نسخه" bg={C.mint} size={36} />
        </>
      )}
    </div>
  );
}

/* ───────── L6 · two phones and the clock ───────── */

const PH_R = { cx: 790, cy: 460 };
const PH_L = { cx: 310, cy: 460 };
const PH = { w: 300, h: 480 };
const PHONE_R = SCENE2_OUT + 12;
const PHONE_L = PHONE_R + 8;
const OLD_PILL = W.old + 3;
const CLOCK_IN = W.broken - 14;
const SPIN = [W.broken + 4, W.wait + 2];
const SWITCH = W.wait + 6;

/** A phone screen with the café site at `cafe-sahar.ir`: the new one (colours) or the old one (greys). 252 × 400. */
function SiteScreen({ fresh }: { fresh: boolean }) {
  const blocks = fresh
    ? [
        { t: 'منو', bg: C.butterSoft },
        { t: 'ساعت کاری', bg: C.skySoft },
        { t: 'رزرو میز', bg: C.mintSoft },
      ]
    : [
        { t: '', bg: C.paper2 },
        { t: '', bg: C.paper2 },
      ];
  return (
    <div style={{ position: 'absolute', inset: 0, background: fresh ? C.paper : C.paper2 }}>
      <div dir="ltr" style={{ height: 50, ...center, borderBottom: `3px solid ${C.ink}`, background: C.card, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.ink }}>
        cafe-sahar.ir
      </div>
      <div dir="rtl" style={{ height: 70, display: 'flex', alignItems: 'center', padding: '6px 22px 0', background: fresh ? C.coffee : C.line, borderBottom: `3px solid ${C.ink}`, fontFamily: DISPLAY, fontSize: 36, color: fresh ? C.card : C.ink2 }}>
        کافه سحر
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '18px 18px 0' }}>
        {blocks.map((b, i) => (
          <div key={i} dir="rtl" style={{ height: fresh ? 70 : 112, borderRadius: 14, border: `3px solid ${fresh ? C.ink : C.ink2}`, background: b.bg, display: 'flex', alignItems: 'center', padding: '4px 18px 0', fontFamily: DISPLAY, fontSize: 30, color: C.ink, flexDirection: 'column', justifyContent: fresh ? 'center' : 'space-evenly', boxSizing: 'border-box' }}>
            {fresh ? (
              b.t
            ) : (
              <>
                <div style={{ width: 160, height: 10, borderRadius: 5, background: C.ink2, opacity: 0.45 }} />
                <div style={{ width: 120, height: 10, borderRadius: 5, background: C.ink2, opacity: 0.45 }} />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** A clock face whose long hand turns `turns` times. 150 × 150 (sticker shadow). */
function SpinClock({ turns }: { turns: number }) {
  return (
    <svg width={158} height={158} viewBox="0 0 158 158">
      <circle cx="79" cy="79" r="68" fill={C.ink} />
      <circle cx="71" cy="71" r="68" fill={C.card} stroke={C.ink} strokeWidth="5" />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M71 12 V22" stroke={C.ink} strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 71 71)`} />
      ))}
      <path d="M71 71 L96 85" stroke={C.ink} strokeWidth="7" strokeLinecap="round" transform={`rotate(${turns * 30} 71 71)`} />
      <path d="M71 71 V24" stroke={C.coral} strokeWidth="6" strokeLinecap="round" transform={`rotate(${turns * 360} 71 71)`} />
      <circle cx="71" cy="71" r="7" fill={C.ink} />
    </svg>
  );
}

function PhoneScene({ f }: { f: number }) {
  if (f < PHONE_R) return null;
  const sw = prog(f, SWITCH, 12);
  const turns = 3 * prog(f, SPIN[0], SPIN[1] - SPIN[0], INOUT);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, PHONE_R, 16, 24) }}>
        <Phone cx={PH_R.cx} cy={PH_R.cy} w={PH.w} h={PH.h} screen={<SiteScreen fresh />} />
        <Pill f={f} cx={PH_R.cx} cy={PH_R.cy - PH.h / 2 - 42} at={PHONE_R + 8} text="سایتِ جدید" bg={C.mint} size={36} />
      </div>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, PHONE_L, 16, 24) }}>
        <Phone
          cx={PH_L.cx}
          cy={PH_L.cy}
          w={PH.w}
          h={PH.h}
          screen={
            <>
              <SiteScreen fresh={false} />
              <div style={{ position: 'absolute', inset: 0, opacity: sw }}>
                <SiteScreen fresh />
              </div>
            </>
          }
        />
        {sw < 1 && (
          <div style={{ opacity: 1 - sw }}>
            <Pill f={f} cx={PH_L.cx} cy={PH_L.cy - PH.h / 2 - 42} at={OLD_PILL} text="سایتِ قدیمی" bg={C.line} size={36} />
          </div>
        )}
        <Pill f={f} cx={PH_L.cx} cy={PH_L.cy - PH.h / 2 - 42} at={SWITCH} text="سایتِ جدید" bg={C.mint} size={36} />
      </div>
      {f >= CLOCK_IN && (
        <Box cx={550} cy={PH_R.cy} w={158} h={158} style={{ opacity: prog(f, CLOCK_IN, 10), transform: `scale(${interpolate(f - CLOCK_IN, [0, 6, 12], [0.9, 1.08, 1], clamp)})` }}>
          <SpinClock turns={turns} />
        </Box>
      )}
    </>
  );
}

/* ───────── the body ───────── */

const BIT_IN = W.add - 18;

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= SWITCH;
  const mood: BitMood = cheer ? 'cheer' : f >= L('L4') && f < L('L5') ? 'think' : 'happy';
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <DomainScene f={f} />
      <MailScene f={f} />
      <PhoneScene f={f} />

      {showBit && f >= BIT_IN && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, BIT_IN, 14, 30) }}>
          <Bit size={150} mood={mood} hopAt={cheer ? SWITCH : undefined} seed={17} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip17-fa.wav')} />

      {/* effects (scenario: typing · check ×3 · lock · pop, error ×2 · click, check ×3 · whoosh, success) */}
      <Sfx at={TYPE} name="typing" volume={0.4} dur={NEW.length * 2 + 4} />
      {STEPS.map((st) => (
        <Sfx key={st.label} at={st.done} name="check" volume={0.4} />
      ))}
      <Sfx at={LOCK_AT} name="lock" volume={0.45} />
      <Sfx at={ARRIVE1} name="pop" volume={0.45} />
      <Sfx at={HIT2} name="error" volume={0.4} />
      <Sfx at={HIT3} name="error" volume={0.4} />
      <Sfx at={FLASH} name="click" volume={0.45} />
      {L5F.map((a) => (
        <Sfx key={a} at={a + L5_DUR} name="check" volume={0.4} />
      ))}
      <Sfx at={PHONE_R} name="whoosh" volume={0.35} />
      <Sfx at={SWITCH} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP17_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip17({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={17}
      label="دامنه‌ی خودت"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['کافه روی دامنه‌ی خودش', 'ایمیل‌ها سالم می‌مونن']}
      outroVoice="vo/clip17-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
