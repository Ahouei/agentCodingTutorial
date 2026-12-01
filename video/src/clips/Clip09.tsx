import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip09.json';
import {
  Bidi,
  Box,
  C,
  Caption,
  ChapterClip,
  DISPLAY,
  INOUT,
  MONO,
  Pill,
  Sfx,
  Tick,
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
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 9 opener: «حساب‌ها و ابزارها». Scenario: docs/content-v3/clips/scenarios-02-10.md, «کلیپ ۰۹ · حساب‌ها و ابزارها».
 * Timed to public/vo/clip09-fa.wav through timing/clip09.json (line starts) and raw-vo/words/clip09-body.json
 * (words inside a line, body frame = round(seconds × 30)). All frames below are body frames.
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

const L1 = L('L1'); // 0
const L2 = L('L2'); // 183
const L3 = L('L3'); // 452
const L4 = L('L4'); // 592 ★
const L5 = L('L5'); // 796
const STAR = L4;

/* Words inside lines (from the word timestamps). */
const W = {
  accounts: 78, // L1 «حساب» 2.60 s
  you: 159, // L1 «تویی» 5.30 s
  email: 188, // L2 «ایمیل» 6.26 s
  vault: 251, // L2 «برنامه‌ی مدیریتِ رمز» 8.36 s
  github: 304, // L2 «گیت‌هاب» 10.14 s
  cloudflare: 337, // L2 «کلودفلر» 11.24 s
  domain: 375, // L2 «دامنه» 12.50 s
  tool: 408, // L2 «ابزارِ ساختت» 13.60 s
  hopeNot: 550, // L3 «امیدوارم نه» 18.34 s
  key: 617, // L4 «یه کلیده» 20.56 s
  twoStep: 748, // L4 «تأییدِ دومرحله‌ای» 24.94 s
  five: 789, // L5 «پنج دقیقه» 26.30 s
};

/** L1 → L2: the first scene leaves and Bit walks to his corner (between «تویی» and «ایمیل»). */
const MOVE = 178;
const MOVE_LEN = 16;

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L1, text: 'صاحبِ حساب‌ها تویی' },
  { at: L2, text: 'شش تا حساب' },
  { at: L3, text: 'یه رمز برای همه؟' },
  { at: L4, text: null }, // drawn by TwoFaCaption: the kit's Bidi splits «2FA» (a Latin run starting with a digit)
  { at: L5, text: 'پنج دقیقه، الان' },
];

/**
 * The L4 caption «رمزِ جدا + 2FA», drawn like the kit's Caption (same box, font, enter and leave) but with «2FA» as one
 * left-to-right run: the kit's Bidi only isolates Latin runs that start with a letter, so it shows «FA2».
 */
function TwoFaCaption({ f, at, until }: { f: number; at: number; until: number }) {
  if (f < at || f >= until) return null;
  const p = prog(f, at, 14);
  const out = fade(f, until - 8, until);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center }}>
      <div dir="rtl" style={{ ...sticker(C.card, 18), padding: '14px 36px 10px', fontFamily: DISPLAY, fontSize: 52, lineHeight: 1.25, color: C.ink, whiteSpace: 'nowrap', opacity: p * out, transform: `translateY(${(1 - p) * 16}px)` }}>
        رمزِ جدا +{' '}
        <bdi dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: '0.78em' }}>
          2FA
        </bdi>
      </div>
    </div>
  );
}

/* ───────── small drawings (not in the kit) ───────── */

