import { C, DISPLAY } from './theme';

/** Small line icons in the sticker style. */
export const Handset = ({ size = 30, color = C.ink, slash = false }: { size?: number; color?: string; slash?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M10 8 q-3 14 7 23 q8 6 15 2" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <path d="M9 7 l5 6 M27 28 l6 5" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    {slash && <path d="M6 34 L34 6" stroke={color} strokeWidth="4.5" strokeLinecap="round" />}
  </svg>
);
export const Bubble = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M6 8 h28 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-14 l-8 7 v-7 h-6 a4 4 0 0 1 -4 -4 v-12 a4 4 0 0 1 4 -4 z" fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
  </svg>
);
export const Clock = ({ size = 90 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90">
    <circle cx="45" cy="45" r="40" fill={C.card} stroke={C.ink} strokeWidth="5" />
    <path d="M45 45 V22 M45 45 L61 54" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
  </svg>
);
/** A tick drawn by `p` (0 → 1). */
export const Tick = ({ p, size = 30 }: { p: number; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <path d="M6 16 l6 6 l12 -13" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - p)} />
  </svg>
);
/** A cross drawn by `p` (0 → 1), the twin of `Tick`. */
export const Cross = ({ p = 1, size = 30, color = C.ink }: { p?: number; size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <path d="M8 8 L22 22 M22 8 L8 22" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray="42" strokeDashoffset={42 * (1 - p)} />
  </svg>
);
/** The Persian question mark «؟» drawn as a path (a mirrored «?»), so it can be centred exactly (clips 15, 18). */
export const QuestionMark = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30">
    <g transform="translate(1.1 0)">
      <path d="M20 9.5 a5.5 5.5 0 1 0 -7 5.3 c-1.2 0.5 -2 1.5 -2 3 v1.6" fill="none" stroke={C.ink} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="11" cy="25" r="2.6" fill={C.ink} />
    </g>
  </svg>
);
/** The big coral «؟» with an ink outline (clip 01 scene 6; clips 02, 08). */
export const BigQuestion = ({ size = 260 }: { size?: number }) => (
  <span style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color: C.coral, WebkitTextStroke: `5px ${C.ink}`, paintOrder: 'stroke fill' }}>؟</span>
);
/** The office building (clip 01, the design company). */
export const Building = () => (
  <svg width={140} height={170} viewBox="0 0 140 170">
    <rect x="3" y="3" width="134" height="164" rx="10" fill={C.sky} stroke={C.ink} strokeWidth="5" />
    {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={26 + c * 54} y={22 + r * 44} width="34" height="28" rx="5" fill={C.card} stroke={C.ink} strokeWidth="4" />))}
  </svg>
);
/** The laptop with «</>» (clip 01, the programmer friend). */
export const Laptop = () => (
  <svg width={210} height={150} viewBox="0 0 210 150">
    <rect x="20" y="4" width="170" height="110" rx="12" fill={C.ink} />
    <text x="105" y="74" textAnchor="middle" fontFamily="Mono, monospace" fontWeight="700" fontSize="44" fill={C.card}>
      {'</>'}
    </text>
    <path d="M4 142 L24 118 H186 L206 142 Z" fill={C.card} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
  </svg>
);
/** Three stacked coins (price tag). */
export const Coins = () => (
  <div style={{ display: 'flex', flexDirection: 'row-reverse' }}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ width: 40, height: 40, borderRadius: '50%', background: C.card, border: `4px solid ${C.ink}`, marginInlineStart: i ? -20 : 0, boxSizing: 'border-box' }} />
    ))}
  </div>
);
export const Hourglass = () => (
  <svg width={34} height={44} viewBox="0 0 34 44">
    <path d="M4 3 H30 L19 22 L30 41 H4 L15 22 Z" fill={C.card} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
  </svg>
);
