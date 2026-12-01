import { useEffect, useState } from 'react';
import { Easing, continueRender, delayRender, staticFile } from 'remotion';

/** Palette, curves and fonts of every chapter clip (docs/content-v3/clips/clip-01-fa.md §2). */
export const C = {
  paper: '#fbf6ee',
  paper2: '#f4ebdd',
  card: '#fffdf9',
  ink: '#2a211b',
  ink2: '#6b5e52',
  line: '#e6d9c6',
  coral: '#ef6a4c',
  coralSoft: '#fde3da',
  mint: '#8fd5b5',
  mintSoft: '#ddf3e8',
  butter: '#ffd36a',
  butterSoft: '#fff2cc',
  sky: '#a6cdf3',
  skySoft: '#e1eefb',
  blush: '#f6bccb',
  coffee: '#8a5a3b',
};
/** Enter and leave. */
export const OUT = Easing.bezier(0.23, 1, 0.32, 1);
/** Movement on screen. */
export const INOUT = Easing.bezier(0.77, 0, 0.175, 1);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const DISPLAY = 'Lalezar, Vazir, serif';
export const BODY = 'Vazir, sans-serif';
export const MONO = 'Mono, monospace';
export const STICKER = `8px 8px 0 ${C.ink}`;
/** Western digits → Persian digits. */
export const fa = (n: number | string) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

/** Loads the self-hosted fonts; rendering waits for them. Call once, in the clip's root component. */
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
