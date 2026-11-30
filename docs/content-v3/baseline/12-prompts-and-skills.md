# 12. prompts-and-skills — Prompt نویسی برای Agent و Agent Skills (act 3, 16 min)
tagline: یاد بگیرید طوری حرف بزنید که Agent دقیقاً همان کار را انجام دهد
mascotLine: من عاشق دستورهای روشنم! بگویید چه، چرا و کِی تمام است، تا من هم بدانم کجا بایستم.
mission.outcome: می‌توانید Promptی بنویسید که Agent دقیقاً همان کار درست را انجام دهد، و Skill مناسب را با خیال راحت نصب کنید.
mission.cafe: اولین Prompt خوب نوشته می‌شود: صفحه منوی کافه.
warmup: از فصل قبل: Codex قبل از شروع کار کدام فایل را می‌خواند؟
    فایل README.md در ریشه پروژه ⟶ README برای انسان‌هاست؛ Agent دستورالعمل اختصاصی خودش را می‌خواهد.
    فایل CLAUDE.md داخل پوشه .claude پروژه ⟶ CLAUDE.md مخصوص Claude Code است، نه Codex.
  ✓ فایل AGENTS.md در ریشه Repository ⟶ درست. AGENTS.md قالب باز است و Codex اول آن را می‌خواند.
  explain: AGENTS.md را کوتاه نگه دارید؛ در هر جلسه خوانده می‌شود.

## §agent-prompts-are-different — Prompt برای Agent با Prompt برای چت فرق دارد

