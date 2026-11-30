# 4. github — GitHub و Version Control (act 1, 17 min)
tagline: دفترچه خاطرات کد شما؛ هر تغییر ثبت می‌شود و هر اشتباه قابل برگشت است
mascotLine: من خیلی کار می‌کنم، ولی همه‌اش را در GitHub ثبت می‌کنم تا شما همیشه بتوانید ببینید چه کرده‌ام و اگر لازم شد برگردید.
mission.outcome: می‌فهمید Git و GitHub چطور هر تغییر را ثبت می‌کنند، و چطور کار Agent را قبل از انتشار در یک Pull Request ببینید و تأیید کنید.
mission.cafe: کد کافه سحر یک خانه پیدا می‌کند: یک Repository در GitHub به اسم `cafe-sahar`.
voice: /audio/voice1.mp3 255–315s
warmup: از فصل قبل: دامنه `cafe-sahar.ir` را از کجا می‌خرید؟
    از Registry که مدیر کل پسوند .ir است ⟶ Registry مدیر پسوند است و معمولاً مستقیم به شما دامنه نمی‌فروشد.
  ✓ از یک Registrar، مثل یک فروشنده مجاز ⟶ درست است: Registrar فروشنده مجازی است که دامنه را به نام شما ثبت می‌کند.
    از DNS Provider که به سؤال‌ها جواب می‌دهد ⟶ DNS Provider جواب سؤال‌های DNS را می‌دهد؛ مالکیت دامنه را نمی‌فروشد.
  explain: دامنه را از Registrar می‌خرید. Registry کل پسوند را اداره می‌کند و DNS Provider فقط به سؤال «این دامنه کجاست؟» جواب می‌دهد.

## §why-version-control — چرا Version Control؟

