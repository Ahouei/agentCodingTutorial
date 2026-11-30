# Audio readiness

Goal: any chapter can be handed to a narrator or a text-to-speech engine and make sense to someone who is not looking at a
screen. The page text stays the single source; the narration is generated from it.

## 1. What already works, and what does not

After the rewrite (`04-chapters.md`), `p`, `story`, `callout`, `list`, `steps`, `checkpoint` and `terms` blocks read aloud
well, because the writing rules cap sentence length and term pile-ups and ban screen-only phrases.

Four things still exist only on screen:

| Block | Count at baseline | What a listener loses |
|---|---|---|
| `compare` | 13 | The whole table |
| `code` | 18 | What the snippet is for |
| `widget` | 23 (24 with `share-card`) | That there is something to do, and what it shows |
| `prompt` | 25 | Nothing, if read; but they are long |

## 2. `say`: how to write the spoken form

`say` (`03-schema.md` §4) is read in place of the block. Write it for the ear: no symbols, no "column", no "row".

**`compare`.** Say the conclusion, then walk the rows as sentences. At most 70 Persian words.
For `how-the-web-works/three-layers#3`:
«سه لایه، سه جا. Frontend در مرورگر مشتری اجرا می‌شود، مثل سالن کافه: منو را نشان می‌دهد. Backend روی سرور است، مثل آشپزخانه: سفارش را ثبت می‌کند. و Database انبار است: فهرست رزروها را نگه می‌دارد.»

**`code`.** Never read code aloud. Say what it is, what the learner does with it, and the one or two words worth recognising. At most 40 words.
For the `.gitignore` sample: «اینجا یک فایل کوتاه هست به اسم گیت‌ایگنور. فهرست چیزهایی است که نباید وارد Repository شوند، مثل پوشه‌های ساخته‌شده و فایل‌های رمز. لازم نیست حفظش کنید؛ Agent آن را می‌سازد.»

**`widget`.** One or two sentences: what the exercise is and what you will see. Then the narration moves on.
For `git-playground`: «اینجا یک تمرین هست. خودتان یک Branch می‌سازید، دو Commit می‌زنید و آن را Merge می‌کنید تا ببینید تاریخچه چطور شکل می‌گیرد. هر وقت تمامش کردید ادامه می‌دهیم.»

**`prompt`.** No `say`. The generator reads the title, then «متن این Prompt در صفحه هست؛ خلاصه‌اش این است:», then the
first sentence of the prompt. Long prompts are for copying, not for listening.

**`links`.** Optional `say`. Default spoken line: «پیوند مستندات رسمی این فصل در صفحه هست.»

**`quiz`, `review`, `warmup`.** Read the question and the options with their letters, pause, then the correct letter and its
`why`. Reviews are left out of the narration and announced in one line.

**`path`.** The generator writes two scripts per chapter and language, one per path, so a listener hears only their own.

## 3. Pronunciation lexicon

Create `src/content/lexicon.ts`:

```ts
/** How Latin-script terms are spoken in Persian narration. Used only by scripts/gen-narration.ts. */
export const LEXICON: Record<string, string> = {
  DNS: 'دی‌اِن‌اِس',
  HTTP: 'اِچ‌تی‌تی‌پی',
  HTTPS: 'اِچ‌تی‌تی‌پی‌اِس',
  URL: 'یو‌آر‌اِل',
  API: 'اِی‌پی‌آی',
  CDN: 'سی‌دی‌اِن',
  TLD: 'تی‌اِل‌دی',
  TTL: 'تی‌تی‌اِل',
  'SSL/TLS': 'اِس‌اِس‌اِل و تی‌اِل‌اِس',
  '2FA': 'تأیید دومرحله‌ای',
  'CI/CD': 'سی‌آی سی‌دی',
  SEO: 'سئو',
  RTL: 'راست‌به‌چپ',
  MVP: 'اِم‌وی‌پی',
  D1: 'دی‌وان',
  KV: 'کِی‌وی',
  R2: 'آر‌تو',
  GitHub: 'گیت‌هاب',
  Git: 'گیت',
  Cloudflare: 'کلودفلِر',
  Wrangler: 'رَنگلِر',
  Codex: 'کُدِکس',
  Lovable: 'لاوِبِل',
  'Claude Code': 'کلود کُد',
  Agent: 'اِیجِنت',
  'AGENTS.md': 'فایل اِیجِنتس',
  'CLAUDE.md': 'فایل کلود',
  'SKILL.md': 'فایل اِسکیل',
  'README.md': 'فایل ریدمی',
  '.gitignore': 'گیت‌ایگنور',
  'cafe-sahar.ir': 'کافه سحر دات آی‌آر',
  'wrangler.jsonc': 'فایل تنظیمات رَنگلِر',
  // … every Latin term that appears in a p, callout, story, list, steps, terms or say
};
```

