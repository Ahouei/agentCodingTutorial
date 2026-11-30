# Story and style

Read this before writing any course text. §1 and §2 are the story. §3 to §6 are the rules.

## 1. The story bible (decision D-2)

The story is fiction; every technical fact around it is real. Keep the details below identical in every chapter.

| | Persian | English |
|---|---|---|
| Who | سحر، صاحب «کافه سحر». خودش پشت دستگاه قهوه می‌ایستد. برنامه‌نویس نیست. | Sahar owns Café Sahar and works the espresso machine herself. She is not a programmer. |
| The café | یک کافه کوچک محله‌ای با شش میز. معروف به قهوه دمی و کیک خانگی. هر روز ۸ صبح تا ۱۱ شب. | A small neighbourhood café with six tables, known for brewed coffee and home-made cake. Open 8 am to 11 pm. |
| The problem | رزروها تلفنی و در پیام‌های اینستاگرام می‌آیند، درست وقتی دست‌هایش بند است. منو یک عکس قدیمی است. جمعه پیش دو خانواده برای یک میز آمدند. | Bookings arrive by phone and Instagram messages exactly when her hands are full. The menu is an old photo. Last Friday two families turned up for the same table. |
| The old way | برادرزاده‌اش نیما برنامه‌نویس است و سه ماه پیش قول یک سایت داد. سرش شلوغ است. یک شرکت طراحی هم قیمتی داد که از اجاره یک ماه کافه بیشتر بود. | Her nephew Nima is a developer who promised a site three months ago and is too busy. An agency quoted more than a month's rent. |
| The deadline | شب یلدا. کافه برنامه ویژه دارد با چهل صندلی، و سحر می‌خواهد رزروش فقط از سایت باشد. شش هفته مانده. | Yalda night: a special evening with forty seats, booked only through the site. Six weeks away. |
| What she wants | منو، ساعت کاری و رزرو میز، روی `cafe-sahar.ir`. | Menu, opening hours and table booking on `cafe-sahar.ir`. |
| Her fear | «اگر خرابش کنم چه؟» و «اگر وسط کار گیر کنم کسی نیست کمکم کند.» | "What if I break it?" and "If I get stuck, nobody is there to help." |
| Bit | Agentِ سحر. پرکار، خوش‌اخلاق، گاهی زیادی مطمئن. همیشه می‌پرسد «اول برنامه را ببینید؟». | Sahar's agent: hard-working, cheerful, sometimes overconfident. Always asks "want to see the plan first?" |

Supporting cast, used sparingly and only where listed in §2:

- **نیما (Nima)**: the busy nephew. Stands for the old way (chapter 1) and gives one piece of developer advice (chapter 4).
- **آقای رحیمی (Mr Rahimi)**: a regular who books from an iPhone. His failed booking is the bug of chapter 15.
- **مهسا (Mahsa)**: runs the bookshop next door. She lost her shop's domain by missing a renewal (chapter 3) and shares the café's link in the neighbourhood Telegram group (chapter 18).
- **The six neighbours**: the six other demo businesses of the `other-businesses` lab. They give chapter 8's scenarios a face each.

Rules for the story:

1. The learner is «شما». Sahar is «سحر», third person. The learner follows Sahar and does the same steps for their own project.
2. A `story` block is 40 to 90 Persian words, present or simple past tense, concrete: a time, a place, one thing that happens.
3. One story block opens every chapter. A second one is allowed mid-chapter where §2 names an incident. Never more than three per chapter.
4. The story sets up the problem. It never explains the solution; the next block does.
5. No invented facts about real products inside the story. "Bit ran the tests" is fine; a made-up price or limit is not.
6. Yalda gives the calendar: Act I is week one, Act II week two, Act III weeks three and four, Act IV weeks five and six. Do not print dates.

## 2. The arc: one beat per chapter

The Persian in the "Opening" column is the draft for that chapter's first `story` block. Polish it; keep the event.

