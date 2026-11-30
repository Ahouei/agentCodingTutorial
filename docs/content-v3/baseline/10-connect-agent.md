# 10. connect-agent — وصل کردن Agent به GitHub و Cloudflare (act 2, 29 min)
tagline: به Agent دست و پا بدهید: دسترسی به کد و زیرساخت، اما فقط به اندازه‌ی لازم.
mascotLine: وقتی به GitHub و Cloudflare وصلم کنید، خودم کد را Push می‌کنم و سایت را بالا می‌آورم. فقط کلید همه‌ی درها را به من ندهید!
mission.outcome: Agent شما با کمترین دسترسی لازم به GitHub و Cloudflare وصل است و هر Push خودکار منتشر می‌شود.
mission.cafe: Agent حالا به Repository کافه سحر (cafe-sahar) و به Cloudflare دسترسی دارد؛ سایت می‌تواند خودکار منتشر شود.
voice: /audio/voice3.mp3 65–322s
warmup: از فصل قبل: چرا برای حساب‌های پروژه یک ایمیل جدا با 2FA توصیه شد؟
    چون GitHub با ایمیل شخصی اصلاً ثبت‌نام نمی‌کند ⟶ این‌طور نیست؛ GitHub با هر ایمیل معتبری ثبت‌نام می‌کند. دلیل اصلی، امنیت بازیابی رمزهاست.
    چون Cloudflare ایمیل‌های رایگان را اصلاً قبول ندارد ⟶ این‌طور نیست؛ Cloudflare با ایمیل‌های رایگان هم کار می‌کند. نکته این است که آن ایمیل خوب محافظت شود.
  ✓ چون صاحب آن ایمیل رمز همه‌ی حساب‌ها را عوض می‌کند ⟶ درست است. هر کس به این ایمیل برسد، با «فراموشی رمز» به بقیه‌ی حساب‌ها هم می‌رسد؛ 2FA این در را می‌بندد.
  explain: ایمیل پروژه کلید بازیابی همه‌ی حساب‌هاست؛ اگر کسی به آن برسد، می‌تواند رمز GitHub و Cloudflare را عوض کند. پس جدا نگهش دارید و 2FA آن را روشن کنید.

## §why-connect — چرا Agent را وصل می‌کنیم؟

