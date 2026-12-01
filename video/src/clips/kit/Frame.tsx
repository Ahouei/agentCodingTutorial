import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Bit } from '../../Bit';
import { Bidi } from './Bidi';
import { Box, center, sticker } from './Box';
import { Tick } from './glyphs';
import { enter, fade, pop, prog } from './motion';
import { Sfx } from './Sfx';
import { C, DISPLAY, clamp, fa, useFonts } from './theme';

/* ───────── the shared frame around every chapter clip (README §1, clip-01-fa.md §8) ───────── */

export const INTRO = 75;
export const OUTRO = 225;
/**
 * Outro length for an outro voice of `voiceFrames`: 225 (README §1), or longer when the voice needs it, so that the
 * full theme always gets the same tail as clip 01 (its 166-frame outro voice fits 225 exactly).
 */
export const outroFrames = (voiceFrames: number) => Math.max(OUTRO, voiceFrames + 59);
/** Frames of silence after the last body word (README §1: body = voice + 30). */
export const BODY_TAIL = 30;

/**
 * Intro (75 frames): Bit assembles and hops, «از صفر تا قهرمان», the label «فصل N · label». No narration.
 * `variant: 'finale'` (clip 20): starts with `success` instead of `pop`, Bit cheers from the first frame.
 */
export function Intro({ chapter, label, variant = 'normal' }: { chapter: number; label: string; variant?: 'normal' | 'finale' }) {
  const f = useCurrentFrame();
  const out = fade(f, 64, 75);
  const finale = variant === 'finale';
  return (
    <AbsoluteFill style={{ background: C.paper, opacity: out, transform: `scale(${1 + 0.04 * (1 - out)})` }}>
      <div style={{ position: 'absolute', left: 540 - 120, top: 400 - 150 }}>
        <Bit size={240} mood={finale || f >= 36 ? 'cheer' : 'happy'} assemble={prog(f, 4, 30)} hopAt={36} />
      </div>
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 640, height: 0, ...center, ...enter(f, 22, 16) }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 120, color: C.ink, whiteSpace: 'nowrap' }}>از صفر تا قهرمان</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 800, height: 0, ...center }}>
        <div dir="rtl" style={{ ...sticker(C.butter, 18), padding: '12px 40px 8px', fontFamily: DISPLAY, fontSize: 52, color: C.ink, whiteSpace: 'nowrap', ...enter(f, 38, 14) }}>
          {/* a label with Latin (e.g. «GitHub») keeps it left-to-right; a Persian-only label is plain text */}
          {/[A-Za-z]/.test(label) ? (
            <Bidi s={`فصل ${fa(chapter)} · ${label}`} />
          ) : (
            <>
              فصل {fa(chapter)} · {label}
            </>
          )}
        </div>
      </div>
      <Sfx at={6} name={finale ? 'success' : 'pop'} volume={finale ? 0.3 : 0.5} />
      <Sfx at={36} name="success" volume={0.3} />
    </AbsoluteFill>
  );
}

/** Outro timing, in outro frames (the outro voice starts at frame 6). Clip 01: rows 30 and 88, button 146. */
export type OutroTiming = { rows: [number, number]; button: number };

/**
 * Outro (225 frames): «تو این فصل», two rows that tick with the narration, the coral «شروع فصل» button, Bit, the course name.
 * `voice`: path under public/ (e.g. `vo/clip02-outro-fa.wav`), played from frame 6.
 */