[prompts-and-skills/agent-prompts-are-different#0 · p]
در چت معمولی، شما یک سؤال می‌پرسید و یک جواب متنی می‌گیرید. اگر جواب بد باشد، فقط چند ثانیه از دست رفته. ولی Agent **کار انجام می‌دهد**: فایل می‌سازد، کد تغییر می‌دهد، دستور اجرا می‌کند و حتی Push می‌کند. یک Prompt مبهم در اینجا می‌تواند ده‌ها فایل را عوض کند.

[prompts-and-skills/agent-prompts-are-different#1 · p]
پس Prompt برای Agent بیشتر شبیه **سفارش کار به یک همکار** است تا پرسیدن یک سؤال: زمینه، هدف، محدودیت و تعریف «تمام شد» لازم دارد.

[prompts-and-skills/agent-prompts-are-different#2 · callout:fix]
**Prompt Engineering جادو نیست** خیلی‌ها فکر می‌کنند کلمات جادویی یا عبارت‌های عجیب لازم است. واقعیت ساده‌تر است: Prompt خوب همان چیزی است که برای یک همکار انسانی تازه‌وارد هم می‌نوشتید. شفاف، کامل و قابل‌سنجش.

## §prompt-ingredients — شش جزء یک Prompt خوب

[prompts-and-skills/prompt-ingredients#0 · steps]
1. زمینه (Context) — کجای پروژه هستیم؟ چه فایل یا صفحه‌ای درگیر است؟ قبلاً چه کردیم؟ اگر AGENTS.md دارید، لازم نیست همه چیز را تکرار کنید؛ فقط زمینه همین کار را بگویید.
2. هدف (Goal) — دقیقاً چه چیزی باید عوض شود و **چرا**. دانستن «چرا» به Agent کمک می‌کند در جزئیات تصمیم درست بگیرد.
3. محدودیت‌ها (Constraints) — به چه چیزهایی نباید دست بزند؟ کتابخانه جدید مجاز است؟ ظاهر بقیه صفحه‌ها باید ثابت بماند؟
4. تعریف تمام‌شدن (Acceptance Criteria) — فهرست شرط‌هایی که اگر برقرار باشند، کار تمام است. مثلاً: «روی موبایل ۳۶۰ پیکسل به‌هم نریزد»، «تست‌ها پاس شوند»، «فرم خالی ارسال نشود».
5. مثال (Examples) — یک نمونه متن، یک عکس از سایت مرجع، یا یک نمونه ورودی و خروجی. یک مثال اغلب از یک پاراگراف توضیح بهتر کار می‌کند.
6. روش کار (Process) — «اول برنامه‌ات را بگو و منتظر تأیید من بمان.» «اگر سؤالی داری، قبل از شروع بپرس.» این دو جمله جلوی خیلی از دردسرها را می‌گیرند.

[prompts-and-skills/prompt-ingredients#1 · widget:prompt-lab]


[prompts-and-skills/prompt-ingredients#2 · compare]
 | Prompt ضعیف | Prompt خوب
متن | «صفحه تماس را درست کن.» | «در صفحه تماس، فرم را طوری تغییر بده که ایمیل و پیام اجباری باشند و خطا به فارسی زیر همان فیلد نمایش داده شود. به بقیه صفحه‌ها دست نزن. اول برنامه‌ات را بگو.»
نتیجه | Agent حدس می‌زند «درست» یعنی چه؛ شاید ظاهر را عوض کند، شاید چیز دیگری. | تغییر کوچک، قابل‌بررسی و دقیقاً همان چیزی که می‌خواستید.

[prompts-and-skills/prompt-ingredients#3 · list]
- **هر پیام، یک کار.** «منو را عوض کن، فونت را تغییر بده و صفحه وبلاگ هم اضافه کن» سه کار است؛ سه پیام بفرستید.
- **اجازه سؤال بدهید.** جمله «اگر چیزی مبهم است، قبل از شروع بپرس» خیلی از حدس‌های غلط را حذف می‌کند.
- **برنامه قبل از اجرا.** برای کارهای بزرگ، اول Plan بخواهید، بخوانید، اصلاح کنید و بعد بگویید «اجرا کن».
- **مثبت بنویسید.** به جای «شلوغ نکن» بگویید «حداکثر سه رنگ و فاصله‌گذاری زیاد».

[prompts-and-skills/prompt-ingredients#4 · path]
CODEX:
[prompts-and-skills/prompt-ingredients#4.codex0 · p]
در Codex، «اول برنامه» را با خود Prompt می‌خواهید: «برنامه‌ات را بگو و منتظر تأیید من بمان». Skillها هم در پوشه `.agents/skills/` پروژه قرار می‌گیرند (یا `~/.agents/skills/` برای همه پروژه‌ها).
LOVABLE:
[prompts-and-skills/prompt-ingredients#4.lovable0 · p]
در Lovable، چت پروژه سه حالت دارد و انتخاب حالت درست، خودش نیمی از یک Prompt خوب است:
[prompts-and-skills/prompt-ingredients#4.lovable1 · list]
- **Chat**: گفتگو و پرسیدن، بدون هیچ تغییری در کد.
- **Plan**: Lovable بررسی می‌کند و یک برنامه قابل‌ویرایش می‌نویسد که شما تأییدش می‌کنید؛ در این حالت کد هرگز تغییر نمی‌کند. برنامه‌های تأییدشده در `.lovable/plan/` ذخیره می‌شوند و هر پیام ۱ اعتبار (Credit) مصرف می‌کند.
- **Build** (نام قبلی: Agent mode): تغییرات را از اول تا آخر پیاده و بررسی می‌کند.
[prompts-and-skills/prompt-ingredients#4.lovable2 · p]
طبق مستندات Lovable، کنار Instructions که همیشه حاضرند، **Skills** هم وجود دارند که فقط وقتی لازم است بارگذاری می‌شوند؛ همان ایده Progressive Disclosure. با زدن `/` در چت هم می‌توانید یک Skill را مستقیم صدا بزنید (بخش «یک ایده، سه خانه» پایین‌تر).

[prompts-and-skills/prompt-ingredients#5 · prompt]
(قالب یک Prompt کامل برای یک قابلیت جدید)
زمینه: در پروژه سایت کافه سحر (AGENTS.md را بخوان) صفحه منو آماده است.
هدف: یک بخش «پیشنهاد امروز» بالای صفحه منو اضافه کن تا مشتری‌ها آیتم ویژه هر روز را ببینند.
محدودیت‌ها: کتابخانه جدید اضافه نکن. طراحی بقیه صفحه را عوض نکن. متن‌ها فارسی و RTL باشند.
تعریف تمام‌شدن:
- روی موبایل و دسکتاپ درست نمایش داده شود.
- اگر پیشنهاد امروز تعریف نشده باشد، بخش اصلاً نمایش داده نشود.
- تست‌های فعلی پاس شوند.
روش: اول برنامه‌ات را در چند خط بگو و اگر سؤالی داری بپرس. تا تأیید من کد ننویس. بعد روی یک Branch جدید کار کن.

## §agent-skills — Agent Skills: دانش قابل‌استفاده دوباره

[prompts-and-skills/agent-skills#0 · p]
فرض کنید هر بار که طراحی می‌خواهید، باید ده خط درباره فونت، فاصله‌گذاری، انیمیشن و دسترس‌پذیری بنویسید. خسته‌کننده است، نه؟ **Agent Skill** دقیقاً برای همین است: یک پوشه که دانش و روش کار یک موضوع را در خودش بسته‌بندی کرده و Agent هر وقت لازم شد، آن را باز می‌کند.

[prompts-and-skills/agent-skills#1 · list]
- هر Skill یک پوشه است که حداقل یک فایل **SKILL.md** دارد: بالای آن `name` و `description`، و پایینش دستورالعمل‌ها.
- می‌تواند پوشه‌های اختیاری هم داشته باشد: `scripts/` برای کد اجرایی، `references/` برای مستندات، `assets/` برای قالب‌ها.
- Agent در شروع فقط نام و توضیح Skillها را می‌بیند. وقتی کار شما با توضیح یک Skill جور شد، متن کامل آن را می‌خواند. به این روش **Progressive Disclosure** می‌گویند و باعث می‌شود Skillهای زیاد ذهن Agent را شلوغ نکنند.
- Agent Skills یک **استاندارد باز** است (agentskills.io). طبق مستندات رسمی، Claude (هم Claude Code و هم اپ Claude)، Codex و Lovable همه همین شکل SKILL.md را می‌فهمند؛ پس یک Skill را یک بار می‌نویسید و هر جا خواستید استفاده می‌کنید.

[prompts-and-skills/agent-skills#2 · code]
```markdown
---
name: persian-rtl-review
description: Reviews a web page for Persian and RTL quality. Use when the user asks to check Persian text, right-to-left layout, Persian fonts or digits.
---

1. Check that the html element has lang="fa" and dir="rtl".
2. Look for physical CSS (margin-left, padding-right) that should be logical (margin-inline-start).
3. Check that a Persian font such as Vazirmatn is loaded and used for body text.
4. Report each issue with the file, the line and a suggested fix.
```
ساختار یک SKILL.md ساده

[prompts-and-skills/agent-skills#3 · h]
یک ایده، سه خانه: Skill در Claude، Codex و Lovable

[prompts-and-skills/agent-skills#4 · p]
هر سه ابزار دو جور «حافظه» برای دانش شما دارند. **قانون‌های همیشگی** که در هر پیام حاضرند: در Claude فایل `CLAUDE.md`، در Codex فایل `AGENTS.md` و در Lovable بخش **Instructions** (نام قبلی Knowledge). و **Skillها** که فقط وقتی کار با توضیحشان جور شد باز می‌شوند. قانون کوتاه و همیشگی را در اولی بگذارید؛ روش بلند و گاه‌به‌گاه را در Skill.

[prompts-and-skills/agent-skills#5 · widget:skill-homes]


[prompts-and-skills/agent-skills#6 · compare]
 | Claude | Codex | Lovable
Skill کجا زندگی می‌کند | Claude Code: `.claude/skills/` یا `~/.claude/skills/`. اپ Claude: ‏Customize ← Skills (بارگذاری ZIP). | `.agents/skills/` در Repository یا `~/.agents/skills/`. | Workspace settings ← Skills برای تیم؛ Account settings ← Personal skills برای خودتان.
صدا زدن دستی | `/name` | `$name` یا `/skills` | `/` در چت و انتخاب از فهرست
استفاده خودکار | بله، وقتی کار با description جور باشد. | بله؛ قابل خاموش‌کردن برای هر Skill. | بله؛ مدیر Workspace می‌تواند برای هر Skill خاموشش کند.
آوردن Skill آماده | کپی پوشه (Claude Code) یا ZIP (اپ). | کپی پوشه یا `$skill-installer`. | Import from GitHub (Repository عمومی) یا Upload ZIP.
قانون‌های همیشگی | `CLAUDE.md` | `AGENTS.md` | Instructions

[prompts-and-skills/agent-skills#7 · callout:fix]
**Skill، MCP و Prompt سه چیز متفاوت‌اند** **Prompt** کار همین لحظه را می‌گوید. **Skill** یاد می‌دهد یک نوع کار را *چطور* انجام دهد (دستورالعمل، و گاهی اسکریپت). **MCP** و Connectorها به Agent *دسترسی* به یک ابزار یا سرویس بیرونی می‌دهند (مثلاً GitHub یا یک Database). یک Skill خوب می‌تواند بگوید «از فلان ابزار این‌طور استفاده کن»، ولی خودش آن دسترسی را نمی‌سازد.

[prompts-and-skills/agent-skills#8 · path]
CODEX:
[prompts-and-skills/agent-skills#8.codex0 · p]
در Codex ساده‌ترین شروع: `$skill-creator` را صدا بزنید و بگویید «یک Skill برای بررسی فارسی و RTL صفحه‌های کافه سحر بساز». سؤال می‌پرسد، SKILL.md را در `.agents/skills/` می‌سازد و دفعه بعد با `$persian-rtl-review` صدایش می‌کنید.
LOVABLE:
[prompts-and-skills/agent-skills#8.lovable0 · p]
در Lovable، بعد از کاری که دوست داشتید تکرار شود، از Workspace settings ← Skills ← Add گزینه **Build with Lovable** را بزنید؛ Lovable با `/skill-creator` سؤال می‌پرسد و Skill را برای همه پروژه‌های Workspace منتشر می‌کند. اگر Skill را قبلاً در Claude ساخته‌اید، خروجی `.skill` یا ZIP آن را با **Upload ZIP** بیاورید؛ همان شکل SKILL.md است.

[prompts-and-skills/agent-skills#9 · h]
نصب یک Skill

[prompts-and-skills/agent-skills#10 · steps]
1. Skill را پیدا و **کامل بخوانید** — مجموعه Skillهای این دوره در GitHub است: `Ahouei-GetheredInOne-AIAgentSkills` (لینکش پایین همین فصل است). مثلاً برای طراحی: `frontend-design`، `premium-web-design` و `emil-design-eng`؛ برای تست: `webapp-testing`.
2. پوشه را در جای درست کپی کنید — برای Claude Code: داخل پروژه در `.claude/skills/` یا برای همه پروژه‌ها در `~/.claude/skills/`. برای Codex: داخل پروژه در `.agents/skills/` یا برای همه پروژه‌ها در `~/.agents/skills/`. برای Lovable: پوشه‌ای کپی نمی‌شود؛ در Workspace settings ← Skills ← Add گزینه Import from GitHub را بزنید و نشانی پوشه همان Skill در GitHub را بدهید. مسیرها و نام منوها ممکن است تغییر کنند؛ مستندات رسمی را چک کنید.
3. جلسه تازه باز کنید و امتحان کنید — کاری بخواهید که با توضیح Skill جور باشد، یا مستقیم صدایش کنید: در Claude Code با `/skill-name`، در Codex با `$skill-name` و در Lovable با زدن `/` در چت؛ به جای `skill-name` نام همان Skill را بنویسید (مثلاً `/frontend-design`).

[prompts-and-skills/agent-skills#11 · code]
```bash
git clone https://github.com/Ahouei/Ahouei-GetheredInOne-AIAgentSkills.git
mkdir -p .claude/skills
cp -R Ahouei-GetheredInOne-AIAgentSkills/skills/frontend-design .claude/skills/
```
کپی یک Skill به پروژه (Claude Code)

[prompts-and-skills/agent-skills#12 · callout:warn]
**فقط Skillهایی را نصب کنید که خوانده‌اید** Skill یعنی **دستورالعمل + کد** که Agent شما با دسترسی‌های شما اجرا می‌کند. یک Skill مخرب می‌تواند به Agent بگوید فایل پاک کند یا رمزها را جایی بفرستد. قبل از نصب، SKILL.md و هر اسکریپت داخلش را بخوانید. همه Skillها را یکجا نصب نکنید؛ فقط آن‌هایی که لازم دارید.

## §prompts-check — واژه‌ها و یک سؤال

[prompts-and-skills/prompts-check#0 · terms]
- Prompt: پیام یا دستوری که به مدل یا Agent می‌دهید.
- Acceptance Criteria: شرط‌های قابل‌سنجشی که مشخص می‌کنند کار تمام شده است.
- Context: همه اطلاعاتی که Agent در لحظه کار در اختیار دارد: پیام‌ها، فایل‌ها و خروجی ابزارها.
- Agent Skill: پوشه‌ای با فایل SKILL.md که دانش و روش یک کار را برای Agent بسته‌بندی می‌کند.
- SKILL.md: فایل اصلی Skill: نام، توضیح و دستورالعمل‌ها.
- CLAUDE.md: فایل قانون‌های همیشگی پروژه برای Claude Code؛ مثل AGENTS.md برای Codex و Instructions در Lovable.
- Progressive Disclosure: بارگذاری تدریجی: اول فقط نام و توضیح، متن کامل فقط وقتی لازم است.

[prompts-and-skills/prompts-check#1 · quiz]
کدام Prompt برای یک Agent بهتر است؟
    «سایت را قشنگ‌تر و حرفه‌ای‌تر کن تا مشتری‌ها بیشتر خوششان بیاید.» ⟶ «قشنگ‌تر» قابل‌سنجش نیست؛ Agent باید حدس بزند منظورتان چیست.
    «تو بهترین طراح دنیا هستی؛ بهترین سایت ممکن را برای کافه بساز.» ⟶ تعیین نقش بدون هدف و محدودیت، نتیجه را دقیق‌تر نمی‌کند.
  ✓ «دکمه‌های خانه را با رنگ برند (#E8603C) یکدست کن و اول برنامه‌ات را بگو.» ⟶ درست. هدف دقیق، رنگ مشخص و «اول برنامه» یعنی تغییر کوچک و قابل‌بررسی.
    «همه صفحه‌های سایت را از نو طراحی کن و هر چیزی را که خودت لازم دانستی عوض کن.» ⟶ اجازه بی‌حد یعنی تغییرات بزرگ و غیرقابل‌پیش‌بینی در کل سایت.
  explain: Prompt خوب هدف دقیق، مقدار مشخص و روش کار دارد و نتیجه‌اش قابل‌بررسی است.

[prompts-and-skills/prompts-check#2 · links]
- Agent Skills specification (agentskills.io) https://agentskills.io/specification
- Claude Code: Extend Claude with skills https://code.claude.com/docs/en/skills
- OpenAI Codex: Build skills https://developers.openai.com/codex/skills
- Lovable: Define reusable instructions with skills https://docs.lovable.dev/features/skills
- Claude Help Center: Use skills in Claude https://support.claude.com/en/articles/12512180
- Lovable docs: Plan mode https://docs.lovable.dev/features/plan-mode
- Anthropic: Skill authoring best practices https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- Course skills collection on GitHub https://github.com/Ahouei/Ahouei-GetheredInOne-AIAgentSkills

connects: Brief فصل قبل به Agent می‌گوید «کل پروژه چیست»؛ Prompt خوب می‌گوید «همین الان چه کاری». Skillها هم دانش تکراری را از Promptهای شما بیرون می‌برند. در فصل بعد از همین مهارت‌ها برای گرفتن یک طرح اولیه استفاده می‌کنید، قبل از اینکه حتی یک خط کد نوشته شود.
takeaways:
- Prompt برای Agent یعنی سفارش کار: زمینه، هدف، محدودیت، تعریف تمام‌شدن.
- هر پیام یک کار؛ برای کارهای بزرگ اول Plan بخواهید.
- Skill یعنی پوشه‌ای با SKILL.md که Agent فقط وقتی لازم است بازش می‌کند.
- هیچ Skillی را بدون خواندن کاملش نصب نکنید.
