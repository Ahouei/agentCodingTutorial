import { MONO } from './theme';

/** Persian text with Latin runs kept left-to-right (in JetBrains Mono, a touch smaller). */
export function Bidi({ s }: { s: string }) {
  const parts = s.split(/([A-Za-z][A-Za-z0-9 .\-:/@]*[A-Za-z0-9]|[A-Za-z])/g);
  return (
    <>
      {parts.map((p, i) =>
        /[A-Za-z]/.test(p) ? (
          <bdi key={i} dir="ltr" style={{ fontFamily: MONO, fontWeight: 700, fontSize: '0.78em' }}>
            {p}
          </bdi>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}