[github/why-version-control#0 · p]
فرض کنید روی یک فایل Word کار می‌کنید و نسخه‌ها را این‌طوری ذخیره می‌کنید: «نهایی»، «نهایی-۲»، «نهایی-واقعاً-آخری». بعد از یک هفته دیگر نمی‌دانید کدام درست است و چه چیزی بین آن‌ها عوض شده. **Version Control** دقیقاً همین مشکل را برای کد حل می‌کند: هر تغییر را با تاریخ، توضیح و نام کسی که آن را انجام داده ثبت می‌کند.

[github/why-version-control#1 · p]
وقتی با یک AI Agent کار می‌کنید، این موضوع از «خوب است» به «ضروری است» تبدیل می‌شود. Agent در چند دقیقه ده‌ها فایل را تغییر می‌دهد. اگر تاریخچه نداشته باشید، نمی‌توانید بفهمید چه چیزی عوض شده، و اگر خراب شد، راهی برای برگشت ندارید.

[github/why-version-control#2 · callout:why]
**سه دلیل اصلی** **۱. تاریخچه و Undo:** هر نقطه از گذشته قابل بازگشت است. **۲. همکاری:** چند نفر (یا چند Agent) هم‌زمان روی یک پروژه کار می‌کنند بی‌آنکه کار هم را خراب کنند. **۳. بازبینی:** کار Agent به صورت یک تغییر مشخص جلوی شما قرار می‌گیرد تا قبل از انتشار آن را ببینید و تأیید کنید.

[github/why-version-control#3 · h]
Git یا GitHub؟

[github/why-version-control#4 · p]
این دو را زیاد با هم اشتباه می‌گیرند. **Git** نرم‌افزاری است که روی کامپیوتر اجرا می‌شود و تاریخچه را نگه می‌دارد. **GitHub** یک سرویس آنلاین است که Repositoryهای Git را روی اینترنت نگه می‌دارد و امکاناتی مثل Pull Request، بازبینی کد، Issue و GitHub Actions را به آن اضافه می‌کند. یعنی Git موتور است و GitHub پارکینگ و کارگاه آنلاین آن.

## §core-concepts — مفاهیم اصلی، به زبان ساده

[github/core-concepts#0 · terms]
- Repository (Repo): پوشه پروژه به همراه کل تاریخچه‌اش. هر پروژه معمولاً یک Repo دارد.
- Commit: یک «عکس» از وضعیت پروژه با یک پیام کوتاه که می‌گوید چه چیزی و چرا عوض شد.
- Branch: یک خط موازی برای کار روی یک تغییر، بدون اینکه نسخه اصلی دست بخورد.
- main: شاخه اصلی پروژه. معمولاً همان نسخه‌ای است که روی سایت واقعی منتشر می‌شود.
- Pull Request (PR): درخواست ادغام یک Branch در main. جایی است که تغییرات را می‌بینید، نظر می‌دهید و تأیید می‌کنید.
- Merge: یکی کردن تغییرات یک Branch با Branch دیگر، معمولاً با main.
- Clone / Push / Pull: Clone یعنی گرفتن یک نسخه کامل از Repo روی کامپیوتر. Push یعنی فرستادن Commitها به GitHub. Pull یعنی گرفتن آخرین تغییرات از GitHub.
- README.md: فایل معرفی پروژه: پروژه چیست، چطور اجرا می‌شود و چطور منتشر می‌شود. Agentها هم آن را می‌خوانند.
- .gitignore: فهرست فایل‌هایی که نباید وارد Repo شوند؛ مثل پوشه‌های ساخته‌شده و فایل‌های حاوی رمز و کلید.

[github/core-concepts#1 · p]
در عمل جریان کار همیشه شبیه هم است: از main یک Branch جدید می‌سازید، چند Commit روی آن می‌زنید، یک Pull Request باز می‌کنید، تغییرات را بازبینی می‌کنید و در آخر آن را Merge می‌کنید. در ابزار زیر خودتان این چرخه را امتحان کنید.

[github/core-concepts#2 · widget:git-playground]


[github/core-concepts#3 · callout:tip]
**پیام Commit خوب** پیام Commit برای «شمای شش ماه بعد» نوشته می‌شود. «تغییرات» پیام بدی است؛ «افزودن فرم تماس با اعتبارسنجی ایمیل» پیام خوبی است. از Agent بخواهید پیام‌هایش را کوتاه و دقیق بنویسد.

## §public-private-safety — Public یا Private، و چیزهایی که هرگز نباید Commit شوند

[github/public-private-safety#0 · p]
هر Repo یا **Public** است (همه دنیا کد را می‌بینند) یا **Private** (فقط شما و کسانی که دعوت می‌کنید). برای پروژه شخصی یا تجاری معمولاً Private شروع کنید؛ هر وقت خواستید می‌توانید آن را Public کنید.

[github/public-private-safety#1 · callout:warn]
**رمزها را هرگز Commit نکنید** API Key، Token، رمز Database و فایل‌هایی مثل `.env` و `.dev.vars` نباید وارد Repo شوند، حتی Private. تاریخچه Git همه چیز را به خاطر می‌سپارد؛ اگر یک کلید یک بار Commit شود، حتی بعد از پاک کردن هم در تاریخچه می‌ماند و باید آن کلید را باطل و عوض کنید. نام این فایل‌ها را در `.gitignore` بگذارید و رمزها را در بخش Secrets سرویس‌ها نگه دارید.

[github/public-private-safety#2 · code]
```gitignore
node_modules
dist
.wrangler
.env
.dev.vars
```
یک `.gitignore` ساده برای پروژه‌ای که روی Cloudflare Workers منتشر می‌شود

[github/public-private-safety#3 · callout:tip]
روی حساب GitHub حتماً **احراز هویت دومرحله‌ای (2FA)** را فعال کنید. این حساب قرار است کلید تمام پروژه‌های شما باشد.

## §source-of-truth — GitHub، منبع حقیقت پروژه

[github/source-of-truth#0 · p]
در مسیری که در این دوره می‌سازیم، GitHub وسط همه چیز است. Agent کد را می‌نویسد و در GitHub Push می‌کند. Cloudflare به همان Repo وصل است و هر وقت تغییری روی main بیاید، خودش نسخه جدید را می‌سازد و منتشر می‌کند. شما هم در GitHub تغییرات را می‌بینید و تأیید می‌کنید. به همین دلیل می‌گوییم GitHub «منبع حقیقت» است: هر چیزی که روی سایت هست، باید اول در GitHub باشد.

[github/source-of-truth#1 · steps]
1. Agent روی یک Branch کار می‌کند — تغییرات روی یک Branch جدا انجام می‌شود تا سایت فعلی دست نخورد.
2. یک Pull Request باز می‌کند — شما فهرست فایل‌های تغییرکرده و توضیح Agent را می‌بینید.
3. پیش‌نمایش و بازبینی — Cloudflare می‌تواند برای هر Branch یک آدرس پیش‌نمایش بسازد تا نتیجه را قبل از انتشار ببینید.
4. Merge و انتشار خودکار — بعد از تأیید شما، تغییر در main ادغام می‌شود و نسخه جدید روی سایت می‌آید.

[github/source-of-truth#2 · prompt]
(از Agent بخواهید Repo را درست راه بیندازد)
یک Repository جدید و Private در GitHub با نام cafe-sahar برای وب‌سایت کافه سحر بساز. یک README.md بنویس که توضیح بدهد پروژه چیست، چطور اجرا می‌شود و چطور منتشر می‌شود. یک .gitignore بگذار که node_modules، dist، .wrangler، .env و .dev.vars را نادیده بگیرد. برای هر تغییر یک Branch جدا بساز، پیام‌های Commit را کوتاه و دقیق بنویس، و به جای Push مستقیم روی main، یک Pull Request باز کن تا من بازبینی کنم.

[github/source-of-truth#3 · quiz]
Agent کافه سحر یک API Key را اشتباهی Commit کرده و در Commit بعدی پاکش کرده است. اول چه کنید؟
    کاری لازم نیست، چون در Commit بعدی پاک شده است ⟶ پاک کردن در Commit بعدی، نسخه قبلی را از تاریخچه حذف نمی‌کند؛ کلید هنوز آنجاست.
    Repository را Private کنیم و کار را همین‌طور ادامه دهیم ⟶ Private کردن دسترسی‌های بعدی را کم می‌کند، ولی کسی که کلید را دیده هنوز آن را دارد.
    فقط پیام آن Commit را به چیز دیگری عوض کنیم ⟶ پیام Commit فقط توضیح است؛ محتوای فایل‌ها با عوض کردن پیام تغییر نمی‌کند.
  ✓ کلید را باطل و کلید نو را در Secrets ذخیره کنیم ⟶ درست است: کلید لورفته را بی‌اثر کنید، بعد کلید جدید را فقط در Secrets نگه دارید.
  explain: تاریخچه Git همه نسخه‌ها را نگه می‌دارد، پس آن کلید هنوز قابل پیدا شدن است. تنها راه امن، باطل کردن و تعویض کلید است.

[github/source-of-truth#4 · links]
- GitHub Docs: About Git https://docs.github.com/en/get-started/using-git/about-git
- GitHub Docs: About pull requests https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
- GitHub Docs: Ignoring files https://docs.github.com/en/get-started/git-basics/ignoring-files
- GitHub Docs: Two-factor authentication https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication

connects: در فصل قبل دیدیم دامنه و DNS چطور اسم سایت را به سرور می‌رسانند، و پیش‌تر هم دیدیم وب از چه قطعاتی ساخته شده. GitHub جایی است که کد همه آن قطعات نگهداری می‌شود. در فصل بعد Cloudflare را می‌شناسیم که کد را از همین GitHub برمی‌دارد و روی اینترنت منتشر می‌کند، و در پرده دوم Agent را به GitHub وصل می‌کنیم تا خودش Branch بسازد و Pull Request باز کند.
takeaways:
- Git تاریخچه را نگه می‌دارد؛ GitHub آن را آنلاین و قابل همکاری می‌کند.
- چرخه اصلی: Branch، Commit، Pull Request، بازبینی، Merge.
- کار Agent را همیشه از طریق Pull Request ببینید و تأیید کنید.
- رمزها و کلیدها هرگز وارد Repo نمی‌شوند؛ برای آن‌ها `.gitignore` و Secrets هست.
- GitHub منبع حقیقت است: Cloudflare از همین‌جا منتشر می‌کند.
