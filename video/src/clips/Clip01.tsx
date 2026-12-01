import type { CSSProperties } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import {
  Badge,
  BigLine,
  Box,
  Bubble,
  Building,
  C,
  Caption,
  Card,
  ChapterClip,
  Coins,
  DISPLAY,
  Handset,
  Hourglass,
  INOUT,
  Laptop,
  Notif,
  Part,
  Phone,
  Pointer,
  RequestBubble,
  Sfx,
  StepRow,
  Window,
  center,
  clamp,
  enter,
  fa,
  fade,
  pop,
  prog,
  shake,
  sticker,
  typed,
  clipFrames,
  type Cap,
  type FxName,
} from './kit';

/**
 * Chapter 1 opener. Built to the frame-by-frame scenario in docs/content-v3/clips/clip-01-fa.md and timed to
 * public/vo/clip01-fa.wav. Every number here (positions, sizes, frames) comes from that document; change the document
 * first, then this file. The shared pieces live in ./kit.
 */
export type Clip01Props = { showBit?: boolean };

/**
 * The pause after «خودت بسازیش!» was shortened by 0.7 s in the voice file (owner request).
 * Scene code keeps the scenario's frame numbers; the clip skips CUT_LEN frames of the picture at
 * CUT_AT, in the middle of that pause, where nothing moves.
 */
const CUT_AT = 939;
const CUT_LEN = 21;
/** A sound effect at a scenario frame (shifted past the cut). */
const S = ({ at, name, volume, dur }: { at: number; name: FxName; volume?: number; dur?: number }) => <Sfx at={at > CUT_AT ? at - CUT_LEN : at} name={name} volume={volume} dur={dur} />;

/* ───────── caption bar ───────── */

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

/* ───────── scene 1 · the café ───────── */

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

/* ───────── scenes 2–3 · the phone ───────── */

function PhoneScene({ f }: { f: number }) {
  if (f < 92 || f >= 284) return null;
  const inP = prog(f, 92, 18);
  const outP = prog(f, 268, 14);
  // Three short shakes, one per missed call.
  const shakes = [170, 196, 222];
  const wobble = shakes.reduce((s, at) => s + shake(f, at), 0);
  const missed = shakes.filter((s) => f >= s).length;
  const oldOut = fade(f, 155, 163);
  return (
    <Phone style={{ opacity: inP * (1 - outP), transform: `translate(${wobble - outP * 700}px, ${(1 - inP) * 120}px)` }}>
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
        <Badge f={f} cx={702} cy={216} d={76} size={48} scale={interpolate(f - shakes[missed - 1], [0, 4, 8], [1, 1.15, 1], clamp)}>
          {fa(missed)}
        </Badge>
      )}
    </Phone>
  );
}
/* ───────── scene 4 · one table, two bookings ───────── */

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
      <Badge f={f} cx={352} cy={478} at={350}>
        ×{fa(2)}
      </Badge>
    </div>
  );
}

/* ───────── scene 5 · the website ───────── */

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

/* ───────── scenes 6–7 · the two usual ways, the third way ───────── */

function Ways({ f }: { f: number }) {
  return (
    <>
      {f >= 578 && f < 616 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 440, height: 0, ...center, opacity: prog(f, 578, 12) * fade(f, 606, 616), transform: `scale(${0.9 + 0.1 * prog(f, 578, 12)})` }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 260, color: C.coral, WebkitTextStroke: `5px ${C.ink}`, paintOrder: 'stroke fill' }}>؟</span>
        </div>
      )}
      <Card f={f} cx={780} cy={460} rot={3} at={618} from={300} icon={<Building />} title="شرکتِ طراحی" tag="خیلی گرون" tagBg={C.butter} tagIcon={<Coins />} tagAt={704} strikeAt={730} outAt={850} />
      <Card f={f} cx={300} cy={460} rot={-3} at={764} from={-300} icon={<Laptop />} title="برنامه‌نویسِ آشنا" tag="وقت نداره" tagBg={C.blush} tagIcon={<Hourglass />} tagAt={806} strikeAt={822} flipStrike outAt={850} />
    </>
  );
}

function ThirdWay({ f }: { f: number }) {
  if (f < 866 || f >= 1034) return null;
  return (
    <>
      <Box cx={540} cy={200} w={320} h={96} style={{ ...sticker(C.butter, 18), ...center, fontFamily: DISPLAY, fontSize: 56, color: C.ink, paddingTop: 6, ...enter(f, 866, 14), opacity: prog(f, 866, 14) * fade(f, 967, 977) }}>
        راهِ سوم
      </Box>
      {/* The big line shrinks and rises when the chat window comes in, then leaves in scene 8. */}
      <BigLine f={f} at={894} text="خودت بسازیش!" underline="خودت" underlineAt={910} rise={{ at: 967, dy: -130, scale: 0.6 }} outAt={1022} />
    </>
  );
}

/* ───────── scenes 7–10 · the agent window, then the browser ───────── */

const STEPS = [
  { label: 'طرح', at: 1085, cy: 420 },
  { label: 'ساخت', at: 1115, cy: 510 },
  { label: 'تست', at: 1145, cy: 600 },
  { label: 'انتشار', at: 1175, cy: 690 },
];
const CLICKS = [1226, 1242, 1258, 1274];
const ASK = 'یه وب‌سایت برای کافه می‌خوام.';
const URL = 'cafe-sahar.ir';

