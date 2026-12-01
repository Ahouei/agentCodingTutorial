import type { CSSProperties } from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../Bit';
import timing from './timing/clip04.json';
import { BODY, Badge, Box, C, Caption, Card, ChapterClip, DISPLAY, INOUT, MONO, Pill, Pointer, Sfx, Tick, clipFrames, enter, fa, fade, lineStart, pop, prog, type Cap, type ClipTiming } from './kit';

/**
 * Chapter 4 opener (GitHub). Built to «## کلیپ ۰۴ · GitHub» in docs/content-v3/clips/scenarios-02-10.md and timed to
 * public/vo/clip04-fa.wav: line starts come from timing/clip04.json, moments inside a line from the word timestamps in
 * raw-vo/words/clip04-body.json (checked against the pauses in the voice file).
 */
const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id);

/** Body frames of single words (raw-vo/words/clip04-body.json × 30, matched to silencedetect pauses). */
const W = {
  files: [L('L1'), 24, 62, 106], // «مِنو» · «مِنو جدید» · «مِنو نهایی» · «مِنو نهاییِ واقعاً آخر»
  price: 254, // «قیمتِ»
  which: 284, // «کدومش»
  agent: 347, // «اِیجِنت»
  tens: 413, // «دَه‌ها»
  change: 440, // «عوض»
  each: 508, // «هر تغییر»
  back: 646, // «برمی‌گردی»
  branch: 718, // «شاخه‌ی»
  request: 784, // «درخواستِ»
  look: 851, // «نگاه»
  approve: 905, // «تأیید»
  then: 939, // «اون‌وقته»
  goes: 959, // «می‌ره»
};

/* ───────── caption bar ───────── */

const CAPS: Cap[] = [
  { at: L('L1'), text: 'چهار تا فایل' },
  { at: L('L2'), text: 'کدوم درسته؟' },
  { at: L('L3'), text: 'ده‌ها فایل، چند دقیقه' },
  { at: L('L4'), text: 'Git: هر تغییر، یک نقطه' },
  { at: L('L5'), text: 'Branch ← Pull Request' },
  { at: L('L6'), text: 'تو تأیید می‌کنی، بعد منتشر می‌شه', size: 46 },
];

/* ───────── a file icon (180 × 220, folded corner) ───────── */

/**
 * A file in the sticker style, drawn in a 180 × 220 box. `k` is the on-screen scale of that box (for a parent
 * transform), so the outline stays `stroke` px and the hard shadow `shadow` px whatever the scale.
 */
function FileGlyph({ fill = C.card, k = 1, stroke = 5, shadow = 8, lines = true }: { fill?: string; k?: number; stroke?: number; shadow?: number; lines?: boolean }) {
  const sw = stroke / k;
  const sh = shadow / k;
  const body = 'M18 0 H130 L180 50 V202 Q180 220 162 220 H18 Q0 220 0 202 V18 Q0 0 18 0 Z';
  return (
    <svg width={180} height={220} viewBox="0 0 180 220" style={{ overflow: 'visible', display: 'block' }}>
      <path d={body} transform={`translate(${sh} ${sh})`} fill={C.ink} />
      <path d={body} fill={fill} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round" />
      <path d="M130 0 V34 Q130 50 146 50 H180" fill={C.paper2} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round" />
      {lines && [104, 80, 112, 64].map((w, i) => <rect key={i} x={150 - w} y={86 + i * 30} width={w} height={11} rx={5.5} fill={i === 0 ? C.ink2 : C.line} />)}
    </svg>
  );
}

/* ───────── L1–L3 · four files, four prices, then dozens ───────── */

const NAMES = ['منو', 'منو-جدید', 'منو-نهایی', 'منو-نهایی-واقعاً'];
const PRICES = ['لاته ۸۵', '۹۰', '۹۵', '۸۸'];
const FX = [885, 655, 425, 195]; // right to left
const FY = 460;
const PRICE_AT = [W.price, W.price + 7, W.price + 14, W.price + 21];
/** The 5 × 4 grid of small files (L3), right to left, top to bottom; the four files land in the second row. */
const GX = [780, 660, 540, 420, 300];
const GY = [280, 415, 550, 685];
const CELL = 0.5; // grid file = 90 × 110
const SHRINK = L('L3') + 2;

