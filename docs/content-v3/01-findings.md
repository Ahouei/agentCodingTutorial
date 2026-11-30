# Findings

Each finding has an id, the evidence, and the fix. Addresses point into `baseline/`.
Per-chapter orders that carry out these fixes are in `04-chapters.md`.

## Numbers at the baseline

| # | Chapter | `minutes` | Prose characters (fa) | Latin words in prose | Largest section (blocks) | Terms | Code blocks | Labs |
|---|---|---|---|---|---|---|---|---|
| 1 | welcome | 16 | 5,023 | 8% | 11 | 3 | 0 | 1 |
| 2 | how-the-web-works | 21 | 4,837 | 12% | 9 | 4 | 0 | 2 |
| 3 | domains-dns | 17 | 5,292 | 18% | 5 | 7 | 0 | 1 |
| 4 | github | 17 | 4,622 | 15% | 5 | 9 | 1 | 1 |
| 5 | cloudflare | 20 | 6,576 | 13% | 6 | 5 | 1 | 1 |
| 6 | generative-vs-agentic | 21 | 4,812 | 7% | 4 | 5 | 0 | 2 |
| 7 | meet-the-agents | 23 | 8,327 | 14% | 8 | 6 | 0 | 1 |
| 8 | compare-platforms | 35 | 8,970 | 14% | 18 | 5 | 0 | 1 |
| 9 | accounts-and-tools | 17 | 6,922 | 12% | 8 | 5 | 1 | 1 |
| 10 | connect-agent | 29 | 12,067 | 21% | 7 | 7 | 1 | 1 |
| 11 | project-brief | 15 | 5,342 | 12% | 6 | 6 | 1 | 1 |
| 12 | prompts-and-skills | 16 | 8,679 | 15% | 13 | 7 | 2 | 2 |
| 13 | design-first | 15 | 5,412 | 6% | 5 | 6 | 0 | 1 |
| 14 | vibe-coding-loop | 21 | 6,241 | 10% | 6 | 6 | 1 | 1 |
| 15 | testing-debugging | 21 | 5,375 | 9% | 6 | 6 | 2 | 1 |
| 16 | cicd-deploy | 21 | 6,094 | 22% | 5 | 5 | 3 | 1 |
| 17 | custom-domain | 25 | 8,404 | 16% | 9 | 5 | 1 | 1 |
| 18 | be-found | 13 | 5,180 | 13% | 4 | 7 | 1 | 0 |
| 19 | security-maintenance | 20 | 5,599 | 14% | 8 | 5 | 3 | 1 |
| 20 | hero | 37 | 8,080 | 10% | 5 | 3 | 0 | 2 |

Course total: 420 minutes. Act I (chapters 1 to 8): 170 minutes.

## F-01 · The course has an example but no story

**Evidence.** "کافه سحر" appears in every chapter, as a domain and a project name. Sahar the person appears by name only in
three quizzes (`cloudflare/plans-and-access#3`, `meet-the-agents/choose#6`, `compare-platforms/access-iran#3`) and in the
`mission.cafe` line of chapters 7 and 8. She is never introduced. Nothing is at stake, nothing goes wrong, nobody is waiting
for the site. Only one chapter opens with a scene (`github/why-version-control#0`, the «نهایی-۲» Word file); the other 19 open
with a definition or a summary of the previous chapter.

**Fix.** Give the course one continuous story (`02-story-and-style.md` §1 and §2): Sahar, her café, a deadline, and one small
incident per chapter that the chapter then solves. Every chapter opens with a `story` block (`03-schema.md` §1). The story
never replaces the teaching; it gives each concept a reason to exist before it is named.

## F-02 · 170 minutes pass before the learner makes anything

**Evidence.** Act I is eight chapters of concepts. The first prompt (`welcome/course-map#8`) asks the learner to talk to an
agent they will not set up until chapter 9. The first real build is `connect-agent/first-mission`, the last section of chapter
10, about 215 minutes in.

**Fix.**
- Add a first win to chapter 1: a one-page café site made in ten minutes with any AI chat assistant the learner already has
  (order W-5 in `04-chapters.md`). Chapter 6 then calls back to it: that was *chat*; an *agent* would have saved, tested and
  published the file for you.
- Give every Act I chapter one two-minute action on something real (look up a real domain, open a real pull request page).
- Cut Act I to 125 to 135 minutes by removing repetition (F-03), not by removing concepts.

