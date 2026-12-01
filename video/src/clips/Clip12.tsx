import type { CSSProperties } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip12.json';
import {
  BODY,
  Box,
  C,
  Caption,
  ChapterClip,
  ChatWindow,
  DISPLAY,
  Handset,
  INOUT,
  MONO,
  Phone,
  Pill,
  RequestBubble,
  Sfx,
  StepRow,
  center,
  clamp,
  clipFrames,
  enter,
  fade,
  lineStart,
  prog,
  sticker,
  typed,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 12 opener: «Prompt و Skill». Built to docs/content-v3/clips/scenarios-11-20.md (section «کلیپ ۱۲») and
 * timed to public/vo/clip12-fa.wav. Line starts come from timing/clip12.json; word frames (W) from
 * raw-vo/words/clip12-body.json (body frame = round(seconds × 30)).
 * One chat window runs through the whole body: narrow on the right next to the phone (L1–L2), centred and full size
 * with the four parts of a good request (L3–L4), small on the right again while the repeated explanation becomes a
 * Skill folder on the left (L5).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Word frames inside lines (body frames, from the word timestamps). */
const W = {
  page: 22, // L1 «صفحه‌ی تماس»: the request starts typing just before
  font: 104, // L2 «فونت»
  color: 150, // L2 «رنگِ دکمه‌ها» (148)
  map: 214, // L2 «نقشه»
  number: 273, // L2 «فقط شماره» (266 / 275): the ring
  phoneWord: 292, // L2 «تلفن»: the «فقط این» pill
  where: 407, // L3 «الان کجاییم»
  what: 443, // L3 «چی باید عوض شه»
  dont: 484, // L3 «به چی دست نزنه»
  done: 532, // L3 «و کِی تمومه» («و» 532, «کِی» 543)
  plan: 635, // L4 «اول برنامه‌ت رو بگو»
  explain: 696, // L5 «توضیح»
  every: 718, // L5 «هر بار»
  repeat: 734, // L5 «تکرار»
  once: 764, // L5 «یه بار»
  write: 790, // L5 «بنویسش»
  give: 809, // L5 «بده دستش»
};
const STAR = L('L3');

/** L3: the phone goes back to its first state, dims, then leaves; the window comes to the centre. */
const REVERT = L('L3');
const DIM = REVERT + 12;
const PHONE_OUT = REVERT + 34;
const MOVE_C = PHONE_OUT + 6;
const BIT_IN = MOVE_C + 26;
/** L5: the window shrinks to the right. */
const MOVE_R = L('L5');
/** L5: the three bubbles merge into the folder, which goes to Bit. */
const MERGE = W.once + 2;
const FOLDER_IN = W.write - 4;
const TO_BIT = W.give;
const ARRIVE = TO_BIT + 20;

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L('L1') + 2, text: '«درستش کن»' },
  { at: L('L2'), text: 'فقط شماره غلط بود' },
  { at: L('L3'), text: 'زمینه · هدف · محدودیت · پایان', size: 46 },
  { at: L('L4'), text: 'اول برنامه، بعد کد' },
  { at: L('L5'), text: 'Skill: یه بار بنویس' },
];

/* ───────── L1–L2 · the phone with the contact page (left) ───────── */

const PH = { cx: 250, cy: 480, w: 300, h: 560 };
/** Screen: (w − 48) × (h − 80), top-left corner in frame coordinates. */
const SCR = { w: PH.w - 48, h: PH.h - 80, x: PH.cx - (PH.w - 48) / 2, y: PH.cy - (PH.h - 80) / 2 };
const NUM_Y = 292; // number row, screen coordinates

