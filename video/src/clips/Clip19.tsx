import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit, type BitMood } from '../Bit';
import timing from './timing/clip19.json';
import {
  BODY,
  Badge,
  Bidi,
  Box,
  C,
  ChapterClip,
  DISPLAY,
  INOUT,
  MONO,
  Notif,
  Phone,
  Pill,
  Sfx,
  StepRow,
  center,
  clamp,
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
  type ClipTiming,
} from './kit';

/**
 * Chapter 19 opener: «امنیت و نگهداری». Built to docs/content-v3/clips/scenarios-11-20.md (section «کلیپ ۱۹») and timed
 * to public/vo/clip19-fa.wav. Line starts come from timing/clip19.json; word frames (W) from
 * raw-vo/words/clip19-body.json (body frame = round(seconds × 30)).
 * Four scenes: the phone at 3 a.m. and the 400 fake bookings (L1–L2), the globe with the bots and the open form (L3),
 * the three locks around the form (L4), the monthly check (L5).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  phone: 49, // L1 «گوشیت»
  row: 64, // L1 «پشتِ سرِ هم»
  shake: 91, // L1 «می‌لرزه»
  n400: 145, // L2 «چهارصد»
  all: 208, // L2 «همه»
  name: 234, // L2 «اسمِ»
  bots: 349, // L3 «رُبات‌ها»
  every: 426, // L3 «هر (فرمِ بازی)»
  shield: 554, // L4 «سپرِ»
  anti: 564, // L4 «ضدِ رُبات»
  twoStep: 620, // L4 «دومرحله‌ای»
  and: 695, // L4 «و (هیچ رمزی)»
  secret: 714, // L4 «رمزی»
  code: 731, // L4 «کُد»
  once: 764, // L5 «یه بار»
  look: 788, // L5 «یه نگاهِ»
  site: 836, // L5 «سایت»
};
const STAR = L('L4');

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ───────── caption bar ───────── */

/**
 * The kit's caption bar, but a cue may also be a ready-made node: the kit's `Bidi` splits «2FA» into «2» + «FA» and
 * shows it as «FA2», so the L4 cue isolates its Latin words by hand. Same look and timing as kit/Caption.
 */
type Cue = { at: number; text: ReactNode; size?: number };

function CaptionBar({ f, cues }: { f: number; cues: Cue[] }) {
  let i = -1;
  for (let k = 0; k < cues.length; k++) if (cues[k].at <= f) i = k;
  if (i < 0) return null;
  const cue = cues[i];
  const next = cues[i + 1];
  const p = prog(f, cue.at, 14);
  const out = next ? fade(f, next.at - 8, next.at) : 1;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center }}>
      <div
        dir="rtl"
        style={{
          ...sticker(C.card, 18),
          padding: '14px 36px 10px',
          fontFamily: DISPLAY,
          fontSize: cue.size ?? 52,
          lineHeight: 1.25,
          color: C.ink,
          whiteSpace: 'nowrap',
          opacity: p * out,
          transform: `translateY(${(1 - p) * 16}px)`,
        }}
      >
        {typeof cue.text === 'string' ? <Bidi s={cue.text} /> : cue.text}
      </div>
    </div>
  );
}

/** A Latin word inside a Persian caption, kept left-to-right in its own isolate (as kit/Bidi draws it). */
const Ltr = ({ s }: { s: string }) => (
  <bdi dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: '0.78em' }}>
    {s}
  </bdi>
);

const CUES: Cue[] = [
  { at: L('L1'), text: 'ساعت ۳ صبح' },
  { at: L('L2'), text: '۴۰۰ رزروِ جعلی' },
  { at: L('L3'), text: 'ربات‌ها همه‌جا رو می‌گردن' },
  {
    at: L('L4'),
    text: (
      <>
        سپر · <Ltr s="2FA" /> · <Ltr s="Secrets" />
      </>
    ),
  },
  { at: L('L5'), text: 'ماهی یه بار، ده دقیقه' },
];