| # | Chapter | Opening (Persian draft) | The incident the chapter solves |
|---|---|---|---|
| 1 | welcome | جمعه‌شب، کافه پر است. تلفن برای بار سوم زنگ می‌زند و دست‌های سحر بند شیر و قهوه است. یک ساعت بعد دو خانواده جلوی یک میز ایستاده‌اند و هر دو می‌گویند رزرو کرده بودند. آخر شب، سحر کرکره را پایین می‌کشد و تصمیمش را می‌گیرد: کافه باید سایت داشته باشد، قبل از شب یلدا. | Why a site, why now, why not wait for Nima |
| 2 | how-the-web-works | سحر فکر می‌کرد سایت یعنی «یک صفحه». بیت می‌گوید سایت بیشتر شبیه خود کافه است: یک سالن که مشتری می‌بیند، یک آشپزخانه که نمی‌بیند، و یک انبار. سحر می‌خندد: «پس من همین الان هم یک سایت را اداره می‌کنم.» | Hall = Frontend, kitchen = Backend, storeroom = Database, the waiter carrying orders = HTTP, the building = Hosting |
| 3 | domains-dns | مهسا، صاحب کتاب‌فروشی کناری، هنوز از پارسال حرص می‌خورد: یک ایمیل تمدید را ندید و اسم سایتش را یک غریبه خرید. سحر همان شب می‌گردد ببیند `cafe-sahar.ir` را دو سال پیش از کجا خریده بود. | Who holds the name, who answers for it, and how not to lose it |
| 4 | github | روی لپ‌تاپ سحر چهار فایل هست: «منو»، «منو-جدید»، «منو-نهایی» و «منو-نهایی-واقعاً». هیچ‌کس نمی‌داند قیمت لاته در کدام درست است. نیما در یک پیام کوتاه می‌نویسد: «عمه، برای سایت این کار را نکن. Git.» | Keeps the existing «نهایی-۲» hook, now Sahar's own files |
| 5 | cloudflare | سایت کافه باید جایی زندگی کند. سحر می‌پرسد: «باید سرور بخرم؟» بیت نقشه یک شهر را باز می‌کند: تابلوی آدرس، نگهبان دم در، کارگاه و سه انبار. «همه در یک شهر. و لازم نیست هیچ ساختمانی را خودتان بسازید.» | The city metaphor from the mascot line, carried through the chapter |
| 6 | generative-vs-agentic | صفحه‌ای که سحر در فصل اول با چت ساخت هنوز روی لپ‌تاپش است: یک فایل، که هیچ‌کس جز خودش نمی‌بیند. چت جواب داده بود؛ بقیه کار مانده بود برای خودش. بیت می‌گوید: «فرق من همین‌جاست. من کار را تمام می‌کنم.» | Calls back to the first win; chat answers, an agent finishes |
| 7 | meet-the-agents | سحر می‌خواهد یک نفر را استخدام کند، و دو داوطلب دارد. اولی می‌گوید: «کلید کارگاه را بدهید، خودم می‌سازم و هر تغییر را نشانتان می‌دهم.» دومی می‌گوید: «همین‌جا بنشینید و بگویید چه می‌خواهید؛ جلوی چشمتان ساخته می‌شود.» | Codex and Lovable as two job candidates |
| 8 | compare-platforms | خبر سایت کافه در محله پیچیده. نانوایی، گاری قهوه، مطب و معلم خصوصی هم می‌خواهند بدانند: «برای ما کدام؟» سحر شش همسایه را دور بزرگ‌ترین میز می‌نشاند و بیت نمودار را باز می‌کند. | Six neighbours, six scenarios, one decision |
| 9 | accounts-and-tools | رمز همه حساب‌های سحر یکی است، و ایمیلش همان ایمیلی است که با آن از اینترنت خرید می‌کند. بیت مؤدبانه می‌گوید: «قبل از اینکه کلید کافه را به من بدهید، بیایید قفل‌ها را عوض کنیم.» | Email, password manager, 2FA, domain, plan |
| 10 | connect-agent | وقتی کارگر تازه آمد، سحر کلید درِ کافه را داد، نه کلید گاوصندوق. امروز همین کار را با بیت می‌کند. تا عصر، برای اولین بار یک نشانی اینترنتی هست که وقتی بازش می‌کنی نوشته «کافه سحر». سحر لینک را برای مادرش می‌فرستد. | Least privilege, then the first live page |
| 11 | project-brief | سحر با هیجان می‌نویسد: «یک سایت قشنگ برای کافه‌ام بساز.» ده دقیقه بعد یک صفحه بنفش براق دارد با عکس یک فنجان که مال کافه او نیست و دکمه‌ای که می‌گوید «همین حالا سفارش دهید». کافه سحر سفارش آنلاین ندارد. | The agent cannot read minds; the brief |
| 12 | prompts-and-skills | سحر می‌نویسد «صفحه تماس را درست کن.» بیت فونت را عوض می‌کند، رنگ دکمه‌ها را عوض می‌کند، نقشه را برمی‌دارد و می‌گوید: «انجام شد.» فقط شماره تلفن غلط بود. | One vague prompt, many unwanted changes |
| 13 | design-first | طرح اول بیت تمیز و حرفه‌ای است. و شبیه سایت یک شرکت نرم‌افزاری. سحر به دیوار آجری و چراغ‌های زرد کافه نگاه می‌کند و می‌گوید: «این ما نیستیم.» خوب است که هنوز یک خط کد هم نوشته نشده. | Changing a design costs minutes; changing code costs days |
| 14 | vibe-coding-loop | هر صبح کیک روز عوض می‌شود. سحر می‌خواهد بالای منو یک «پیشنهاد امروز» باشد. بیست دقیقه وقت دارد تا کافه باز شود. یک دور حلقه کافی است. | One full lap, narrated as dialogue |
| 15 | testing-debugging | آقای رحیمی هر پنجشنبه میز کنار پنجره را می‌گیرد. این بار زنگ می‌زند: «دخترم، این دکمه فقط می‌چرخد.» روی لپ‌تاپ سحر همه چیز درست کار می‌کند. آقای رحیمی آیفون دارد. | "Works on my machine" is one case out of many |
| 16 | cicd-deploy | جمعه‌شب، وسط شلوغی، سحر قیمت‌ها را به‌روز می‌کند. پنج دقیقه بعد یک مشتری گوشی‌اش را نشان می‌دهد: لاته، ۹ هزار تومان. یک صفر جا افتاده و سایت زنده است. | Rollback first, debug later; why a pipeline with tests |
| 17 | custom-domain | روز بزرگ: سایت باید از نشانی آزمایشی به `cafe-sahar.ir` برود. سحر فقط یک نگرانی دارد. ایمیل `info@cafe-sahar.ir` همان‌جایی است که تأمین‌کننده قهوه فاکتورها را می‌فرستد. | Move DNS without breaking email |
| 18 | be-found | مهسا لینک سایت را در گروه تلگرام محله می‌فرستد. زیر پیام، به‌جای عکس کافه، یک مستطیل خاکستری می‌آید. سه نفر می‌پرسند: «این لینک امن است؟» | Share cards, titles, being found |
| 19 | security-maintenance | سه بامداد گوشی سحر پشت‌سرهم می‌لرزد. تا صبح چهارصد رزرو برای شب یلدا ثبت شده، همه به نام «asdf». چهل صندلی واقعی پر از مهمان‌هایی است که وجود ندارند. | Bots do not care how small you are; Turnstile, validation, upkeep |
| 20 | hero | شب یلدا. چهل صندلی پر است و هر چهل رزرو از سایت آمده. سحر پشت پیشخوان انار دانه می‌کند. تلفن کافه تمام شب یک بار هم زنگ نزده است. | Payoff; then the learner's own mission |

