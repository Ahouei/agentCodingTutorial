# 11. project-brief — تعریف پروژه: نقشه قبل از سفر (act 3, 15 min)
tagline: قبل از اولین پیام به Agent، بدانید دقیقاً چه می‌خواهید
mascotLine: من خیلی سریع می‌سازم، ولی فقط وقتی بدانم «چه چیزی» را. بیایید اول با هم نقشه را بکشیم!
mission.outcome: می‌توانید برای هر پروژه یک Brief یک‌صفحه‌ای بنویسید و آن را به دستورالعمل دائمی Agent تبدیل کنید.
mission.cafe: Brief کافه سحر و فایل AGENTS.md آن نوشته می‌شود.
warmup: از فصل قبل: Cloudflare API Token را کجا باید نگه دارید؟
  ✓ در Secrets یا متغیرهای محیطی Agent ⟶ درست. آنجا از چت و تاریخچه Git بیرون می‌ماند.
    داخل کد پروژه در Repository ⟶ هر چیزی که Commit شود برای همیشه در تاریخچه Git می‌ماند.
    در متن چت تا Agent آن را مستقیم ببیند ⟶ متن چت ذخیره می‌شود و Token لو می‌رود؛ هرگز Paste نکنید.
  explain: Token فقط یک بار نشان داده می‌شود؛ مستقیم در Secrets محیط Agent بگذاریدش.

## §why-a-brief — چرا اول باید پروژه را تعریف کنیم؟