/* ───────── L1–L2 · the phone at 3 a.m., the 400 fake bookings ───────── */

const PH = { cx: 540, cy: 480, w: 360, h: 640 };
/** Three notifications, one per buzz, spread over «گوشیت پشتِ سرِ هم می‌لرزه». */
const NOTIFS = [W.phone + 2, W.row + 7, W.shake + 1];
const PHONE_MOVE = L('L2');
const LIST_IN = PHONE_MOVE + 12;
/** The counter runs from LIST_IN + 2 and stops, coral, on «چهارصد». */
const COUNT_FROM = LIST_IN + 2;
const COUNT_AT = W.n400 + 4;
const SCROLL_FAST_END = W.all - 12;
const SCROLL_STOP = W.all + 12;
const MARK = W.name + 2;
const SCENE1_OUT = L('L3');

/** A small calendar icon for the booking notification. */
const CalIcon = () => (
  <svg width={30} height={30} viewBox="0 0 30 30">
    <rect x="3" y="6" width="24" height="21" rx="4" fill={C.card} stroke={C.ink} strokeWidth="3" />
    <path d="M3 13 H27 M10 3 V9 M20 3 V9" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** A crescent moon (night). */
const Moon = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56">
    <path d="M36 6 A22 22 0 1 0 50 38 A17 17 0 1 1 36 6 Z" fill={C.butter} stroke={C.card} strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

/** The lock screen: moon, «۰۳:۰۰», and the booking notifications (screen coordinates, 312 × 560). */
function NightScreen({ f }: { f: number }) {
  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 30, ...center }}>
        <Moon />
      </div>
      <div dir="ltr" style={{ position: 'absolute', left: 0, right: 0, top: 92, ...center, fontFamily: DISPLAY, fontSize: 104, lineHeight: 1, color: C.card, paddingTop: 10 }}>
        {fa('03:00')}
      </div>
      {NOTIFS.map((at, i) => (
        <Notif key={at} cx={156} cy={290 + i * 100} bg={C.card} dot={C.butter} icon={<CalIcon />} label="رزروِ جدید" style={f < at ? { opacity: 0 } : enter(f, at, 12, -20)} />
      ))}
    </>
  );
}

const TABLES = [2, 5, 2, 4, 1, 5, 3, 6, 2, 4, 5, 1, 3, 2, 6, 4, 5, 2, 3, 1, 4, 6, 2, 5, 3, 1];
const ROW_H = 62;
const ROW_GAP = 12;
const LIST = { cx: 300, cy: 560, w: 420, h: 440 };

/** Scroll offset of the fake-booking list: fast, then slowing to a stop. */
const scroll = (f: number) => {
  const v = 14;
  if (f < LIST_IN) return 0;
  const fast = Math.min(f, SCROLL_FAST_END) - LIST_IN;
  const slow = (v * (SCROLL_STOP - SCROLL_FAST_END)) / 2;
  return v * fast + slow * prog(f, SCROLL_FAST_END, SCROLL_STOP - SCROLL_FAST_END, Easing.out(Easing.quad));
};

/** One fake booking: «asdf · میز N» (first on the right). The name gets a coral underline at `mark`. */
function FakeRow({ table, mark }: { table: number; mark: number }) {
  return (
    <div dir="rtl" style={{ height: ROW_H, borderRadius: 14, border: `3px solid ${C.ink}`, background: C.card, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box', flex: 'none' }}>
      <span dir="ltr" style={{ position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.ink, lineHeight: 1 }}>
        asdf
        <span style={{ position: 'absolute', left: -2, right: -2, top: '100%', marginTop: 4, height: 5, borderRadius: 3, background: C.coral, transformOrigin: 'right center', transform: `scaleX(${mark})` }} />
      </span>
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: C.ink2, flex: 'none' }} />
      <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.ink }}>میز {fa(table)}</span>
    </div>
  );
}

