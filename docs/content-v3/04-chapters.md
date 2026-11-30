# Work orders, chapter by chapter

How to read an order:

- **Address** points into `baseline/` (`slug/section#index`). Find the block there by address *and* opening words, then
  locate it in the current source. Indexes move as you edit.
- **Verbs.** ADD: write a new block. REWRITE: same job, new wording under `02-story-and-style.md`. MOVE: same block, new
  place. CUT: delete. SPLIT: one block or section becomes several. Anything not mentioned stays, but is still brought in
  line with the writing rules (sentence length, term pile-ups, spelling) when you touch its chapter.
- **Persian drafts** in «…» are starting points. Keep the facts and the event; improve the wording. Write the English after.
- Every chapter also gets, without a separate order: a `story` block first (text in `02-story-and-style.md` §2), the closing
  section convention (§3 there), and `connects` cut to two sentences.
- `say` for tables, code and labs is done in U7 (`05-audio.md`), not here.
- Tick an order in this file in the commit that carries it out.

Target reading times are for the validator formula (`03-schema.md` §6).

---

## Act I

### 1 · `welcome` — target 14 min

The question: what will I have at the end, and what is my part in it?

- [ ] **W-1** ADD the `story` block as the first block of `where-we-are-heading`.
- [ ] **W-2** REWRITE `where-we-are-heading#0` and `#1` to follow from the story: this course is for someone like Sahar, with an idea and no programmer. Keep the bold line «بفهمید هر قطعه چه کاری می‌کند و چرا وجود دارد».
- [ ] **W-3** REWRITE `where-we-are-heading#2` (list) as four things the learner will *have*, not topics they will *understand*: a live site on their own domain; an agent connected with only the access it needs; a brief and a design they approved; a loop for changing the site themselves, safely.
- [ ] **W-4** REWRITE `old-way-new-way#0`: the old way through Sahar's eyes (Nima's promise, the agency's quote), then the six roles. Keep the sentence that each of these is a serious profession.
- [ ] **W-5** ADD a new section `first-win` after `honest-expectations`, title «اولین برد: یک صفحه در ده دقیقه» / "Your first win: a page in ten minutes". Blocks, in order:
  1. `p`: «قبل از هر چیز، یک بار مزه‌اش را بچشید. با هر دستیار هوش مصنوعی که همین الان دارید، یک صفحه برای کافه بسازید. هنوز هیچ حسابی لازم نیست.»
  2. `prompt`, title «اولین صفحه کافه»: «برای «کافه سحر» یک صفحه وب تک‌فایلی بساز: فقط یک فایل HTML که CSS داخل خودش باشد. فارسی و راست‌به‌چپ. سه بخش: معرفی کوتاه، منو با پنج قلم و قیمت، و ساعت کاری (هر روز ۸ تا ۲۳). رنگ‌ها گرم باشند: کرم و قهوه‌ای. روی موبایل خوب دیده شود. از هیچ کتابخانه بیرونی استفاده نکن.»
  3. `steps` (three): paste the prompt; see the page (in the assistant's preview, or save the code as `cafe.html` and open it in a browser); ask for one change («قیمت‌ها را با اعداد فارسی بنویس») and see it change.
  4. `checkpoint`: a page with the café's name opens on your own screen · it reads right to left · you changed one thing by asking.
  5. `callout` tone `why`, title «این هنوز Agent نیست»: you had to copy, save and open the file yourself, and nobody else can see the page. In chapter 6 you will see what changes when the assistant can do those steps itself.
  This replaces `welcome/course-map#8` (CUT that prompt).
- [ ] **W-6** SPLIT `course-map` (11 blocks). `course-map` keeps `#0` (the four acts) and `#1`, `#2` (how to read a chapter; update the list to: داستان، چرا، چطور، امتحان کنید، Prompt، سؤال). MOVE `#3` to `#5` into a new section `two-paths-preview`, title «دو مسیر ساخت: Codex یا Lovable», and cut each path paragraph to two sentences: what it is, when it fits. REWRITE `#6` as one sentence that points to chapter 8 for access and payment.
- [ ] **W-7** Closing section `wrap-up`: `course-map#7` (terms), `#9` (quiz), `#10` (links).
- [ ] **W-8** Update takeaway 4 to the new reading order.

### 2 · `how-the-web-works` — target 16 min

The question: what is a site actually made of?

- [ ] **H-1** `story` first. The café is the model for the whole chapter: hall, kitchen, storeroom, the waiter, the building.
- [ ] **H-2** REWRITE `what-happens#0`: one idea per sentence. The browser asks, a server answers; the asking is a **Request**, the answer a **Response**; the language is **HTTP**, and with a lock it is **HTTPS**. Four short sentences, the waiter carrying an order as the image.
- [ ] **H-3** ADD after `what-happens#2` (the lab) a two-minute action as a `callout` tone `tip`, title «دو دقیقه، روی یک سایت واقعی»: open any site you know, add `/abc123` to its address, and look at what comes back. That page is a Response with status `404`.
- [ ] **H-4** REWRITE `three-layers#0` to `#2` function first, name second (rule 3), each with its café twin. ADD a column «در کافه» to `three-layers#3` (سالن، آشپزخانه، انبار); four columns in total.
- [ ] **H-5** REWRITE `server-and-hosting` down to four blocks: the building analogy for Hosting; Web Server as the software that answers (Nginx and Apache named in one clause, not a sentence each); the `fix` callout kept, reworded as a mix-up people make; VPS in one sentence.
- [ ] **H-6** SPLIT `static-vs-dynamic#5` into two paragraphs. First: code that runs only when a request arrives, on someone else's machines: **Serverless**. Second: running it near the visitor: **Edge**, and that Cloudflare Workers is this.
- [ ] **H-7** Closing `wrap-up`: MOVE `what-happens#3` (terms) here, then the quiz `static-vs-dynamic#7`, then links. Keep the prompt `#6` where it is and add the line that it works in any chat assistant today.

### 3 · `domains-dns` — target 15 min

The question: when someone types the café's name, who answers?

- [ ] **D-1** `story` first (Mahsa's lost domain). `what-is-a-domain#2` (renewal tip) now pays off the story: say so in one clause.
- [ ] **D-2** REWRITE the `who-is-who` intro with one everyday analogy held through the section: the land registry office (Registry), the notary who files your papers (Registrar), the doorman who tells visitors which flat is yours (DNS provider). Keep the table.
- [ ] **D-3** REWRITE `who-is-who#2` (decision D-1): drop «دقیق‌تر بگوییم». Turn it into a three-step `steps` block, «این سه چطور به هم وصل می‌شوند»: you set the nameservers at the Registrar; the Registrar passes them to the Registry; the Registry publishes them for the TLD. One closing sentence: the Registrar and the DNS provider can be one company or two.
- [ ] **D-4** `dns-records#1`: five rows (A, CNAME, MX, TXT, NS). Fold AAAA into A's cell («AAAA همین کار را برای IPv6 می‌کند»).
- [ ] **D-5** ADD a two-minute action after the lab `how-lookup-works#2`: look up a real domain's records in a public DNS lookup page in the browser. Verify a stable, official one (for example Google Admin Toolbox "Dig") and add it to `links`.
- [ ] **D-6** `why-cloudflare-dns#2` (prompt): add a line that you will run this with your agent in chapter 10; today, read it to see what a careful request looks like.
- [ ] **D-7** Closing `wrap-up`: MERGE the two terms blocks (`what-is-a-domain#3`, `dns-records#3`) into one of six (IP Address, TLD, Subdomain, Nameserver, TTL, Resolver; Propagation is defined in the text of `how-lookup-works#3` and stays bold there), then quiz, then links.

### 4 · `github` — target 14 min

The question: how do I let an agent change things without fear?

- [ ] **G-1** `story` first; it absorbs the «نهایی-۲» hook of `why-version-control#0`. Keep the second half of `#0` (what version control records) as the first paragraph.
- [ ] **G-2** REWRITE `core-concepts`: before the lab, one short paragraph that walks Sahar changing the latte price through five words in order: **Repository**, **Branch**, **Commit**, **Pull Request**, **Merge**. Then the lab. Then a `terms` block of six (those five and `main`).
- [ ] **G-3** MOVE the other definitions of `core-concepts#0` (Clone / Push / Pull, README.md, .gitignore) to a second `terms` block in `wrap-up`. Each is already explained where it is used.
- [ ] **G-4** ADD a two-minute action after the lab: open the commit history of a public repository and read three commit messages. Use the course's own skills repository, already linked in chapter 12.
- [ ] **G-5** `source-of-truth#2` (prompt): add that you will run it in chapter 10.
- [ ] **G-6** Closing `wrap-up`: second terms block, quiz `source-of-truth#3`, links.

### 5 · `cloudflare` — target 16 min

The question: where will the café's site live, and where does its data go?

- [ ] **C-1** `story` first. Carry the city through the chapter: the address board (DNS), the guard at the gate (WAF, DDoS), the lock (SSL/TLS), the workshop (Workers), three storerooms (D1, KV, R2).
- [ ] **C-2** REWRITE `what-is-cloudflare#1`: a `list` in city language replaces the terms block here; the `terms` block moves to `wrap-up`.
- [ ] **C-3** REWRITE `workers-and-pages#0`, `#1` function first. Keep `#2` (Pages or Workers): it is a real mix-up, and `Pages` is a syllabus word.
- [ ] **C-4** CUT `workers-and-pages#3` (`wrangler.jsonc`; it returns in chapters 16 and 17). Reduce `#4` to one sentence on what Wrangler is. CUT `#5` (owned by `compare-platforms/two-paths#2`).
- [ ] **C-5** `storage#1` table: plain cells. KV: «تغییر ممکن است چند لحظه دیرتر همه‌جا دیده شود». R2: «برای فایل؛ برای دادن فایل به بازدیدکننده هزینه جدا نمی‌گیرد» (verify the egress claim on the R2 pricing page). Remove S3, Egress, Feature Flag, Session.
- [ ] **C-6** REWRITE `storage#2` (decision D-1): «خیلی‌ها R2 را هم Database صدا می‌زنند…», keeping the café example.
- [ ] **C-7** CUT `storage#4` (already in `hero/whats-next`).
- [ ] **C-8** `plans-and-access#1`: one sentence, pointing to `custom-domain/plan-b-iran`.
- [ ] **C-9** `plan-b-iran`: keep the id; reduce to one `callout` tone `tip` that says a second home on an Iranian host such as Liara is possible and that chapter 17 walks through it. Move any link not already in chapter 17 there.
- [ ] **C-10** Closing `wrap-up` after `plan-b-iran`: terms, quiz `plans-and-access#3`, the merged links.

### 6 · `generative-vs-agentic` — target 15 min

The question: what makes an agent different from the chat I already used?

- [ ] **A-1** `story` first, calling back to the first win.
- [ ] **A-2** REWRITE `ladder-of-ai#2`: not a correction. A plain paragraph: an agent is a language model, plus tools, plus a loop.
- [ ] **A-3** MOVE `ladder-of-ai#3` (terms) to `wrap-up`.
- [ ] **A-4** `answer-vs-action#0`: start from the learner's own file from chapter 1 instead of a hypothetical.
- [ ] **A-5** REWRITE `limits#0`: each limit opens with a small scene instead of a definition. Hallucination: «بیت با اطمینان کامل از تنظیمی استفاده می‌کند که وجود ندارد. Build قرمز می‌شود.» Context: «بعد از دو ساعت گفت‌وگو، بیت فراموش می‌کند سایت فارسی است.» The definitions stay in the terms block only.
- [ ] **A-6** Closing `wrap-up`: terms, quiz `limits#2`, links.

### 7 · `meet-the-agents` — target 14 min

The question: who are the candidates? (Choosing is chapter 8.)

- [ ] **M-1** `story` first (two candidates).
- [ ] **M-2** `codex#0`: one sentence on plans: it comes with a ChatGPT plan, and the details are in chapter 9. Remove the plan names.
- [ ] **M-3** `lovable#1`: four bullets (modes; visual edits; built-in backend; GitHub sync and Publish). `lovable#2`: one sentence, pointing to chapter 9.
- [ ] **M-4** Mark `claude-code` as `extra: true`. REWRITE `claude-code#0` (decision D-1): «Claude، نه Cloud: اسمش شبیه Cloud و Cloudflare است، ولی ربطی به هیچ‌کدام ندارد.» Remove the plan names from `#1`.
- [ ] **M-5** `compare`: keep the id, retitle «در یک نگاه». CUT `compare#0` (table; chapter 8 owns the comparison). Replace with a `list` of three lines, one per tool, and a pointer to chapter 8. `compare#1`: one sentence, pointing to `compare-platforms/access-iran`.
- [ ] **M-6** `choose#1` (path): three short steps per path, as a preview, ending «جزئیات در فصل‌های ۹ تا ۱۱».
- [ ] **M-7** Closing `wrap-up`: `choose#4` (terms, six), `choose#6` (quiz), `choose#7` (links).
- [ ] **M-8** REPLACE takeaway 4: «Claude Code هم یک Agent کدنویس قوی است؛ اسمش ربطی به Cloud ندارد.»

### 8 · `compare-platforms` — target 22 min

The question: which path is mine?

- [ ] **CP-1** `story` first (six neighbours at the big table).
- [ ] **CP-2** `two-paths#0`: two sentences; do not reintroduce the tools.
- [ ] **CP-3** `two-paths#3` (terms): keep Coding agent, Git sync, Instructions; remove App builder and Credits (owned by chapter 7). MOVE to `wrap-up`.
- [ ] **CP-4** SPLIT `scenarios` (18 blocks) into three sections of two scenarios each. `scenarios` keeps its id and scenarios 1 and 2 with the intro; new `scenarios-data` holds 3 and 4, «وقتی داده و پول وسط است»; new `scenarios-team` holds 5 and 6 and the prompt `#17`.
- [ ] **CP-5** Give each scenario a neighbour in its heading: 1 the coffee cart Bean & Bit; 2 the private tutor's blog; 3 the small online shop; 4 Café Sahar's booking (as now); 5 the clinic's appointment desk; 6 the bakery «نان شیرین», in Persian. Names must match the `other-businesses` lab.
- [ ] **CP-6** CUT the two weakest «ترکیب پیشنهادی» callouts (`scenarios#3`, `scenarios#6`); keep `#9` and `#12`.
- [ ] **CP-7** Gloss or remove on first use: Webhook, RLS, RSS, Markdown.
- [ ] **CP-8** Mark `helpers` as `extra: true`.
- [ ] **CP-9** REPLACE the quiz `access-iran#3` in place (it repeats chapter 7's). New question: «سحر می‌خواهد کد سایت همیشه در حساب خودش بماند، حتی اگر فردا ابزارش را عوض کند. کدام کار این را تضمین می‌کند؟» Correct: keeping the code in her own GitHub repository (in Lovable, with Git sync). Three distractors of similar length, each with a `why`: buying the most expensive plan; keeping the whole project in one long conversation; choosing whichever tool is free.
- [ ] **CP-10** MOVE the review `access-iran#5` to a new section `act-1-review`, with one intro sentence.
- [ ] **CP-11** Closing `wrap-up`: terms, the new quiz, links. `access-iran` keeps `#0` to `#2` and is the single owner of region facts for AI tools.

---

## Act II

### 9 · `accounts-and-tools` — target 16 min

The question: what must be mine, and safe, before the agent starts?

- [ ] **T-1** `story` first. Whole file `workshop.ts`: spelling sweep (U1) must already be done.
- [ ] **T-2** `core-accounts#1`: six steps, each at most two sentences. The reasons that were inside the steps go into one `callout` tone `why` after the block.
- [ ] **T-3** `core-accounts#2` (path): the single owner of plan facts. Phrase as "at the time of writing"; keep the official links.
- [ ] **T-4** `core-accounts#3`: one sentence, pointing to `compare-platforms/access-iran`.
- [ ] **T-5** ADD after `core-accounts`: a `compare` block «هزینه‌ها در یک نگاه», columns «چه چیزی · کی پول می‌دهید · از کجا عدد دقیق را ببینید». Rows: domain (yearly renewal); Cloudflare (free to start; paid when usage passes the free limits); GitHub (verify what is free for private repositories on GitHub's pricing page); the AI tool (monthly plan or credits). No amounts; one link per row in `links`.
- [ ] **T-6** `picking-a-domain#1`: add a bullet on `.ir` (what it signals to an Iranian audience; registered through IRNIC resellers). `picking-a-domain#2`: verify whether Cloudflare Registrar sells `.ir`; if it does not, say so, and say that a `.ir` bought elsewhere is pointed at Cloudflare in chapter 17. REWRITE `#3` as a mix-up people make.
- [ ] **T-7** Mark `local-tools` as `extra: true`; it keeps `#0` to `#4`. MOVE its prompt `#5` to a new section `ready-check`, title «آماده‌اید؟», followed by:
  - `checkpoint`: a project email with 2FA · a password manager holding every password and recovery code · GitHub with 2FA · Cloudflare with 2FA · a domain you can sign in to manage · an account on Codex or Lovable.
  - `callout` tone `fix`, title «اگر گیر کردید»: the verification email did not arrive (spam folder; resend; check the address); you lost your 2FA device (recovery codes in the password manager); a payment is refused (do not work around a service's terms; see chapter 8 for alternatives).
- [ ] **T-8** Closing `wrap-up`: `local-tools#2` (terms), `#6` (quiz), `#7` (links).

### 10 · `connect-agent` — target 24 min

The question: how do I give the agent hands without giving it the keys to everything?

- [ ] **N-1** `story` first (the door key, not the safe key).
- [ ] **N-2** REWRITE `why-connect#1` (decision D-1): no reference to the voice note. Keep «شیطان در جزئیات است».
- [ ] **N-3** `connect-github#1`, Codex path: MOVE the Claude Code step out of the path into a `callout` tone `tip` after the path block, title «اگر به‌جای Codex از Claude Code استفاده می‌کنید».
- [ ] **N-4** `connect-cloudflare#2`: two rows (API Token; `wrangler login`). MCP becomes one sentence after the table.
- [ ] **N-5** SPLIT step 2 of `connect-cloudflare#3`. The step says only «فقط مجوزهای لازم را اضافه کنید؛ این جدول را ببینید». ADD a `compare` after the steps, columns «مجوز · سطح · برای چه»: Workers Scripts — Edit; Account Settings — Read; Workers Tail — Read; D1, KV, R2 — Edit, only those you use; DNS — Edit (Zone); Workers Routes — Edit (Zone). Six rows. Keep the sentence on what Edit and Read mean.
- [ ] **N-6** `first-mission#0` (decision D-1): REWRITE as the second beat of the story, no voice reference. After the path block ADD a `p` on what comes back: first a design proposal, then a pull request, then an address ending in `workers.dev` (or `lovable.app`).
- [ ] **N-7** ADD to `first-mission`, after that:
  - `checkpoint`: the agent sees only the `cafe-sahar` repository · the Cloudflare token is in the agent's Secrets and in your password manager, nowhere else · a pull request exists and you read it · an address opens and shows the café's name.
  - `callout` tone `fix`, title «اگر گیر کردید»: «Agent می‌گوید Repository را نمی‌بیند» (the GitHub App is not installed on that repository); «Build شکست خورد» (ask the agent to read the build log and explain the cause before changing anything); «خطای دسترسی از Cloudflare» (the token lacks a permission or is limited to another zone; check it against the table); the custom domain waits until chapter 17.
- [ ] **N-8** MOVE the review `first-mission#5` to a new section `act-2-review`.
- [ ] **N-9** Closing `wrap-up`: `deploy-on-push#4` (terms; six, drop Git sync, owned by chapter 8), quiz `first-mission#3`, links.

---

## Act III

### 11 · `project-brief` — target 14 min

- [ ] **B-1** `story` first (the purple site).
- [ ] **B-2** SPLIT `brief-ingredients#0` (ten steps) into three groups, each a small heading and a `steps` block: «چه و برای که» (goal, audience, project type); «چه چیزهایی» (pages, features by priority, content you have); «چه شکلی و با چه مرزی» (look and feel, languages and direction, constraints, success criteria).
- [ ] **B-3** ADD a new section `sahar-brief` after `brief-ingredients`, title «Brief کافه سحر، کامل»: a `list` of ten short lines, one per ingredient, as Sahar would write them. Draft:
  «هدف: مشتری منوی روز و ساعت کاری را ببیند و میز رزرو کند.» · «مخاطب: مردم محله و رهگذرها، بیشتر با موبایل.» · «نوع: سایت معرفی با یک فرم رزرو.» · «صفحه‌ها: خانه، منو، رزرو، تماس.» · «Must: منو، ساعت کاری، رزرو. Should: پیشنهاد امروز. Later: گالری.» · «محتوا: منو با قیمت، ده عکس از کافه، لوگو، نشانی و تلفن.» · «حس: گرم، دنج، ساده؛ کرم، قهوه‌ای و یک رنگ مرجانی.» · «زبان: فارسی، راست‌به‌چپ، اعداد فارسی.» · «مرزها: پلن رایگان Cloudflare، کد در GitHub، آماده قبل از شب یلدا.» · «موفقیت: رزرو روی موبایل در کمتر از یک دقیقه ثبت شود و به سحر خبر برسد.»
- [ ] **B-4** `agents-md#2` (Lovable): remove the character limit; keep the precedence order only if verified on Lovable's page.
- [ ] **B-5** `agents-md#3` (code): caption says why it is in English and that the learner does not write it by hand.
- [ ] **B-6** ADD a `checkpoint` after the prompt `agents-md#5`: a one-page Brief you can read aloud in a minute · an `AGENTS.md` at the root of the repository (or Instructions in Lovable) · the agent asked you questions and you answered them.
- [ ] **B-7** `brief-check`: keep the id, retitle «جمع‌بندی».

### 12 · `prompts-and-skills` — target 20 min

- [ ] **P-1** `story` first (the contact page).
- [ ] **P-2** `prompt-ingredients#4` (path): keep only what concerns prompting (Codex: ask for the plan in the prompt; Lovable: the three modes). MOVE every sentence about Skills to `agent-skills`. Remove «هر پیام ۱ اعتبار».
- [ ] **P-3** After the prompt `prompt-ingredients#5` ADD one `p` on what a good answer looks like: a short plan, one or two questions, no code yet.
- [ ] **P-4** SPLIT `agent-skills` (13 blocks) into three sections:
  - `agent-skills` (id kept): the idea (`#0`), a three-item list from `#1`, the `SKILL.md` sample (`#2`), «یک ایده، سه خانه» (`#3`, `#4`), the lab (`#5`), the `fix` callout (`#7`).
  - new `install-a-skill`, «ساختن و نصب یک Skill»: the path block `#8`; the three steps of `#10`, with step 2 shortened to «پوشه را در جای درست بگذارید؛ جای درست هر ابزار در بخش مرجع است» and the per-tool detail moved out; the warning `#12`.
  - new `skills-reference`, `extra: true`, «مرجع: Skill در هر ابزار»: the table `#6` and the code `#11`, with the per-tool paths from step 2.
  The syllabus words `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, `Instructions`, `$skill-creator`, `Import from GitHub` must all remain.
- [ ] **P-5** ADD a `checkpoint` at the end of `install-a-skill`: one prompt you wrote with all six parts · one Skill you read from top to bottom before adding it.
- [ ] **P-6** `prompts-check`: keep the id, retitle «جمع‌بندی»; terms at most six (drop `CLAUDE.md`, owned by chapter 11).

### 13 · `design-first` — target 14 min

- [ ] **S-1** `story` first («این ما نیستیم»).
- [ ] **S-2** `why-design-first#3`: each of the five names gets three to five Persian words, no more; the definitions live in the closing terms block.
- [ ] **S-3** ADD after the prompt `why-design-first#4` an ordered `list`, introduced by «یک Wireframe متنی برای خانه کافه سحر چنین چیزی است»: «نوار بالا: لوگو، منو، دکمه «رزرو میز»» · «تیتر: «قهوه دمی، کیک خانگی، گوشه‌های دنج» و یک عکس از کافه» · «پیشنهاد امروز: یک کارت» · «منو: سه دسته، هر کدام چهار قلم با قیمت» · «ساعت کاری و نقشه» · «پایین صفحه: تلفن، نشانی، اینستاگرام».
- [ ] **S-4** ADD a `checkpoint` after `feedback-and-approval#2`: a design you saw at phone width with your real text · the sentence «تأیید شد» sent, with what must not change · the approved direction saved in the repository.
- [ ] **S-5** `design-check`: keep the id, retitle «جمع‌بندی».

### 14 · `vibe-coding-loop` — target 18 min

- [ ] **V-1** `story` first (twenty minutes before opening).
- [ ] **V-2** `the-loop#0`: remove the numerals from the five step titles («بخواه (Ask)», not «۱. بخواه (Ask)»).
- [ ] **V-3** ADD a new section `one-real-lap` after `the-loop`, title «یک دور واقعی: پیشنهاد امروز». A `list` written as dialogue, then a `checkpoint`. Draft:
  «**سحر:** بالای صفحه منو یک بخش «پیشنهاد امروز» بگذار. اگر چیزی تعریف نشده بود، اصلاً دیده نشود. به بقیه صفحه دست نزن. اول برنامه‌ات را بگو.» · «**بیت:** برنامه: یک فایل تازه برای کارت، سه خط در صفحه منو، یک تست. سؤال: عکس هم داشته باشد؟» · «**سحر:** نه، فقط اسم و قیمت. شروع کن.» · «**بیت:** انجام شد. دو فایل عوض شد. تست‌ها سبزند. پیش‌نمایش آماده است.» · «**سحر** (روی گوشی نگاه می‌کند): قیمت چسبیده به اسم. فاصله بده.» · «**بیت:** اصلاح شد.» · «**سحر:** خوب است. Commit کن و Pull Request باز کن؛ خودم Merge می‌کنم.»
  `checkpoint`: the change is on its own branch · you saw it on a phone before merging · the diff touched only what you asked for · `main` moved once, by your merge.
- [ ] **V-4** MOVE the section `act-3-review` before `loop-check`.
- [ ] **V-5** `loop-check`: keep the id, retitle «جمع‌بندی».

---

## Act IV

### 15 · `testing-debugging` — target 16 min

- [ ] **E-1** `story` first (Mr Rahimi's iPhone). `why-test#3` now pays it off.
- [ ] **E-2** `kinds-of-tests#1`: MOVE the terms block to the closing section. In its place, a `list` of three layers in plain words (your own eyes on a real phone; automatic tests the agent writes and runs; inspectors that read the code and the page), then one sentence: for Café Sahar, a real phone and one end-to-end test of the booking form catch most of it.
- [ ] **E-3** ADD a `checkpoint` at the end of `debug-with-agent`: you watched one test go red, then green · a booking made on a real phone shows up in the data · your last bug report had steps, expected, actual and evidence.
- [ ] **E-4** `testing-links`: keep the id, retitle «جمع‌بندی»; it receives the terms, the quiz `debug-with-agent#5` and the links.

### 16 · `cicd-deploy` — target 16 min

- [ ] **I-1** `story` first (the nine-thousand-toman latte). Spelling: `GitHub` everywhere.
- [ ] **I-2** REWRITE `what-is-cicd#0`: the café's own pass instead of a bakery. Every plate crosses the counter where Sahar checks it before it goes to the hall; CI/CD is that counter, automatic.
- [ ] **I-3** `workers-builds#1`: the four steps were done in chapter 10. REPLACE with a `p` that says so and a `list` of what happens at each stage of a push (build, checks, preview or production). Keep the tip `#3`.
- [ ] **I-4** ADD to `workers-builds` a prompt, title «تست را به خط تولید اضافه کنید»: ask the agent to make the build run the tests first so that a failing test stops the release, to say where that is configured, and to prove it by breaking a test on a branch. Verify in Cloudflare's Workers Builds documentation how the build command is set before writing the wording.
- [ ] **I-5** Mark `github-actions` as `extra: true`. Caption of its YAML: «لازم نیست بنویسید؛ Agent می‌نویسد. فقط ترتیب را بشناسید: نصب، تست، Build، انتشار.»
- [ ] **I-6** `rollback`: open with the second beat of the story (thirty seconds, back to the good version, then calm), as a second `story` block. ADD a `checkpoint`: a push to a branch gives a preview address · a merge to `main` goes live by itself · you know where Rollback is and have looked at the list of versions.
- [ ] **I-7** Closing `wrap-up`: `what-is-cicd#1` (terms), quiz `rollback#3`, links.

### 17 · `custom-domain` — target 20 min

- [ ] **U-1** `story` first (the supplier's invoices). REWRITE `mascotLine` in standard Persian (decision D-6): «وقتش است سایتمان یک اسم واقعی داشته باشد! فقط با دقت تابلوها را عوض می‌کنیم تا هیچ نامه‌ای گم نشود.»
- [ ] **U-2** MOVE `the-big-picture#1` (terms) to `wrap-up`.
- [ ] **U-3** `attach-worker`: MOVE `#4` (SSL/TLS modes) to a new section `ssl-modes`, `extra: true`, placed after `attach-worker`. REWRITE `#5` as one sentence pointing to `plan-b-iran` in this chapter. In `#3` (Lovable) replace «تا ۷۲ ساعت» with wording that does not fix a number, and keep the link.
- [ ] **U-4** ADD to `attach-worker`, after the prompt:
  - `checkpoint`: `https://cafe-sahar.ir` opens with the lock · `www` lands on the same site · a test email to the domain arrives · every record from your backup exists in Cloudflare.
  - `callout` tone `fix`, title «اگر گیر کردید»: the old site still shows (propagation; wait, do not change settings); email stopped (compare MX and TXT with your backup); `www` does not open (the redirect rule and its DNS record).
- [ ] **U-5** `plan-b-iran`: the single owner of Plan B. Keep; apply the table limits (rule 12).
- [ ] **U-6** Closing `wrap-up` after `plan-b-iran`: terms, quiz `attach-worker#7`, the merged links.

### 18 · `be-found` — target 15 min

- [ ] **F-1** `story` first (the grey rectangle).
- [ ] **F-2** MOVE `why-be-found#2` (terms) to `wrap-up`, six items (Core Web Vitals is explained in its own section).
- [ ] **F-3** ADD the lab `share-card` (U8) to `titles-and-cards`, after `#1`.
- [ ] **F-4** REWRITE `titles-and-cards#3`: two sentences on why an address with `#` cannot have its own title and card (nothing after `#` reaches the server; messaging apps do not run JavaScript). No mention of this course's own history.
- [ ] **F-5** ADD a new section `on-the-map` after `sitemap-console`, title «کافه روی نقشه»: for a local business, the map listing is where most people look first. A `steps` block of four (claim the business profile; make name, address, phone and hours identical to the site; add the site's address; add real photos), and a `callout` tone `tip` that the same four facts must match everywhere, including the Instagram bio. Verify every step, and availability by country, on Google's Business Profile help pages; add the page to `links`.
- [ ] **F-6** REWRITE `measure-and-speed#1`: a three-item `list`, Persian meaning first, abbreviation after («بخش اصلی صفحه چقدر زود دیده می‌شود (LCP)»).
- [ ] **F-7** ADD a `checkpoint` at the end of `persian-seo`: the link shows a card with a picture in a messaging app · each page has its own title · the site is added to Search Console and the sitemap is submitted.
- [ ] **F-8** Closing `wrap-up`: terms, quiz `measure-and-speed#2`, links `persian-seo#2`.

### 19 · `security-maintenance` — target 18 min

- [ ] **Y-1** `story` first (four hundred bookings named «asdf»). Spelling: `GitHub`, `Git`.
- [ ] **Y-2** `edge-protection`: open by answering the story with Turnstile and server-side verification, then rate limiting. MOVE `#1` (terms) to `wrap-up`.
- [ ] **Y-3** `edge-protection#3` (Lovable): three sentences: what is checked before publishing; findings are labelled Critical, Warning or Info; a Critical finding is fixed before publishing. Remove the plan fact.
- [ ] **Y-4** `maintenance#2`, `#3` (code): captions say what the learner does with each («Agent این فایل را می‌سازد؛ شما هر هفته Pull Requestهایش را می‌بینید»).
- [ ] **Y-5** ADD a `checkpoint` after the monthly checklist: 2FA on every account · no secret in the repository (the agent's review says so) · the booking form refuses a submission without a valid Turnstile token · you know how to restore the database and have looked at the command.
- [ ] **Y-6** Closing `wrap-up`: terms, quiz `maintenance#6`, links.

### 20 · `hero` — target 22 min

- [ ] **R-1** `story` first (Yalda night). REWRITE `mascotLine` in standard Persian: «…برویم اولین مأموریت را با هم انجام دهیم!»
- [ ] **R-2** Reorder the sections: `journey-recap`, `act-4-review`, `first-mission`, `next-mission`, `whats-next`, `wrap-up`. The story block opens `journey-recap`.
- [ ] **R-3** `first-mission#1`: `Brief`, not «بریف». Six steps: fold «جشن، بعد چک‌لیست ماهانه» into the closing sentence of the section.
- [ ] **R-4** Closing `wrap-up`: `whats-next#3` (terms), quiz `first-mission#4`, links. The callout «یک پیام آخر» stays the last block of `whats-next`.

---

## After every act

- Re-read the act's review questions and the first warm-up of the next act against the new text (guard rail 7).
- Run the style report; the touched chapters show zero `spelling`, `voice-ref`, `long-section`, `terms-size`, `closing`, `story-first`.
- Open each chapter at 390 px in Persian. Read the first screen. If it does not make you want to scroll, the story block is not doing its job; fix that before moving on.
