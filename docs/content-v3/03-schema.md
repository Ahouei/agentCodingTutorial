# Schema, renderer, validator and generators

Everything here is small and additive. Nothing existing changes shape, so no chapter breaks while the work is in progress.

Touch points, for every new block type:

| File | What to add |
|---|---|
| `src/content/types.ts` | The type, with a doc comment |
| `src/components/blocks/Blocks.tsx` | A `case` in `BlockView` and its component |
| `src/components/blocks/blocks.css` | Styles, with existing tokens, logical properties, both palettes, dark mode |
| `scripts/validate-content.ts` | `checkBlock`, `textOf`, and the rules in §5 |
| `scripts/dump-content.ts` | A `case` in `blk` |
| `scripts/gen-meta.ts` | Nothing, unless the block should feed Bit's context: `story` should (add its text to `gist`) |
| `AGENTS.md` | One line under Rules |

## 1. `story` block

```ts
/**
 * A short scene from Sahar's story (docs/content-v3/02-story-and-style.md).
 * Opens every chapter and may appear once or twice more where an incident happens.
 * 40 to 90 Persian words. Sets up the problem; never explains the solution.
 */
| { type: 'story'; text: L }
```

**Render.** A card in the sticker style, visibly different from a `callout`: a small coffee-cup glyph (new entry in the
existing inline glyph set, drawn like `ToneGlyph`), the eyebrow «داستان کافه سحر» / "Café Sahar's story", then the text
through `Rich`. Serif italic is not available in Vazirmatn; mark it with the card style and a hairline at the inline-start
edge, not with a font change. No animation of its own; it sits inside the existing `Reveal` only when it is the first block
of the chapter. `lang`/`dir` follow the page.

**Accessibility.** `<aside aria-label="داستان کافه سحر">`. It is content, not decoration: screen readers read it in order.

**Validator.** Every chapter's first block of its first section is a `story` (error after U6; warning before). At most three
per chapter. 25 to 110 words in `fa` (warn outside).

## 2. `checkpoint` block

```ts
/**
 * "What you should have now": three to six things the learner can see for themselves.
 * Closes a doing section. Not saved; it is a list to check against, not a task tracker.
 */
| { type: 'checkpoint'; items: L[] }
```

**Render.** Eyebrow «الان باید این‌ها را داشته باشید» / "You should now have", then a list with a tick glyph per item
(decorative, `aria-hidden`). Plain list semantics (`<ul>`). No checkboxes, no storage: the setup checklist lab already
covers saved ticking, and a second saved list would need its own progress keys.

**Validator.** Three to six items. Required in chapters 9, 10, 14, 16, 17 (error after their unit lands).

## 3. Skippable sections

```ts
export type Section = {
  id: string;
  title: L;
  /** For the curious: a first-time builder can skip this section and still finish the course. */
  extra?: boolean;
  blocks: Block[];
};
```

**Render.** In `ChapterPage.tsx`, next to the `h2`, a small chip «اختیاری» / "Optional" when `extra` is true; the same chip
in the section rail and the mobile sections sheet. The section is not collapsed: collapsing would break deep links and
scroll tracking for no gain.

**Validator.** A section with `extra: true` contains no `widget`, no `quiz` and no `review` (they count toward the
certificate) and is never the first or the last section.

**Reading time.** `extra` sections are left out of the formula in §6, and the chapter header says so only if the chapter
has one: «حدود ۱۸ دقیقه · ۴ دقیقه اختیاری».

## 4. `say`: the spoken form of what only works on screen

```ts
| { type: 'compare'; headers: L[]; rows: L[][]; say: L }
| { type: 'code'; lang: string; code: string; caption?: L; say: L }
| { type: 'widget'; id: WidgetId; say: L }
| { type: 'links'; items: { label: string; url: string }[]; say?: L }
```

`say` is what a narrator reads in place of the block. It is never shown on the page, with one exception: screen readers get
a table's `say` as its `<caption class="sr-only">`, which today is built from the column headers.

