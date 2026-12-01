import type { ReactNode } from 'react';
import { C, MONO } from './theme';

/**
 * Signs that Lalezar has no glyph for, drawn instead (em-sized, so they follow the font size):
 * «←» an arrow pointing left (the flow of a right-to-left chain), «✓» an ink tick, «✗» a coral cross.
 */
const SIGN: Record<string, ReactNode> = {
  '←': (
    <svg width="0.85em" height="0.5em" viewBox="0 0 44 26" style={{ overflow: 'visible', verticalAlign: '0.05em' }}>
      <path d="M39 13 H5 M16 3.5 L5 13 L16 22.5" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  '✓': (
    <svg width="0.88em" height="0.88em" viewBox="0 0 30 30" style={{ verticalAlign: '-0.12em' }}>
      <path d="M6 16 l6 6 l12 -13" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  '✗': (
    <svg width="0.85em" height="0.85em" viewBox="0 0 30 30" style={{ verticalAlign: '-0.1em' }}>
      <path d="M8 8 L22 22 M22 8 L8 22" fill="none" stroke={C.coral} strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),
};

/** A Persian part: plain text, or text with drawn signs in place of «←», «✓» and «✗». */
function Persian({ s }: { s: string }) {
  if (!/[←✓✗]/.test(s)) return <span>{s}</span>;
  return (
    <span>
      {s.split(/([←✓✗])/).map((p, i) => (p in SIGN ? <span key={i}>{SIGN[p]}</span> : p))}
    </span>
  );
}

/**
 * Persian text with Latin runs kept left-to-right (in JetBrains Mono, a touch smaller). A Latin run may start with
 * digits («2FA», «404»), so it is not split and flipped.
 */
export function Bidi({ s }: { s: string }) {
  const parts = s.split(/([0-9]*[A-Za-z][A-Za-z0-9 .\-:/@]*[A-Za-z0-9]|[0-9]*[A-Za-z])/g);
  return (
    <>
      {parts.map((p, i) =>
        /[A-Za-z]/.test(p) ? (
          <bdi key={i} dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: '0.78em' }}>
            {p}
          </bdi>
        ) : (
          <Persian key={i} s={p} />
        ),
      )}
    </>
  );
}
