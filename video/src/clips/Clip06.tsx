import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip06.json';
import {
  Badge,
  BigLine,
  Box,
  C,
  Caption,
  ChapterClip,
  ChatWindow,
  DISPLAY,
  BODY,
  INOUT,
  Pill,
  Pointer,
  RequestBubble,
  Sfx,
  StepRow,
  Tick,
  center,
  clamp,
  clipFrames,
  enter,
  fa,
  fade,
  pop,
  press,
  prog,
  shake,
  sticker,
  typed,
  lineStart,
  type Cap,
  type ClipTiming,
} from './kit';

/**
 * Chapter 6 opener («چت یا Agent؟»). Scenario: docs/content-v3/clips/scenarios-02-10.md, «## کلیپ ۰۶ · چت یا Agent؟».
 * Timed to public/vo/clip06-fa.wav through timing/clip06.json (line starts) and raw-vo/words/clip06-body.json (words).
 * All frames below are body frames (0 = first sample of the voice).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);
/** Body frame of a word timestamp in seconds (raw-vo/words/clip06-body.json). */
const W = (s: number) => Math.round(s * 30);

/* ───────── when things happen ───────── */

const AT = {
  // L1 · the chat
  win: L('L1'),
  typing: L('L1') + 12,
  code: W(2.78), // «تیکه»
  done: W(4.4), // «و تموم»
  // L2 · the rest is yours
  move: L('L2') - 3,
  yours: W(5.83), // «خودت»
  rows: [W(6.43), W(7.73), W(8.6), W(9.73), W(12.23)], // «فایل»، «کپی»، «اجرا»، «خطا»، «منتشرش»
  // L3 ★ · the agent does it itself
  away: L('L3') - 7,
  big: L('L3') + 7,
  bit: L('L3') + 25,
  self: W(16.53), // «خودش»
  // L4 · the loop
  rise: L('L4') - 9,
  ring: L('L4') + 2,
  plan: W(18.67), // «می‌ریزه»
  act: W(19.73), // «یه کاری می‌کنه»
  look: W(21.17), // «نگاه»
  again: W(22.27), // «و دوباره»
  // L5 · laps, then a question for you
  counter: L('L5') + 7,
  stop: L('L5') + 63,
  you: W(25.9), // «که»
  ask: W(26.27), // «باید»
  askArrive: W(27.03), // «تو»
  // L6 · confident mistake, you fix it
  resume: W(29.83), // «گاهی با اطمینان»
  wrong: W(31.57), // «اشتباه»
  grow: W(32.87), // «برای همینه»
  fix: W(34.3), // «هنوز»
};

/* ───────── caption bar (the scenario's «نوار متن», from the start of each line) ───────── */

const CAPS: Cap[] = [
  { at: L('L1'), text: 'چت: یه تیکه کد' },
  { at: L('L2'), text: 'بقیه‌ش با خودته' },
  { at: L('L3'), text: 'Agent: خودش انجام می‌ده' },
  { at: L('L4'), text: 'برنامه ← اقدام ← مشاهده' },
  { at: L('L5'), text: 'یا از تو می‌پرسه' },
  { at: L('L6'), text: 'تو هنوز لازمی' },
];

/* ───────── L1–L2 · the chat window and the steps left to you ───────── */

const ASK = 'یه سایت برای کافه بساز.';
/** The code sheet: six coloured lines (width, indent) on a dark card, read left-to-right. */
const CODE: [number, number, string][] = [
  [130, 0, C.coral],
  [190, 34, C.butter],
  [150, 34, C.mint],
  [210, 68, C.sky],
  [120, 34, C.butter],
  [90, 0, C.coral],
];

function CodeSheet({ w = 320, h = 230 }: { w?: number; h?: number }) {
  return (
    <div style={{ width: w, height: h, background: C.ink, borderRadius: 16, padding: '26px 28px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      {CODE.map(([len, indent, color], i) => (
        <div key={i} style={{ height: 14, width: len, marginLeft: indent, borderRadius: 7, background: color }} />
      ))}
    </div>
  );
}

