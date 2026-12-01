/**
 * The chapter's opening clip (docs/content-v3/clips/).
 * Shown only when a clip file for this chapter is listed in /media/ch/manifest.json, so a chapter
 * whose clip is not built yet shows nothing, with no empty box. Nothing is downloaded until the
 * learner presses play, and nothing plays by itself. Once watched, the clip folds to one line.
 */
import { useEffect, useRef, useState } from 'react';
import { useApp, useTx } from '../lib/app';
import { readStore, writeStore } from '../lib/storage';

type Clip = { src: string; poster: string };
type Manifest = { clips?: Record<string, Partial<Record<'fa' | 'en', Clip>>> };

let manifest: Promise<Manifest> | null = null;
const loadManifest = (): Promise<Manifest> =>
  (manifest ??= fetch('/media/ch/manifest.json')
    .then((r): Promise<Manifest> | Manifest => (r.ok ? (r.json() as Promise<Manifest>) : {}))
    .catch((): Manifest => ({})));

const SEEN_KEY = 'act:clips';
const isSeen = (v: unknown): v is Record<string, true> => typeof v === 'object' && v !== null && !Array.isArray(v);

export function ChapterClip({ slug, onStart }: { slug: string; onStart: () => void }) {
  const tx = useTx();
  const { lang } = useApp();
  const [clip, setClip] = useState<{ clip: Clip; lang: 'fa' | 'en' } | null>(null);
  const [seen, setSeen] = useState(() => !!readStore<Record<string, true>>(SEEN_KEY, {}, isSeen)[slug]);
  const [open, setOpen] = useState(!seen);
  const [state, setState] = useState<'poster' | 'playing' | 'ended'>('poster');
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let alive = true;
    loadManifest().then((m) => {
      if (!alive) return;
      const c = m.clips?.[slug];
      // The clip in the reader's language if it exists, otherwise the Persian one, labelled.
      const pick = c?.[lang] ? { clip: c[lang]!, lang } : c?.fa ? { clip: c.fa, lang: 'fa' as const } : null;
      setClip(pick);
    });
    return () => {
      alive = false;
    };
  }, [slug, lang]);

  if (!clip) return null;
  const markSeen = () => {
    setSeen(true);
    writeStore(SEEN_KEY, { ...readStore<Record<string, true>>(SEEN_KEY, {}, isSeen), [slug]: true });
  };
  const play = () => {
    setState('playing');
    // The element exists only after this render; play once it is there.
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  };
  const otherLang = clip.lang !== lang;

  if (!open)
    return (
      <div className="ch-clip ch-clip--folded">
        <button type="button" className="btn btn--small btn--ghost" onClick={() => setOpen(true)}>
          <PlayGlyph /> {tx('کلیپ این فصل را دوباره ببینید', 'Watch this chapter’s clip again')}
        </button>
      </div>
    );

  return (
    <figure className="ch-clip">
      <div className="ch-clip-frame sticker">
        {state === 'poster' ? (
          <button type="button" className="ch-clip-poster" onClick={play} aria-label={tx('پخش کلیپ این فصل', 'Play this chapter’s clip')}>
            <img src={clip.clip.poster} alt="" width={1080} height={1080} loading="lazy" decoding="async" />
            <span className="ch-clip-play" aria-hidden>
              <PlayGlyph size={34} />
            </span>
          </button>
        ) : (
          <video
            ref={video}
            src={clip.clip.src}
            poster={clip.clip.poster}
            controls
            playsInline
            preload="auto"
            lang={clip.lang}
            onEnded={() => {
              setState('ended');
              markSeen();
            }}
          />
        )}
        {state === 'ended' && (
          <div className="ch-clip-end">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setOpen(false);
                onStart();
              }}
            >
              {tx('شروع فصل', 'Start the chapter')}
            </button>
            <button type="button" className="btn btn--small btn--ghost" onClick={play}>
              {tx('دوباره', 'Replay')}
            </button>
          </div>
        )}
      </div>
      <figcaption className="ch-clip-cap">
        {tx('کلیپ کوتاه این فصل، با صدا', 'A short clip for this chapter, with sound')}
        {otherLang && <span className="chip">{tx('فارسی', 'In Persian')}</span>}
        {seen && state !== 'playing' && (
          <button type="button" className="ch-clip-fold" onClick={() => setOpen(false)}>
            {tx('بستن', 'Hide')}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

function PlayGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