/** The little map on the contact page: two streets and a coral pin. 210 × 130. */
const MiniMap = () => (
  <svg width={210} height={130} viewBox="0 0 210 130">
    <rect x="2" y="2" width="206" height="126" rx="14" fill={C.mintSoft} stroke={C.ink} strokeWidth="3" />
    <path d="M2 84 L208 52 M70 2 L118 128" stroke={C.ink} strokeWidth="18" strokeLinecap="butt" />
    <path d="M2 84 L208 52 M70 2 L118 128" stroke={C.card} strokeWidth="12" strokeLinecap="butt" />
    <rect x="2" y="2" width="206" height="126" rx="14" fill="none" stroke={C.ink} strokeWidth="3" />
    <path d="M150 92 c-14 -16 -20 -26 -20 -36 a20 20 0 0 1 40 0 c0 10 -6 20 -20 36 z" fill={C.coral} stroke={C.ink} strokeWidth="3.5" strokeLinejoin="round" />
    <circle cx="150" cy="56" r="7" fill={C.card} stroke={C.ink} strokeWidth="3" />
  </svg>
);

/** The contact page drawn inside the phone screen. The three L2 changes go back at `REVERT`. */
function ContactScreen({ f }: { f: number }) {
  const back = prog(f, REVERT, 10);
  const font = prog(f, W.font, 8) * (1 - back);
  const color = prog(f, W.color, 8) * (1 - back);
  const mapGone = prog(f, W.map, 12) * (1 - back);
  const ring = prog(f, W.number, 12) * (1 - back);
  const wrong = f >= W.number + 6 && back < 0.5;
  const title: CSSProperties = { position: 'absolute', left: 0, right: 0, top: 56, height: 0, ...center, color: C.ink, whiteSpace: 'nowrap' };
  const digits = ['۸', '۸', '۱', '۲', ' ', '۳', '۴', '۵', '۷'];
  return (
    <>
      {/* title: Lalezar → Mono */}
      <div dir="rtl" style={{ ...title, fontFamily: DISPLAY, fontSize: 56, opacity: 1 - font }}>
        تماس
      </div>
      <div dir="rtl" style={{ ...title, fontFamily: MONO, fontWeight: 400, fontSize: 44, opacity: font }}>
        تماس
      </div>
      {/* the map */}
      <div style={{ position: 'absolute', left: 21, top: 104, opacity: 1 - mapGone }}>
        <MiniMap />
      </div>
      {/* the phone number (one digit wrong) */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: NUM_Y, height: 0, ...center, gap: 10 }}>
        <span dir="ltr" style={{ fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.ink, whiteSpace: 'nowrap', paddingTop: 4 }}>
          {digits.map((d, i) => (
            <span key={i} style={{ color: wrong && i === 8 ? C.coral : C.ink }}>
              {d}
            </span>
          ))}
        </span>
        <Handset size={30} />
      </div>
      {/* the ring around the number */}
      <svg width={SCR.w} height={100} viewBox={`0 0 ${SCR.w} 100`} style={{ position: 'absolute', left: 0, top: NUM_Y - 50 }}>
        <ellipse cx={SCR.w / 2} cy="50" rx="116" ry="40" fill="none" stroke={C.coral} strokeWidth="6" pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - ring)} />
      </svg>
      {/* the button: coral → sky */}
      <Box cx={SCR.w / 2} cy={404} w={200} h={68} style={{ ...sticker(C.coral, 18, 4, false), ...center }} />
      <Box cx={SCR.w / 2} cy={404} w={200} h={68} style={{ ...sticker(C.sky, 18, 4, false), opacity: color }} />
      <Box cx={SCR.w / 2} cy={404} w={200} h={68} style={{ ...center, fontFamily: DISPLAY, fontSize: 34, color: C.ink, paddingTop: 4 }}>
        <span dir="rtl">تماس بگیر</span>
      </Box>
    </>
  );
}

function PhoneScene({ f }: { f: number }) {
  if (f >= PHONE_OUT + 14) return null;
  const dim = 1 - 0.65 * prog(f, DIM, 12);
  const out = fade(f, PHONE_OUT, PHONE_OUT + 14);
  const back = prog(f, REVERT, 10);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: dim * out }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, 0, 16, 24) }}>
        <Phone cx={PH.cx} cy={PH.cy} w={PH.w} h={PH.h} screen={<ContactScreen f={f} />} />
      </div>
      {f >= W.phoneWord && (
        <div style={{ opacity: 1 - back }}>
          <Pill f={f} cx={PH.cx + 190} cy={SCR.y + NUM_Y} at={W.phoneWord} text="فقط این" bg={C.coralSoft} size={32} />
        </div>
      )}
    </div>
  );
}