function AgentWindow({ f }: { f: number }) {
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
  const caretOn = Math.floor(f / 15) % 2 === 0;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inP, transform: `translateY(${(1 - inP) * 40}px)` }}>
      <Window f={f} cy={cy} w={w} h={h} bar={bar} title="AI Agent" titleOpacity={chat} address={{ text: URL, chars: Math.max(0, Math.min(URL.length, Math.floor((f - 1316) / 2))), lockAt: 1346, opacity: prog(f, 1303, 10) }}>
        {/* live site (scene 10) */}
        {f >= 1354 && (
          <div dir="rtl" style={{ height: 90, background: C.coffee, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '6px 40px 0', fontFamily: DISPLAY, fontSize: 50, color: C.card, opacity: prog(f, 1354, 10) }}>
            کافه سحر
          </div>
        )}
        {f >= 1358 && (
          <div dir="rtl" style={{ height: 110, ...center, fontFamily: 'Vazir, sans-serif', fontWeight: 600, fontSize: 34, color: C.ink2, opacity: prog(f, 1358, 10) }}>
            قهوه دمی، کیک خانگی · هر روز {fa(8)} تا {fa(23)}
          </div>
        )}
      </Window>

      {/* caret before typing starts */}
      {f < 1034 && caretOn && <div style={{ position: 'absolute', left: 880, top: top + bar + 36, width: 4, height: 40, background: C.ink }} />}

      {/* chat content (scenes 8 and 9) */}
      {f >= 1034 && f < 1303 && (
        <div style={{ position: 'absolute', inset: 0, opacity: chat }}>
          <RequestBubble f={f} cx={630} cy={300} text={typed(f, 1034, ASK)} full={ASK} />
          {STEPS.map((s, i) => (
            <StepRow key={s.label} f={f} cy={s.cy} label={s.label} at={s.at} button={{ at: 1212, clickAt: CLICKS[i] }} />
          ))}
          <Pointer f={f} path={[{ x: 120, y: 900, at: 1214 }, ...STEPS.map((s, i) => ({ x: 290, y: s.cy + 14, at: CLICKS[i] }))]} outAt={1282} />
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

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const raw = useCurrentFrame();
  const f = raw < CUT_AT ? raw : raw + CUT_LEN;
  const bitY = 810 + 30 * prog(f, 1022, 16, INOUT);
  const bitMood = (f >= 1183 && f < 1295) || f >= 1398 ? 'cheer' : 'happy';
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Tables f={f} />
      <PhoneScene f={f} />
      <Grid f={f} />
      <Wireframe f={f} />
      <Ways f={f} />
      <ThirdWay f={f} />
      <AgentWindow f={f} />

      {showBit && f >= 980 && (
        <div style={{ position: 'absolute', left: 130 - 75, top: bitY - 82, ...enter(f, 980, 14, 30) }}>
          <Bit size={150} mood={bitMood} hopAt={f >= 1398 ? 1398 - CUT_LEN : f >= 1183 ? 1183 - CUT_LEN : undefined} seed={2} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip01-fa.wav')} />

      {/* effects: one sound per kind of motion, always under the voice */}
      {TABLES.map((_, i) => (
        <S key={i} at={4 + i * 6} name="pop" volume={0.5} />
      ))}
      <S at={92} name="whoosh" />
      <S at={112} name="notify" volume={0.3} />
      <S at={126} name="notify" volume={0.25} />
      <S at={170} name="buzz" volume={0.4} />
      <S at={196} name="buzz" volume={0.32} />
      <S at={222} name="buzz" volume={0.25} />
      <S at={312} name="paper" volume={0.4} />
      <S at={338} name="paper" volume={0.4} />
      <S at={350} name="error" volume={0.4} />
      <S at={410} name="whoosh" />
      <S at={478} name="click" volume={0.45} />
      <S at={506} name="click" volume={0.45} />
      <S at={534} name="click" volume={0.45} />
      <S at={618} name="whoosh" />
      <S at={730} name="scratch" volume={0.45} />
      <S at={764} name="whoosh" />
      <S at={822} name="scratch" volume={0.45} />
      <S at={894} name="check" volume={0.4} />
      <S at={977} name="whoosh" />
      <S at={1034} name="typing" volume={0.5} dur={44} />
      {STEPS.map((s) => (
        <S key={s.label} at={s.at + 8} name="check" volume={0.4} />
      ))}
      {CLICKS.map((t) => (
        <S key={t} at={t} name="click" volume={0.5} />
      ))}
      <S at={1316} name="typing" volume={0.5} dur={28} />
      <S at={1346} name="lock" volume={0.5} />
      <S at={1398} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

const BODY_LEN = 1420;
export const CLIP01_FRAMES = clipFrames(BODY_LEN);

export function Clip01({ showBit = true }: Clip01Props) {
  return (
    <ChapterClip
      chapter={1}
      label="خوش‌آمد"
      bodyFrames={BODY_LEN}
      star={866}
      outroLines={['قراره چی بسازیم', 'نقشِ تو این وسط چیه']}
      outroVoice="vo/clip01-outro-fa.wav"
      outroVoiceFrames={166}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
