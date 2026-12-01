import type { CSSProperties, ReactNode } from 'react';
import { interpolate } from 'remotion';
import { Box, center, sticker } from './Box';
import { prog } from './motion';
import { C, MONO, BODY, clamp } from './theme';

export type Address = {
  /** The full address, e.g. `cafe-sahar.ir`. */
  text: string;
  /** How many characters are visible (use `typed()` or a number). */
  chars?: number;
  /** Frame the padlock closes and turns mint (8 frames, with a 1 → 1.2 → 1 pulse). Omit: stays open and grey. */
  lockAt?: number;
  opacity?: number;
};

/**
 * The window of clips 01's scenes 7–10, at any size: card, radius 28, sticker; a paper2 title bar with three dots on
 * the left; on the right an optional agent title («AI Agent» and a mint dot); in the middle an optional address bar.
 * `children` are drawn inside the window under the title bar (normal flow, clipped).
 */
export function Window({
  f,
  cx = 540,
  cy,
  w,
  h,
  bar = 72,
  title,
  titleOpacity = 1,
  titleSize = 34,
  address,
  style,
  children,
}: {
  f: number;
  cx?: number;
  cy: number;
  w: number;
  h: number;
  bar?: number;
  title?: string;
  titleOpacity?: number;
  /** Title font size (34). Raise it when the window is drawn scaled down, so the title stays readable. */
  titleSize?: number;
  address?: Address;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const lockAt = address?.lockAt ?? 1e9;
  const locked = prog(f, lockAt, 8);
  const chars = address ? (address.chars ?? address.text.length) : 0;
  return (
    <Box cx={cx} cy={cy} w={w} h={h} style={{ ...sticker(C.card), overflow: 'hidden', ...style }}>
      <div style={{ height: bar, background: C.paper2, borderBottom: `3px solid ${C.ink}`, position: 'relative' }}>
        <div style={{ position: 'absolute', left: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
          {[C.coral, C.butter, C.mint].map((c) => (
            <div key={c} style={{ width: 16, height: 16, borderRadius: '50%', background: c, border: `2px solid ${C.ink}` }} />
          ))}
        </div>
        {title !== undefined && (
          <div style={{ position: 'absolute', right: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 14, flexDirection: 'row-reverse', opacity: titleOpacity }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: C.mint, border: `3px solid ${C.ink}`, boxSizing: 'border-box' }} />
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: titleSize, color: C.ink }}>{title}</span>
          </div>
        )}
        {address && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, ...center, opacity: address.opacity ?? 1 }}>
            <div dir="ltr" style={{ width: Math.min(540, w - 260), height: 52, borderRadius: 26, background: C.card, border: `3px solid ${C.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', overflow: 'hidden' }}>
              <svg width={28} height={34} viewBox="0 0 28 34" style={{ flex: 'none', transform: `scale(${interpolate(f - lockAt, [0, 4, 8], [1, 1.2, 1], clamp)})` }}>
                <path d={`M7 ${16 - 6 * (1 - locked)} v-5 a7 7 0 0 1 14 0 v${5}`} fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
                <rect x="2" y="14" width="24" height="18" rx="5" fill={locked > 0.5 ? C.mint : C.line} stroke={C.ink} strokeWidth="3.5" />
              </svg>
              <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.ink, whiteSpace: 'nowrap' }}>{address.text.slice(0, chars)}</span>
            </div>
          </div>
        )}
      </div>
      {children}
    </Box>
  );
}

/** A browser: `Window` with an address bar (84 px bar). */
export function Browser(props: Omit<Parameters<typeof Window>[0], 'address' | 'bar'> & { address: Address; bar?: number }) {
  return <Window bar={84} {...props} />;
}

/** The agent chat: `Window` titled «AI Agent» (or another `title`, e.g. «Chat»). */
export function ChatWindow(props: Omit<Parameters<typeof Window>[0], 'title'> & { title?: string }) {
  return <Window {...props} title={props.title ?? 'AI Agent'} />;
}

/** A blinking caret (4 × 40, on for 15 frames, off for 15). */
export function Caret({ f, x, y }: { f: number; x: number; y: number }) {
  return Math.floor(f / 15) % 2 === 0 ? <div style={{ position: 'absolute', left: x, top: y, width: 4, height: 40, background: C.ink }} /> : null;
}

/** The request bubble (butterSoft, radius 18, 4 px outline): `text` as typed so far, with a blinking caret until `full`. */
export function RequestBubble({ f, cx, cy, w = 560, h = 88, text, full, style }: { f: number; cx: number; cy: number; w?: number; h?: number; text: string; full: string; style?: CSSProperties }) {
  const caretOn = Math.floor(f / 15) % 2 === 0;
  return (
    <Box cx={cx} cy={cy} w={w} h={h} style={{ background: C.butterSoft, border: `4px solid ${C.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', padding: '0 26px', direction: 'rtl', fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.ink, whiteSpace: 'nowrap', ...style }}>
      {text}
      {text.length < full.length && caretOn && <span style={{ display: 'inline-block', width: 4, height: 40, background: C.ink, marginInlineStart: 4 }} />}
    </Box>
  );
}