/** Envelope (project email). */
const Envelope = () => (
  <svg width={72} height={52} viewBox="0 0 72 52" style={{ overflow: 'visible' }}>
    <rect x="2.5" y="2.5" width="67" height="47" rx="8" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <path d="M6 7 L36 30 L66 7" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
/** Safe (password manager). */
const Safe = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    <rect x="2.5" y="2.5" width="59" height="55" rx="9" fill={C.sky} stroke={C.ink} strokeWidth="5" />
    <circle cx="30" cy="30" r="13" fill={C.card} stroke={C.ink} strokeWidth="4.5" />
    <path d="M30 22 V30 L36 34" stroke={C.ink} strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M51 20 V40" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    <path d="M12 58 V62 M52 58 V62" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
  </svg>
);
/** Folder (GitHub repository). */
const Folder = () => (
  <svg width={72} height={56} viewBox="0 0 72 56">
    <path d="M3 10 a6 6 0 0 1 6 -6 h18 l7 8 h29 a6 6 0 0 1 6 6 v31 a6 6 0 0 1 -6 6 h-54 a6 6 0 0 1 -6 -6 z" fill={C.butter} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M3 20 H69" stroke={C.ink} strokeWidth="4.5" />
  </svg>
);
/** Cloud (Cloudflare). */
const Cloud = () => (
  <svg width={80} height={54} viewBox="0 0 80 54">
    <path d="M18 50 a15 15 0 0 1 -2 -30 a19 19 0 0 1 36 -6 a14 14 0 0 1 14 14 a11 11 0 0 1 -2 22 z" fill={C.skySoft} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
  </svg>
);
/** «.ir» tag (domain). */
const Tld = () => (
  <div dir="ltr" style={{ ...sticker(C.mint, 14, 4, false), padding: '2px 14px', fontFamily: MONO, fontWeight: 700, fontSize: 32, lineHeight: 1.3, color: C.ink }}>
    .ir
  </div>
);
/** Gear (the build tool). */
const Gear = () => (
  <svg width={60} height={60} viewBox="0 0 64 64">
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x="27" y="2" width="10" height="16" rx="3" fill={C.ink} transform={`rotate(${i * 45} 32 32)`} />
    ))}
    <circle cx="32" cy="32" r="19" fill={C.blush} stroke={C.ink} strokeWidth="5" />
    <circle cx="32" cy="32" r="7" fill={C.card} stroke={C.ink} strokeWidth="5" />
  </svg>
);

/**
 * A key in the sticker style, `w` px wide (viewBox 200 × 90), bow on the right (Persian reading order), with a hard
 * ink shadow. The outline stays `stroke` px whatever the size.
 */
function Key({ w, color, stroke = 5, shadow = 8 }: { w: number; color: string; stroke?: number; shadow?: number }) {
  const k = w / 200;
  const sw = stroke / k;
  const sh = shadow / k;
  const body = 'M122 35 H12 a6 6 0 0 0 -6 6 V49 a6 6 0 0 0 6 6 H14 V80 H28 V55 H36 V74 H50 V55 H122 Z';
  return (
    <svg width={w} height={w * 0.45} viewBox="0 0 200 90" style={{ overflow: 'visible' }}>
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

/** A shield badge with «2FA» (the scenario's «Badge سپر»): mint, ink outline, 66 × 70. */
const Shield = () => (
  <div style={{ position: 'relative', width: 66, height: 70 }}>
    <svg width={66} height={70} viewBox="0 0 70 76" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
      <path d="M35 3 L66 13 V36 C66 56 52 68 35 73 C18 68 4 56 4 36 V13 Z" fill={C.mint} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
    </svg>
    <div dir="ltr" style={{ position: 'absolute', left: 0, right: 0, top: 17, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, lineHeight: 1, letterSpacing: -1.5, color: C.ink }}>
      2FA
    </div>
  </div>
);

/** Bit's thought bubble (sticker), with two small circles trailing down to him. */
function Thought({ f, at }: { f: number; at: number }) {
  if (f < at) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, at, 16) }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, transformOrigin: '540px 330px', transform: `scale(${pop(f, at, 12, 1.05)})` }}>
        <Box cx={672} cy={318} w={30} h={30} style={{ ...sticker(C.card, 15, 4, false) }} />
        <Box cx={640} cy={282} w={44} h={44} style={{ ...sticker(C.card, 22, 5, false) }} />
        <Box cx={540} cy={200} w={360} h={130} style={{ ...sticker(C.card, 44), ...center }}>
          <span dir="rtl" style={{ fontFamily: DISPLAY, fontSize: 66, color: C.ink, paddingTop: 8 }}>
            حساب‌ها؟
          </span>
        </Box>
      </div>
    </div>
  );
}

/* ───────── the six account tiles ───────── */

type Tile = { x: number; y: number; at: number; icon: ReactNode; title: ReactNode; key: string };
/** 3 × 2 grid from the top right (Persian order). x = 810, 540, 270 (270 apart, so 240-wide tiles keep a 30 px gap). */
const COLS = [810, 540, 270];
const ROWS = [270, 630];
const TW = 240;
const TH = 200;
const fa36 = (s: string) => <span style={{ fontFamily: DISPLAY, fontSize: 38, color: C.ink }}>{s}</span>;
const lat = (s: string, size = 32) => (
  <span dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color: C.ink }}>
    {s}
  </span>
);
const TILES: Tile[] = [
  { x: COLS[0], y: ROWS[0], at: W.email + 3, icon: <Envelope />, title: fa36('ایمیل پروژه'), key: C.coral },
  { x: COLS[1], y: ROWS[0], at: W.vault, icon: <Safe />, title: fa36('مدیریتِ رمز'), key: C.butter },
  { x: COLS[2], y: ROWS[0], at: W.github, icon: <Folder />, title: lat('GitHub'), key: C.sky },
  { x: COLS[0], y: ROWS[1], at: W.cloudflare, icon: <Cloud />, title: lat('Cloudflare', 31), key: C.mint },
  { x: COLS[1], y: ROWS[1], at: W.domain, icon: <Tld />, title: fa36('دامنه'), key: C.blush },
  {
    x: COLS[2],
    y: ROWS[1],
    at: W.tool,
    icon: <Gear />,
    title: (
      <span dir="rtl" style={{ fontFamily: DISPLAY, fontSize: 32, color: C.ink, whiteSpace: 'nowrap' }}>
        <Bidi s="Codex یا Lovable" />
      </span>
    ),
    key: C.coffee,
  },
];