## 3. The shape of a chapter

Every chapter follows this order. Work orders in `04-chapters.md` say what goes in each slot.

1. **`mascotLine`**: Bit, one or two sentences, in character.
2. **`mission`** and **`warmup`**: unchanged in form.
3. **First section opens with a `story` block** (§2), then one paragraph that names the question the chapter answers.
4. **Teaching sections.** Each section has one idea and at most eight blocks, in this rhythm: reason or scene → the idea in plain Persian → the lab or example → one callout at most → (if needed) the path block.
5. **A doing section** in chapters where the learner acts (1, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20): the prompt, a `checkpoint` block, and an "if it goes wrong" `callout` of tone `fix`.
6. **Act review** in its own section `act-N-review` (chapters 8, 10, 14, 20).
7. **Closing section** (id `wrap-up`, or the chapter's existing closing id): `terms`, then the one `quiz`, then `links`. Nothing else.
8. **`connects`** and **`takeaways`**: unchanged in form. `connects` is at most two sentences.

Sections that a first-time builder can skip carry `extra: true` (`03-schema.md` §3).

## 4. Writing rules

Each rule is checkable. The ones marked ⚙ are checked by the validator (`03-schema.md` §5).

**Sentences**
1. One idea per sentence. Aim for 12 to 20 words; never over 30. ⚙ (warn over 32 words in `p`, `callout`, `story`)
2. At most two Latin terms that are new to the learner in one sentence, and three in one paragraph. ⚙ (warn at four or more distinct Latin terms in one sentence)
3. Introduce by function, name second. Not «**Backend** کدی است که روی سرور اجرا می‌شود» but «بخشی از سایت را مشتری هیچ‌وقت نمی‌بیند: جایی که رزرو ثبت می‌شود و رمزها نگه داشته می‌شوند. اسمش **Backend** است.»
4. The first time a term appears in a chapter it is bold and gets a three-to-six-word Persian gloss. After that it is plain.
5. Use the café. Every abstract statement gets one concrete café example within the next two sentences.
6. Say what to do, then why, in that order, in steps. In concept text, why first.
7. No sentence may only work on screen. Never «جدول زیر», «ابزار پایین», «نمونه بالا»; write «این جدول», «این تمرین», or name the thing. ⚙ (forbidden phrases)
8. Parentheses hold at most four words. Longer asides become their own sentence.
9. Numbers a learner must act on are written exactly. Numbers that only impress are removed.

**Blocks**
10. `p`: at most 60 Persian words. Two `p` blocks in a row at most; then something else.
11. `terms`: after the text that used the terms; at most six items; a definition is one sentence.
12. `compare`: at most four columns and six rows; a cell is at most 14 words and contains no unexplained term. Each has `say` (`05-audio.md`).
13. `code`: only what the learner will see or must recognise. Each has a caption that says what the learner does with it («لازم نیست بنویسید؛ فقط بشناسید») and a `say`.
14. `steps`: three to six steps; a step's text is at most two sentences. ⚙ (warn over six)
15. `callout`: at most two in a section. `fix` is for a mix-up people really make, stated as theirs («خیلی‌ها فکر می‌کنند…»), never as a correction of this course.
16. `prompt`: unchanged in style; they are the strongest part of the course. Every prompt is followed, somewhere in the same section, by what the learner should expect back.
17. `list`: three to six items, parallel in form.
18. `story`: §1 rules. `checkpoint`: three to six observable facts, each starting with a thing the learner can see («نشانی `…workers.dev` باز می‌شود و نام کافه را نشان می‌دهد»).

**Voice**
19. The course speaks to «شما», warmly, in standard written Persian. No slang, no «می‌باشد», no «جهتِ».
20. Bit speaks in first person, short sentences, standard Persian, one light joke at most per chapter.
21. Honest tone stays: the agent makes mistakes, services have limits, some things cost money.
22. English is natural English, not a word-for-word mirror: same facts, same order, same examples; idioms may differ.

## 5. Spelling and terms ⚙

| Write | Not |
|---|---|
| `Cloudflare` | کلودفلر |
| `GitHub`, `Git` | گیت‌هاب، گیت |
| `Brief` | بریف |
| `Database` | دیتابیس |
| `Token` | توکن. Exception: «توکن Turnstile» stays as it is in chapter 19 and 20, since both forms are in use there; choose `Token` in new text. |
| گفت‌وگو | گفتگو |
| وب‌سایت | وبسایت |
| همه، خانه، دامنه، پروژه (before a noun) | همه‌ی، خانه‌ی، دامنه‌ی، پروژه‌ی |
| پیش‌نمایش (first mention: «پیش‌نمایش (Preview)») | mixing Preview and پیش‌نمایش inside one paragraph |
| رزرو | رزرواسیون |
| می‌خواهم، است | میخواهم، هست که (without half-space) |
| «…» for quotes | "…" in Persian text |
| Persian digits in Persian prose; Latin digits inside code, addresses and prompts' technical values | mixed digits in one sentence |

Product names, commands, file names and permissions stay in Latin script and, for commands and file names, in backticks.

## 6. Words that are not allowed in course text ⚙

`ویس` (as a reference to the voice notes), «در صحبت‌های اولیه دوره», «همان‌طور که گفتیم» followed by nothing concrete,
«دقیق‌تر بگوییم» as a callout title, «جدول زیر», «ابزار زیر», «نمونه پایین», «در بالا دیدیم» without naming the chapter.
