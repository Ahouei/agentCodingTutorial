import { useEffect, useState } from 'react';
import { Easing, continueRender, delayRender, interpolate, staticFile } from 'remotion';

/** Shared look for every film in `video/`: the site's sticker palette, the two motion curves and the fonts. */
export const C = {
  paper: '#fbf6ee',
  paper2: '#f4ebdd',
  card: '#fffdf9',
  ink: '#2a211b',
  ink2: '#6b5e52',
  coral: '#ef6a4c',
  coralSoft: '#fde3da',
  butter: '#ffd36a',
  butterSoft: '#fff2cc',
  mint: '#8fd5b5',
  mintInk: '#2c7a57',
  mintSoft: '#ddf3e8',
  sky: '#a6cdf3',
  skySoft: '#e1eefb',
  blush: '#f6bccb',
  blushSoft: '#fde6ec',
  line: '#e6d9c6',
  screen: '#243530',
  coffee: '#8a5a3b',
};

/** Enter and leave. */
export const OUT = Easing.bezier(0.23, 1, 0.32, 1);
/** Movement on screen. */
export const INOUT = Easing.bezier(0.77, 0, 0.175, 1);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
/** 0 → 1 from `start` over `dur` frames, ease-out. */
export const rise = (f: number, start: number, dur = 16) => interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: OUT });

/** Loads the self-hosted fonts once; rendering waits for them. Families: Lalezar, Vazir, Fraunces, Nunito, Mono. */
export function useFonts() {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const ar = 'U+0600-06FF, U+200C-200E, U+FB50-FDFF, U+FE70-FEFF';
    const lat = 'U+0000-00FF, U+2010-2027';
    const faces = [
      new FontFace('Lalezar', `url(${staticFile('fonts/lalezar-arabic-400-normal.woff2')})`, { unicodeRange: ar }),
      new FontFace('Lalezar', `url(${staticFile('fonts/lalezar-latin-400-normal.woff2')})`, { unicodeRange: lat }),
      new FontFace('Vazir', `url(${staticFile('fonts/vazirmatn-arabic-wght-normal.woff2')})`, { weight: '100 900', unicodeRange: ar }),
      new FontFace('Vazir', `url(${staticFile('fonts/vazirmatn-latin-wght-normal.woff2')})`, { weight: '100 900', unicodeRange: lat }),
      new FontFace('Fraunces', `url(${staticFile('fonts/fraunces-latin-wght-normal.woff2')})`, { weight: '100 900' }),
      new FontFace('Nunito', `url(${staticFile('fonts/nunito-latin-wght-normal.woff2')})`, { weight: '200 1000' }),
      new FontFace('Mono', `url(${staticFile('fonts/jetbrains-mono-latin-wght-normal.woff2')})`, { weight: '100 900' }),
    ];
    Promise.all(faces.map((f) => f.load().then((l) => document.fonts.add(l))))
      .then(() => continueRender(handle))
      .catch((e) => {
        console.error(e);
        continueRender(handle);
      });
  }, [handle]);
}
