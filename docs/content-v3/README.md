# Content v3: review and work orders

A full read of all 20 chapters (Persian side, about 230,000 characters) against the owner's eight goals,
and the changes that follow from it, written so an agent can carry them out unit by unit.

Baseline: commit `355be6d` (25 Nov 2026). Every block address in these files, such as
`cloudflare/storage#2`, points into `baseline/`, the addressed dump of that commit.

## Files

| File | What it holds | Read it when |
|---|---|---|
| `README.md` | Verdict, owner decisions, guard rails, execution units | Always, first |
| `01-findings.md` | What is wrong, with evidence and addresses | Before any unit |
| `02-story-and-style.md` | Sahar's story, the cast, the chapter arc, writing rules, spelling table | Before writing any Persian or English text |
| `03-schema.md` | New block types and fields, renderer, validator and generator changes | Unit U2, U7 |
| `04-chapters.md` | Work orders for each of the 20 chapters | Units U3 to U6 |
| `05-audio.md` | Rules that make the text recordable; narration generator; pronunciation lexicon | Unit U7 |
| `06-motion.md` | Storyboards for 20 chapter openers and one new lab | Units U8, U9 |
| `baseline/NN-slug.md` | The Persian text at the baseline commit, one file per chapter, every block addressed | Whenever a work order names an address |

## Verdict against the owner's eight goals

Scores are 1 (poor) to 5 (excellent). "Now" is the baseline; "After" is what these work orders aim for.

| Goal | Now | After | Why it scores this now |
|---|---|---|---|
| Complete | 4 | 5 | All 14 syllabus topics are covered and correct. Missing: an early win, the cost question, `.ir` domain reality, "what you should have now" checkpoints, the café on the map (F-11). |
| Clear | 3.5 | 4.5 | Definitions are accurate, but Act I and II stack up to six new Latin terms in one sentence, and several chapters define terms before the learner has a reason to care (F-04, F-05). |
| Not boring | 2.5 | 4.5 | 170 minutes of theory before the learner builds anything. Chapters 7 and 8 repeat each other. Region and plan warnings appear five to six times (F-02, F-03). |
| Attractive | 3 | 4.5 | Labs and Bit are strong. The prose rarely tells a story: only chapter 4 opens with a scene (F-01). |
| Really helps | 4 | 5 | Prompts are the best part of the course. No troubleshooting boxes, no checkpoints, no filled-in example of a good brief (F-11). |
| Real, attractive scenarios | 2 | 5 | "Café Sahar" is a domain name, not a person. Sahar appears by name in three quizzes and is never introduced. No stakes, no deadline, no incidents (F-01). |
| Best motion graphics | 3 | 4.5 | 23 interactive labs, a home vignette and a trailer. No concept animation per chapter; chapter 18 has no lab at all (F-13). This review covered the text; lab animation quality was not audited. |
| Ready for audio and motion | 1.5 | 5 | Tables, code and labs have no spoken form. Text says "the table below". Seven places refer to voice notes the learner cannot hear. No narration script, no pronunciation guide, no storyboards (F-06, F-12). |

Act III and Act IV are already close to the target voice. Act I needs the most work, then Act II.

## Owner decisions

Each has a default. Carry out the default unless the owner has written otherwise in `BUILD_PLAN.md`.

| ID | Decision | Default | If the owner picks the other option |
|---|---|---|---|
| D-1 | Text that points at the voice notes ("as we said in the voice note", "the transcript wrote Cloud Code") | Rewrite all seven so the text stands alone. Keep the correction itself as a `fix` callout about a common mix-up. | Keep the wording, and hide those callouts whenever the chapter's MP3 is absent. |
| D-2 | Sahar's story (`02-story-and-style.md` §1) | Use it as written: one owner, six tables, a Yalda night deadline. | Owner edits the bible first; every hook in `04-chapters.md` follows the bible. |
| D-3 | Chapters 7 and 8 overlap | Keep both slugs; split their jobs (7 = meet, 8 = choose). | Merge 8 into 7. Not recommended: `compare-platforms` is a syllabus chapter and a stable URL. |
| D-4 | Chapter openers as motion graphics | Remotion clips, three pilots first (`06-motion.md`). | In-page animation with `motion/react`, no video files. |
| D-5 | Persian ezafe after silent he ("همه‌ی" or "همه") | "همه", "خانه", "دامنه" without "‌ی", as in five of the six chapter files. | "همه‌ی" everywhere; flip the rule in the validator. |
| D-6 | Bit's register | Warm, but standard written Persian with «شما». | Colloquial («بریم»، «وقتشه») everywhere. |
| D-7 | Who voices the narration | Record or synthesize from `docs/narration/` after U7; the author's original voice notes stay as an extra. | Author re-records from the same scripts. |

## Guard rails

These protect learners' saved progress, the validator and the live site. A unit that breaks one is not done.