## F-03 · The same content is taught two to six times

| What repeats | Where | Keep it in | Elsewhere |
|---|---|---|---|
| Codex vs Lovable intro and comparison table | `meet-the-agents/two-paths#0`, `meet-the-agents/compare#0`, `compare-platforms/two-paths#0`, `compare-platforms/two-paths#1`, `welcome/course-map#5` | `welcome` (two sentences each), `compare-platforms/two-paths#1` (the table) | Cut `meet-the-agents/compare#0`; chapter 7 describes, chapter 8 compares |
| "Lovable apps run on Cloudflare Workers" | `cloudflare/workers-and-pages#5`, `compare-platforms/two-paths#2`, plus mentions in 10 and 16 | `compare-platforms/two-paths#2` | Cut `cloudflare/workers-and-pages#5` |
| Region and sanctions warning | `welcome/course-map#6`, `meet-the-agents/compare#1`, `compare-platforms/access-iran` (whole section), `accounts-and-tools/core-accounts#3`, `cloudflare/plans-and-access#1`, `custom-domain/attach-worker#5` | `compare-platforms/access-iran` (AI tools), `custom-domain/plan-b-iran` (hosting) | One sentence with a link to the owning section |
| Plans and credits (Codex Free/Go/Plus, Claude Pro/Max/Ultra, Lovable credits) | `meet-the-agents/codex#0`, `meet-the-agents/lovable#2`, `meet-the-agents/claude-code#1`, `accounts-and-tools/core-accounts#2` | `accounts-and-tools/core-accounts#2`, where the learner actually pays | Chapter 7 says "comes with your ChatGPT plan; details when we set up accounts" |
| Plan B for Iran | `cloudflare/plan-b-iran` (5 blocks), `custom-domain/plan-b-iran` (6 blocks) | `custom-domain/plan-b-iran` | `cloudflare/plan-b-iran` shrinks to one callout that still names Liara (guard rail 5) |
| Deploy on every push | `connect-agent/deploy-on-push`, `cicd-deploy/workers-builds` (same four steps) | Chapter 10 does it; chapter 16 explains and hardens it | Chapter 16 replaces the repeated steps with a recap and adds tests in the pipeline |
| `wrangler.jsonc` sample | `cloudflare/workers-and-pages#3`, `cicd-deploy/workers-builds#2`, `custom-domain/attach-worker#2` | 16 and 17 | Cut from chapter 5 (too early) |
| Quiz "Sahar wants the fastest way to a live site" | `meet-the-agents/choose#6`, `compare-platforms/access-iran#3` | Chapter 7 | Chapter 8 gets a new question (order CP-9) |
| `Context window` and `Hallucination` defined twice in one chapter | `generative-vs-agentic/ladder-of-ai#3` and `generative-vs-agentic/limits#0` | The `limits` section, with a scenario | Remove the two from the earlier `terms` block and move that block's remaining definitions next to first use |

## F-04 · Too many new Latin terms at once

**Evidence.** Sentences with four or more distinct Latin terms, for example:
- `how-the-web-works/what-happens#0`: Client, Request, Response, HTTP, HTTPS in two sentences.
- `how-the-web-works/static-vs-dynamic#5`: Serverless, Backend, Edge, Cloudflare Workers, Backend.
- `domains-dns/who-is-who#2`: Nameserver, Registrar, Registry, TLD, NS Delegation, Subdomain, DNS Provider.
- `cloudflare/storage#1` table cells: "Eventually Consistent", "Egress", "S3", "Feature Flag", "Session", none explained.
- `connect-agent/connect-cloudflare#3` step 2: eight permission names in one sentence.
- `be-found/measure-and-speed#1`: Core Web Vitals, LCP, INP, CLS in one sentence.
- `github/core-concepts#0`: nine terms defined in a row before any is used.

**Fix.** The rules in `02-story-and-style.md` §4: at most two *new* terms in a sentence and three in a paragraph; a term is
introduced by what it does, in Persian, and named second; a `terms` block comes after the text that used the terms and holds
at most six; table cells contain no unexplained term. The validator reports violations (`03-schema.md` §5).

## F-05 · Chapters share one rigid shape, and the shape is uneven

**Evidence.**
- Every chapter ends `prompt → quiz → links` inside whatever its last topical section happens to be. In chapter 5 the quiz
  sits in "هزینه و دسترسی" and a whole section follows it. In chapter 18 the quiz is mid-chapter. Four Act III chapters end
  with a section titled «واژه‌ها و یک سؤال». Chapter 15 ends with a section that holds only links.
