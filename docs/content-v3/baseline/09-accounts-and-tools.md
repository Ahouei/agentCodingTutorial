# 9. accounts-and-tools — جعبه‌ابزار: حساب‌ها و ابزارهایی که لازم دارید (act 2, 17 min)
tagline: قبل از اولین Prompt، کارگاه را مرتب کنید: ایمیل، GitHub، Cloudflare، دامنه و Codex یا Lovable.
mascotLine: من آماده‌ی کارم! فقط قبلش چند تا کلید و حساب لازم داریم. بیایید با هم تیکشان بزنیم.
mission.outcome: همه‌ی حساب‌ها و ابزارهای لازم را امن و مرتب آماده کرده‌اید و می‌دانید کدام ابزار محلی را کِی لازم دارید.
mission.cafe: حساب‌های کافه سحر آماده است: ایمیل پروژه، GitHub، Cloudflare، دامنه‌ی cafe-sahar.ir و یک حساب Codex یا Lovable.
voice: /audio/voice3.mp3 0–65s
warmup: از فصل قبل: کدام ابزار میزبانی سایت (Hosting) را خودش در دل خودش دارد؟
    Codex، که کد را در Repository شما می‌نویسد ⟶ Codex کد را در Repository شما می‌نویسد و Push می‌کند، اما میزبانی را خودش انجام نمی‌دهد؛ سایت را روی Cloudflare منتشر می‌کنید.
  ✓ Lovable، که سایت را روی lovable.app منتشر می‌کند ⟶ درست است. Lovable با دکمه‌ی Publish سایت را روی یک آدرس lovable.app منتشر می‌کند؛ دامنه‌ی اختصاصی پلن پولی می‌خواهد.
    DeepSeek، یک مدل که باید در ابزاری دیگر اجرا شود ⟶ DeepSeek یک مدل زبانی است؛ آن را داخل یک Agent مثل OpenCode یا Cline استفاده می‌کنید و میزبانی ندارد.
  explain: از این پنج ابزار فقط Lovable دکمه‌ی Publish و میزبانی داخلی دارد؛ بقیه کد می‌نویسند و میزبانی را جای دیگری (مثلاً Cloudflare) انجام می‌دهید.

## §why-prepare — چرا اول کارگاه را می‌چینیم؟

