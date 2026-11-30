/**
 * Dumps every chapter as an addressed, human-readable Markdown file.
 * Run: npm run dump:content [-- fa|en] [outDir]
 *
 * Each block is printed under its address: [<chapter-slug>/<section-id>#<index> · <type>].
 * Reviewers and agents use these addresses to point at an exact block
 * (see docs/content-v3/). Indexes shift when blocks are added or removed, so
 * re-run this after every edit and never trust an address from an older dump.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { foundations } from '../src/content/chapters/foundations.ts';
import { platform } from '../src/content/chapters/platform.ts';
import { workshop } from '../src/content/chapters/workshop.ts';
import { building } from '../src/content/chapters/building.ts';
import { shipping } from '../src/content/chapters/shipping.ts';
import { beFound, comparePlatforms } from '../src/content/chapters/extra.ts';
import type { Block, Chapter, L, QuizItem } from '../src/content/types.ts';

const lang = (process.argv[2] === 'en' ? 'en' : 'fa') as 'fa' | 'en';
const out = process.argv[3] ?? `docs/content-v3/current-${lang}`;
mkdirSync(out, { recursive: true });

const ALL: Chapter[] = [...foundations, ...platform, comparePlatforms, ...workshop, ...building, ...shipping, beFound];
// The course order lives in src/content/index.ts; read it so there is one source of truth.
const orderSrc = readFileSync('src/content/index.ts', 'utf8').match(/const ORDER = \[([\s\S]*?)\]/)?.[1] ?? '';
const ORDER = [...orderSrc.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
const CHAPTERS = ORDER.map((slug) => ALL.find((c) => c.slug === slug)!).filter(Boolean);

const t = (l?: L) => (l ? l[lang] : '');
const quiz = (q: QuizItem) =>
  `${t(q.q)}\n${q.options.map((o, i) => `  ${i === q.answer ? '✓' : ' '} ${t(o)}${q.why ? ` ⟶ ${t(q.why[i])}` : ''}`).join('\n')}\n  explain: ${t(q.explain)}`;

function blk(b: Block, addr: string): string {
  const tag = b.type === 'callout' ? `callout:${b.tone}` : b.type === 'widget' ? `widget:${b.id}` : b.type;
  const h = `\n[${addr} · ${tag}]\n`;
  switch (b.type) {
    case 'p':
    case 'h':
      return h + t(b.text);
    case 'callout':
      return h + (b.title ? `**${t(b.title)}** ` : '') + t(b.text);
    case 'list':
      return h + b.items.map((i) => `- ${t(i)}`).join('\n');
    case 'steps':
      return h + b.items.map((i, n) => `${n + 1}. ${t(i.title)} — ${t(i.text)}`).join('\n');
    case 'terms':
      return h + b.items.map((i) => `- ${i.term}: ${t(i.def)}`).join('\n');
    case 'compare':
      return h + b.headers.map(t).join(' | ') + '\n' + b.rows.map((r) => r.map(t).join(' | ')).join('\n');
    case 'prompt':
      return h + `(${t(b.title)})\n${t(b.text)}`;
    case 'code':
      return h + '```' + b.lang + '\n' + b.code + '\n```' + (b.caption ? `\n${t(b.caption)}` : '');
    case 'widget':
      return h;
    case 'quiz':
      return h + quiz(b);
    case 'path':
      return (
        h +
        'CODEX:' + b.codex.map((x, i) => blk(x, `${addr}.codex${i}`)).join('') +
        '\nLOVABLE:' + b.lovable.map((x, i) => blk(x, `${addr}.lovable${i}`)).join('')
      );
    case 'review':
      return h + t(b.title) + '\n' + b.items.map((q, i) => `Q${i}: ${quiz(q)}`).join('\n');
    case 'links':
      return h + b.items.map((i) => `- ${i.label} ${i.url}`).join('\n');
    default:
      return h + JSON.stringify(b);
  }
}

CHAPTERS.forEach((c, n) => {
  let s = `# ${n + 1}. ${c.slug} — ${t(c.title)} (act ${c.act}, ${c.minutes} min)\n`;
  s += `tagline: ${t(c.tagline)}\nmascotLine: ${t(c.mascotLine)}\n`;
  if (c.mission) s += `mission.outcome: ${t(c.mission.outcome)}\nmission.cafe: ${t(c.mission.cafe)}\n`;
  if (c.voice) s += `voice: ${c.voice.src} ${c.voice.from ?? 0}–${c.voice.to ?? ''}s\n`;
  if (c.warmup) s += `warmup: ${quiz(c.warmup)}\n`;
  for (const sec of c.sections) s += `\n## §${sec.id} — ${t(sec.title)}\n${sec.blocks.map((b, i) => blk(b, `${c.slug}/${sec.id}#${i}`)).join('\n')}\n`;
  s += `\nconnects: ${t(c.connects)}\ntakeaways:\n${c.takeaways.map((x) => `- ${t(x)}`).join('\n')}\n`;
  writeFileSync(`${out}/${String(n + 1).padStart(2, '0')}-${c.slug}.md`, s);
});
console.log(`Wrote ${CHAPTERS.length} chapters (${lang}) to ${out}`);