/** The chat (centred in L1), moved right and shrunk in L2, pushed aside on L3. */
function Chat({ f }: { f: number }) {
  if (f >= AT.away + 16) return null;
  const k = prog(f, AT.move, 16, INOUT);
  const gone = prog(f, AT.away, 14);
  const caretOn = Math.floor(f / 15) % 2 === 0;
  return (
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 480px', transform: `translateX(${240 * k + 80 * gone}px) scale(${1 - 0.45 * k})`, opacity: 1 - gone }}>
      <div style={{ position: 'absolute', inset: 0, ...enter(f, AT.win, 16, 24) }}>
        <ChatWindow f={f} cy={480} w={820} h={560} title="Chat" />
        {f < AT.typing ? (
          caretOn && <div style={{ position: 'absolute', left: 900, top: 310, width: 4, height: 40, background: C.ink }} />
        ) : (
          <RequestBubble f={f} cx={664} cy={330} w={500} text={typed(f, AT.typing, ASK)} full={ASK} />
        )}
        {f >= AT.code && (
          <Box cx={366} cy={565} w={400} h={290} style={{ background: C.paper2, border: `4px solid ${C.ink}`, borderRadius: 18, ...center, ...enter(f, AT.code, 14, 24) }}>
            <CodeSheet />
          </Box>
        )}
        <Pill f={f} cx={680} cy={610} at={AT.done} text="تمام" bg={C.butter} size={42} />
      </div>
    </div>
  );
}

const ROWS = ['فایل بساز', 'کپی کن', 'اجرا کن', 'خطا پیدا کن', 'منتشر کن'];
const ROW_X = 300;
const ROW_Y = (i: number) => 300 + i * 96;

function Steps({ f }: { f: number }) {
  if (f < AT.yours || f >= AT.away + 16) return null;
  const gone = prog(f, AT.away, 14);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - gone, transform: `translateX(${-80 * gone}px)` }}>
      <Pill f={f} cx={ROW_X} cy={200} at={AT.yours} text="با خودت" bg={C.coralSoft} size={44} />
      {ROWS.map((label, i) => (
        <StepRow key={label} f={f} cx={ROW_X} cy={ROW_Y(i)} w={420} label={label} at={AT.rows[i]} doneAt={null} />
      ))}
    </div>
  );
}

/* ───────── L4–L6 · the agent loop ───────── */

const RX = 540;
const RY = 520;
const R = 220;
/** Position on the loop in station units: 0 plan (top), 1 act (bottom left), 2 look (bottom right), 3 plan again, … */
const angle = (s: number) => ((270 - 120 * s) * Math.PI) / 180;
const at = (s: number) => ({ x: RX + R * Math.cos(angle(s)), y: RY + R * Math.sin(angle(s)) });

const STATIONS = [
  { label: 'برنامه', s: 0, lit: AT.plan, bg: C.butter },
  { label: 'اقدام', s: 1, lit: AT.act, bg: C.sky },
  { label: 'مشاهده', s: 2, lit: AT.look, bg: C.mint },
];
const ACT = at(1);
/** The mistake badge sits on the outer (top-left) corner of «اقدام», clear of the lap counter. */
const BADGE = { x: ACT.x - 96, y: ACT.y - 46 };

/** Moves of the bright dot: from `s0` to `s1` between frames `a` and `b` (INOUT). */
const MOVES: { a: number; b: number; s0: number; s1: number }[] = [
  { a: AT.plan + 4, b: AT.act, s0: 0, s1: 1 },
  { a: AT.act + 12, b: AT.look, s0: 1, s1: 2 },
  { a: AT.again, b: AT.again + 34, s0: 2, s1: 5 }, // «و دوباره»: one full lap
  { a: AT.counter + 2, b: AT.counter + 28, s0: 5, s1: 8 },
  { a: AT.counter + 30, b: AT.stop, s0: 8, s1: 11 }, // stops on «مشاهده»
  { a: AT.resume, b: AT.wrong, s0: 11, s1: 13 }, // goes on, confident, and slips on «اقدام»
];
const dotAt = (f: number) => {
  let s = 0;
  for (const m of MOVES) if (f >= m.a) s = m.s0 + (m.s1 - m.s0) * prog(f, m.a, m.b - m.a, INOUT);
  return s;
};
/** The lap counter in the middle: ۱ when it appears, then +1 at the end of each lap. */
const LAPS = [AT.counter, AT.counter + 28, AT.stop];

