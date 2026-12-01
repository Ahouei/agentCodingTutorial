import type { CSSProperties } from 'react';
import { center } from './Box';
import { Clock } from './glyphs';
import { C, DISPLAY } from './theme';

export type PartKind = 'menu' | 'hours' | 'book';
/** One of the three parts of the café page: «منو», «ساعت کاری», «رزرو میز» (horizontal, or `vertical` for cards). */
export function Part({ kind, w, h, vertical = false, style }: { kind: PartKind; w: number; h: number; vertical?: boolean; style?: CSSProperties }) {
  const bg = kind === 'menu' ? C.butterSoft : kind === 'hours' ? C.skySoft : C.mintSoft;
  const title = kind === 'menu' ? 'منو' : kind === 'hours' ? 'ساعت کاری' : 'رزرو میز';
  const art =
    kind === 'menu' ? (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
        {[1, 0.82, 0.9].map((k, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, flexDirection: 'row-reverse' }}>
            <div style={{ width: (vertical ? 120 : 150) * k, height: 5, borderRadius: 3, background: C.ink2 }} />
            <div style={{ width: 40, height: 5, borderRadius: 3, background: C.ink2 }} />
          </div>
        ))}
      </div>
    ) : kind === 'hours' ? (
      <Clock size={vertical ? 110 : 90} />
    ) : (
      <div style={{ width: 150, height: 64, background: C.coral, border: `4px solid ${C.ink}`, borderRadius: 18, ...center, fontFamily: DISPLAY, fontSize: 34, color: C.ink, paddingTop: 4, boxSizing: 'border-box' }}>رزرو</div>
    );
  return (
    <div
      dir="rtl"
      style={{ width: w, height: h, background: bg, border: `4px solid ${C.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', justifyContent: vertical ? 'space-evenly' : 'space-between', padding: vertical ? '10px 16px' : '0 26px', ...style }}
    >
      <span style={{ fontFamily: DISPLAY, fontSize: 40, color: C.ink }}>{title}</span>
      {art}
    </div>
  );
}