[connect-agent/why-connect#0 · p]
یک Agent بدون اتصال، فقط می‌تواند کد بنویسد و به شما بدهد؛ بعدش کپی کردن، ذخیره کردن، آپلود و تنظیم سرور با خودتان است. اما وقتی Agent به **GitHub** و **Cloudflare** وصل باشد، می‌تواند خودش کد را در Repository شما Push کند، یک Worker بسازد، رکوردهای DNS را تنظیم کند، Database D1 یا فضای KV و R2 بسازد و حتی GitHub را به Cloudflare وصل کند تا هر Push خودکار منتشر شود.

[connect-agent/why-connect#1 · p]
همان‌طور که در ویس آموزشی گفتیم: شما فقط چت می‌کنید، و ممکن است حدود یک ساعت بعد ببینید سایت روی دامنه‌تان بالا آمده. اما «شیطان در جزئیات است». این‌که Agent به چه چیزهایی دسترسی دارد و شما چطور کارش را بررسی می‌کنید، فرق یک تجربه‌ی لذت‌بخش با یک دردسر بزرگ است.

[connect-agent/why-connect#2 · callout:why]
**اصل کمترین دسترسی** به Agent دقیقاً همان دسترسی‌ای را بدهید که برای این پروژه لازم دارد؛ نه بیشتر. اگر روزی Token لو برود یا Agent اشتباه کند، خسارت به همان چند Repository و همان یک دامنه محدود می‌ماند، نه کل حساب شما.

[connect-agent/why-connect#3 · path]
CODEX:
[connect-agent/why-connect#3.codex0 · p]
در مسیر Codex هر سه قدم این فصل لازم است: Codex را به GitHub وصل می‌کنید، یک Token محدود Cloudflare در Secrets محیطش می‌گذارید، و Workers Builds را روشن می‌کنید تا هر Push خودکار منتشر شود.
LOVABLE:
[connect-agent/why-connect#3.lovable0 · p]
در مسیر Lovable کار سبک‌تر است: میزبانی (روی آدرس lovable.app) و Database داخلی از قبل آماده‌اند، پس برای شروع **به Token کلودفلر نیاز ندارید**. اتصال GitHub را با **Git sync** خود Lovable انجام می‌دهید تا کد همیشه یک نسخه در Repository خودتان داشته باشد. قدم Cloudflare فقط وقتی لازم می‌شود که بخواهید سایت را روی Cloudflare خودتان منتشر کنید.

## §connect-github — قدم اول: وصل کردن GitHub

[connect-agent/connect-github#0 · p]
هر دو Agent برای وصل شدن به GitHub از یک **GitHub App** استفاده می‌کنند. شما در صفحه‌ی GitHub اجازه می‌دهید و انتخاب می‌کنید App به کدام Repositoryها دسترسی داشته باشد.

[connect-agent/connect-github#1 · path]
CODEX:
[connect-agent/connect-github#1.codex0 · steps]
1. یک Repository خالی بسازید — در GitHub یک Repository جدید با یک README بسازید. Private بودنش برای شروع انتخاب امن‌تری است.
2. Codex: از ChatGPT وصل شوید — در Codex یک Cloud environment بسازید؛ اگر GitHub وصل نباشد از شما می‌خواهد App مربوط را در GitHub نصب و تأیید کنید. بعد Repository پروژه را انتخاب می‌کنید و Codex محیط را برایش آماده می‌کند.
3. Claude Code: از claude.ai/code وصل شوید — وارد claude.ai/code شوید و با GitHub ورود کنید. برای Repositoryهای Private، **Claude GitHub App** را روی حسابتان نصب کنید. اگر روی کامپیوترتان از `gh` استفاده می‌کنید، فرمان `/web-setup` هم راه دیگری برای اتصال است.
4. فقط Repositoryهای لازم را انتخاب کنید — هنگام نصب App، به‌جای «All repositories» گزینه‌ی «Only select repositories» را بزنید و فقط Repository همین پروژه را تیک بزنید. بعداً هر وقت لازم شد، می‌توانید Repository اضافه کنید.
LOVABLE:
[connect-agent/connect-github#1.lovable0 · steps]
1. پروژه را در Lovable بسازید — در Lovable یک پروژه‌ی تازه بسازید و اولین Prompt را برای سایت کافه سحر بنویسید. هر تغییر در تاریخچه‌ی نسخه‌ها (Version history) ذخیره می‌شود.
2. GitHub را از تنظیمات پروژه وصل کنید — از بخش Integrations یا GitHub در پروژه، حساب GitHub را وصل کنید و اجازه دهید Lovable یک Repository (مثلاً cafe-sahar) بسازد. هنگام نصب App، فقط حساب یا Repositoryهای لازم را انتخاب کنید.
3. Git sync دوطرفه را بشناسید — تغییرات Lovable به GitHub می‌رود و تغییراتی که در شاخه‌ی فعال GitHub Push شود، به Lovable برمی‌گردد. همگام‌سازی روی **یک شاخه** کار می‌کند؛ پس اگر بعداً Codex هم روی همین Repository کار کند، روی همان شاخه یا با Pull Request هماهنگ کنید.
4. Repository را پاک نکنید — اگر Repository همگام‌شده را پاک کنید، همگام‌سازی قطع می‌شود. Repository را Private نگه دارید؛ این همان نسخه‌ی پشتیبان و راه خروج شما از Lovable است.

[connect-agent/connect-github#2 · callout:fix]
**وصل شدن یعنی همه‌کاره شدن نیست** Agent فقط به Repositoryهایی دسترسی دارد که App روی آن‌ها نصب است. اگر Agent می‌گوید Repositoryای را نمی‌بیند، معمولاً یعنی آن Repository در تنظیمات App انتخاب نشده؛ راه‌حلش اضافه کردن همان Repository است، نه دادن دسترسی به همه.

## §connect-cloudflare — قدم دوم: وصل کردن Cloudflare با Token محدود

[connect-agent/connect-cloudflare#0 · p]
Cloudflare سه راه اصلی برای دادن دسترسی دارد. برای Agentهای Cloud، رایج‌ترین راه یک **API Token سفارشی** است که فقط مجوزهای لازم را دارد.

[connect-agent/connect-cloudflare#1 · path]
CODEX:
[connect-agent/connect-cloudflare#1.codex0 · callout:tip]
**این بخش برای مسیر Codex ضروری است** Codex خودش Worker می‌سازد، DNS تنظیم می‌کند و لاگ‌ها را می‌خواند؛ برای همه‌ی این‌ها Token لازم دارد. قدم‌های پایین را کامل انجام دهید.
LOVABLE:
[connect-agent/connect-cloudflare#1.lovable0 · callout:tip]
**در Lovable این بخش اختیاری است** اگر سایت را با دکمه‌ی **Publish** روی lovable.app (و دامنه‌ی اختصاصی در پلن پولی) منتشر می‌کنید، Token کلودفلر لازم نیست. فقط وقتی Repository همگام‌شده را روی Cloudflare خودتان منتشر می‌کنید، Workers Builds با اتصال خودش کار می‌کند؛ Token را فقط برای Agentی بسازید که بعداً قرار است مستقیم روی Cloudflare کار کند.

[connect-agent/connect-cloudflare#2 · compare]
روش | کجا مناسب است | نکته
API Token سفارشی | Agent در Cloud (Codex یا Claude Code) | به‌صورت Secret در Environment ذخیره کنید
`wrangler login` | Agent روی کامپیوتر خودتان | ورود از طریق مرورگر، بدون کپی Token
سرور MCP رسمی Cloudflare | Agentهایی که MCP را پشتیبانی می‌کنند | ورود با OAuth و انتخاب مجوزها

[connect-agent/connect-cloudflare#3 · steps]
1. به صفحه‌ی API Tokens بروید — در داشبورد Cloudflare به **My Profile** و بعد **API Tokens** بروید و **Create Token** را بزنید. یک قالب آماده انتخاب کنید یا از صفر یک Custom Token بسازید.
2. فقط مجوزهای لازم را اضافه کنید — برای یک سایت روی Workers معمولاً این‌ها کافی است: در سطح Account، **Workers Scripts: Edit**، **Account Settings: Read** و **Workers Tail: Read** (تا Agent بتواند با `npx wrangler tail` لاگ زنده را ببیند)؛ و فقط اگر لازم دارید، **D1: Edit**، **Workers KV Storage: Edit** و **Workers R2 Storage: Edit**. در سطح Zone، **DNS: Edit** و **Workers Routes: Edit**. «Edit» یعنی ساختن، خواندن، تغییر و حذف؛ «Read» یعنی فقط دیدن.
3. منابع را محدود کنید — در بخش Account Resources فقط حساب خودتان، و در Zone Resources فقط **همان یک دامنه** را انتخاب کنید، نه «All zones». در صورت امکان تاریخ انقضا هم بگذارید.
4. Token را مثل رمز نگه دارید — Token فقط یک بار نشان داده می‌شود. آن را مستقیم در بخش **Secrets یا Environment variables** محیط Agent (در Codex یا Claude Code) بگذارید، مثلاً با نام `CLOUDFLARE_API_TOKEN`، و یک نسخه در Password Manager نگه دارید.

[connect-agent/connect-cloudflare#4 · widget:token-builder]


[connect-agent/connect-cloudflare#5 · callout:warn]
**هرگز این کارها را نکنید** Token را **در چت با Agent paste نکنید** و **هرگز در کد یا Repository قرار ندهید**؛ چیزی که Commit شود، در تاریخچه‌ی Git می‌ماند. از Global API Key استفاده نکنید، چون به همه‌چیز دسترسی دارد. Tokenها را هر چند وقت یک بار عوض (Rotate) کنید و هر Token بلااستفاده را حذف کنید. و مهم‌تر از همه: **کار Agent را بررسی کنید**؛ قبل از Merge تغییرات را ببینید و فهرست کارهایی را که روی Cloudflare انجام داده بخواهید.

[connect-agent/connect-cloudflare#6 · code]
```bash
# Option for an agent on your own computer: sign in through the browser
npx wrangler login

# Check which account and permissions wrangler is using
npx wrangler whoami
```
اگر Agent روی کامپیوتر خودتان اجرا می‌شود، با wrangler login بدون کپی کردن Token وارد شوید.

## §deploy-on-push — قدم سوم: هر Push، یک انتشار خودکار

[connect-agent/deploy-on-push#0 · p]
حالا GitHub و Cloudflare را مستقیم به هم وصل می‌کنیم. با **Workers Builds**، هر Push به شاخه‌ی اصلی (Production branch، معمولاً `main`) خودکار Build و Deploy می‌شود. اگر Preview builds را روشن کنید، هر شاخه‌ی دیگر یک **Preview URL** جدا می‌گیرد و Cloudflare آن را زیر Pull Request در GitHub کامنت می‌کند. یعنی قبل از Merge، نسخه‌ی جدید را واقعاً می‌بینید.

[connect-agent/deploy-on-push#1 · list]
- در داشبورد Cloudflare به **Workers & Pages** بروید و Worker خود را باز کنید (یا یک پروژه‌ی جدید را از Repository بسازید).
- در **Settings** و بخش **Builds** گزینه‌ی **Connect** را بزنید، GitHub را انتخاب کنید و Cloudflare GitHub App را برای همان Repository تأیید کنید.
- Production branch را بررسی کنید و Preview builds را روشن کنید.
- یک تغییر کوچک Push کنید و ببینید Build اجرا و سایت به‌روز می‌شود.

[connect-agent/deploy-on-push#2 · callout:tip]
**این کار را هم می‌توانید به Agent بسپارید** بخشی از این تنظیمات را Agent با Token شما انجام می‌دهد، ولی نصب Cloudflare GitHub App یک تأیید یک‌باره در GitHub می‌خواهد که باید خودتان بزنید. اگر Agent گفت «Git integration وصل نیست»، معمولاً همین قدم جا مانده.

[connect-agent/deploy-on-push#3 · path]
CODEX:
[connect-agent/deploy-on-push#3.codex0 · p]
در مسیر Codex، همین Workers Builds موتور انتشار شماست: Codex روی یک شاخه کار می‌کند و Pull Request باز می‌کند، Cloudflare یک Preview URL می‌دهد، شما بررسی و Merge می‌کنید و نسخه‌ی تازه روی cafe-sahar.ir منتشر می‌شود.
LOVABLE:
[connect-agent/deploy-on-push#3.lovable0 · p]
در مسیر Lovable دو انتخاب دارید. **ساده:** دکمه‌ی Publish، که سایت را روی lovable.app منتشر می‌کند (دامنه‌ی اختصاصی در پلن پولی)؛ Lovable پیش از انتشار بررسی‌های امنیتی هم اجرا می‌کند. **روی Cloudflare خودتان:** Repository همگام‌شده را با همین مراحل به Workers Builds وصل کنید. اپ‌های تازه‌ی Lovable روی TanStack Start ساخته می‌شوند که wrangler آن را تشخیص می‌دهد؛ متغیرهای Database (مثل آدرس و کلید عمومی Supabase) را هم در تنظیمات Worker بگذارید و اول یک انتشار آزمایشی بگیرید.

[connect-agent/deploy-on-push#4 · terms]
- GitHub App: برنامه‌ای که با اجازه‌ی شما و فقط روی Repositoryهای انتخاب‌شده در GitHub کار می‌کند.
- API Token: یک کلید محدود برای دسترسی برنامه‌ها به حساب Cloudflare، با مجوزها و منابع مشخص.
- Secret: مقداری حساس (مثل Token) که جدا از کد و به‌شکل رمزشده نگه داشته می‌شود.
- Workers Builds: سیستم CI/CD داخلی Cloudflare که با هر Push، Worker را Build و Deploy می‌کند.
- Preview URL: آدرسی جدا برای دیدن نسخه‌ی یک شاخه، بدون دست زدن به سایت اصلی.
- Git sync: همگام‌سازی دوطرفه‌ی Lovable با GitHub: تغییرات Lovable به Repository می‌رود و Pushهای شاخه‌ی فعال به Lovable برمی‌گردد.
- MCP: پروتکلی استاندارد که به Agent اجازه می‌دهد ابزارهای یک سرویس (مثل Cloudflare) را صدا بزند.

## §first-mission — اولین مأموریت: همه‌چیز کنار هم

[connect-agent/first-mission#0 · p]
حالا داستانی که در ویس تعریف کردیم ممکن می‌شود. شما در چت می‌گویید: «برای کافه سحر یک وب‌سایت می‌خواهم با منو، ساعت کاری و فرم رزرو. این Repository من است (cafe-sahar)، این دامنه‌ی من است (cafe-sahar.ir) و تو به Cloudflare دسترسی داری.» Agent اول یک **طرح (Design)** پیشنهاد می‌دهد. شما بررسی و اصلاح و تأیید می‌کنید. بعد کد را می‌نویسد، در GitHub Push می‌کند، Worker را روی Cloudflare می‌سازد، اتصال GitHub به Cloudflare را برقرار می‌کند و دامنه را به Worker وصل می‌کند.

[connect-agent/first-mission#1 · callout:fix]
**اولین خروجی همیشه کامل نیست** اگر نتیجه‌ی اول خوب نبود، معمولاً یکی از این سه دلیل را دارد: توضیح ما کافی نبوده، مدل در آن لحظه برداشت دیگری کرده، یا هر دو. این شکست نیست؛ بخشی از حلقه‌ی کار است. بازخورد دقیق بدهید و دوباره بخواهید. در پرده‌ی سوم یاد می‌گیرید از اول چطور بهتر توضیح بدهید.

[connect-agent/first-mission#2 · path]
CODEX:
[connect-agent/first-mission#2.codex0 · prompt]
(Prompt اولین مأموریت با Codex)
می‌خواهم وب‌سایت یک‌صفحه‌ای «کافه سحر» را بسازم، با این بخش‌ها: معرفی، منو، ساعت کاری و فرم رزرو. مخاطبش مردم محله و مشتری‌های کافه‌اند و ظاهرش باید گرم و دنج باشد. سایت فارسی و راست‌به‌چپ است.
Repository: [نام-کاربری-شما]/cafe-sahar
دامنه: cafe-sahar.ir (DNS آن روی Cloudflare است)
تو از طریق CLOUDFLARE_API_TOKEN در Environment به Cloudflare دسترسی داری.

قدم‌ها:
1. اول فقط یک طرح بده: ساختار صفحه، رنگ‌ها، فونت‌ها و فهرست فایل‌ها. تا تأیید نکرده‌ام کد ننویس.
2. بعد از تأیید، کد را روی یک شاخه‌ی جدید بنویس و Pull Request باز کن.
3. سایت را با Cloudflare Workers (Static Assets) راه بینداز و Workers Builds را به این Repository وصل کن.
4. دامنه را فقط وقتی به Worker وصل کن که من Pull Request را بررسی کرده باشم.
5. در پایان فهرست همه‌ی کارهایی را که روی Cloudflare انجام دادی (Worker، DNS، منابع) به من بده.

هرگز Token را در کد، فایل یا خروجی چاپ نکن.
LOVABLE:
[connect-agent/first-mission#2.lovable0 · prompt]
(Prompt اولین مأموریت با Lovable (در حالت Plan))
می‌خواهم وب‌سایت یک‌صفحه‌ای «کافه سحر» را بسازم، با این بخش‌ها: معرفی، منو، ساعت کاری و فرم رزرو. مخاطبش مردم محله و مشتری‌های کافه‌اند و ظاهرش باید گرم و دنج باشد. سایت فارسی و راست‌به‌چپ است (dir="rtl" و یک فونت فارسی خوانا).

قدم‌ها:
1. اول یک برنامه بده: بخش‌های صفحه، رنگ‌ها، فونت‌ها و این‌که فرم رزرو کجا ذخیره می‌شود. تا برنامه را تأیید نکرده‌ام چیزی نساز.
2. بعد از تأیید، صفحه را بساز. رزروها را در Database داخلی ذخیره کن و دسترسی را طوری تنظیم کن که فقط من (صاحب سایت) رزروها را ببینم.
3. پروژه با GitHub همگام است (Repository: cafe-sahar)؛ تغییرات بزرگ را جدا و قابل برگشت نگه دار.
4. قبل از انتشار، بررسی امنیتی را اجرا کن و هر مورد Critical را برایم توضیح بده.

[connect-agent/first-mission#3 · quiz]
Agent برای ساخت Worker کافه سحر روی دامنه‌ی cafe-sahar.ir به Token نیاز دارد. بهترین انتخاب کدام است؟
    Global API Key را در چت بفرستم تا کار سریع‌تر شود ⟶ خطرناک است: Global API Key به همه‌چیز حساب دسترسی دارد و چیزی که در چت بفرستید، دیگر دست خودتان نیست.
  ✓ Token سفارشی و محدود به همین دامنه، در Secrets ⟶ درست است. کمترین دسترسی لازم، محدود به یک دامنه و نگه‌داری در Secrets محیط Agent؛ اگر لو برود، خسارت کوچک می‌ماند.
    Tokenی با مجوز Edit روی همه‌ی دامنه‌ها و همه‌ی محصولات ⟶ بیش از حد است: اگر این Token لو برود یا Agent اشتباه کند، همه‌ی دامنه‌ها و محصولات حساب در خطرند.
    Token را در یک فایل config داخل Repository ذخیره کنم ⟶ اشتباه است: هر چیزی که Commit شود در تاریخچه‌ی Git می‌ماند، حتی اگر بعداً فایل را پاک کنید.
  explain: Token محدود به همان دامنه و همان کارها، اگر لو برود، خسارت کمی دارد. ذخیره به‌صورت Secret هم یعنی نه در چت می‌ماند و نه در تاریخچه‌ی Git.

[connect-agent/first-mission#4 · links]
- Cloudflare Docs: Create an API token https://developers.cloudflare.com/fundamentals/api/get-started/create-token/
- Cloudflare Docs: API token permissions https://developers.cloudflare.com/fundamentals/api/reference/permissions/
- Cloudflare Docs: Workers Builds https://developers.cloudflare.com/workers/ci-cd/builds/
- Cloudflare Docs: Build branches and previews https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/
- Cloudflare Docs: Cloudflare's MCP servers https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/
- OpenAI Help: Using Codex Cloud https://help.openai.com/en/articles/20001545-using-codex-cloud
- Claude Code Docs: Use Claude Code in the cloud https://code.claude.com/docs/en/claude-code-on-the-web
- Lovable Docs: GitHub integration https://docs.lovable.dev/integrations/github
- Lovable Docs: Publish your app https://docs.lovable.dev/features/publish
- Lovable Docs: Deploy and host elsewhere https://docs.lovable.dev/tips-tricks/external-deployment-hosting

[connect-agent/first-mission#5 · review]
مرور پرده‌ی دوم
Q0: جایی که دامنه را می‌خرید و جایی که DNS آن را مدیریت می‌کند، چه رابطه‌ای دارند؟
    باید یک شرکت باشند وگرنه سایت باز نمی‌شود ⟶ نه؛ خیلی‌ها دامنه را جایی می‌خرند و DNS را به Cloudflare می‌سپارند و سایت کاملاً کار می‌کند.
    Registrar فقط برای دامنه‌های ‎.ir لازم است ⟶ نه؛ هر دامنه‌ای، با هر پسوندی، از یک Registrar خریده می‌شود.
  ✓ دو نقش جدا هستند و می‌توانند دو شرکت باشند ⟶ درست است. این دو نقش جدا هستند و در فصل دامنه‌ی اختصاصی Nameserverها را به Cloudflare می‌سپارید.
    DNS Provider همیشه همان شرکت Hosting است ⟶ نه؛ DNS و میزبانی دو کار جدا هستند و می‌توانند در دو شرکت باشند.
  explain: Registrar جای خرید دامنه است و DNS Provider جایی که به سؤال «این دامنه کجاست؟» جواب می‌دهد. می‌توانید دامنه را از یک شرکت بخرید و DNS را به Cloudflare بسپارید.
Q1: هنگام نصب GitHub App برای Agent، کدام گزینه را انتخاب می‌کنید؟
  ✓ فقط Repository کافه با Only select ⟶ درست است. اگر اشتباهی رخ دهد، خسارت به همان یک Repository محدود می‌ماند.
    All repositories، تا بعداً هیچ‌جا گیر نکنیم ⟶ دسترسی بیش از حد است؛ یک اشتباه یا نشت می‌تواند همه‌ی Repositoryهای شما را درگیر کند.
    نصب App روی یک حساب GitHub کاملاً تازه و خالی ⟶ لازم نیست حساب تازه بسازید؛ محدود کردن App به یک Repository همان امنیت را می‌دهد.
    اصلاً App نصب نکنم و فقط رمز GitHub را بدهم ⟶ هرگز رمز را به کسی ندهید؛ GitHub App دقیقاً برای دسترسی محدود و قابل لغو ساخته شده.
  explain: اصل کمترین دسترسی: Agent فقط Repositoryهایی را می‌بیند که App روی آن‌ها نصب است. هر وقت لازم شد، Repository تازه اضافه کنید.
Q2: Token کلودفلر را بعد از ساختن کجا نگه می‌دارید؟
    در اولین پیام چت، تا Agent حتماً آن را ببیند ⟶ چیزی که در چت بفرستید ممکن است ذخیره و دیده شود؛ Token جایش در Secrets است.
    در فایل README تا هم‌تیمی‌ها پیدایش کنند ⟶ README عمومی‌ترین فایل Repository است و در تاریخچه‌ی Git هم می‌ماند.
    در یادداشت‌های گوشی تا همیشه دم دست باشد ⟶ یادداشت‌های گوشی رمزگذاری و کنترل دسترسی مناسب ندارند.
  ✓ در Secrets محیط Agent و در Password Manager ⟶ درست است. Secrets برای Agent و Password Manager برای خودتان؛ نه در چت، نه در کد.
  explain: Token فقط یک بار نشان داده می‌شود؛ آن را مستقیم در Secrets محیط Agent بگذارید و یک نسخه در Password Manager نگه دارید.
Q3: وقتی Workers Builds و Preview builds روشن است، چه اتفاقی می‌افتد؟
    فقط وقتی دستی دکمه‌ای بزنید سایت منتشر می‌شود ⟶ هدف Workers Builds همین است که دیگر دستی دکمه نزنید؛ انتشار خودکار است.
  ✓ main منتشر می‌شود و هر شاخه Preview دارد ⟶ درست است. main منتشر می‌شود و شاخه‌ها Preview می‌گیرند؛ Cloudflare لینک را در Pull Request کامنت می‌کند.
    هر Push بدون Build مستقیم روی سایت می‌رود ⟶ هر Push اول Build می‌شود؛ اگر Build شکست بخورد، سایت زنده دست نمی‌خورد.
    هر شاخه جای سایت اصلی را مستقیم می‌گیرد ⟶ شاخه‌ها فقط Preview می‌گیرند؛ سایت اصلی فقط از Production branch منتشر می‌شود.
  explain: Push به Production branch (معمولاً main) خودکار Build و Deploy می‌شود و شاخه‌های دیگر یک Preview URL جدا می‌گیرند تا قبل از Merge ببینید.
Q4: در مسیر Lovable، کِی به Token کلودفلر نیاز پیدا می‌کنید؟
    همیشه، حتی برای انتشار ساده روی lovable.app ⟶ انتشار روی lovable.app کاملاً داخل خود Lovable انجام می‌شود و به Cloudflare شما ربطی ندارد.
    فقط برای وصل کردن Lovable به GitHub ⟶ اتصال GitHub با Git sync و GitHub App انجام می‌شود، نه با Token کلودفلر.
  ✓ وقتی Agent مستقیم روی Cloudflare کار می‌کند ⟶ درست است. Token برای Agentی است که خودش Worker و DNS را روی Cloudflare مدیریت می‌کند.
    هیچ‌وقت؛ Lovable اجازه‌ی خروج کد نمی‌دهد ⟶ اشتباه است؛ Lovable کد را با Git sync در GitHub شما نگه می‌دارد و می‌توانید جای دیگر منتشرش کنید.
  explain: انتشار با دکمه‌ی Publish و Git sync هیچ‌کدام Token کلودفلر نمی‌خواهند. Token فقط وقتی لازم است که Agentی (مثلاً Codex) مستقیم Worker، DNS یا منابع Cloudflare را مدیریت کند.

connects: این فصل پل بین «آماده‌سازی» و «ساختن» است. حساب‌هایی که در فصل قبل ساختید، حالا با دسترسی محدود دست Agent هستند. در پرده‌ی سوم یاد می‌گیرید پروژه را دقیق تعریف کنید و Prompt خوب بنویسید تا Agent از همین دسترسی‌ها درست استفاده کند؛ و در پرده‌ی چهارم همین Workers Builds پایه‌ی CI/CD و انتشار روی دامنه‌ی اختصاصی می‌شود.
takeaways:
- اتصال Agent به GitHub و Cloudflare یعنی خودش Push، Deploy و تنظیم DNS را انجام می‌دهد.
- در GitHub فقط Repositoryهای لازم را انتخاب کنید؛ در Cloudflare یک Custom Token محدود به یک دامنه بسازید.
- Token جایش در Secrets محیط Agent است، نه در چت و نه در کد.
- با Workers Builds هر Push به main منتشر می‌شود و هر شاخه یک Preview URL می‌گیرد.
- کار Agent را همیشه بررسی کنید و Tokenها را دوره‌ای عوض کنید.
- در مسیر Lovable، Git sync کد را در GitHub نگه می‌دارد و Token کلودفلر فقط برای انتشار روی Cloudflare خودتان لازم است.
