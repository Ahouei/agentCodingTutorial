# 8. compare-platforms — پنج سازنده، یک کافه (act 1, 35 min)
tagline: Codex یا Lovable؟ و Claude Code، Grok و DeepSeek کجا به کار می‌آیند
mascotLine: سحر می‌خواهد کافه‌اش را آنلاین کند. بیایید با هم ببینیم هر ابزار این کار را چطور انجام می‌دهد، بعد یکی را انتخاب کنیم.
mission.outcome: می‌دانید برای هر نوع پروژه، مسیر Codex بهتر است یا مسیر Lovable، و ابزارهای دیگر کجا کمک می‌کنند.
mission.cafe: سحر پنج سازنده را مقایسه می‌کند و یک مسیر را برای کافه انتخاب می‌کند.
warmup: Codex پیش از شروع کار در یک Repository کدام فایل را می‌خواند؟
    `README.md` برای معرفی پروژه ⟶ `README.md` برای آدم‌هاست. ممکن است Agent نگاهی به آن بیندازد، اما فایل دستورالعمل رسمی‌اش نیست.
  ✓ `AGENTS.md` با دستورهای Agent ⟶ درست است. همین فایل را می‌شود در Claude Code و Grok Build هم استفاده کرد.
    `wrangler.jsonc` برای انتشار سایت ⟶ `wrangler.jsonc` تنظیمات انتشار روی Cloudflare است، نه راهنمای Agent.
  explain: `AGENTS.md` جایی است که قواعد پروژه را برای Agent می‌نویسید؛ Codex آن را پیش از هر کاری می‌خواند.

## §two-paths — دو مسیر اصلی: Codex و Lovable