/* ───────── the chat window (one object through the body) ───────── */

/** The window's full-size geometry (L3–L4). Its other states are transforms of it. */
const WIN = { cx: 540, cy: 440, w: 700, h: 540, bar: 72 };
const TOP = WIN.cy - WIN.h / 2 + WIN.bar; // first pixel under the title bar
const STATES = {
  side: { x: 810, y: 480, s: 0.72 }, // L1–L2: narrow, right of the phone
  full: { x: WIN.cx, y: WIN.cy, s: 1 }, // L3–L4: centre
  small: { x: 780, y: 480, s: 0.66 }, // L5: small, right (the hints leave, so the labels stay ≥ 26 px)
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const ASK = 'صفحه‌ی تماس رو درست کن.';
const ROWS = [
  { label: 'زمینه', hint: 'الان کجاییم؟', at: W.where },
  { label: 'هدف', hint: 'چی عوض شه؟', at: W.what },
  { label: 'محدودیت', hint: 'به چی دست نزنه؟', at: W.dont },
  { label: 'تعریفِ تموم شدن', hint: 'کِی تمومه؟', at: W.done },
];
const ROW_H = 68;
const ROW_Y = (i: number) => TOP + 20 + ROW_H / 2 + i * (ROW_H + 12);
const PLAN_Y = ROW_Y(3) + ROW_H / 2 + 24 + 38;
/** Rows rise just before their words; the tick lands a few frames after. */
const rowAt = (w: number) => w - 2;
const tickAt = (w: number) => w + 8;

function RowLabel({ label, hint, hintOpacity }: { label: string; hint: string; hintOpacity: number }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
      <span>{label}</span>
      <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink2, paddingBottom: 2, opacity: hintOpacity }}>{hint}</span>
    </span>
  );
}