1. **Both languages, always.** Every new or changed string has `fa` and `en`. Write Persian first, then English that says the same thing in natural English. Technical terms stay in Latin script inside Persian.
2. **Never rename, reuse or remove** a chapter `slug` or a section `id`. They are URLs and progress keys, and the Worker answers 404 for a section id it does not know. New sections get new ids. A section that loses its job keeps its id and gets a new, smaller job (for example `cloudflare/plan-b-iran` shrinks to one callout).
3. **Quiz keys are positional.** A chapter's inline quizzes are keyed `<slug>:q0`, `:q1`… in document order, and review items `<slug>:r0`… (`src/components/ChapterPage.tsx`, `chapterRequirements`). So: keep exactly one inline `quiz` per chapter, keep at most one `review` per chapter, never reorder items inside a `review`, and when a work order replaces a quiz, replace it in place. A replaced question keeps old learners' stored answer; that is accepted.
4. **Each lab exactly once.** The validator fails if a `widget` id is used zero or two times. Moving a lab means moving its one block.
5. **Syllabus words must stay.** `scripts/validate-content.ts` `SYLLABUS` lists words each chapter must mention (for example `cloudflare` and `custom-domain` must both mention `Liara`). Read that list before cutting.
6. **The glossary follows `terms` blocks.** The first chapter that defines a term owns its glossary link. When you move a term later, check it is not used in running text before its new home.
7. **Warm-ups and act reviews ask about earlier chapters.** After moving or cutting content, re-read the next chapter's `warmup` and the act's `review`; every question must still be answerable from what the learner has read.
8. **Facts.** Product facts must match current official documentation. Do not add prices, limits or plan names that this review marks as volatile (F-09). Where a work order asks for a new factual claim, verify it on the vendor's own page and add that page to the chapter's `links`.
9. **No redesign.** New blocks use the existing sticker style and tokens. Bit keeps his character.
10. **Addresses go stale.** Run `npm run dump:content` after every edit and work from the fresh dump in `docs/content-v3/current-fa/` (git-ignored). Use `baseline/` only to find the block a work order means, by its address and its opening words.
11. **Before saying a unit is done:** `npm run build` passes; the changed chapters are opened in a browser at 390 px and 1280 px, in Persian and English, in the Codex and the Lovable path; the nav suite and axe run are clean.

## Execution units

One unit is one pull request. Do them in this order; each lists what proves it is done.

| Unit | Scope | Files | Done when |
|---|---|---|---|
| U0 | Tooling: style report | `scripts/validate-content.ts` (`03-schema.md` §5, as warnings) | `npm run validate` prints the warning counts in `01-findings.md` F-04, F-07, F-08 and still exits 0 |
| U1 | Consistency sweep: spelling, Persian-script product names, ezafe, voice references, double numbering, Bit's register | Chapter files only; `01-findings.md` F-06, F-07 | The spelling and voice-reference warnings are 0; those rules now fail the build |
| U2 | Schema: `story`, `checkpoint`, section `extra`, `say` | `03-schema.md` §1 to §4 | A scratch chapter using each new piece renders in both languages and themes; validator knows them; scratch content removed |
| U3 | Act I rewrite (chapters 1 to 8) | `04-chapters.md` | Every Act I order ticked; Act I reading time is 125 to 135 minutes; no fact about a product stated more than once in the act |
| U4 | Act II rewrite (9, 10) | `04-chapters.md` | Orders ticked; a first-time reader reaches a live `workers.dev` or `lovable.app` page by the end of chapter 10 with a checkpoint that says so |
| U5 | Act III (11 to 14) | `04-chapters.md` | Orders ticked |
| U6 | Act IV (15 to 20) | `04-chapters.md` | Orders ticked |
| U7 | Audio: lexicon, every `say`, narration generator, scripts exported | `05-audio.md` | `npm run narration` writes 20 Persian and 20 English scripts; validator fails on a missing `say`; one chapter read aloud end to end without the reader seeing the screen makes sense |
| U8 | New lab `share-card` for chapter 18 | `06-motion.md` §3 | Lab registered, used once, passes the lab standard (goal chip, footer, done stamp), axe clean |
| U9 | Chapter openers: three pilots (1, 3, 14), then the rest after the owner approves the pilots | `06-motion.md` | Pilots render in both languages, under 1.5 MB each, captions present, reduced-motion poster works |
| U10 | Wrap-up: `minutes` from the formula, share cards, `bitContext`, Bit's tap lines, `BUILD_PLAN.md`, `AGENTS.md` | `03-schema.md` §6 | `minutes` match the formula; `node scripts/og-cards.cjs` rerun if a title changed; build, deploy, live check |

Units U3 to U6 are text work and are the bulk of the value. If time is short, ship U1, U2, U3 and U4 first:
they fix the weakest half of the course.

## How to write one chapter (the loop for U3 to U6)

1. Read `02-story-and-style.md` once per session.
2. Open the chapter's file in `baseline/` and its section in `04-chapters.md`.
3. Apply the orders top to bottom. After each structural change (add, move, cut), run `npm run dump:content` and continue from the fresh dump.
4. Write Persian, read it aloud once, then write English.
5. Run `npm run validate`. Fix every new warning in the chapter you touched.
6. Re-read the next chapter's warm-up and the act review (guard rail 7).
7. Tick the orders in `04-chapters.md` in the same commit.