function NightScene({ f }: { f: number }) {
  if (f >= SCENE1_OUT + 16) return null;
  const out = fade(f, SCENE1_OUT, SCENE1_OUT + 14);
  const wobble = NOTIFS.reduce((s, at) => s + shake(f, at, 1.4), 0);
  const move = prog(f, PHONE_MOVE, 16, INOUT);
  const n = Math.round(400 * prog(f, COUNT_FROM, COUNT_AT - COUNT_FROM, Easing.out(Easing.quad)));
  const red = f >= COUNT_AT;
  const mark = prog(f, MARK, 10);
  const off = scroll(f);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, 0, 16, 24) }}>
        <Phone cx={PH.cx} cy={PH.cy} w={PH.w} h={PH.h} screenBg={C.ink} screen={<NightScreen f={f} />} style={{ transform: `translateX(${wobble + 240 * move}px)` }} />
      </div>

      {f >= LIST_IN && (
        <div style={{ position: 'absolute', inset: 0, ...enter(f, LIST_IN, 16, 24) }}>
          {/* the counter */}
          <div dir="rtl" style={{ position: 'absolute', left: LIST.cx - 220, width: 440, top: 214, height: 0, ...center, gap: 22 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 150, lineHeight: 1, paddingTop: 24, color: red ? C.coral : C.ink, transform: `scale(${red ? pop(f, COUNT_AT, 12, 1.12) : 1})` }}>{fa(n)}</span>
            <span style={{ fontFamily: DISPLAY, fontSize: 56, lineHeight: 1, paddingTop: 30, color: red ? C.coral : C.ink2 }}>رزرو</span>
          </div>
          {/* the list */}
          <Box cx={LIST.cx} cy={LIST.cy} w={LIST.w} h={LIST.h} style={{ ...sticker(C.paper, 28), overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 18, right: 18, top: 18, display: 'flex', flexDirection: 'column', gap: ROW_GAP, transform: `translateY(${-off}px)` }}>
              {TABLES.map((t, i) => (
                <FakeRow key={i} table={t} mark={mark} />
              ))}
            </div>
          </Box>
        </div>
      )}
    </div>
  );
}

/* ───────── L3 · the globe, the bots, the open form ───────── */

const GLOBE_IN = SCENE1_OUT + 12;
const FORM_IN = GLOBE_IN + 8;
const GL = { cx: 770, cy: 460, r: 175 };
const DOTS_IN = W.bots;
/** One bot after another into the form, from «هر فرمِ» to «پر می‌کنن». */
const LAUNCH = [W.every + 2, W.every + 13, W.every + 24, W.every + 35, W.every + 46];
const FLY = 12;
const ARRIVE = LAUNCH.map((a) => a + FLY);
const SCENE2_OUT = L('L4');

/** The form: L3 at the left, L4 in the middle (moves after the globe has gone). */
const FORM_L3 = { x: 300, y: 470 };
const FORM_L4 = { x: 540, y: 330 };
const FORM_MOVE = SCENE2_OUT + 14;
const FORM = { w: 280, h: 360 };
const formPos = (f: number) => {
  const k = prog(f, FORM_MOVE, 18, INOUT);
  return { x: lerp(FORM_L3.x, FORM_L4.x, k), y: lerp(FORM_L3.y, FORM_L4.y, k) };
};

/** Orbits of the five bots around the globe (ellipses, tilted). */
const ORB = [
  { a: 215, b: 62, tilt: -16, w: 0.06, p0: 0.4 },
  { a: 180, b: 96, tilt: 28, w: -0.055, p0: 2.2 },
  { a: 205, b: 44, tilt: 10, w: 0.07, p0: 4.0 },
  { a: 150, b: 120, tilt: -42, w: 0.05, p0: 1.1 },
  { a: 220, b: 76, tilt: 52, w: -0.045, p0: 5.2 },
];
const orbit = (k: number, f: number) => {
  const o = ORB[k];
  const t = o.p0 + o.w * (f - DOTS_IN);
  const x = o.a * Math.cos(t);
  const y = o.b * Math.sin(t);
  const r = (o.tilt * Math.PI) / 180;
  return { x: GL.cx + x * Math.cos(r) - y * Math.sin(r), y: GL.cy + x * Math.sin(r) + y * Math.cos(r) };
};