- Act reviews hide inside unrelated sections: `compare-platforms/access-iran#5`, `connect-agent/first-mission#5`.
- Sections run long: `compare-platforms/scenarios` has 18 blocks, `prompts-and-skills/agent-skills` 13,
  `welcome/course-map` 11.
- `vibe-coding-loop/the-loop#0`: step titles carry their own numerals («۱. بخواه») inside a block that numbers itself.

**Fix.** One closing convention for every chapter (`02-story-and-style.md` §3): the last section holds, in order,
`terms`, the one `quiz`, `links`, and nothing else. Act reviews get their own section `act-N-review` placed just before it.
Sections hold at most eight blocks.

Section ids are URLs: the Worker answers 404 for `/c/<slug>/<unknown-section>` (`worker/index.ts`, `pageFor`). So no
existing id is removed or renamed. The five chapters that already end with a closing-only section keep that id
(`brief-check`, `prompts-check`, `design-check`, `loop-check`, `testing-links`) and only change its title to «جمع‌بندی» /
"Wrap-up". The other fifteen get a new last section with id `wrap-up`.

## F-06 · The text points at audio the learner cannot hear

**Evidence.** The MP3s are not on the site (`public/audio/manifest.json` is empty; OP-03 is blocked). Seven places refer to
them, and three correct statements the learner never read:

| Address | Persian wording |
|---|---|
| `domains-dns/who-is-who#2` | «دقیق‌تر بگوییم: Nameserver خودش را به دنیا «اعلام» نمی‌کند…» |
| `cloudflare/storage#2` | «در صحبت‌های اولیه دوره از «R2 Database» نام برده شد…» |
| `cloudflare/plans-and-access#1` | «همان‌طور که در ویس‌های دوره هم گفته شد…» |
| `meet-the-agents/claude-code#0` | «در متن پیاده‌شده ویس‌ها، نرم‌افزار تبدیل گفتار به متن این اسم را «Cloud Code» نوشته است…» |
| `meet-the-agents` takeaway 4 | ««Cloud Code» در متن ویس‌ها همان Claude Code است…» |
| `connect-agent/why-connect#1` | «همان‌طور که در ویس آموزشی گفتیم…» |
| `connect-agent/first-mission#0` | «حالا داستانی که در ویس تعریف کردیم ممکن می‌شود…» |

Also `generative-vs-agentic/ladder-of-ai#2` and `accounts-and-tools/picking-a-domain#3` are titled «دقیق‌تر بگوییم» or
«یک اشتباه رایج» and read as corrections of a claim made elsewhere; and `be-found/titles-and-cards#3` explains this
course site's own move away from `#` URLs, which is not the learner's concern.