[compare-platforms/two-paths#0 · p]
تا اینجا با Agentها آشنا شدید. حالا وقت انتخاب است. در این دوره دو مسیر اصلی را دنبال می‌کنیم: **Codex** که یک Agent برنامه‌نویس است و در Repository شما کار می‌کند، و **Lovable** که یک سازنده اپلیکیشن است و از گفت‌وگو، یک اپ زنده و آماده می‌سازد. هر دو با Agentic AI کار می‌کنند، اما حس کار با آن‌ها خیلی فرق دارد.

[compare-platforms/two-paths#1 · compare]
 | Codex | Lovable
حس کار | به یک برنامه‌نویس دستیار کار می‌سپارید؛ او کد می‌نویسد و تغییرات را برای بررسی می‌آورد. | حرف می‌زنید و سایت را همان لحظه در پیش‌نمایش می‌بینید؛ با کلیک روی بخش‌ها هم می‌شود تغییر داد.
کد کجاست | در Repository خودتان روی GitHub، از روز اول. | در پروژه Lovable؛ با همگام‌سازی دوطرفه با GitHub به Repository شما هم می‌رود.
میزبانی | خودتان انتخاب می‌کنید؛ در این دوره Cloudflare Workers. | داخلی: با دکمه Publish روی آدرس `lovable.app`؛ دامنه اختصاصی در پلن پولی.
Backend و Database | خودتان می‌سازید، مثلاً Worker و D1، با کمک Agent. | Backend داخلی (بر پایه Supabase): Database، ورود کاربر و فایل‌ها.
مدل هزینه | بخشی از اشتراک ChatGPT؛ کارهای ابری Codex از پلن Plus به بالا. | اعتباری (Credit): هم ساختن و هم اجرای اپ از یک موجودی کم می‌شود.
کنترل در برابر سرعت | کنترل دقیق‌تر؛ نیاز به کمی آشنایی با Repository و انتشار. | سریع‌ترین راه تا یک اپ زنده؛ جزئیات فنی پنهان‌تر است.

[compare-platforms/two-paths#2 · callout:why]
**یک نکته جالب** به گفته وبلاگ خود Lovable، اپ‌های تازه آن روی **Cloudflare Workers** اجرا می‌شوند. یعنی دو مسیر این دوره به یک جا می‌رسند: کدی که Lovable می‌سازد را می‌شود به GitHub برد و مثل مسیر Codex روی Cloudflare منتشر کرد.

[compare-platforms/two-paths#3 · terms]
- App builder: ابزاری مثل Lovable که از گفت‌وگو یک اپ کامل با پیش‌نمایش، Backend و میزبانی می‌سازد.
- Coding agent: Agentی مثل Codex یا Claude Code که در Repository شما کد می‌نویسد، تست می‌کند و تغییر را برای بررسی می‌آورد.
- Credits: واحد مصرف در Lovable. هر پیام ساختن، اجرای Backend و قابلیت‌های AI از این موجودی کم می‌کند.
- Git sync: همگام‌سازی دوطرفه Lovable با GitHub: تغییرات Lovable به GitHub می‌رود و Push شما به Lovable برمی‌گردد.
- Instructions: دستورالعمل‌های ثابت پروژه در Lovable؛ همتای `AGENTS.md` در مسیر Codex.

## §compare-visually — مقایسه تصویری پنج ابزار

[compare-platforms/compare-visually#0 · p]
نمودار زیر پنج ابزار را روی هشت محور می‌سنجد: راحتی برای تازه‌کار، مالکیت کد، Backend آماده، میزبانی آماده، کنترل، قدرت Agent، هزینه، و دسترسی از ایران. روی هر ابزار بزنید تا شکلش را ببینید و دو تا را کنار هم مقایسه کنید.

[compare-platforms/compare-visually#1 · widget:platform-compare]


[compare-platforms/compare-visually#2 · callout:warn]
**این امتیازها نظر دوره است** امتیازهای ۱ تا ۵ قضاوت ویراستاری همین دوره است، نه عدد رسمی. واقعیت‌های پشت آن‌ها (پلن‌ها، قابلیت‌ها، کشورهای پشتیبانی‌شده) از مستندات رسمی در آذر ۱۴۰۵ (نوامبر ۲۰۲۶) گرفته شده و ممکن است عوض شود.

## §scenarios — شش سناریو، دو مسیر

[compare-platforms/scenarios#0 · p]
بالای هر سناریو می‌توانید بین مسیر Codex و Lovable جابه‌جا شوید. انتخاب شما در کل دوره به خاطر سپرده می‌شود.

[compare-platforms/scenarios#1 · h]
۱. صفحه معرفی (Landing page)

[compare-platforms/scenarios#2 · path]
CODEX:
[compare-platforms/scenarios#2.codex0 · steps]
1. Brief و AGENTS.md — هدف، مخاطب و بخش‌های صفحه را بنویسید و در `AGENTS.md` بگذارید.
2. ساخت در Repository — Codex یک سایت ثابت می‌سازد و Pull Request می‌آورد.
3. انتشار — روی Cloudflare Workers با Static Assets، بعد دامنه اختصاصی.
LOVABLE:
[compare-platforms/scenarios#2.lovable0 · steps]
1. یک Prompt روشن — صفحه را توصیف کنید؛ چند ثانیه بعد پیش‌نمایش زنده دارید.
2. صیقل با نوار پیش‌نمایش — روی هر بخش بزنید و تغییر را بگویید یا متن را همان‌جا ویرایش کنید.
3. Publish — روی `lovable.app` منتشر کنید؛ دامنه اختصاصی در پلن پولی.

[compare-platforms/scenarios#3 · callout:tip]
**ترکیب پیشنهادی** برای یک صفحه ساده، Lovable سریع‌ترین است و Codex ارزان‌ترین میزبانی را می‌دهد. هر کدام به‌تنهایی کافی است.

[compare-platforms/scenarios#4 · h]
۲. وبلاگ

[compare-platforms/scenarios#5 · path]
CODEX:
[compare-platforms/scenarios#5.codex0 · steps]
1. نوشته‌ها به‌شکل فایل — هر نوشته یک فایل Markdown در Repository است؛ Codex صفحه‌ها را از آن‌ها می‌سازد.
2. RSS و Sitemap — از Agent بخواهید خوراک RSS و `sitemap.xml` بسازد.
3. هر Push، یک انتشار — نوشته تازه را Commit کنید؛ Cloudflare خودکار منتشر می‌کند.
LOVABLE:
[compare-platforms/scenarios#5.lovable0 · steps]
1. نوشته‌ها در Database — بخواهید نوشته‌ها در Backend داخلی ذخیره شوند.
2. صفحه مدیریت — یک صفحه ورود‌دار برای نوشتن و ویرایش نوشته‌ها.
3. بررسی SEO — بررسی SEO داخلی Lovable را اجرا کنید (فصل «پیدا شدن» را ببینید).

[compare-platforms/scenarios#6 · callout:tip]
**ترکیب پیشنهادی** نمونه اولیه را در Lovable بسازید، با GitHub همگام کنید، بعد Codex نوشته‌های Markdown و RSS را اضافه کند و روی Cloudflare منتشر شود.

[compare-platforms/scenarios#7 · h]
۳. فروشگاه کوچک با پرداخت

[compare-platforms/scenarios#8 · path]
CODEX:
[compare-platforms/scenarios#8.codex0 · steps]
1. صفحه پرداخت آماده — از سرویس پرداخت، صفحه پرداخت آماده‌اش را بگیرید؛ کارت را خودتان نگه ندارید.
2. Worker و Webhook — یک Worker پیام تأیید پرداخت را می‌گیرد و سفارش را در D1 ثبت می‌کند.
3. Secretها جدا — کلیدها فقط با `wrangler secret put`، هرگز در کد.
LOVABLE:
[compare-platforms/scenarios#8.lovable0 · steps]
1. پرداخت از Backend داخلی — پرداخت جزو قابلیت‌های Backend داخلی Lovable است؛ آن را در گفت‌وگو بخواهید.
2. بررسی امنیتی پیشرفته — پیش از انتشار، بررسی امنیتی را اجرا کنید؛ دسته «پرداخت» هم دارد.
3. محدودیت کشورها — هر سرویس پرداخت قوانین کشوری خودش را دارد؛ اول آن را بخوانید.

[compare-platforms/scenarios#9 · callout:warn]
**پول یعنی دقت بیشتر** در هر دو مسیر، قبل از فروش واقعی یک خرید آزمایشی کامل انجام دهید و از Agent بخواهید بخش پرداخت را از نظر امنیتی بازبینی کند.

[compare-platforms/scenarios#10 · h]
۴. رزرو میز کافه سحر با Database

[compare-platforms/scenarios#11 · path]
CODEX:
[compare-platforms/scenarios#11.codex0 · steps]
1. فرم و API — فرم رزرو، یک Worker API و یک جدول در D1.
2. محافظت از فرم — Turnstile جلوی ربات‌ها را می‌گیرد و توکنش روی سرور بررسی می‌شود.
3. تست و انتشار — تست فرم، بعد Push و انتشار خودکار روی `cafe-sahar.ir`.
LOVABLE:
[compare-platforms/scenarios#11.lovable0 · steps]
1. یک درخواست — «یک فرم رزرو میز که در Database ذخیره شود و ایمیل تأیید بفرستد.»
2. قواعد دسترسی — بررسی امنیتی پیش از انتشار، اشتباه در قواعد دسترسی Database (RLS) را نشان می‌دهد.
3. Publish و دامنه — انتشار روی `lovable.app`، بعد وصل کردن `cafe-sahar.ir`.

[compare-platforms/scenarios#12 · callout:tip]
**ترکیب پیشنهادی** فرم را در Lovable بسازید، به GitHub ببرید، Codex آن را دقیق‌تر کند، و روی Cloudflare با متغیرهای محیطی Supabase منتشر کنید. Lovable خودش این مسیر را مستند کرده، اما اول یک انتشار آزمایشی بگیرید.

[compare-platforms/scenarios#13 · h]
۵. داشبورد داخلی

[compare-platforms/scenarios#14 · path]
CODEX:
[compare-platforms/scenarios#14.codex0 · list]
- Worker و D1 برای داده‌ها، با صفحه‌های جدول و نمودار.
- فقط کارکنان: یک لایه ورود جلوی داشبورد بگذارید و از Agent بخواهید راه‌های رایج Cloudflare برای این کار را پیشنهاد دهد.
LOVABLE:
[compare-platforms/scenarios#14.lovable0 · list]
- داشبورد را با Backend داخلی و ورود کاربر بسازید.
- در پلن Business می‌شود اپ را فقط برای اعضای Workspace منتشر کرد.

[compare-platforms/scenarios#15 · h]
۶. اپ فارسی و راست‌به‌چپ

[compare-platforms/scenarios#16 · path]
CODEX:
[compare-platforms/scenarios#16.codex0 · p]
در `AGENTS.md` بنویسید: `dir="rtl"` و `lang="fa"`، فونت فارسی، ویژگی‌های منطقی CSS (مثل `margin-inline-start`) و اعداد فارسی در متن. بعد روی گوشی واقعی تست کنید.
LOVABLE:
[compare-platforms/scenarios#16.lovable0 · p]
همین قواعد را در Instructions پروژه بنویسید تا در هر پیام رعایت شوند. رفتار Lovable با راست‌به‌چپ را مستندات رسمی توضیح نداده، پس حتماً روی گوشی تست کنید.

[compare-platforms/scenarios#17 · prompt]
(از Agent بخواهید مسیر را با شما انتخاب کند)
من می‌خواهم برای «کافه سحر» یک وب‌سایت با منو، ساعت کاری و فرم رزرو میز بسازم و روی دامنه cafe-sahar.ir منتشر کنم. برنامه‌نویس نیستم.

دو مسیر را برایم مقایسه کن:
الف) Codex + GitHub + Cloudflare Workers و D1
ب) Lovable با Backend داخلی و Publish

برای هر کدام بگو: قدم‌ها، کجا کد من نگه داشته می‌شود، هزینه ماهانه تقریبی به‌صورت کلی، و اگر بعداً بخواهم مسیر را عوض کنم چه باید بکنم.
کدی ننویس؛ فقط مقایسه و پیشنهاد.

## §helpers — سه ابزار دیگر: کجا به کار می‌آیند

[compare-platforms/helpers#0 · p]
Codex و Lovable مسیرهای اصلی این دوره‌اند، اما سه ابزار دیگر هر کدام یک نقطه ضعف را پوشش می‌دهند. آن‌ها را جعبه‌ابزار کمکی خودتان بدانید.

[compare-platforms/helpers#1 · compare]
ابزار | قوت | ضعف | کی سراغش برویم
Claude Code | Agent بسیار توانا؛ ترمینال، IDE، اپ دسکتاپ و وب؛ `AGENTS.md` را هم می‌خواند. | میزبانی و Backend داخلی ندارد؛ نیاز به اشتراک Claude. | کارهای پیچیده، بازبینی دوم کد، یا جایگزین هم‌سطح Codex.
Grok Build | Agent ترمینال xAI با Plan mode، Skillها و `AGENTS.md`؛ امتحانش رایگان است. | تازه‌تر و کم‌امتحان‌تر؛ قیمت پلن‌ها هنوز روشن نیست. | وقتی Agent ترمینالی رایگان برای امتحان می‌خواهید.
DeepSeek | مدل‌های بسیار ارزان با API سازگار؛ داخل OpenCode، Cline، Aider و حتی Claude Code کار می‌کند. | خودش سازنده سایت یا میزبان نیست؛ یک ابزار Agent کنارش لازم است. | وقتی هزینه یا دسترسی مانع اصلی است.

[compare-platforms/helpers#2 · callout:tip]
**DeepSeek یعنی مغز، نه کارگاه** DeepSeek مدل است، نه Agent. آن را داخل یک Agent متن‌باز مثل **OpenCode** یا **Cline** وصل می‌کنید و همان چرخه «برنامه، اقدام، بررسی» را با هزینه‌ای خیلی کمتر دارید. وزن‌های مدل باز است، اما آن‌قدر بزرگ است که اجرای روی کامپیوتر شخصی برای تازه‌کار عملی نیست.

## §access-iran — دسترسی و پرداخت از ایران

[compare-platforms/access-iran#0 · p]
این بخش فقط واقعیت‌ها را از مستندات رسمی می‌گوید تا با چشم باز انتخاب کنید:

[compare-platforms/access-iran#1 · list]
- فهرست کشورهای پشتیبانی‌شده **OpenAI** (Codex) و **Anthropic** (Claude Code) ایران را شامل نمی‌شود.
- شرایط استفاده **Lovable** استفاده از کشورهای تحت تحریم جامع را منع می‌کند.
- برای **Grok** وضعیت رسمی دسترسی از ایران پیدا نشد.
- **DeepSeek** بیانیه رسمی درباره ایران ندارد؛ روش‌های شارژ آن PayPal، کارت بانکی، Alipay و WeChat Pay است.

[compare-platforms/access-iran#2 · callout:warn]
**شرایط هر سرویس را جدی بگیرید** استفاده از سرویسی که کشور شما را پشتیبانی نمی‌کند ممکن است به بسته شدن حساب و از دست رفتن کارتان برسد. همیشه کدتان را در GitHub یا جای دیگری که مال خودتان است نگه دارید، تا با عوض شدن ابزار، پروژه از دست نرود. مفاهیم این دوره در همه این ابزارها یکی است.

[compare-platforms/access-iran#3 · quiz]
سحر سریع‌ترین راه تا یک سایت زنده با فرم رزرو را می‌خواهد و Database هم لازم دارد. کدام مسیر مناسب‌تر است؟
    فقط DeepSeek، چون از همه ارزان‌تر است ⟶ DeepSeek مدل است، نه سازنده سایت؛ کنارش یک Agent، میزبان و Database هم لازم است.
  ✓ Lovable، چون Backend و میزبانی آماده دارد ⟶ درست است. برای «سریع‌ترین تا زنده»، Backend و Publish داخلی Lovable بیشترین کار را برایش انجام می‌دهند.
    Grok Build، چون رایگان امتحان می‌شود ⟶ Grok Build یک Agent ترمینال است؛ میزبانی و Database را باید جدا بچیند.
    هیچ‌کدام؛ اول باید برنامه‌نویسی یاد بگیرد ⟶ لازم نیست. هدف همین دوره ساختن بدون پیش‌زمینه برنامه‌نویسی است.
  explain: Lovable از گفت‌وگو، اپ زنده با Database و میزبانی آماده می‌سازد؛ بعداً هم می‌شود کد را به GitHub برد.

[compare-platforms/access-iran#4 · links]
- Lovable: pricing https://lovable.dev/pricing
- Lovable: publish https://docs.lovable.dev/features/publish
- Lovable: GitHub sync https://docs.lovable.dev/integrations/github
- Lovable: host elsewhere https://docs.lovable.dev/tips-tricks/external-deployment-hosting
- Lovable: terms https://lovable.dev/terms
- OpenAI: Codex https://developers.openai.com/codex
- OpenAI: Codex and your plan https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- OpenAI: supported countries https://help.openai.com/en/articles/7947663-chatgpt-supported-countries
- Claude Code overview https://code.claude.com/docs/en/overview
- Anthropic: supported countries https://www.anthropic.com/supported-countries
- xAI: Grok Build https://x.ai/cli
- DeepSeek: pricing https://api-docs.deepseek.com/quick_start/pricing
- DeepSeek: OpenCode https://api-docs.deepseek.com/quick_start/agent_integrations/opencode/
- Cloudflare: TanStack Start https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/

[compare-platforms/access-iran#5 · review]
مرور پرده اول
Q0: وقتی با Agent کار می‌کنید، کدام کار همچنان با خود شماست؟
  ✓ تصمیم نهایی و بازبینی کار Agent ⟶ درست است. چشم انسان روی نتیجه، کیفیت را تضمین می‌کند.
    نوشتن تک‌تک خط‌های کد پروژه ⟶ نوشتن کد همان کاری است که به Agent می‌سپارید.
    راه‌اندازی دستی سرورها ⟶ در مسیر این دوره، سروری را دستی راه نمی‌اندازید؛ Cloudflare و Agent این کار را می‌کنند.
    هیچ کاری؛ همه کارها با Agent است ⟶ Agentها اشتباه می‌کنند؛ بدون بازبینی شما، اشتباه‌ها منتشر می‌شوند.
  explain: Agent بیشتر نقش‌ها را انجام می‌دهد، اما کارگردان شمایید: هدف، تصمیم و تأیید نهایی.
Q1: Nameserverهای دامنه را کجا عوض می‌کنید؟
    در تنظیمات مرورگر خودتان ⟶ مرورگر فقط جواب DNS را می‌پرسد؛ تعیین نمی‌کند چه کسی جواب بدهد.
    در Repository پروژه در GitHub ⟶ GitHub جای کد است، نه تنظیمات دامنه.
    در فایل `wrangler.jsonc` پروژه ⟶ این فایل تنظیمات انتشار Worker است و Nameserver را عوض نمی‌کند.
  ✓ در Registrar محل خرید دامنه ⟶ درست است. Registry هم از طریق Registrar باخبر می‌شود.
  explain: Registrar همان جایی است که دامنه را خریده‌اید؛ Nameserverها را آنجا به Cloudflare می‌سپارید.
Q2: یک Commit در Git دقیقاً چیست؟
    نسخه زنده سایت روی اینترنت ⟶ نسخه زنده حاصل انتشار است؛ Commit فقط در تاریخچه Git ثبت می‌شود.
  ✓ عکسی ذخیره‌شده از کد با توضیح ⟶ درست است. پیام Commit می‌گوید چه چیزی و چرا تغییر کرد.
    درخواست ادغام یک شاخه در main ⟶ این تعریف Pull Request است، نه Commit.
    یک نسخه پشتیبان از کل Database ⟶ Git کد را نسخه‌بندی می‌کند؛ پشتیبان Database جداست.
  explain: هر Commit یک لحظه ذخیره‌شده از پروژه است که همیشه می‌شود به آن برگشت.
Q3: عکس‌هایی که مشتری‌های کافه آپلود می‌کنند کجا ذخیره شوند؟
    D1، چون Database اصلی است ⟶ D1 برای داده‌های جدولی مثل رزروهاست، نه فایل‌های بزرگ.
    KV، چون همه‌جا سریع است ⟶ KV برای مقدارهای کوچک مثل تنظیمات است.
  ✓ R2، چون انبار فایل است ⟶ درست است. نشانی فایل را می‌شود در D1 نگه داشت و خود فایل را در R2.
    داخل کد سایت در GitHub ⟶ فایل‌های کاربران نباید در Repository بروند؛ هم حجیم‌اند هم خصوصی.
  explain: R2 برای فایل‌ها ساخته شده: عکس، ویدیو، PDF.
Q4: چه چیزی یک Agent را از یک چت‌بات ساده جدا می‌کند؟
    جواب‌های طولانی‌تر و دقیق‌تری به شما می‌دهد ⟶ طول جواب ربطی ندارد؛ فرق در «انجام دادن» است.
    مدل زبانی کاملاً متفاوتی دارد ⟶ معمولاً روی همان نوع مدل زبانی ساخته شده؛ لایه ابزار و حلقه کار فرق دارد.
    فقط روی کامپیوتر شخصی شما اجرا می‌شود ⟶ Codex و Claude Code در وب و ابر هم کار می‌کنند.
  ✓ کار را با ابزارها انجام و بررسی می‌کند ⟶ درست است. همین حلقه «برنامه، اقدام، بررسی» آن را Agent می‌کند.
  explain: Agent برنامه می‌ریزد، با ابزارها (ترمینال، فایل، Git) اقدام می‌کند، نتیجه را می‌بیند و تکرار می‌کند.

connects: فصل قبل Codex و Claude Code را معرفی کرد؛ اینجا مسیر خودتان را انتخاب کردید. از پرده دوم به بعد، هر جا قدم‌ها فرق کند، دو زبانه «Codex» و «Lovable» می‌بینید و انتخاب شما خودکار نشان داده می‌شود.
takeaways:
- Codex: کنترل بیشتر، کد در Repository شما، میزبانی دلخواه.
- Lovable: سریع‌ترین تا اپ زنده، با Backend و میزبانی داخلی.
- این دو با هم کار می‌کنند: Lovable → GitHub → Codex → Cloudflare.
- DeepSeek داخل یک Agent متن‌باز، راه کم‌هزینه است؛ Claude Code و Grok گزینه‌های جایگزین‌اند.