/** A bot: a small coral dot. */
const Dot = ({ x, y, s = 1, opacity = 1 }: { x: number; y: number; s?: number; opacity?: number }) => (
  <div style={{ position: 'absolute', left: x - 13, top: y - 13, width: 26, height: 26, borderRadius: '50%', background: C.coral, border: `4px solid ${C.ink}`, boxSizing: 'border-box', opacity, transform: `scale(${s})` }} />
);

/** The globe: a circle with three lines of latitude. */
function Globe() {
  const r = GL.r;
  const lat = [-95, 0, 95];
  return (
    <svg width={2 * r + 20} height={2 * r + 20} viewBox={`${-r - 6} ${-r - 6} ${2 * r + 20} ${2 * r + 20}`} style={{ position: 'absolute', left: GL.cx - r - 6, top: GL.cy - r - 6 }}>
      <circle cx="8" cy="8" r={r} fill={C.ink} />
      <circle cx="0" cy="0" r={r} fill={C.skySoft} stroke={C.ink} strokeWidth="5" />
      {lat.map((d) => {
        const rx = Math.sqrt(r * r - d * d) - 3;
        return <ellipse key={d} cx="0" cy={d} rx={rx} ry={d === 0 ? 34 : 22} fill="none" stroke={C.ink} strokeWidth="4" opacity="0.8" />;
      })}
    </svg>
  );
}

/** A form field: a label and an input box with optional content. */
function Field({ label, value }: { label: string; value?: ReactNode }) {
  return (
    <div dir="rtl" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.ink2, lineHeight: 1.1 }}>{label}</span>
      <div dir="ltr" style={{ height: 50, borderRadius: 12, border: `3px solid ${C.ink}`, background: C.card, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 14px', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.ink }}>
        {value}
      </div>
    </div>
  );
}

/** The booking form (280 × 360): title, two fields, a «ثبت» button. `filled` shows the bot's «asdf». */
function BookingForm({ filled }: { filled: number }) {
  return (
    <div style={{ width: FORM.w, height: FORM.h, ...sticker(C.card, 28), boxSizing: 'border-box', padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div dir="rtl" style={{ fontFamily: DISPLAY, fontSize: 42, color: C.ink, lineHeight: 1.1, paddingTop: 4, textAlign: 'center' }}>
        رزرو میز
      </div>
      <Field label="اسم" value={<span style={{ opacity: filled }}>asdf</span>} />
      <Field label="تلفن" value={<span style={{ opacity: filled }}>asdf</span>} />
      <div style={{ marginTop: 4, height: 54, borderRadius: 18, border: `4px solid ${C.ink}`, background: C.butter, boxSizing: 'border-box', ...center, fontFamily: DISPLAY, fontSize: 34, color: C.ink, paddingTop: 4 }}>ثبت</div>
    </div>
  );
}

function GlobeScene({ f }: { f: number }) {
  if (f < GLOBE_IN || f >= SCENE2_OUT + 16) return null;
  const out = fade(f, SCENE2_OUT, SCENE2_OUT + 14);
  const fp = formPos(f);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, GLOBE_IN, 16, 24) }}>
        <Globe />
      </div>
      {f >= DOTS_IN &&
        ORB.map((_, k) => {
          const at = DOTS_IN + k * 3;
          if (f < at) return null;
          const launch = LAUNCH[k];
          if (f < launch) {
            const p = orbit(k, f);
            return <Dot key={k} x={p.x} y={p.y} s={pop(f, at, 10, 1.25)} opacity={prog(f, at, 6)} />;
          }
          // flight into the form's name field, then gone
          const from = orbit(k, launch);
          const to = { x: fp.x + 40, y: fp.y - 60 + k * 14 };
          const g = prog(f, launch, FLY, INOUT);
          const gone = prog(f, launch + FLY - 2, 6);
          if (gone >= 1) return null;
          return <Dot key={k} x={lerp(from.x, to.x, g)} y={lerp(from.y, to.y, g)} s={1 - 0.1 * gone} opacity={1 - gone} />;
        })}
    </div>
  );
}