/** Deterministic flicker: cell `i` alternates butter / coral from `start`, each at its own pace. */
const flick = (f: number, i: number, start: number) => {
  if (f < start + ((i * 7) % 9)) return C.butter;
  const period = 4 + ((i * 5) % 4);
  return Math.floor((f - start + i * 3) / period) % 2 === 0 ? C.coral : C.butter;
};

function Files({ f }: { f: number }) {
  const l4 = L('L4');
  if (f >= l4 + 16) return null;
  const gone = fade(f, l4, l4 + 14);
  const labelsOut = fade(f, L('L3'), L('L3') + 10);
  const k = prog(f, SHRINK, 18, INOUT);
  const q = prog(f, W.which, 12);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: gone }}>
      {/* the 16 other small files fill in around the four (on «دَه‌ها فایل») */}
      {GY.flatMap((gy, r) =>
        GX.map((gx, c) => {
          if (r === 1 && c < 4) return null;
          const i = r * 5 + c;
          const at = W.tens + Math.round((i - (r > 1 ? 4 : 0)) * 1.2);
          const p = prog(f, at, 14);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: gx - 45,
                top: gy - 55,
                width: 90,
                height: 110,
                opacity: p,
                transform: `translateY(${(1 - p) * 24}px)`,
              }}
            >
              <div style={{ transform: `scale(${CELL})`, transformOrigin: '0 0' }}>
                <FileGlyph fill={flick(f, i, W.change)} k={CELL} stroke={4} shadow={5} />
              </div>
            </div>
          );
        }),
      )}

      {/* the four files: land one by one on each name, then shrink into the grid */}
      {FX.map((x, i) => {
        const at = W.files[i];
        if (f < at) return null;
        const p = prog(f, at, 14);
        const tx = (GX[i] - x) * k;
        const ty = (GY[1] - FY) * k + (1 - p) * 24;
        const s = 1 - (1 - CELL) * k;
        const rot = i === 3 ? 6 * (1 - k) : 0;
        const fill = f >= W.tens ? flick(f, 5 + i, W.change) : C.card;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - 90,
              top: FY - 110,
              width: 180,
              height: 220,
              opacity: p,
              transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg)`,
            }}
          >
            <div style={{ transform: `scale(${s})`, transformOrigin: '50% 50%' }}>
              <FileGlyph fill={fill} k={s} stroke={5 - k} shadow={8 - 3 * k} />
            </div>
            {/* file name under the file */}
            <div
              dir="rtl"
              style={{
                position: 'absolute',
                left: -40,
                right: -40,
                top: 236,
                textAlign: 'center',
                fontFamily: DISPLAY,
                fontSize: 34,
                color: C.ink,
                whiteSpace: 'nowrap',
                opacity: labelsOut,
              }}
            >
              {NAMES[i]}
            </div>
          </div>
        );
      })}

      {/* L2: a different price on each file */}
      {FX.map((x, i) => (
        <div key={i} style={{ opacity: labelsOut }}>
          <Pill f={f} cx={x} cy={FY + 34} at={PRICE_AT[i]} text={PRICES[i]} size={36} style={i === 3 ? { rotate: '6deg' } : undefined} />
        </div>
      ))}
      {f >= W.which && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 205,
            height: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: q * labelsOut,
            transform: `scale(${pop(f, W.which, 12, 1.1)})`,
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY,
              fontSize: 200,
              color: C.coral,
              WebkitTextStroke: `5px ${C.ink}`,
              paintOrder: 'stroke fill',
            }}
          >
            ؟
          </span>
        </div>
      )}
    </div>
  );
}

/* ───────── L4–L6 · the Git line, the branch, the pull request ───────── */

const MAIN_Y = 480;
const BR_Y = 640;
const DX = [880, 710, 540, 370, 200]; // right to left
const DOT_AT = [W.each, W.each + 16, W.each + 32, W.each + 48, W.each + 64];
const DOT_LABELS = ['قیمت لاته', 'عکس تازه', 'ساعت کاری', 'فرم رزرو', 'رنگ منو'];
const DOT_DATES = ['۲ مهر', '۵ مهر', '۹ مهر', '۱۲ مهر', '۱۴ مهر'];
const BACK_AT = W.back + 14; // the pointer reaches the third dot
const RISE = 80; // the whole line rises to make room for the branch and the card (above Bit)
const RISE_AT = L('L5') + 14;
const SKY = [
  { x: 470, at: 730 },
  { x: 400, at: 746 },
]; // «جدا», «انجام»
const MERGE_X = 370;
const CARD = { cx: 190, cy: 652, w: 240, h: 250 };
const BTN = { x: CARD.cx, y: CARD.cy + 76 }; // centre of the «تأیید» tag on the card
const NEW_DOT_AT = W.then + 16;

function Graph({ f }: { f: number }) {
  const l4 = L('L4');
  if (f < l4) return null;
  const line = prog(f, l4 + 14, 18, INOUT);
  const dimLate = fade(f, BACK_AT, BACK_AT + 12, 1, 0.35) * fade(f, L('L5'), L('L5') + 14);
  const rise = prog(f, RISE_AT, 18, INOUT);
  const br = prog(f, W.branch, 18, INOUT);
  const merge = prog(f, W.then, 16, INOUT);
  const dash = (p: number): CSSProperties => ({
    strokeDasharray: 1,
    strokeDashoffset: 1 - p,
    opacity: p > 0 ? 1 : 0,
  });
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translateY(${-RISE * rise}px)`,
      }}
    >
      {/* main line, drawn right to left */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: MAIN_Y - 4,
          width: 760,
          height: 8,
          borderRadius: 4,
          background: C.ink,
          transformOrigin: '100% 50%',
          transform: `scaleX(${line})`,
          opacity: line > 0 ? 1 : 0,
        }}
      />
      <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {/* the branch from the third dot, then back (merge) */}
        <path
          d={`M540 ${MAIN_Y} C540 ${BR_Y - 50} 520 ${BR_Y} 470 ${BR_Y} L${CARD.cx + CARD.w / 2} ${BR_Y}`}
          pathLength={1}
          fill="none"
          stroke={C.ink}
          strokeWidth={8}
          strokeLinecap="round"
          style={dash(br)}
        />
        <path
          d={`M${SKY[1].x} ${BR_Y} C${SKY[1].x} ${BR_Y - 90} ${MERGE_X} ${MAIN_Y + 70} ${MERGE_X} ${MAIN_Y}`}
          pathLength={1}
          fill="none"
          stroke={C.ink}
          strokeWidth={8}
          strokeLinecap="round"
          style={dash(merge)}
        />
      </svg>

      {/* five changes, each with its date and what changed */}
      {DX.map((x, i) => {
        const at = DOT_AT[i];
        const o = i >= 3 ? dimLate : 1;
        if (f < at || o <= 0) return null;
        const mint = i === 2 && f >= BACK_AT;
        return (
          <div key={i}>
            {/* paper disc under the dot (not dimmed with it), so a dimmed dot does not show the line through it */}
            <Box
              cx={x}
              cy={MAIN_Y}
              w={56}
              h={56}
              style={{
                borderRadius: '50%',
                background: C.paper,
                opacity: Math.min(1, o / 0.35) * prog(f, at, 6),
              }}
            />
            <div style={{ opacity: o }}>
              <div
                dir="rtl"
                style={{
                  position: 'absolute',
                  left: x - 90,
                  width: 180,
                  top: MAIN_Y - 152,
                  textAlign: 'center',
                  fontFamily: BODY,
                  fontWeight: 600,
                  fontSize: 24,
                  color: C.ink2,
                  ...enter(f, at + 3, 14, 12),
                }}
              >
                {DOT_DATES[i]}
              </div>
              <Pill f={f} cx={x} cy={MAIN_Y - 76} at={at + 3} text={DOT_LABELS[i]} bg={C.card} size={26} shadow={false} />
              <Badge f={f} cx={x} cy={MAIN_Y} d={56} at={at} bg={mint ? C.mint : C.butter}>
                <span />
              </Badge>
            </div>
          </div>
        );
      })}

      {/* the agent's branch: two sky dots */}
      {SKY.map((s) => (
        <Badge key={s.x} f={f} cx={s.x} cy={BR_Y} d={48} at={s.at} bg={C.sky}>
          <span />
        </Badge>
      ))}

      {/* the pull request at the end of the branch; its «تأیید» tag is pressed in L6 */}
      <Card
        f={f}
        cx={CARD.cx}
        cy={CARD.cy}
        w={CARD.w}
        h={CARD.h}
        at={W.request}
        icon={<PrLines />}
        title={
          <bdi dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26 }}>
            Pull Request
          </bdi>
        }
        titleSize={26}
        tag={f >= W.approve ? <Tick p={1} size={34} /> : 'تأیید'}
        tagBg={f >= W.approve ? C.mint : C.butter}
        tagAt={L('L6')}
        tagW={150}
      />

      {/* the merged change lands on the main line: «روی سایت» */}
      <Badge f={f} cx={MERGE_X} cy={MAIN_Y} d={56} at={NEW_DOT_AT} bg={C.mint}>
        <span />
      </Badge>
      <Pill f={f} cx={MERGE_X} cy={MAIN_Y - 76} at={W.goes} text="روی سایت" bg={C.mint} size={26} />

      {/* L4: back to the third change · L6: approve */}
      <Pointer
        f={f}
        path={[
          { x: DX[4], y: MAIN_Y, at: W.back - 10 },
          { x: DX[2], y: MAIN_Y, at: BACK_AT },
        ]}
        outAt={BACK_AT + 12}
        move={14}
      />
      <Pointer
        f={f}
        path={[
          { x: 470, y: 790, at: W.approve - 26 },
          { x: BTN.x, y: BTN.y, at: W.approve },
        ]}
        outAt={W.approve + 14}
        move={16}
      />
    </div>
  );
}