Make `say` optional in the type during U2 (so the build stays green) and required in the validator at the end of U7.
How to write each one is in `05-audio.md` §2.

## 5. Validator: style report

Add to `scripts/validate-content.ts`. Warnings print a count per rule and the first ten offenders with their address, and do
not fail the build. Each rule becomes an error in the unit named in the last column.

| Rule id | Check (on `fa` unless noted) | Becomes an error in |
|---|---|---|
| `spelling` | Any left-hand form from `02-story-and-style.md` §5 that can be matched by a regular expression: `کلودفلر`, `گیت‌هاب`, `(^|\s)گیت(\s|$)`, `بریف`, `گفتگو`, and `[هی]‌ی\s` for ezafe after silent he | U1 |
| `voice-ref` | `(^|[\s«])ویس` and the phrases in `02-story-and-style.md` §6 | U1 |
| `double-number` | A `steps` item title that starts with a digit (Persian or Latin) followed by `.` | U1 |
| `long-sentence` | A sentence over 32 words in `p`, `callout`, `story`. Split on `.`, `؟`, `!`, `؛` | stays a warning |
| `term-pileup` | Four or more distinct Latin-script tokens of two or more letters in one sentence of a `p` or `callout`, not counting text inside backticks | stays a warning; U3 to U6 must bring each touched chapter to zero or justify the remainder in the PR |
| `long-section` | More than eight top-level blocks in a section | U6 |
| `terms-size` | A `terms` block with more than six items | U6 |
| `steps-size` | A `steps` block with more than six items | stays a warning |
| `closing` | The last section's block types are exactly `terms`, `quiz`, `links` in that order (a missing `terms` is allowed only if the chapter has a `terms` block elsewhere) | U6 |
| `story-first` | §1 | U6 |
| `say-missing` | A `compare`, `code` or `widget` without `say` in either language | U7 |
| `en-parity` | `en` word count under 45% or over 220% of `fa` word count in any string over 12 words (catches a forgotten translation) | stays a warning |

Print a one-line summary at the end: `style: spelling 0 · voice-ref 0 · term-pileup 14 · …`.

Baseline counts to expect before U1 (from this review; the first run of U0 records the exact numbers in `BUILD_PLAN.md`):
ezafe about 85, `کلودفلر` 7, `گفتگو` 11, voice references 7, double numbering 5.

## 6. Reading time

`minutes` stays a hand-set field, checked against a formula so it cannot drift:

```
words      = Persian words in p, h, callout, list, steps, terms, story, checkpoint, prompt,
             and compare cells, in sections without extra: true
             (inside a path block count the longer of the two paths, not both)
minutes    = ceil( words / 160            // careful first reading, with a second language's terms
                 + 3   × labs
                 + 0.75 × quiz questions  // inline quiz, warm-up, each review item
                 + 0.5 × code blocks
                 + 1   × prompts )        // reading it and pasting it
```

The validator fails when `minutes` differs from the formula by more than two. Targets after the rewrite: no chapter over
25 minutes; Act I 125 to 135 in total.

## 7. New lab id

`share-card` (chapter 18). Add it to `WidgetId` in `types.ts`, to `WIDGETS` in the validator, and register it in
`src/components/widgets/index.tsx`. Specification: `06-motion.md` §3.

## 8. Optional chapter clip (only if decision D-4 stays on Remotion)

```ts
export type Chapter = {
  …
  /** A short animated opener. `src` has `{lang}` replaced by fa or en. */
  clip?: { src: string; poster: string; seconds: number; captions: string };
};
```

Render above the first section: poster with a play button, `preload="none"`, native controls, a WebVTT captions track per
language, no autoplay. Under `prefers-reduced-motion` nothing changes, because nothing plays until asked. Present only when
the file exists in a manifest, the same way `VoiceNote` checks `/audio/manifest.json`, so a missing file never shows a
broken player.