/** The form and, around it, the L4 locks (form from L3, locks from L4). */
function FormScene({ f }: { f: number }) {
  if (f < FORM_IN || f >= L5_OUT + 16) return null;
  const fp = formPos(f);
  const bump = ARRIVE.reduce((b, a) => b * (f >= a ? press(f, a) : 1), 1);
  const count = ARRIVE.filter((a) => f >= a).length;
  const l3Out = fade(f, SCENE2_OUT, SCENE2_OUT + 14);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fade(f, L5_OUT, L5_OUT + 14) }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, FORM_IN, 16, 24) }}>
        <div style={{ position: 'absolute', left: fp.x - FORM.w / 2, top: fp.y - FORM.h / 2, transform: `scale(${bump})` }}>
          <BookingForm filled={f >= ARRIVE[0] ? l3Out : 0} />
        </div>
        {count > 0 && l3Out > 0 && (
          <div style={{ opacity: l3Out }}>
            <Badge f={f} cx={fp.x - FORM.w / 2 + 8} cy={fp.y - FORM.h / 2 + 8} d={68} size={38} scale={interpolate(f - ARRIVE[count - 1], [0, 4, 8], [1, 1.18, 1], clamp)}>
              {fa(count)}
            </Badge>
          </div>
        )}
      </div>
      <Locks f={f} />
    </div>
  );
}

/* ───────── L4 · three locks: the shield, 2FA, the safe ───────── */

const SH = { cx: 800, cy: 330 };
const SHIELD_AT = W.shield;
const SHIELD_LOCK = SHIELD_AT + 10;
/** Bots that hit the shield and bounce back. */
const BOUNCE = [{ at: W.anti + 2, y: 300 }, { at: W.anti + 14, y: 352 }, { at: W.anti + 26, y: 322 }];
const BOUNCE_IN = 12;
const TWOFA = { cx: 280, cy: 330 };
const TWOFA_AT = W.twoStep - 2;
const SHEET = { cx: 430, cy: 690, w: 280, h: 190 };
const SAFE = { cx: 770, cy: 690, w: 240, h: 210 };
const SHEET_IN = W.and + 1;
const SAFE_IN = W.and + 7;
const KEY_OUT = W.secret;
const KEY_GO = KEY_OUT + 9;
const KEY_IN = KEY_GO + 14;
const SAFE_LOCK = KEY_IN + 4;
const L5_OUT = L('L5');

