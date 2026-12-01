# Clip kit

Shared pieces of the chapter-opener clips, extracted from `../Clip01.tsx` (which now uses them, pixel-identical).
Rules, audio, picture and checklist: `docs/content-v3/clips/README.md`. Style: `clip-01-fa.md` §2.

## A clip in outline

```tsx
import timing from './timing/clip07.json';
import { ChapterClip, Caption, lineStart, type Cap, type ClipTiming } from './kit';

const T = timing as ClipTiming;
const L = (id: string) => lineStart(T, id); // body frame where line `id` starts

function Body() {
  const f = useCurrentFrame(); // body frame (0 = first body frame = first sample of the voice)
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      {/* scenes … */}
      <Caption f={f} caps={CAPS} />
      <Audio src={staticFile('vo/clip07-fa.wav')} />
      {/* <Sfx at={…} name="whoosh" /> … */}
    </AbsoluteFill>
  );
}

export const CLIP07_FRAMES = clipFrames(T.bodyFrames, T.outro.voiceFrames);
export function Clip07({ showBit = true }: { showBit?: boolean }) {
  return (
    <ChapterClip chapter={7} label="Codex و Lovable" bodyFrames={T.bodyFrames} star={L('L4')}
      outroLines={['Codex چطوری کار می‌کنه', 'Lovable چطوری کار می‌کنه']} outroVoice="vo/clip07-outro-fa.wav"
      outroVoiceFrames={T.outro.voiceFrames} outroTiming={{ rows: T.outro.rows, button: T.outro.button }} showBit={showBit}>
      <Body />
    </ChapterClip>
  );
}
```

`ChapterClip` draws the intro (75 frames), the body Sequence, the outro (225 frames, or `outroVoiceFrames + 59` when the
outro voice is longer than clip 01's; it overlaps the body's last 8)
and both music tracks with the README §3 volumes. Nothing else needs to handle music.

## Pieces

| Name | File | What |
|---|---|---|
| `C`, `OUT`, `INOUT`, `clamp`, `DISPLAY`, `BODY`, `MONO`, `fa`, `useFonts` | theme.ts | palette, curves, fonts, Persian digits |
| `prog`, `enter`, `pop`, `fade`, `shake`, `press`, `typed` | motion.ts | frame → value helpers |
| `Box`, `sticker`, `center`, `rowAt` | Box.tsx | centre-addressed box, sticker look |
| `Bidi` | Bidi.tsx | Persian with Latin runs left-to-right (a run may start with digits: «2FA»); «←», «✓», «✗» drawn, since Lalezar has none |
| `Caption`, `Cap` | Caption.tsx | caption bar at y = 950; a cue's `text` is a string (through `Bidi`) or a ready-made node |
| `Sfx`, `FxName` | Sfx.tsx | one effect from `public/fx` |
| `Card` | Card.tsx | icon + title + tag card, optional strike and dim |
| `Strike` | Strike.tsx | coral diagonal over a card |
| `Phone`, `Notif` | Phone.tsx | phone (screen content via `screen`), notification |
| `Window`, `Browser`, `ChatWindow`, `RequestBubble`, `Caret` | Window.tsx | window with dots, agent title (`titleSize`, 34; raise it for a scaled-down window), typed address and padlock |
| `StepRow` | StepRow.tsx | tick row with optional «تأیید» button |
| `Pill` | Pill.tsx | small coloured label |
| `BigLine` | BigLine.tsx | very large line with a coral underline under one word |
| `Badge` | Badge.tsx | small circle with a number or sign |
| `Pointer` | Pointer.tsx | the dot that moves to buttons and clicks |
| `Part` | Part.tsx | café page parts: menu, hours, booking |
| `Handset`, `Bubble`, `Clock`, `Tick`, `Cross`, `QuestionMark`, `BigQuestion`, `Building`, `Laptop`, `Coins`, `Hourglass` | glyphs.tsx | icons |
| `Intro`, `Outro`, `musicVolumes`, `ChapterClip`, `clipFrames`, `outroFrames`, `INTRO`, `OUTRO` | Frame.tsx | the shared frame |
| `ClipTiming`, `lineStart`, `lineEnd` | timing.ts | the timing file |

## Scripts (`video/scripts/`)

- `clip_text.py N [--body|--outro]`: the clip's narration, exactly as in the scenario.
- `vo_process.py raw.mp3 public/vo/clipNN-fa.wav`: the README §3 chain, once; pauses over 0.6 s cut to 0.45 s.
- `vo_timing.py N`: line timings → `src/clips/timing/clipNN.json` (prints what it measured).
- `render_clip.sh NN slug`: render, web version, poster; prints length, size, loudness.
- `stills.cjs CompId outDir frame…`: still frames (bundles once). Frames are composition frames (intro = 75).