**Fix (decision D-1).** Rewrite each as a self-contained note about a mix-up people commonly make ("خیلی‌ها R2 را Database
صدا می‌زنند…"), keeping the correct fact. Replace the takeaway. Reframe `be-found/titles-and-cards#3` as two sentences on
why addresses with `#` cannot have their own title and card. English mirrors the same change.

## F-07 · Spelling and register are not consistent

| Issue | Where | Rule |
|---|---|---|
| Ezafe after silent he: «همه‌ی»، «خانه‌ی»، «دامنه‌ی» | `workshop.ts` only, 85 times | Without «‌ی» (D-5) |
| «کلودفلر» | `workshop.ts`, 7 times | Always `Cloudflare` |
| «گیت‌هاب»، «گیت» | `shipping.ts` (chapters 16, 19, 20) | Always `GitHub`, `Git` |
| «بریف» | `hero/first-mission#1` | Always `Brief` |
| «گفتگو» | `building.ts`, 11 times | «گفت‌وگو», as in the other files |
| Colloquial Bit | `custom-domain` mascotLine («وقتشه سایتمون یک اسم واقعی داشته باشه»), `hero` mascotLine («بریم») | Standard written Persian (D-6) |

The full table is in `02-story-and-style.md` §5. The validator enforces it after U1.

## F-08 · Reading times do not follow the content

**Evidence.** Chapter 12 has the most text of Act III, two labs and two code blocks, and claims 16 minutes. Chapter 18 has
no lab and claims 13. Chapter 8 claims 35.

**Fix.** One formula, checked by the validator (`03-schema.md` §6), applied in U10 after the rewrite.

## F-09 · Volatile facts are stated as fixed

Plan names and limits change faster than the course. These are in the text today:

- `meet-the-agents/codex#0`, `accounts-and-tools/core-accounts#2`: Codex on Free and Go; Codex Cloud from Plus.
- `meet-the-agents/claude-code#1`: Claude Code on Pro, Max, Ultra, Team, Enterprise.
- `project-brief/agents-md#2`: Lovable Instructions "up to 10,000 characters".
- `prompts-and-skills/prompt-ingredients#4`: "each message costs 1 credit".
- `custom-domain/attach-worker#3`: "up to 72 hours".
- `security-maintenance/edge-protection#3`: "Security center only on Business and above".
- `compare-platforms/scenarios#14`: "on the Business plan".

**Fix.** Keep each fact in one place only (F-03), phrase it as "at the time of writing, see the official page", keep the
link, and drop the number where the learner does not need it to act.

## F-10 · Small factual and logical gaps

| Address | Problem | Fix |
|---|---|---|
| `accounts-and-tools/picking-a-domain#2` | Recommends buying from Cloudflare Registrar while the course domain is `cafe-sahar.ir`. Cloudflare Registrar's supported-TLD list must be checked for `.ir`; `.ir` is registered through IRNIC resellers. | Verify on Cloudflare's supported-extensions page. If `.ir` is absent, say so plainly: `.ir` comes from an IRNIC reseller, and its nameservers are then pointed at Cloudflare as chapter 17 shows. |
| `accounts-and-tools/picking-a-domain#1` | Talks about `.com`, `.dev`, `.app` only. | Add `.ir`: what it signals to an Iranian audience, where it is registered, the pointer to `custom-domain/plan-b-iran`. |
| `connect-agent/connect-github#1` Codex path, step 3 | A Claude Code step sits inside the Codex path. | Move it out of the path into a `tip` callout "If you use Claude Code instead". |
| `welcome/course-map#8` | First prompt needs an agent the learner does not have yet. | Becomes the first-win prompt for a chat assistant (W-5). |
| `meet-the-agents/choose#1` | Path steps use `AGENTS.md`, Instructions, Plan mode before they are taught. | Shorten to a preview of three lines per path and point to chapters 9 to 11. |
| `hero` | Opens with the Act IV review before the celebration. | Reorder: recap and celebration, then review, then missions. |
| `cloudflare/storage#4` | Durable Objects, Turnstile and Workers AI in Act I. | Cut; they are already in `hero/whats-next`. Turnstile is taught in 19. |

## F-11 · What a learner needs and does not get

1. **A first win** (F-02).
2. **"What you should have now"** at the end of every doing chapter: a short, observable list (`checkpoint` block).
3. **"If it goes wrong"**: three to four common failures per doing chapter (9, 10, 14, 16, 17), each with what you see and what to say to the agent.
4. **A finished example of a good brief**, in Persian, for Café Sahar (`project-brief`). Today the learner sees ten ingredients and an English `AGENTS.md`.
5. **An example of what a text wireframe looks like** (`design-first`).
6. **One narrated lap of the loop** as dialogue (`vibe-coding-loop`).
7. **The cost question**: what this will cost per month and per year, as ranges with links, in `accounts-and-tools`.
8. **The café on the map**: for a local business, a Google Business Profile and a correct name, address and phone matter at least as much as page titles (`be-found`). Verify the steps on Google's help pages.
9. **Marking what can be skipped**: GitHub Actions, SSL modes, MCP, the Claude columns. Section `extra` flag.

## F-12 · Nothing is ready to be read aloud or animated

- 13 `compare` tables, 18 `code` blocks and 23 labs carry meaning that exists only on screen.
- Text refers to the screen: «جدول زیر», «در ابزار زیر», «نمونه پایین», «بالای هر سناریو».
- No rule for how `DNS`, `wrangler`, `D1` or `cafe-sahar.ir` are pronounced.
- No script per chapter, no timing, no storyboard.

**Fix.** `05-audio.md` and `06-motion.md`.

## F-13 · Motion: strong labs, no concept animation

Each chapter has an interactive lab except chapter 18. What is missing is the 30 to 45 second picture that makes the idea
land before the reading starts. The trio Registry, Registrar and DNS provider, the city of Cloudflare, least privilege,
red-then-green tests and rollback are each explained by text and a table only. `06-motion.md` storyboards one opener per
chapter and a `share-card` lab for chapter 18.