function Loop({ f }: { f: number }) {
  if (f < AT.ring) return null;
  const p = prog(f, AT.ring, 16);
  const wobble = shake(f, AT.wrong, 1.3);
  const dot = at(dotAt(f));
  const lap = LAPS.filter((t) => f >= t).length;
  const lapAt = LAPS[Math.max(0, lap - 1)];
  const fixed = f >= AT.fix;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: p, transform: `translateX(${wobble}px) scale(${0.94 + 0.06 * p})`, transformOrigin: `${RX}px ${RY}px` }}>
      <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={RX} cy={RY} r={R} fill="none" stroke={C.ink} strokeWidth={5} />
        {/* arrowheads half-way between stations, pointing along the loop */}
        {[0.5, 1.5, 2.5].map((s) => {
          const { x, y } = at(s);
          const deg = 270 - 120 * s - 90; // tangent, moving towards decreasing angle
          return <path key={s} d="M-9 -13 L9 0 L-9 13" transform={`translate(${x} ${y}) rotate(${deg})`} fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />;
        })}
      </svg>

      {/* the bright dot: butter with a soft solid halo */}
      {f >= AT.plan && (
        <div style={{ position: 'absolute', left: dot.x - 30, top: dot.y - 30, width: 60, height: 60, opacity: prog(f, AT.plan, 8) }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: C.butterSoft, opacity: 0.9 }} />
          <div style={{ position: 'absolute', left: 12, top: 12, width: 36, height: 36, borderRadius: '50%', background: C.butter, border: `4px solid ${C.ink}`, boxSizing: 'border-box' }} />
        </div>
      )}

      {STATIONS.map((st) => {
        const { x, y } = at(st.s);
        const lit = f >= st.lit;
        return (
          <Box key={st.label} cx={x} cy={y} w={200} h={84} style={{ ...sticker(lit ? st.bg : C.card, 18), ...center, fontFamily: DISPLAY, fontSize: 44, color: lit ? C.ink : C.ink2, paddingTop: 6, transform: `scale(${lit ? pop(f, st.lit, 10, 1.1) : 1})` }}>
            <span dir="rtl">{st.label}</span>
          </Box>
        );
      })}

      {/* the lap counter */}
      {f >= AT.counter && (
        <Box cx={RX} cy={RY} w={150} h={150} style={{ ...sticker(C.card, 75), paddingTop: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...enter(f, AT.counter, 14, 16) }}>
          <span dir="rtl" style={{ fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink2, lineHeight: 1, marginTop: 4 }}>
            دور
          </span>
          <span style={{ fontFamily: DISPLAY, fontSize: 72, color: C.ink, lineHeight: 1, marginTop: 8, display: 'inline-block', transform: `scale(${pop(f, lapAt, 10, 1.15)})` }}>{fa(Math.max(1, lap))}</span>
        </Box>
      )}

      {/* the mistake on «اقدام», fixed by you */}
      <Badge f={f} cx={BADGE.x} cy={BADGE.y} d={68} at={AT.wrong} bg={fixed ? C.mint : C.coral} color={fixed ? C.ink : C.card} size={44} scale={f >= AT.fix ? press(f, AT.fix) * pop(f, AT.fix, 10, 1.12) : undefined} style={{ paddingTop: fixed ? 0 : 12 }}>
        {fixed ? <Tick p={prog(f, AT.fix, 8)} size={38} /> : '!'}
      </Badge>
    </div>
  );
}