/** The shield: mint, with a tick, sticker shadow. 150 × 180. */
const ShieldShape = () => {
  const d = 'M75 6 L140 28 V88 C140 132 112 160 75 174 C38 160 10 132 10 88 V28 Z';
  return (
    <svg width={158} height={188} viewBox="0 0 158 188">
      <path d={d} transform="translate(8 8)" fill={C.ink} />
      <path d={d} fill={C.mint} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M48 92 l18 18 l38 -42" fill="none" stroke={C.ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** A key (butter), 84 × 40. */
const Key = () => (
  <svg width={84} height={40} viewBox="0 0 84 40">
    <circle cx="20" cy="20" r="15" fill={C.butter} stroke={C.ink} strokeWidth="4" />
    <circle cx="16" cy="20" r="4.5" fill={C.ink} />
    <path d="M34 15 H78 V25 H72 V32 H64 V25 H58 V31 H50 V25 H34 Z" fill={C.butter} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
  </svg>
);

/** A small padlock (closed), for the safe's mint badge. */
const PadlockIcon = () => (
  <svg width={30} height={36} viewBox="0 0 28 34">
    <path d="M7 16 v-5 a7 7 0 0 1 14 0 v5" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
    <rect x="2" y="14" width="24" height="18" rx="5" fill={C.card} stroke={C.ink} strokeWidth="3.5" />
  </svg>
);

/** The code sheet: `const key =` and the key on the next line; after the key has gone, `env.KEY`. */
function CodeSheet({ f }: { f: number }) {
  const mono: CSSProperties = { fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.ink, lineHeight: 1, whiteSpace: 'nowrap' };
  return (
    <Box cx={SHEET.cx} cy={SHEET.cy} w={SHEET.w} h={SHEET.h} style={{ ...sticker(C.card, 18), padding: '24px 26px', display: 'flex', flexDirection: 'column', gap: 22, ...enter(f, SHEET_IN, 14, 24) }}>
      <div dir="ltr" style={mono}>
        const key =
      </div>
      <div dir="ltr" style={{ ...mono, height: 40, display: 'flex', alignItems: 'center', paddingLeft: 34 }}>
        <span style={{ opacity: prog(f, SAFE_LOCK, 10) }}>env.KEY</span>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ height: 10, width: 120, borderRadius: 5, background: C.ink2, opacity: 0.4 }} />
        <div style={{ height: 10, width: 60, borderRadius: 5, background: C.ink2, opacity: 0.4 }} />
      </div>
    </Box>
  );
}

/** The safe: «Secrets» on top, a door with a slot and a dial. Locked from `SAFE_LOCK` (dial turns, mint badge). */
function Safe({ f }: { f: number }) {
  const locked = f >= SAFE_LOCK;
  const turn = 90 * prog(f, SAFE_LOCK, 10, INOUT);
  return (
    <Box cx={SAFE.cx} cy={SAFE.cy} w={SAFE.w} h={SAFE.h} style={{ ...enter(f, SAFE_IN, 14, 24) }}>
      <div style={{ position: 'absolute', inset: 0, ...sticker(locked ? C.mintSoft : C.card, 28), overflow: 'hidden' }}>
        <div dir="ltr" style={{ height: 52, borderBottom: `4px solid ${C.ink}`, background: locked ? C.mint : C.line, ...center, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.ink }}>
          Secrets
        </div>
        {/* the door */}
        <div style={{ position: 'absolute', left: 20, right: 20, top: 70, bottom: 18, borderRadius: 14, border: `4px solid ${C.ink}`, background: C.sky }}>
          <div style={{ position: 'absolute', left: 22, top: 50, width: 64, height: 12, borderRadius: 6, background: C.ink }} />
          <div style={{ position: 'absolute', right: 22, top: 22, width: 66, height: 66, borderRadius: '50%', border: `4px solid ${C.ink}`, background: C.card, boxSizing: 'border-box', transform: `rotate(${turn}deg)` }}>
            <div style={{ position: 'absolute', left: 25, top: 4, width: 8, height: 24, borderRadius: 4, background: C.ink }} />
          </div>
        </div>
      </div>
      {locked && (
        <Badge f={f} cx={SAFE.w - 6} cy={6} d={64} bg={C.mint} at={SAFE_LOCK}>
          <PadlockIcon />
        </Badge>
      )}
    </Box>
  );
}

