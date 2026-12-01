import { Audio, Sequence, staticFile } from 'remotion';

/** The effects in video/public/fx (README §3). Volume 0.25–0.5, always under the voice. */
export type FxName = 'pop' | 'whoosh' | 'notify' | 'buzz' | 'paper' | 'error' | 'click' | 'scratch' | 'typing' | 'check' | 'lock' | 'success';

/** One effect at frame `at` (of the enclosing Sequence). `dur` cuts it (use it to trim `typing`). */
export function Sfx({ at, name, volume = 0.35, dur = 70 }: { at: number; name: FxName; volume?: number; dur?: number }) {
  return (
    <Sequence from={at} durationInFrames={dur} layout="none">
      <Audio src={staticFile(`fx/${name}.mp3`)} volume={volume} />
    </Sequence>
  );
}