export function Outro({ lines, voice, timing = { rows: [30, 88], button: 146 }, showBit = true }: { lines: [string, string]; voice: string; timing?: OutroTiming; showBit?: boolean }) {
  const f = useCurrentFrame();
  const rows = [
    { text: lines[0], at: timing.rows[0], cy: 410 },
    { text: lines[1], at: timing.rows[1], cy: 570 },
  ];
  const b = timing.button;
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
            <span style={{ fontFamily: DISPLAY, fontSize: 54, color: C.ink, paddingTop: 6, whiteSpace: 'nowrap' }}>
              <Bidi s={r.text} />
            </span>
          </Box>
        );
      })}
      <Box cx={showBit ? 610 : 540} cy={770} w={440} h={120} style={{ ...sticker(C.coral, 28), ...center, fontFamily: DISPLAY, fontSize: 64, color: C.ink, paddingTop: 6, opacity: prog(f, b, 8), transform: `scale(${pop(f, b, 12, 1.08)})` }}>
        شروع فصل
      </Box>
      {showBit && f >= b - 6 && (
        <div style={{ position: 'absolute', left: 270 - 85, top: 770 - 100, ...enter(f, b - 6, 12, 24) }}>
          <Bit size={170} mood="cheer" hopAt={b + 4} seed={1} />
        </div>
      )}
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 950, height: 0, ...center, opacity: prog(f, b + 4, 14) }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 46, color: C.ink2 }}>از صفر تا قهرمان</span>
      </div>
      <Sequence from={6} layout="none">
        <Audio src={staticFile(voice)} />
      </Sequence>
      <Sfx at={0} name="whoosh" />
      <Sfx at={rows[0].at + 8} name="check" volume={0.4} />
      <Sfx at={rows[1].at + 8} name="check" volume={0.4} />
      <Sfx at={b} name="success" volume={0.4} />
    </AbsoluteFill>
  );
}

/**
 * Music (README §3, clip-01-fa.md §9): the full theme where nobody speaks (intro at 0.5; after the last outro word at
 * 0.45, fading in the last 20 frames), the "bed" copy under the voice at 0.07, rising to 0.11 from ★.
 * All frames are absolute (clip frames). `star` is the ★ moment; `voiceEnd` the end of the outro narration.
 */
export function musicVolumes({ total, star, voiceEnd }: { total: number; star: number; voiceEnd: number }) {
  const full = (f: number) => interpolate(f, [0, 8, 58, 84, voiceEnd, voiceEnd + 14, total - 22, total - 2], [0, 0.5, 0.5, 0, 0, 0.45, 0.45, 0], clamp);
  const bed = (f: number) => interpolate(f, [58, 84, star, star + 30, voiceEnd, voiceEnd + 14], [0, 0.07, 0.07, 0.11, 0.11, 0], clamp);
  return { full, bed };
}

/**
 * A whole chapter clip: intro, body, outro, music. The body is drawn in its own Sequence (its frame 0 is the first
 * body frame); `star` is in body frames. `outroVoiceFrames` is the length of the outro voice file in frames.
 */
export function ChapterClip({
  chapter,
  label,
  bodyFrames,
  star,
  outroLines,
  outroVoice,
  outroVoiceFrames,
  outroTiming,
  showBit = true,
  variant = 'normal',
  children,
}: {
  chapter: number;
  label: string;
  bodyFrames: number;
  star: number;
  outroLines: [string, string];
  outroVoice: string;
  outroVoiceFrames: number;
  outroTiming?: OutroTiming;
  showBit?: boolean;
  variant?: 'normal' | 'finale';
  children: ReactNode;
}) {
  useFonts();
  const outro = outroFrames(outroVoiceFrames);
  const total = INTRO + bodyFrames + outro;
  const { full, bed } = musicVolumes({ total, star: INTRO + star, voiceEnd: INTRO + bodyFrames + outroVoiceFrames + 9 });
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <Sequence durationInFrames={INTRO}>
        <Intro chapter={chapter} label={label} variant={variant} />
      </Sequence>
      <Sequence from={INTRO} durationInFrames={bodyFrames}>
        {children}
      </Sequence>
      <Sequence from={INTRO + bodyFrames - 8} durationInFrames={outro + 8}>
        <Outro lines={outroLines} voice={outroVoice} timing={outroTiming} showBit={showBit} />
      </Sequence>
      <Audio src={staticFile('music/theme.mp3')} volume={full} loop />
      <Audio src={staticFile('music/theme-bed.mp3')} volume={bed} loop />
    </AbsoluteFill>
  );
}
/** Total frames of a chapter clip whose body lasts `bodyFrames` and whose outro voice lasts `outroVoiceFrames`. */
export const clipFrames = (bodyFrames: number, outroVoiceFrames = 166) => INTRO + bodyFrames + outroFrames(outroVoiceFrames);