function Agent({ f }: { f: number }) {
  const kc = prog(f, MOVE_C, 20, INOUT);
  const kr = prog(f, MOVE_R, 18, INOUT);
  const a = f < MOVE_R ? STATES.side : STATES.full;
  const b = f < MOVE_R ? STATES.full : STATES.small;
  const k = f < MOVE_R ? kc : kr;
  const x = lerp(a.x, b.x, k);
  const y = lerp(a.y, b.y, k);
  const s = lerp(a.s, b.s, k);
  const bubble = fade(f, MOVE_C - 4, MOVE_C + 8);
  const planHop = interpolate(f - W.plan, [0, 6, 11, 16], [26, -12, 3, 0], clamp);
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, 6, 16, 24) }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `${WIN.cx}px ${WIN.cy}px`, transform: `translate(${x - WIN.cx}px, ${y - WIN.cy}px) scale(${s})` }}>
        <ChatWindow f={f} cx={WIN.cx} cy={WIN.cy} w={WIN.w} h={WIN.h} bar={WIN.bar} titleSize={40} />
        {bubble > 0 && (
          <RequestBubble
            f={f}
            cx={WIN.cx + WIN.w / 2 - 36 - 290}
            cy={TOP + 76}
            w={580}
            h={96}
            text={typed(f, W.page - 4, ASK, 2)}
            full={ASK}
            style={{ fontSize: 42, opacity: bubble }}
          />
        )}
        {ROWS.map((r, i) => (
          <StepRow key={r.label} f={f} cx={WIN.cx} cy={ROW_Y(i)} w={620} h={ROW_H} label={<RowLabel label={r.label} hint={r.hint} hintOpacity={1 - prog(f, MOVE_R, 10)} />} at={rowAt(r.at)} doneAt={tickAt(r.at)} />
        ))}
        {f >= W.plan && (
          <div style={{ position: 'absolute', inset: 0, transform: `translateY(${planHop}px)` }}>
            <Pill f={f} cx={WIN.cx} cy={PLAN_Y} at={W.plan} text="اول برنامه‌ت رو بگو" bg={C.butter} size={44} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────── L5 · the repeated explanation becomes a Skill ───────── */

const EXPLAIN = 'رنگ‌ها: کرم و قهوه‌ای';
const BUB_X = 290;
const BUB_Y = [330, 450, 570];
const BUB_AT = [W.explain, W.every, W.repeat];

/** The Skill folder: a butter folder with a `SKILL.md` file sticking out. 280 × 210. */
const SkillFolder = () => {
  const back = 'M8 202 V44 a10 10 0 0 1 10 -10 h72 l14 16 h158 a10 10 0 0 1 10 10 V202 Z';
  return (
    <svg width={288} height={218} viewBox="0 0 288 218" style={{ overflow: 'visible' }}>
      <path d={back} transform="translate(8 8)" fill={C.ink} />
      <path d={back} fill={C.butter} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      <g transform="rotate(-4 140 70)">
        <rect x="46" y="10" width="188" height="120" rx="10" fill={C.card} stroke={C.ink} strokeWidth="4" />
        <text x="140" y="58" textAnchor="middle" fontFamily="Mono, monospace" fontWeight="700" fontSize="34" fill={C.ink}>
          SKILL.md
        </text>
      </g>
      <rect x="8" y="96" width="264" height="106" rx="10" fill={C.butter} stroke={C.ink} strokeWidth="5" />
      {[124, 146, 168].map((yy, i) => (
        <rect key={yy} x={i === 1 ? 70 : 50} y={yy} width={i === 1 ? 140 : 180} height="8" rx="4" fill={C.ink} opacity="0.35" />
      ))}
    </svg>
  );
};

function SkillScene({ f }: { f: number }) {
  if (f < W.explain - 2) return null;
  const merge = prog(f, MERGE, 16, INOUT);
  const bubblesOut = fade(f, FOLDER_IN - 2, FOLDER_IN + 8);
  const folderIn = prog(f, FOLDER_IN, 14);
  const go = prog(f, TO_BIT, 20, INOUT);
  const fx = lerp(BUB_X, 350, go);
  const fy = lerp(450, 770, go);
  const fs = lerp(1, 0.78, go);
  return (
    <>
      {bubblesOut > 0 &&
        BUB_Y.map((by, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, opacity: bubblesOut, transform: `translateY(${(450 - by) * merge}px)` }}>
            <div style={{ position: 'absolute', inset: 0, ...enter(f, BUB_AT[i] + 2, 14, 24) }}>
              <RequestBubble f={f} cx={BUB_X} cy={by} w={400} h={84} text={EXPLAIN} full={EXPLAIN} style={{ fontSize: 32, justifyContent: 'center' }} />
            </div>
          </div>
        ))}
      {f >= FOLDER_IN && (
        <Box cx={fx} cy={fy} w={288} h={218} style={{ opacity: folderIn, transform: `scale(${fs * (0.9 + 0.1 * folderIn)})` }}>
          <SkillFolder />
        </Box>
      )}
    </>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= ARRIVE;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <PhoneScene f={f} />
      <Agent f={f} />
      <SkillScene f={f} />

      {showBit && f >= BIT_IN && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, BIT_IN, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={cheer ? ARRIVE : undefined} seed={12} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip12-fa.wav')} />

      {/* effects */}
      <Sfx at={W.page - 4} name="typing" volume={0.4} dur={46} />
      <Sfx at={W.font} name="click" volume={0.45} />
      <Sfx at={W.color} name="click" volume={0.45} />
      <Sfx at={W.map} name="click" volume={0.45} />
      <Sfx at={W.number} name="error" volume={0.4} />
      <Sfx at={MOVE_C} name="whoosh" volume={0.35} />
      {ROWS.map((r) => (
        <Sfx key={r.label} at={tickAt(r.at)} name="check" volume={0.4} />
      ))}
      <Sfx at={W.plan} name="pop" volume={0.45} />
      <Sfx at={FOLDER_IN} name="paper" volume={0.4} />
      <Sfx at={ARRIVE} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP12_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip12({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={12}
      label="Prompt و Skill"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['درخواستِ دقیق', 'Skill به چه دردی می‌خوره']}
      outroVoice="vo/clip12-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