/** Three lines of made-up text and two changes (added / removed) inside the pull-request card. */
function PrLines() {
  const bar = (w: number, c: string) => <div style={{ width: w, height: 6, borderRadius: 3, background: c }} />;
  const row = (bg: string, sign: string, w: number) => (
    <div
      dir="ltr"
      style={{
        width: 190,
        height: 19,
        borderRadius: 6,
        background: bg,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '0 8px',
        boxSizing: 'border-box',
      }}
    >
      <span
        style={{
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 16,
          color: C.ink,
          width: 10,
        }}
      >
        {sign}
      </span>
      <div style={{ width: w, height: 6, borderRadius: 3, background: C.ink2 }} />
    </div>
  );
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 5,
      }}
    >
      {bar(170, C.ink2)}
      {bar(130, C.line)}
      {bar(150, C.line)}
      <div style={{ height: 2 }} />
      {row(C.mint, '+', 120)}
      {row(C.coralSoft, '−', 96)}
    </div>
  );
}

/* ───────── the body ───────── */

function Body({ showBit }: { showBit: boolean }) {
  const f = useCurrentFrame();
  const bitIn = W.agent;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <Files f={f} />
      <Graph f={f} />

      {showBit && f >= bitIn && (
        <div
          style={{
            position: 'absolute',
            left: 130 - 75,
            top: 810 - 82,
            ...enter(f, bitIn, 16, 24, -30),
          }}
        >
          <Bit size={150} mood={f >= W.goes ? 'cheer' : 'happy'} hopAt={f >= W.goes ? W.goes : undefined} seed={4} />
        </div>
      )}

      <Caption f={f} caps={CAPS} />

      {/* voice */}
      <Audio src={staticFile('vo/clip04-fa.wav')} />

      {/* effects */}
      {W.files.map((t) => (
        <Sfx key={`p${t}`} at={t} name="paper" volume={0.4} />
      ))}
      {PRICE_AT.map((t) => (
        <Sfx key={`c${t}`} at={t} name="click" volume={0.4} />
      ))}
      <Sfx at={W.which} name="error" volume={0.35} />
      <Sfx at={W.tens} name="typing" volume={0.4} dur={45} />
      {DOT_AT.map((t) => (
        <Sfx key={`d${t}`} at={t} name="pop" volume={0.4} />
      ))}
      <Sfx at={BACK_AT} name="click" volume={0.45} />
      <Sfx at={W.branch} name="whoosh" volume={0.35} />
      <Sfx at={W.request} name="paper" volume={0.4} />
      <Sfx at={W.approve} name="click" volume={0.45} />
      <Sfx at={W.approve + 4} name="check" volume={0.4} />
      <Sfx at={W.goes} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/* ───────── the clip: intro, body, outro, music (kit/Frame) ───────── */

export const CLIP04_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);

export function Clip04({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip
      chapter={4}
      label="GitHub"
      bodyFrames={T.bodyFrames}
      star={L('L4')}
      outroLines={['هر تغییر ثبت می‌شه', 'قبل از انتشار، تو می‌بینی']}
      outroVoice="vo/clip04-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames}
      outroTiming={{ rows: T.outro.rows, button: T.outro.button }}
      showBit={showBit}
    >
      <Body showBit={showBit} />
    </ChapterClip>
  );
}