[accounts-and-tools/why-prepare#0 · p]
در فصل‌های قبل دیدید که یک وب‌سایت از چند تکه ساخته می‌شود: کد، جایی برای نگه‌داری کد، جایی برای اجرا شدنش و یک دامنه که آدم‌ها با آن پیدایش کنند. Agent قرار است همه‌ی این تکه‌ها را به هم وصل کند، اما **خودش حساب باز نمی‌کند و کارت بانکی ندارد**. صاحب حساب‌ها شما هستید؛ Agent فقط با اجازه‌ای که شما می‌دهید کار می‌کند.

[accounts-and-tools/why-prepare#1 · p]
اگر این حساب‌ها از قبل آماده و امن باشند، وسط کار گیر نمی‌کنید. هیچ‌چیز بدتر از این نیست که Agent وسط استقرار بگوید «به Cloudflare دسترسی ندارم» و شما تازه بروید ثبت‌نام کنید، ایمیل تأیید را پیدا نکنید و رمز را فراموش کرده باشید.

[accounts-and-tools/why-prepare#2 · callout:why]
**یک قانون ساده** هر حسابی که به پروژه‌تان دسترسی دارد، **کلیدی به خانه‌ی شماست**. پس از روز اول آن‌ها را با یک ایمیل مشخص، رمزهای قوی و تأیید دومرحله‌ای (2FA) بسازید. بعداً درست کردنش خیلی سخت‌تر است.

[accounts-and-tools/why-prepare#3 · widget:setup-checklist]


## §core-accounts — حساب‌های اصلی، به ترتیب

[accounts-and-tools/core-accounts#0 · p]
ترتیب مهم است، چون هر حساب به قبلی تکیه می‌کند. ایمیل پایه‌ی همه است و Password Manager جای امن همه‌ی رمزها.

[accounts-and-tools/core-accounts#1 · steps]
1. یک ایمیل مخصوص پروژه‌ها — یک ایمیل جدا (مثلاً فقط برای کارهای فنی و پروژه‌ها) بسازید. صورتحساب‌ها، هشدارهای امنیتی و ایمیل‌های تأیید همه این‌جا می‌آیند و قاطی ایمیل شخصی نمی‌شوند. 2FA این ایمیل را حتماً روشن کنید؛ هر کس به این ایمیل برسد، می‌تواند رمز بقیه‌ی حساب‌ها را عوض کند.
2. یک Password Manager — برای هر حساب یک رمز طولانی و یکتا بسازید و در Password Manager نگه دارید. کدهای پشتیبان (Recovery Codes) 2FA را هم همان‌جا ذخیره کنید. Tokenهایی که بعداً برای Agent می‌سازید هم جایشان همین‌جاست، نه در یادداشت‌های گوشی.
3. حساب GitHub با 2FA — GitHub خانه‌ی کد شماست. ثبت‌نام کنید، نام کاربری‌ای انتخاب کنید که بعداً از آن خجالت نکشید و تأیید دومرحله‌ای را با یک اپ Authenticator یا Passkey فعال کنید.
4. حساب Cloudflare با 2FA — Cloudflare هم DNS دامنه‌تان را نگه می‌دارد و هم سایت را اجرا می‌کند. با همان ایمیل پروژه ثبت‌نام کنید، ایمیل را تأیید کنید و 2FA را روشن کنید. برای شروع، پلن رایگان کافی است.
5. یک دامنه — دامنه را می‌توانید از هر Registrar معتبری بخرید، یا مستقیم از Cloudflare Registrar. پایین‌تر توضیح می‌دهیم چطور انتخاب کنید.
6. حساب سازنده‌ی سایت: Codex یا Lovable — یکی از دو مسیر اصلی دوره را انتخاب کنید: **OpenAI Codex** از طریق حساب ChatGPT (کد در Repository خودتان، میزبانی روی Cloudflare)، یا **Lovable** (ساخت سایت با چت در مرورگر، با میزبانی و Database داخلی). **Claude Code** از طریق حساب Claude هم جایگزینی قوی برای Codex است. پلن‌ها و سقف‌ها زود عوض می‌شوند؛ قبل از خرید صفحه‌ی رسمی را ببینید.

[accounts-and-tools/core-accounts#2 · path]
CODEX:
[accounts-and-tools/core-accounts#2.codex0 · callout:tip]
**کدام پلن برای Codex؟** طبق راهنمای OpenAI، Codex در همه‌ی پلن‌های ChatGPT هست (حتی Free و Go) و سقف استفاده با پلن فرق می‌کند. اما **Codex Cloud**، یعنی کاری که روی کامپیوترهای OpenAI و حتی وقتی کامپیوتر شما خاموش است ادامه پیدا می‌کند، از پلن **Plus** به بالا (و پلن‌های سازمانی) فعال است. اگر Claude Code را ترجیح می‌دهید، در پلن‌های **Pro، Max، Ultra، Team و Enterprise** هست و سقفش با Claude مشترک است.
LOVABLE:
[accounts-and-tools/core-accounts#2.lovable0 · callout:tip]
**پلن‌ها و Credit در Lovable** Lovable با **Credit** کار می‌کند: هر پیام و هر تغییر مقداری Credit مصرف می‌کند، و اجرای سایت منتشرشده (میزبانی، Database داخلی، امکانات AI در خود سایت) هم از همین موجودی برداشت می‌کند. پلن رایگان هر روز چند Credit می‌دهد که برای امتحان کافی است؛ دامنه‌ی اختصاصی، ویرایش و دانلود کد از پلن **Pro** به بالاست. قیمت‌ها و مقدارها را همیشه در صفحه‌ی رسمی Pricing چک کنید.

[accounts-and-tools/core-accounts#3 · callout:warn]
**پرداخت و محدودیت منطقه‌ای** بعضی سرویس‌ها در همه‌ی کشورها در دسترس نیستند یا پرداختشان با هر کارتی ممکن نیست. برای نمونه، در زمان نوشتن این درس ایران در فهرست کشورهای پشتیبانی‌شده‌ی OpenAI و Anthropic نیست، و شرایط استفاده‌ی Lovable استفاده از کشورهای تحت تحریم جامع را مجاز نمی‌داند. قبل از شروع، فهرست رسمی هر سرویس را ببینید و از روش پرداختی استفاده کنید که با قوانین آن سرویس سازگار است؛ حسابی که بعداً به‌خاطر نقض قوانین بسته شود، کل پروژه را با خودش می‌برد. گزینه‌های جایگزین، مثل مدل‌های کم‌هزینه‌ی DeepSeek داخل یک Agent متن‌باز، را در فصل مقایسه‌ی پلتفرم‌ها دیدید.

## §picking-a-domain — انتخاب و خرید دامنه

[accounts-and-tools/picking-a-domain#0 · p]
دامنه آدرس دائمی شماست، پس کمی برایش وقت بگذارید. یک نام خوب **کوتاه، قابل تلفظ، بدون خط تیره و بدون املای گیج‌کننده** است. اگر کسی آن را یک بار بشنود، باید بتواند درست تایپش کند.

[accounts-and-tools/picking-a-domain#1 · list]
- **پسوند (TLD) را آگاهانه انتخاب کنید:** `.com` آشناترین است؛ پسوندهایی مثل `.dev` یا `.app` برای پروژه‌های فنی خوب‌اند. قیمت تمدید هر پسوند فرق دارد، فقط به قیمت سال اول نگاه نکنید.
- **تمدید خودکار را روشن کنید.** دامنه‌ای که منقضی شود، ممکن است دیگر هرگز به شما برنگردد.
- **حریم خصوصی WHOIS:** اطلاعات صاحب دامنه در یک بانک عمومی به نام WHOIS ثبت می‌شود. بیشتر Registrarها این اطلاعات را مخفی (Redact) می‌کنند تا ایمیل و آدرس شما پخش نشود. مطمئن شوید روشن است.
- **ایمیل مالک را تأیید کنید.** بعد از خرید، یک ایمیل تأیید می‌آید. اگر تأییدش نکنید، طبق قوانین ICANN ممکن است دامنه معلق شود.

[accounts-and-tools/picking-a-domain#2 · callout:tip]
**خرید از Cloudflare Registrar** Cloudflare Registrar دامنه را **به قیمت تمام‌شده** می‌فروشد (همان مبلغی که رجیستری و ICANN می‌گیرند، بدون سود اضافه) و WHOIS را به‌طور پیش‌فرض مخفی می‌کند. نکته: دامنه‌ای که این‌جا می‌خرید، حتماً باید از Nameserverهای Cloudflare استفاده کند. اگر دامنه را جای دیگری خریده‌اید هم مشکلی نیست؛ در فصل دامنه‌ی اختصاصی یاد می‌گیرید Nameserverها را به Cloudflare بسپارید.

[accounts-and-tools/picking-a-domain#3 · callout:fix]
**یک اشتباه رایج** جایی که دامنه را از آن **می‌خرید** (Registrar) با جایی که **DNS آن را مدیریت می‌کند** (DNS Provider) لزوماً یکی نیست. می‌توانید دامنه را از یک شرکت بخرید و DNS آن را به Cloudflare بسپارید. این دو نقش جدا هستند.

## §local-tools — ابزارهای روی کامپیوتر: کی لازم‌اند؟

[accounts-and-tools/local-tools#0 · p]
خبر خوب: برای شروع **لازم نیست چیزی نصب کنید**. Codex Cloud و Claude Code روی کامپیوترهای خودشان در Cloud کار می‌کنند؛ Repository GitHub شما را برمی‌دارند، کد را می‌نویسند، تست می‌کنند و Push می‌کنند. Lovable هم کاملاً در مرورگر اجرا می‌شود و پیش‌نمایش زنده‌ی سایت را همان‌جا نشان می‌دهد. شما فقط در مرورگر یا اپ موبایل با آن‌ها حرف می‌زنید.

[accounts-and-tools/local-tools#1 · p]
ولی وقتی پروژه بزرگ‌تر شد، ابزارهای محلی کمک می‌کنند: سایت را روی کامپیوتر خودتان ببینید، سریع‌تر آزمایش کنید و دقیق‌تر بفهمید Agent چه کرده.

[accounts-and-tools/local-tools#2 · terms]
- VS Code: یک Code Editor رایگان. برای خواندن فایل‌ها، دیدن تغییرات و اجرای Agent در کنار کد.
- Git: ابزار Version Control روی کامپیوتر خودتان؛ همان چیزی که GitHub بر پایه‌اش ساخته شده.
- Node.js: محیط اجرای JavaScript بیرون از مرورگر. بیشتر ابزارهای وب مدرن، از جمله wrangler، با آن اجرا می‌شوند.
- wrangler: ابزار خط فرمان رسمی Cloudflare برای ساخت، اجرای محلی و Deploy کردن Workerها و ساختن D1 و KV و R2.
- 2FA: تأیید دومرحله‌ای: علاوه بر رمز، یک کد از اپ یا یک Passkey هم لازم است.

[accounts-and-tools/local-tools#3 · compare]
موقعیت | فقط Agent در Cloud | ابزارهای محلی هم لازم است
اولین سایت ساده | کافی است | لازم نیست
آزمایش سریع ظاهر سایت | با Preview URL ممکن است | سریع‌تر و راحت‌تر
دیباگ خطاهای پیچیده | سخت‌تر | توصیه می‌شود
کار با فایل‌های روی کامپیوتر | ممکن نیست | لازم است

[accounts-and-tools/local-tools#4 · code]
```bash
# Check what is already installed (run in a terminal)
git --version
node --version
npx wrangler --version
```
اگر بعداً سراغ ابزارهای محلی رفتید، با این سه فرمان ببینید چه چیزهایی نصب است.

[accounts-and-tools/local-tools#5 · prompt]
(از Agent بخواهید وضعیت را چک کند)
من تازه حساب‌های GitHub و Cloudflare را ساخته‌ام و می‌خواهم با تو وب‌سایت «کافه سحر» را روی دامنه‌ی cafe-sahar.ir بسازم (Repository: cafe-sahar). قبل از هر کاری، یک چک‌لیست کوتاه بده از چیزهایی که برای ساخت و Deploy این سایت روی Cloudflare Workers لازم داری (حساب‌ها، دسترسی‌ها، ابزارها). برای هر مورد بگو آیا در محیط فعلی‌ات در دسترس است یا نه، و اگر نیست دقیقاً چه کاری از من لازم است. هنوز هیچ کدی ننویس و هیچ منبعی نساز.

[accounts-and-tools/local-tools#6 · quiz]
برای ساختن اولین نسخه‌ی سایت کافه سحر با Codex Cloud، کدام مورد واقعاً ضروری است؟
    نصب VS Code و Node.js روی کامپیوتر خودتان ⟶ مفید است ولی ضروری نیست: Agent در Cloud روی کامپیوتر خودش کار می‌کند و به نصب چیزی روی سیستم شما نیاز ندارد.
    خرید یک سرور مجازی (VPS) برای اجرای دائمی سایت ⟶ لازم نیست: Cloudflare Workers سایت را روی شبکه‌ی Cloudflare اجرا می‌کند و سروری برای نگه‌داری ندارید.
    یادگرفتن کامل JavaScript پیش از شروع کار ⟶ لازم نیست: کار شما تعریف پروژه، بازبینی و تصمیم‌گیری است؛ کد را Agent می‌نویسد و کم‌کم یاد می‌گیرید.
  ✓ یک حساب GitHub با Repository در دسترس Agent ⟶ درست است. Codex Cloud کد را از Repository شما برمی‌دارد و تغییرات را همان‌جا Push می‌کند؛ بدون این دسترسی کاری پیش نمی‌رود.
  explain: Codex Cloud روی کامپیوترهای خودش کار می‌کند، کد را از GitHub برمی‌دارد و همان‌جا Push می‌کند. ابزارهای محلی بعداً مفیدند و سرور جدا هم لازم نیست، چون Cloudflare Workers سایت را اجرا می‌کند.

[accounts-and-tools/local-tools#7 · links]
- GitHub Docs: Configuring two-factor authentication https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication
- Cloudflare Registrar https://developers.cloudflare.com/registrar/
- Cloudflare Registrar: WHOIS redaction https://developers.cloudflare.com/registrar/account-options/whois-redaction/
- OpenAI Help: Using Codex with your ChatGPT plan https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- Claude Help: Using Claude Code with your plan https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan
- Claude Code Docs: Get started in the cloud https://code.claude.com/docs/en/web-quickstart
- Lovable Docs: Plans and credits https://docs.lovable.dev/introduction/plans-and-credits
- Lovable: Pricing https://lovable.dev/pricing
- Cloudflare Docs: Install Wrangler https://developers.cloudflare.com/workers/wrangler/install-and-update/

connects: این فصل همه‌ی مفاهیم پرده‌ی اول را به حساب‌های واقعی تبدیل می‌کند: GitHub همان Repository است که درباره‌اش خواندید، Cloudflare همان میزبان و DNS Provider، و دامنه همان آدرسی که DNS به آن معنا می‌دهد. در فصل بعد، این حساب‌ها را با دسترسی محدود و امن به Agent وصل می‌کنید.
takeaways:
- صاحب حساب‌ها شما هستید؛ Agent فقط با اجازه‌ی شما کار می‌کند.
- یک ایمیل مخصوص، Password Manager و 2FA روی همه‌ی حساب‌ها، از روز اول.
- Registrar (جای خرید دامنه) و DNS Provider دو نقش جدا هستند.
- برای شروع با Agentهای Cloud یا Lovable نصب چیزی لازم نیست؛ ابزارهای محلی برای بعد.
- Codex با پلن ChatGPT و Lovable با Credit کار می‌کند؛ پیش از خرید، صفحه‌ی رسمی و قوانین کشورها را ببینید.