/** «تو» at the top right; the «؟» bubble flies to it from «مشاهده»; in L6 it grows and its pointer fixes the mistake. */
const YOU = { x: 880, y: 330 };
const LOOK = at(2);

function You({ f }: { f: number }) {
  if (f < AT.you) return null;
  const grow = prog(f, AT.grow, 14, INOUT);
  const bump = interpolate(f - AT.askArrive, [0, 4, 8], [1, 1.12, 1], clamp);
  const k = prog(f, AT.ask, AT.askArrive - AT.ask, INOUT);
  // from just above «مشاهده» to just under «تو», staying right of the ring
  const bx = LOOK.x + 75 + (YOU.x - 35 - (LOOK.x + 75)) * k;
  const by = LOOK.y - 85 + (YOU.y + 80 - (LOOK.y - 85)) * k;
  return (
    <>
      <div style={{ position: 'absolute', left: YOU.x, top: YOU.y, width: 0, height: 0, transform: `scale(${(1 + 0.3 * grow) * bump})` }}>
        <Pill f={f} cx={0} cy={0} at={AT.you} text="تو" bg={C.butter} size={52} />
      </div>
      {f >= AT.ask && f < AT.askArrive + 10 && (
        <Box cx={bx} cy={by} w={66} h={66} style={{ ...sticker(C.card, 18, 4, false), ...center, fontFamily: DISPLAY, fontSize: 44, color: C.ink, paddingTop: 6, opacity: prog(f, AT.ask, 6) * fade(f, AT.askArrive, AT.askArrive + 8), transform: `scale(${pop(f, AT.ask, 10, 1.1) * (1 - 0.3 * prog(f, AT.askArrive, 8))})` }}>
          ؟
        </Box>
      )}
      <Pointer
        f={f}
        path={[
          { x: YOU.x, y: YOU.y + 10, at: AT.grow + 14 },
          { x: BADGE.x, y: BADGE.y, at: AT.fix },
        ]}
        move={22}
        outAt={AT.fix + 14}
      />
    </>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const cheer = f >= AT.self && f < L('L4') + 16;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Chat f={f} />
      <Steps f={f} />
      {/* L3 ★: the big line, then (L4) it rises and shrinks into the title of the loop */}
      <BigLine f={f} at={AT.big} text="خودش انجام می‌ده" underline="خودش" underlineAt={AT.self} rise={{ at: AT.rise, dy: -260, scale: 0.42 }} />
      <Loop f={f} />
      <You f={f} />

      {showBit && f >= AT.bit && (
        <div style={{ position: 'absolute', left: 130 - 75, top: 810 - 82, ...enter(f, AT.bit, 14, 30) }}>
          <Bit size={150} mood={cheer ? 'cheer' : 'happy'} hopAt={f >= AT.self ? AT.self : undefined} seed={6} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      <Audio src={staticFile('vo/clip06-fa.wav')} />

      {/* effects (scenario column «افکت») */}
      <Sfx at={AT.typing} name="typing" volume={0.45} dur={36} />
      <Sfx at={AT.code} name="paper" volume={0.4} />
      {AT.rows.map((t) => (
        <Sfx key={t} at={t} name="click" volume={0.45} />
      ))}
      <Sfx at={AT.away} name="whoosh" />
      <Sfx at={AT.self} name="check" volume={0.4} />
      {[AT.plan, AT.act, AT.look].map((t) => (
        <Sfx key={t} at={t} name="click" volume={0.45} />
      ))}
      <Sfx at={AT.again} name="whoosh" volume={0.3} />
      <Sfx at={AT.ask} name="pop" volume={0.45} />
      <Sfx at={AT.wrong} name="error" volume={0.4} />
      <Sfx at={AT.fix} name="check" volume={0.45} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP06_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip06({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={6}
      label="چت یا Agent؟"
      bodyFrames={T.bodyFrames}
      star={L('L3')}
      outroLines={['جواب دادن یا انجام دادن', 'حلقه‌ی کارِ Agent']}
      outroVoice="vo/clip06-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