Rules:

1. Every Latin-script token of two or more letters that the generator meets outside a `code` block, a `prompt` body and
   backticks must have an entry. A missing entry fails `npm run narration` and prints the term and its address.
2. Text in backticks inside prose is spoken only if it has an entry; otherwise it is replaced by «این دستور» for commands
   and «این فایل» for file names, decided by whether it contains a space.
3. Abbreviations the listener must recognise later are spelled out letter by letter; product names are written as Persians
   say them.
4. English narration needs no lexicon except for Persian words inside English text (`Café Sahar`, `Sahar`, `Yalda`): add an
   `EN_LEXICON` with respellings for a TTS engine (`"Sahar": "sa-HAR"`).

## 4. The generator

`scripts/gen-narration.ts`, run by `npm run narration`. Reads the chapters the same way `scripts/dump-content.ts` does and
writes, for each chapter, language and path:

```
docs/narration/<lang>/<path>/NN-<slug>.md      a readable script
docs/narration/<lang>/<path>/NN-<slug>.json    the same, as cues
```

Script order for a chapter:

1. Title. Then Bit's `mascotLine`, marked as Bit's voice.
2. `mission.outcome`.
3. Each section: its title, then its blocks in order, each turned into speech by §2. `story` blocks are marked as the
   narrator's story voice. Sections with `extra: true` are skipped, with one line saying an optional section is on the page.
4. `connects`, then the takeaways introduced by «از این فصل این‌ها را با خودتان ببرید».

A cue in the JSON:

```json
{ "id": "github/core-concepts#2", "voice": "narrator", "kind": "widget", "text": "اینجا یک تمرین هست…", "pauseAfterMs": 600 }
```

`voice` is `narrator`, `bit` or `story`. `pauseAfterMs`: 350 after a sentence-level block, 600 after a block that changes
topic, 900 after a section. Markdown markers (`**`, backticks) are stripped; the lexicon is applied to `fa` only.

The cue ids are block addresses, so a recorded file can later be synchronised to the page (highlight the block being read),
and the same cues time the captions of the chapter clips (`06-motion.md`).

## 5. Length targets

Persian narration runs at about 130 words a minute. After the rewrite a chapter's script should be between 6 and 12 minutes
(800 to 1,550 words) per path. The generator prints the word count and the estimated duration for each script and warns
outside that range.

## 6. Checks before U7 is done

- `npm run narration` writes 80 scripts (20 chapters × 2 languages × 2 paths) with no missing lexicon entry.
- The validator's `say-missing` rule is an error and passes.
- Listening test: have chapters 3, 10 and 16 read aloud (a person, or any TTS) to someone who has not seen the page. They
  can say, afterwards, what the chapter was about and what they would do next. Note in the PR what they stumbled on, and fix
  those sentences in the chapter text, not in the script.
- `docs/narration/` is generated: add it to `.gitignore` if the owner prefers to export on demand, or commit it so the
  recording can start from a fixed version. Default: commit it, under a tag `narration-v1`.

## 7. What recording needs from the owner (decision D-7)

- Who is the narrator, and is Bit a second voice? The scripts mark three voices; one reader can do all three.
- Where the files live. The existing player (`VoiceNote` in `ChapterPage.tsx`) shows a file only if it is listed in
  `/audio/manifest.json`. Narration files should use the same manifest and a new `Chapter.narration` field shaped like
  `voice`, so the author's original voice notes and the new narration can both be offered.