/** The key's way: in the code (line 2), pulled out on «رمزی», into the safe's slot by «کُد». */
function KeyFlight({ f }: { f: number }) {
  if (f < SHEET_IN) return null;
  const home = { x: SHEET.cx - SHEET.w / 2 + 26 + 34 + 42, y: SHEET.cy - SHEET.h / 2 + 24 + 28 + 22 + 20 };
  const lifted = { x: home.x + 60, y: home.y - 80 };
  const slot = { x: SAFE.cx - SAFE.w / 2 + 20 + 22 + 32, y: SAFE.cy - SAFE.h / 2 + 70 + 56 };
  const up = prog(f, KEY_OUT, 9);
  const go = prog(f, KEY_GO, KEY_IN - KEY_GO, INOUT);
  const inside = prog(f, KEY_IN, 6);
  if (inside >= 1) return null;
  const x = go > 0 ? lerp(lifted.x, slot.x, go) : lerp(home.x, lifted.x, up);
  const y = go > 0 ? lerp(lifted.y, slot.y, go) : lerp(home.y, lifted.y, up);
  return (
    <Box cx={x} cy={y} w={84} h={40} style={{ ...enter(f, SHEET_IN, 14, 24), opacity: prog(f, SHEET_IN, 14) * (1 - inside), transform: `scale(${1 - 0.15 * inside}) rotate(${-14 * up * (1 - go)}deg)` }}>
      <Key />
    </Box>
  );
}

function Locks({ f }: { f: number }) {
  if (f < SHIELD_AT) return null;
  return (
    <>
      {/* 1 · the shield, with «Turnstile» */}
      <Box cx={SH.cx} cy={SH.cy} w={158} h={188} style={enter(f, SHIELD_AT, 14, -40)}>
        <ShieldShape />
      </Box>
      <Pill f={f} cx={SH.cx} cy={SH.cy + 140} at={SHIELD_AT + 8} text="Turnstile" mono size={30} bg={C.card} />
      {BOUNCE.map((b) => {
        if (f < b.at) return null;
        const hitX = SH.cx + 75 + 16;
        const x = interpolate(f - b.at, [0, BOUNCE_IN, BOUNCE_IN + 14], [1110, hitX, hitX + 150], { ...clamp, easing: Easing.out(Easing.quad) });
        const o = fade(f, b.at + BOUNCE_IN + 4, b.at + BOUNCE_IN + 14);
        if (o <= 0) return null;
        return <Dot key={b.at} x={x} y={b.y} opacity={o} />;
      })}

      {/* 2 · 2FA */}
      <Badge f={f} cx={TWOFA.cx} cy={TWOFA.cy} d={160} bg={C.mint} color={C.ink} size={54} at={TWOFA_AT}>
        <span dir="ltr">2FA</span>
      </Badge>
      <Pill f={f} cx={TWOFA.cx} cy={TWOFA.cy + 140} at={TWOFA_AT + 8} text="همه‌ی حساب‌ها" size={32} bg={C.card} />

      {/* 3 · the key out of the code, into the safe */}
      {f >= SHEET_IN && (
        <>
          <CodeSheet f={f} />
          <Safe f={f} />
          <KeyFlight f={f} />
        </>
      )}
    </>
  );
}

/* ───────── L5 · once a month, ten minutes ───────── */

const CAL_IN = L5_OUT + 8;
const CIRCLE_AT = W.once + 2;
const CAL = { cx: 780, cy: 450, w: 300, h: 340 };
const CHECKS = [
  { label: 'به‌روزرسانی', at: W.look - 2 },
  { label: 'لاگ‌ها', at: W.look + 4 },
  { label: 'پشتیبان', at: W.look + 10 },
  { label: 'هزینه', at: W.look + 16 },
];
const DONE = [W.look + 12, W.look + 22, W.look + 32, W.look + 42];
const SUCCESS = W.site + 2;