/* L4: the tile content moves up to make room for the key and the shield; then keys, shields; L5: ticks. */
const ROOM = L4 + 14; // after the big key has faded
const KEY_AT = (i: number) => W.key + i * 6;
const SHIELD_AT = (i: number) => W.twoStep + i * 3;
const TICK_AT = (i: number) => L5 + 4 + i * 8;
const DONE = TICK_AT(5) + 12; // all ticked: «success», Bit cheers
/* Tile-local rows (y of centres): before L4 icon and title; after L4 icon, title and the key/shield row. */
const ICON_Y = 66;
const TITLE_Y = 136;
const ICON_Y2 = 40;
const TITLE_Y2 = 94;
const ROW_Y = 152;

/** Crack across one tile (tile-local coordinates), drawn from `at`. */
function Crack({ at, f }: { at: number; f: number }) {
  if (f < at) return null;
  const p = prog(f, at, 8);
  const d = 'M196 -8 L150 58 L178 80 L112 122 L136 142 L58 208';
  return (
    <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      <path d={d} pathLength={100} fill="none" stroke={C.ink} strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 * (1 - p)} />
      <path d={d} pathLength={100} fill="none" stroke={C.coral} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 * (1 - p)} />
    </svg>
  );
}

function TileView({ f, t, i }: { f: number; t: Tile; i: number }) {
  if (f < t.at) return null;
  const room = prog(f, ROOM, 14, INOUT);
  const crackGone = fade(f, L4, L4 + 14);
  const tick = prog(f, TICK_AT(i), 8);
  const sx = shake(f, W.hopeNot + i * 2, 0.8);
  return (
    <div style={{ position: 'absolute', inset: 0, ...enter(f, t.at, 16) }}>
      <Box cx={t.x} cy={t.y} w={TW} h={TH} style={{ transform: `translateX(${sx}px) scale(${pop(f, t.at, 12, 1.05)})` }}>
        <div style={{ position: 'absolute', inset: 0, ...sticker(C.card) }} />
        <div style={{ position: 'absolute', inset: 0, ...sticker(C.mintSoft, 28, 5, false), opacity: tick }} />
        {/* icon and title; at L4 the icon shrinks and both move up to make room for the key row */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: ICON_Y - 40, height: 80, ...center, transform: `translateY(${(ICON_Y2 - ICON_Y) * room}px) scale(${1 - 0.28 * room})` }}>
          {t.icon}
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: TITLE_Y - 25, height: 50, ...center, lineHeight: 1, transform: `translateY(${(TITLE_Y2 - TITLE_Y) * room}px)` }}>
          {t.title}
        </div>
        {/* key (right) and 2FA shield (left), in the room made at L4 */}
        {f >= KEY_AT(i) && (
          <div style={{ position: 'absolute', left: 168 - 48, top: ROW_Y - 24, width: 96, height: 48, ...center, ...enter(f, KEY_AT(i), 14, -20) }}>
            <div style={{ transform: `scale(${pop(f, KEY_AT(i), 10, 1.1)})` }}>
              <Key w={92} color={t.key} stroke={4} shadow={4} />
            </div>
          </div>
        )}
        {f >= SHIELD_AT(i) && (
          <div style={{ position: 'absolute', left: 70 - 33, top: ROW_Y - 35, opacity: prog(f, SHIELD_AT(i), 6), transform: `scale(${pop(f, SHIELD_AT(i), 10, 1.12)})` }}>
            <Shield />
          </div>
        )}
        {f >= W.hopeNot + i * 2 && crackGone > 0 && (
          <div style={{ position: 'absolute', inset: 0, opacity: crackGone }}>
            <Crack f={f} at={W.hopeNot + i * 2} />
          </div>
        )}
        {/* L5: the green tick on the top-right corner */}
        {f >= TICK_AT(i) && (
          <Box cx={TW - 14} cy={14} w={60} h={60} style={{ background: C.mint, border: `5px solid ${C.ink}`, borderRadius: '50%', ...center, opacity: prog(f, TICK_AT(i), 6), transform: `scale(${pop(f, TICK_AT(i), 10, 1.12)})` }}>
            <Tick p={prog(f, TICK_AT(i) + 2, 8)} size={34} />
          </Box>
        )}
      </Box>
    </div>
  );
}