[project-brief/why-a-brief#0 · p]
Agent مثل یک پیمانکار خیلی سریع و خیلی باهوش است که شما را نمی‌شناسد. اگر فقط بگویید «یک وب‌سایت قشنگ برای کافه‌ام بساز»، او مجبور است صدها تصمیم را خودش حدس بزند: چند صفحه؟ منو آنلاین؟ رزرو میز؟ فارسی یا انگلیسی؟ رنگ‌ها؟ هر حدس اشتباه یعنی یک دور اصلاح، و هر دور اصلاح یعنی وقت، اعتبار مصرفی و حوصله.

[project-brief/why-a-brief#1 · p]
**Project Brief** (شرح پروژه) یک سند کوتاه است که جواب این سؤال‌ها را از قبل می‌دهد. لازم نیست حرفه‌ای یا طولانی باشد؛ یک صفحه کافی است. ولی همین یک صفحه، فرق بین «یک چیزی ساخت» و «دقیقاً چیزی که می‌خواستم را ساخت» است.

[project-brief/why-a-brief#2 · callout:why]
**چرا این‌قدر مهم است؟** در Vibe Coding، **فکر کردن کار شماست و تایپ کردن کار Agent**. هر چه فکر روشن‌تر باشد، خروجی بهتر است. Brief خوب همچنین به شما کمک می‌کند بعداً قضاوت کنید که کار تمام شده یا نه، چون معیار موفقیت را از قبل نوشته‌اید.

[project-brief/why-a-brief#3 · callout:fix]
**یک تصور اشتباه رایج** «AI خودش می‌فهمد چه می‌خواهم.» نه دقیقاً. مدل فقط چیزی را می‌داند که در پیام‌ها، فایل‌های پروژه و ابزارهایش به آن داده شده. ذهن شما را نمی‌خواند. چیزی که ننوشته‌اید، برای Agent وجود ندارد.

## §brief-ingredients — مواد اولیه یک Brief خوب

[project-brief/brief-ingredients#0 · steps]
1. هدف (Goal) — این سایت قرار است چه مشکلی را حل کند؟ در یک جمله. مثلاً: «مشتری‌های کافه سحر منوی روز و ساعت کاری کافه را ببینند و میز رزرو کنند.»
2. مخاطب (Audience) — چه کسی از آن استفاده می‌کند؟ بیشتر با موبایل یا دسکتاپ؟ چه زبانی؟ چقدر با تکنولوژی راحت است؟
3. نوع پروژه — Landing Page (یک صفحه معرفی)، Blog، Portfolio (نمونه‌کار)، فروشگاه (Shop)، Web App (برنامه با ورود کاربر و داده) یا Dashboard. نوع پروژه تعیین می‌کند که به Backend و Database نیاز دارید یا نه.
4. صفحه‌ها (Pages) — فهرست صفحه‌ها: خانه، منو، درباره ما، تماس، رزرو. همین فهرست بعداً Sitemap شما می‌شود.
5. قابلیت‌ها با اولویت — قابلیت‌ها را سه دسته کنید: **Must** (بدون آن منتشر نمی‌کنیم)، **Should** (خوب است داشته باشیم)، **Later** (نسخه‌های بعد). این تقسیم‌بندی نجات‌دهنده است.
6. محتوایی که دارید — متن‌ها، عکس‌ها، لوگو، رنگ برند، شماره تماس، آدرس. محتوای واقعی کیفیت طراحی را چند برابر می‌کند.
7. حس و ظاهر (Look & Feel) — سه صفت برای حس سایت (مثلاً گرم، دنج، مینیمال) و دو سه سایت مرجع که دوستشان دارید.
8. زبان‌ها و جهت متن — اگر سایت فارسی است، صریح بنویسید: **راست‌به‌چپ (RTL)**، فونت فارسی مناسب (مثل Vazirmatn)، و اعداد فارسی یا انگلیسی. اگر دوزبانه است، این را از روز اول بگویید، چون اضافه کردنش در آخر کار سخت‌تر است.
9. محدودیت‌ها (Constraints) — بودجه، مهلت، و زیرساخت: مثلاً «فقط با پلن رایگان Cloudflare، کد روی GitHub، بدون سرور اختصاصی». Agent باید این مرزها را بداند تا راه‌حل گران یا پیچیده پیشنهاد ندهد.
10. معیار موفقیت — از کجا بفهمیم کار تمام است؟ مثلاً: «روی موبایل خوب دیده شود، زیر سه ثانیه باز شود، فرم رزرو ایمیل بفرستد.»

[project-brief/brief-ingredients#1 · widget:brief-builder]


[project-brief/brief-ingredients#2 · callout:tip]
**کوچک شروع کنید: MVP** **MVP** یعنی Minimum Viable Product: کوچک‌ترین نسخه‌ای که واقعاً به درد مخاطب می‌خورد. اول فقط Mustها را بسازید و منتشر کنید. بعد یکی‌یکی Shouldها را اضافه کنید. پروژه‌ای که از روز اول همه چیز را می‌خواهد، معمولاً هیچ‌وقت تمام نمی‌شود.

## §agents-md — از Brief تا فایل دستورالعمل: AGENTS.md و CLAUDE.md

[project-brief/agents-md#0 · p]
هر جلسه گفتگو با Agent با یک حافظه تازه شروع می‌شود. پس چطور Agent هر بار یادش بماند که پروژه فارسی است، روی Cloudflare اجرا می‌شود و دستور تست چیست؟ جواب: یک فایل دستورالعمل در ریشه Repository که Agent قبل از شروع کار آن را می‌خواند.

[project-brief/agents-md#1 · list]
- **AGENTS.md**: یک قالب باز و ساده، مثل «README برای Agentها». Codex قبل از انجام هر کاری آن را می‌خواند و بسیاری از ابزارهای دیگر هم از آن پشتیبانی می‌کنند.
- **CLAUDE.md**: فایل دستورالعمل اختصاصی Claude Code. طبق مستندات Anthropic، Claude Code می‌تواند AGENTS.md موجود در Repository را هم به‌عنوان دستورالعمل پروژه استفاده کند.
- اگر با هر دو ابزار کار می‌کنید، یک AGENTS.md اصلی نگه دارید تا دو نسخه متفاوت از حقیقت نداشته باشید.

[project-brief/agents-md#2 · path]
CODEX:
[project-brief/agents-md#2.codex0 · p]
در مسیر Codex، دستورالعمل‌ها در فایل **AGENTS.md** در ریشه Repository می‌نشینند. Codex قبل از هر کار آن را می‌خواند، و چون فایل در Git است، هر تغییرش هم تاریخچه دارد.
LOVABLE:
[project-brief/agents-md#2.lovable0 · p]
در Lovable همین نقش را **Instructions** (نام قبلی: Knowledge) بازی می‌کند: متن ساده در سه سطح Workspace، Project و Personal، هر کدام تا ۱۰٬۰۰۰ کاراکتر، که همیشه در زمینه کار Agent قرار می‌گیرد. اگر بین سطح‌ها تداخل باشد، اولویت با Personal، بعد Project و بعد Workspace است.
[project-brief/agents-md#2.lovable1 · callout:tip]
Brief کافه سحر را در Instructions پروژه بچسبانید. طبق مستندات Lovable، در گفتگوهای خیلی طولانی ممکن است دستورالعمل‌ها همیشه رعایت نشوند؛ پس نکته‌های حیاتی (مثل RTL و فونت فارسی) را در Prompt همان کار هم تکرار کنید.

[project-brief/agents-md#3 · code]
```markdown
# Café Sahar website

## Project
Bilingual (Persian first, RTL) website for Café Sahar, a small neighbourhood café (domain: cafe-sahar.ir).
Goal: show today's menu and opening hours, and let people book a table.

## Stack
- Static frontend built with Vite
- Hosted on Cloudflare Workers (static assets), free plan
- Bookings stored in Cloudflare D1

## Commands
- Install: npm install
- Dev server: npm run dev
- Tests: npm test
- Deploy: handled by Cloudflare on push to main (do not deploy manually)

## Conventions
- Persian is the default language; use logical CSS (margin-inline-start, not margin-left)
- Font: Vazirmatn for Persian text
- Keep components small; one component per file

## Do
- Propose a plan and wait for approval before large changes
- Work on a new branch for every feature and open a pull request

## Don't
- Never commit secrets or API tokens
- Don't add new paid services or new dependencies without asking
```
یک نمونه AGENTS.md کوتاه برای سایت کافه سحر

[project-brief/agents-md#4 · callout:tip]
AGENTS.md را کوتاه و دقیق نگه دارید. این فایل در هر جلسه خوانده می‌شود، پس هر خط اضافه یعنی شلوغی ذهن Agent. فقط چیزهایی را بنویسید که اگر Agent نداند، اشتباه می‌کند.

[project-brief/agents-md#5 · prompt]
(از Agent بخواهید Brief را به AGENTS.md تبدیل کند)
این Brief پروژه من است:
[متن Brief را اینجا بچسبانید]

لطفاً هنوز هیچ کدی ننویس. فقط:
۱. اگر جایی از Brief مبهم است، حداکثر ۵ سؤال از من بپرس.
۲. بعد از جواب من، یک فایل AGENTS.md کوتاه در ریشه Repository بساز شامل: خلاصه پروژه، Stack، دستورهای نصب/اجرا/تست، قراردادها، و فهرست Do و Don't.
۳. فایل را در یک Branch جدید Commit کن و خلاصه‌اش را برایم بنویس.

## §brief-check — واژه‌ها و یک سؤال

[project-brief/brief-check#0 · terms]
- Project Brief: سند کوتاهی که هدف، مخاطب، قابلیت‌ها، محدودیت‌ها و معیار موفقیت پروژه را مشخص می‌کند.
- MVP: کوچک‌ترین نسخه قابل‌استفاده محصول که زودتر منتشر می‌شود.
- Sitemap: فهرست و ساختار صفحه‌های سایت و ارتباطشان با هم.
- AGENTS.md: فایل دستورالعمل باز برای Agentهای کدنویس، در ریشه Repository.
- CLAUDE.md: فایل دستورالعمل پروژه برای Claude Code.
- RTL: Right-to-Left؛ جهت راست‌به‌چپ متن، مثل فارسی و عربی.

[project-brief/brief-check#1 · quiz]
شما می‌خواهید یک فروشگاه آنلاین بسازید ولی وقت و بودجه کمی دارید. بهترین شروع کدام است؟
  ✓ یک MVP فقط با Mustها تعریف کنیم و بقیه را برای نسخه‌های بعد بگذاریم. ⟶ درست. اول Mustها منتشر می‌شوند و بقیه یکی‌یکی اضافه می‌شوند.
    همه قابلیت‌ها را در یک پیام بلند بخواهیم تا Agent همه را یکجا بسازد. ⟶ پیام غول‌پیکر یعنی حدس‌های زیاد، تغییرات بزرگ و بررسی سخت.
    بدون Brief شروع کنیم و بگذاریم Agent قابلیت‌های لازم را حدس بزند. ⟶ بدون Brief، Agent صدها تصمیم را حدس می‌زند و اصلاح‌ها تمام نمی‌شوند.
    اول ظاهر همه صفحه‌ها را کامل کنیم و قابلیت‌ها را آخر کار بگذاریم. ⟶ ظاهر بدون قابلیت اصلی به کار مشتری نمی‌آید؛ اول Mustها، بعد ظرافت.
  explain: MVP یعنی زودتر منتشر کردن چیزی که واقعاً کار می‌کند، و بعد رشد دادن آن.

[project-brief/brief-check#2 · links]
- AGENTS.md: open format for coding agents https://agents.md
- OpenAI Codex: Custom instructions with AGENTS.md https://developers.openai.com/codex/guides/agents-md
- Claude Code: How Claude remembers your project (CLAUDE.md) https://code.claude.com/docs/en/memory
- Lovable docs: Instructions (formerly Knowledge) https://docs.lovable.dev/features/knowledge

connects: در پرده دوم Agent را به GitHub و Cloudflare وصل کردید؛ حالا با Brief به او می‌گویید با این دسترسی‌ها «چه» بسازد. همین Brief و فایل AGENTS.md، پایه Promptهای فصل بعد، طرح اولیه فصل طراحی و معیار شما برای تست و تحویل در پرده چهارم است.
takeaways:
- Agent ذهن شما را نمی‌خواند؛ هر چیزی که مهم است را بنویسید.
- قابلیت‌ها را Must / Should / Later کنید و با MVP شروع کنید.
- زبان فارسی و RTL را از روز اول در Brief بنویسید.
- Brief را به یک AGENTS.md کوتاه در ریشه Repository تبدیل کنید تا Agent در هر جلسه آن را بخواند.