/** A calendar page: coral top with two rings, a 7 × 5 grid of days, one of them circled at `CIRCLE_AT`. */
function Calendar({ f }: { f: number }) {
  const cols = 7;
  const rows = 5;
  const cell = 30;
  const gap = 8;
  const gridW = cols * cell + (cols - 1) * gap;
  const pick = { r: 1, c: 2 }; // counted from the right (Persian week)
  const draw = prog(f, CIRCLE_AT, 12);
  const cx0 = (CAL.w - gridW) / 2;
  const top = 108;
  const px = CAL.w - cx0 - pick.c * (cell + gap) - cell / 2;
  const py = top + pick.r * (cell + gap) + cell / 2;
  return (
    <Box cx={CAL.cx} cy={CAL.cy} w={CAL.w} h={CAL.h} style={{ ...sticker(C.card, 28), ...enter(f, CAL_IN, 16, 24) }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 74, background: C.coral, borderBottom: `5px solid ${C.ink}`, borderRadius: '23px 23px 0 0' }} />
      {[CAL.w * 0.3, CAL.w * 0.7].map((x) => (
        <div key={x} style={{ position: 'absolute', left: x - 9, top: -22, width: 18, height: 46, borderRadius: 9, background: C.card, border: `4px solid ${C.ink}`, boxSizing: 'border-box' }} />
      ))}
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = CAL.w - cx0 - c * (cell + gap) - cell;
        const y = top + r * (cell + gap);
        const isPick = r === pick.r && c === pick.c;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: cell, height: cell, borderRadius: 8, background: isPick && draw > 0.5 ? C.butter : C.paper2, border: `3px solid ${isPick ? C.ink : C.line}`, boxSizing: 'border-box' }} />;
      })}
      <svg width={90} height={76} viewBox="0 0 90 76" style={{ position: 'absolute', left: px - 45, top: py - 38, overflow: 'visible' }}>
        <ellipse cx="45" cy="38" rx="38" ry="31" fill="none" stroke={C.coral} strokeWidth="7" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - draw)} transform="rotate(-80 45 38)" />
      </svg>
    </Box>
  );
}

function MonthScene({ f }: { f: number }) {
  if (f < CAL_IN) return null;
  return (
    <>
      <Calendar f={f} />
      {CHECKS.map((c, i) => (
        <StepRow key={c.label} f={f} cx={300} cy={300 + i * 100} w={400} h={78} size={40} label={c.label} at={c.at} doneAt={DONE[i]} />
      ))}
    </>
  );
}

/* ───────── the body ───────── */

const BIT_IN = FORM_MOVE + 20;

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= SUCCESS;
  const mood: BitMood = cheer ? 'cheer' : 'happy';
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      {/* L1–L2 at night: the background one shade darker, back to paper with the L3 scene change */}
      <AbsoluteFill style={{ background: C.paper2, opacity: fade(f, SCENE1_OUT, SCENE1_OUT + 14) }} />
      <NightScene f={f} />
      <GlobeScene f={f} />
      <FormScene f={f} />
      <MonthScene f={f} />

      {showBit && f >= BIT_IN && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, BIT_IN, 14, 30) }}>
          <Bit size={150} mood={mood} hopAt={cheer ? SUCCESS : undefined} seed={19} />
        </div>
      )}

      <CaptionBar f={f} cues={CUES} />

      {/* voice */}
      <Audio src={staticFile('vo/clip19-fa.wav')} />

      {/* effects (scenario: buzz ×3 · typing, error · click ×5 · lock ×3 · check ×4, success) */}
      {NOTIFS.map((at) => (
        <Sfx key={at} at={at} name="buzz" volume={0.4} />
      ))}
      <Sfx at={LIST_IN} name="typing" volume={0.35} dur={SCROLL_FAST_END - LIST_IN} />
      <Sfx at={COUNT_AT} name="error" volume={0.4} />
      {ARRIVE.map((a) => (
        <Sfx key={a} at={a} name="click" volume={0.4} />
      ))}
      <Sfx at={SHIELD_LOCK} name="lock" volume={0.45} />
      <Sfx at={TWOFA_AT} name="lock" volume={0.45} />
      <Sfx at={SAFE_LOCK} name="lock" volume={0.45} />
      {DONE.map((d) => (
        <Sfx key={d} at={d} name="check" volume={0.4} />
      ))}
      <Sfx at={SUCCESS} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP19_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip19({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={19}
      label="امنیت و نگهداری"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['قفل‌های اصلی', 'برنامه‌ی نگهداری']}
      outroVoice="vo/clip19-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