/** L3: the one big key drops in between the two rows, dashed lines run to all six tiles; it leaves at ★. */
const KX = 540;
const KY = 450;
function BigKey({ f }: { f: number }) {
  if (f < L3 || f >= L4 + 16) return null;
  const p = prog(f, L3, 18);
  const gone = fade(f, L4, L4 + 14);
  const draw = prog(f, L3 + 16, 18, INOUT);
  const ends = TILES.map((t) => ({ x: t.x, y: t.y < KY ? t.y + TH / 2 + 2 : t.y - TH / 2 - 2 }));
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: gone }}>
      <svg width={1080} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {ends.map((e, i) => (
          <g key={i} opacity={draw > 0 ? 1 : 0}>
            <line x1={KX} y1={KY} x2={KX + (e.x - KX) * draw} y2={KY + (e.y - KY) * draw} stroke={C.ink} strokeWidth="5" strokeDasharray="12 10" strokeLinecap="round" />
            <circle cx={e.x} cy={e.y} r={8} fill={C.ink} opacity={draw >= 0.98 ? 1 : 0} />
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', left: KX - 120, top: KY - 54, width: 240, height: 108, opacity: p, transform: `translateY(${(1 - p) * -70}px)` }}>
        <Key w={240} color={C.butter} />
      </div>
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  // L1 scene: Bit large in the middle with his thought bubble and «صاحب: تو»; it fades as Bit walks to the corner.
  const l1Gone = fade(f, MOVE, MOVE + 14);
  const m = prog(f, MOVE, MOVE_LEN, INOUT);
  // Bit drawn at 300 px; at the corner he is scaled 0.5 (= 150 px, centre (130, 810)), in L1 he stands at (540, 520).
  const bx = interpolate(m, [0, 1], [540 - 130, 0]);
  const by = interpolate(m, [0, 1], [520 - 810, 0]);
  const bs = interpolate(m, [0, 1], [1, 0.5]);
  const cheer = f >= DONE;
  const mood = cheer ? 'cheer' : f >= STAR ? 'happy' : f >= W.hopeNot ? 'wow' : 'think';
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      {f < MOVE + 14 && (
        <div style={{ position: 'absolute', inset: 0, opacity: l1Gone }}>
          <Thought f={f} at={W.accounts - 4} />
          <Pill f={f} cx={835} cy={560} at={W.you} text="صاحب: تو" bg={C.butter} size={44} />
        </div>
      )}

      <BigKey f={f} />
      {TILES.map((t, i) => (
        <TileView key={i} f={f} t={t} i={i} />
      ))}

      {showBit && (
        <div style={{ position: 'absolute', left: 130 - 150, top: 810 - 165, transformOrigin: '150px 165px', transform: `translate(${bx}px, ${by}px) scale(${bs})`, ...{ opacity: prog(f, 0, 12) } }}>
          <Bit size={300} mood={mood} hopAt={cheer ? DONE : undefined} seed={9} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />
      <TwoFaCaption f={f} at={L4} until={L5} />

      {/* voice */}
      <Audio src={staticFile('vo/clip09-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={W.you} name="pop" volume={0.45} />
      {TILES.map((t, i) => (
        <Sfx key={`p${i}`} at={t.at} name="pop" volume={0.4} />
      ))}
      <Sfx at={W.hopeNot} name="error" volume={0.4} />
      {TILES.map((_, i) => (
        <Sfx key={`c${i}`} at={KEY_AT(i)} name="click" volume={0.35} />
      ))}
      <Sfx at={W.twoStep} name="lock" volume={0.45} />
      {TILES.map((_, i) => (
        <Sfx key={`k${i}`} at={TICK_AT(i)} name="check" volume={0.3} />
      ))}
      <Sfx at={DONE} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP09_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip09({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={9}
      label="حساب‌ها و ابزارها"
      bodyFrames={T.bodyFrames}
      star={STAR}
      outroLines={['حساب‌ها، یکی‌یکی', 'امن، از روزِ اول']}
      outroVoice="vo/clip09-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
