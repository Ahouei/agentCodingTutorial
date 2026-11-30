# 19. security-maintenance — امنیت و نگهداری: سایت زنده، سایت سالم (act 4, 20 min)
tagline: عادت‌های ساده‌ای که سایت را امن، به‌روز و قابل بازیابی نگه می‌دارند
mascotLine: سایت را ساختیم، حالا باید مثل یک باغچه به آن رسیدگی کنیم. کمی مراقبت منظم، از یک نجات اضطراری خیلی ارزان‌تر است.
mission.outcome: بعد از این فصل می‌دانید چطور قفل‌های اصلی (2FA، Secretها، Turnstile) را ببندید، اگر کلیدی لو رفت چه کنید، و سایت را با یک چک‌لیست ماهانه سالم نگه دارید.
mission.cafe: فرم رزرو کافه سحر با Turnstile محافظت می‌شود و هیچ Secretی در کد نیست.
warmup: یک Sitemap برای کافه سحر چه کاری انجام می‌دهد؟
    سرعت باز شدن همه صفحه‌ها را روی موبایل بیشتر می‌کند ⟶ سرعت به Build و تصاویر بستگی دارد، نه به Sitemap.
    تصویری است که موقع اشتراک لینک در چت دیده می‌شود ⟶ آن تصویر پیش‌نمایش اشتراک است (مثل og:image)، نه Sitemap.
    همان عنوانی است که گوگل بالای هر نتیجه نشان می‌دهد ⟶ آن عنوان از تگ Title هر صفحه می‌آید.
  ✓ فهرست صفحه‌هاست تا موتور جست‌وجو همه را پیدا کند ⟶ درست است: Sitemap نقشه صفحه‌های سایت برای موتورهای جست‌وجوست.
  explain: Sitemap فهرستی از آدرس صفحه‌هاست که به موتورهای جست‌وجو کمک می‌کند هیچ صفحه‌ای را جا نیندازند؛ معمولاً در Search Console هم معرفی‌اش می‌کنید.

## §security-basics — امنیت پایه: قفل‌های اصلی خانه

[security-maintenance/security-basics#0 · p]
بیشتر نفوذها به سایت‌های کوچک از راه‌های پیچیده اتفاق نمی‌افتند؛ از رمز عبور لورفته، Tokenی که در گیت‌هاب جا مانده یا فرمی که هر ورودی را قبول می‌کند. خبر خوب: بستن همین درها کار سختی نیست.

[security-maintenance/security-basics#1 · steps]
1. 2FA روی همه حساب‌ها — ورود دومرحله‌ای را روی GitHub، Cloudflare، Registrar دامنه، ایمیل و حساب ChatGPT یا Claude روشن کنید. این‌ها کلیدهای کل پروژه‌اند.
2. Tokenها با کمترین دسترسی — هر API Token فقط همان دسترسی‌ای را داشته باشد که لازم دارد، فقط برای همان Account یا Zone. Tokenهای بلااستفاده را حذف و Tokenهای قدیمی را دوره‌ای عوض کنید.
3. Secretها هرگز در کد — کلیدهای API، رمزها و Tokenها را با `npx wrangler secret put` روی Worker بگذارید. برای توسعه محلی از فایل `.dev.vars` استفاده کنید و حتماً آن را در `.gitignore` بیاورید.
4. به ورودی‌ها اعتماد نکنید — هر چیزی که از کاربر می‌آید (فرم، آدرس، فایل) را روی سرور اعتبارسنجی کنید: طول، نوع و قالب. برای Database از Query پارامتری استفاده کنید، نه چسباندن متن.
5. احراز هویت را خودتان اختراع نکنید — برای ورود کاربران و رمزنگاری از کتابخانه‌ها و سرویس‌های شناخته‌شده استفاده کنید. اگر Agent پیشنهاد داد «یک رمزنگاری ساده خودمان بنویسیم»، نه بگویید.

[security-maintenance/security-basics#2 · code]
```bash
# Store a secret on your deployed Worker (you will be asked for the value)
npx wrangler secret put RESEND_API_KEY

# Local development only: .dev.vars (never commit this file)
echo 'RESEND_API_KEY="test-value"' > .dev.vars
echo '.dev.vars*' >> .gitignore
```
Secret روی Worker رمزنگاری‌شده نگه داشته می‌شود و در کد یا Repository دیده نمی‌شود.

[security-maintenance/security-basics#3 · callout:warn]
**اگر Token لو رفت** اگر یک Token یا کلید را اشتباهی در گیت‌هاب Push کردید یا در چت جایی گذاشتید، پاک‌کردن فایل کافی نیست؛ تاریخچه گیت آن را نگه می‌دارد. همان لحظه Token را در داشبورد سرویس **باطل** کنید و یک Token جدید بسازید.

[security-maintenance/security-basics#4 · widget:secret-hunt]


## §edge-protection — سپرهای Cloudflare: ربات‌ها، حمله‌ها و HTTPS

[security-maintenance/edge-protection#0 · p]
چون سایت شما پشت Cloudflare است، چند سپر آماده در اختیار دارید که فقط باید روشنشان کنید:

[security-maintenance/edge-protection#1 · terms]
- Turnstile: جایگزین CAPTCHA که بدون آزار کاربر، ربات‌ها را از فرم‌ها دور می‌کند. حتماً توکن آن را روی سرور با Siteverify API تأیید کنید؛ ویجت سمت کاربر به‌تنهایی محافظت نمی‌کند.
- WAF: فایروال برنامه وب که درخواست‌های مخرب شناخته‌شده را قبل از رسیدن به سایت مسدود می‌کند.
- Rate limiting: محدودکردن تعداد درخواست از یک منبع در یک بازه زمانی؛ مثلاً جلوگیری از ارسال صدها فرم در دقیقه.
- Always Use HTTPS: تنظیمی که همه درخواست‌های `http://` را به `https://` می‌برد تا هیچ ارتباطی بدون رمزنگاری نماند.
- Security headers: سربرگ‌هایی مثل Content-Security-Policy و X-Content-Type-Options که به مرورگر می‌گویند چه چیزهایی مجاز است و جلوی دسته‌ای از حمله‌ها را می‌گیرند.

[security-maintenance/edge-protection#2 · prompt]
(از Agent یک بازبینی امنیتی بخواهید)
یک بازبینی امنیتی کامل از این پروژه انجام بده و فقط گزارش بده، هنوز چیزی را تغییر نده:
- آیا Secret، Token یا رمزی در کد یا تاریخچه گیت هست؟
- آیا همه ورودی‌های فرم روی سرور اعتبارسنجی می‌شوند؟ Queryهای Database پارامتری هستند؟
- آیا Turnstile توکن را روی سرور با Siteverify تأیید می‌کند؟
- چه Security headerهایی کم است؟
- وابستگی‌های قدیمی یا دارای آسیب‌پذیری شناخته‌شده کدام‌اند؟
نتیجه را به‌صورت جدول با شدت (بالا، متوسط، پایین) و پیشنهاد اصلاح بده.

[security-maintenance/edge-protection#3 · path]
CODEX:
[security-maintenance/edge-protection#3.codex0 · p]
**در مسیر Codex:** امنیت دست خود شماست، با کمک Codex: Turnstile روی فرم رزرو با تأیید توکن در Worker (Siteverify)، Secretها با `wrangler secret put`، Queryهای پارامتری برای جدول bookings در D1، و همان Prompt بازبینی امنیتی بالا قبل از هر انتشار مهم. نتیجه را در یک Pull Request ببینید، نه فقط در گفت‌وگو.
LOVABLE:
[security-maintenance/edge-protection#3.lovable0 · p]
**در مسیر Lovable:** Backend داخلی Lovable (بر پایه Supabase) قبل از انتشار، بررسی‌های خودکار انجام می‌دهد: قوانین دسترسی به Database (RLS)، ابزارهایی که عمومی در دسترس‌اند و وابستگی‌های آسیب‌پذیر. بررسی‌های پیشرفته کل کد را در هفت دسته می‌خوانند (ورود کاربران، مجوزهای دسترسی، داده‌های خصوصی، کلیدها، ورودی کاربر، کارهای اپ و پرداخت) و یافته‌ها را Critical، Warning یا Info برچسب می‌زنند. بخش Security center فقط در پلن Business به بالاست.
[security-maintenance/edge-protection#3.lovable1 · callout:warn]
**«Publish anyway» دکمه راحتی است، نه راه حل** برای کافه سحر یعنی: هر کسی بتواند رزرو **ثبت** کند، ولی رزروهای دیگران را **نخواند**. اگر بررسی امنیتی یافته Critical نشان داد، آن را با «Try to fix» یا بازبینی خودتان حل کنید و بعد منتشر کنید.

[security-maintenance/edge-protection#4 · callout:fix]
**«سایت من کوچک است، کسی کاری با آن ندارد»** ربات‌ها سایت را به‌خاطر اهمیتش هدف نمی‌گیرند؛ کل اینترنت را خودکار اسکن می‌کنند. فرم بی‌محافظ یک سایت کوچک هم ظرف چند روز پر از اسپم می‌شود. امنیت پایه برای همه سایت‌هاست.

## §maintenance — نگهداری: به‌روزرسانی، پشتیبان، پایش

[security-maintenance/maintenance#0 · p]
سایت بعد از انتشار «تمام» نمی‌شود. کتابخانه‌ها نسخه جدید می‌گیرند، آسیب‌پذیری‌ها کشف می‌شوند و داده‌ها رشد می‌کنند. چند ابزار ساده این کارها را تقریباً خودکار می‌کنند:

[security-maintenance/maintenance#1 · list]
- **Dependabot در گیت‌هاب:** برای وابستگی‌های قدیمی یا آسیب‌پذیر Pull Request به‌روزرسانی باز می‌کند. CI شما آن را تست می‌کند و شما فقط بررسی و Merge می‌کنید.
- **پشتیبان D1 با Time Travel:** همیشه روشن است و می‌توانید Database را به هر دقیقه دلخواه در یک بازه گذشته برگردانید (طول این بازه به پلن Workers بستگی دارد). برای نگه‌داری طولانی‌تر، خروجی دوره‌ای در R2 بگیرید.
- **پایش و لاگ‌ها:** با `"observability": { "enabled": true }` در پیکربندی، لاگ‌های Worker در داشبورد ذخیره و قابل جست‌وجو می‌شوند. Analytics هم ترافیک و خطاها را نشان می‌دهد.
- **Uptime check:** یک سرویس پایش ساده که هر چند دقیقه سایت را باز می‌کند و اگر جواب نداد خبرتان می‌کند.
- **هزینه‌ها:** مصرف را در داشبورد Cloudflare ببینید و Notification تنظیم کنید تا قبل از غافلگیری خبردار شوید.
- **حافظه Agent به‌روز:** وقتی تصمیم مهمی گرفتید یا ساختار پروژه عوض شد، `AGENTS.md` یا `CLAUDE.md` را به‌روز کنید تا Agent دفعه بعد با اطلاعات درست شروع کند. یک `CHANGELOG.md` ساده هم تاریخچه تغییرها را برای خودتان نگه می‌دارد.

[security-maintenance/maintenance#2 · code]
```yaml
# .github/dependabot.yml: weekly update PRs for npm packages and GitHub Actions
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```
با همین فایل کوچک، گیت‌هاب هر هفته برای به‌روزرسانی‌ها Pull Request می‌سازد.

[security-maintenance/maintenance#3 · code]
```bash
# See the current point-in-time bookmark of a D1 database
npx wrangler d1 time-travel info cafe-sahar-db

# Restore to a moment in the past (destructive: overwrites the current data)
npx wrangler d1 time-travel restore cafe-sahar-db --timestamp=2026-11-20T10:00:00Z
```
بازیابی D1 با Time Travel. این کار داده فعلی را بازنویسی می‌کند، پس اول bookmark فعلی را یادداشت کنید تا امکان برگشت داشته باشید.

[security-maintenance/maintenance#4 · h]
چک‌لیست ماهانه نگهداری

[security-maintenance/maintenance#5 · list]
- Pull Requestهای Dependabot را بررسی و Merge کنید (بعد از سبز شدن CI).
- لاگ‌ها و Analytics را برای خطاهای تکراری یا ترافیک عجیب نگاه کنید.
- یک بار مسیرهای اصلی سایت را روی گوشی امتحان کنید.
- فهرست API Tokenها را مرور کنید؛ بلااستفاده‌ها را حذف کنید.
- مطمئن شوید پشتیبان‌گیری کار می‌کند (مثلاً `wrangler d1 time-travel info`).
- مصرف و هزینه را در داشبورد ببینید.
- `AGENTS.md` یا `CLAUDE.md` و `CHANGELOG.md` را به‌روز کنید.

[security-maintenance/maintenance#6 · quiz]
یک Secret مثل کلید API سرویس ایمیل کافه سحر را کجا باید نگه داریم؟
    داخل فایل کد، درست کنار همان تابعی که ایمیل را می‌فرستد ⟶ هر چیزی که در کد باشد با اولین Push در Repository و تاریخچه‌اش می‌ماند.
  ✓ روی Worker با `wrangler secret put`؛ محلی در `.dev.vars` ⟶ درست است: Secret رمزنگاری‌شده روی Worker، و فایل محلی که هرگز Commit نمی‌شود.
    در بخش vars فایل `wrangler.jsonc`، کنار بقیه تنظیم‌های پروژه ⟶ vars برای مقادیر غیرمحرمانه است و همراه پیکربندی در Repository دیده می‌شود.
    در README، تا هر توسعه‌دهنده بعدی راحت پیدایش کند ⟶ README عمومی‌ترین فایل پروژه است؛ بدترین جا برای یک کلید.
  explain: Secretها روی Worker رمزنگاری‌شده ذخیره می‌شوند و در کد دیده نمی‌شوند. `.dev.vars` فقط برای توسعه محلی است و باید در `.gitignore` باشد.

[security-maintenance/maintenance#7 · links]
- Workers: Secrets https://developers.cloudflare.com/workers/configuration/secrets/
- Turnstile: Get started https://developers.cloudflare.com/turnstile/get-started/
- WAF: Rate limiting rules https://developers.cloudflare.com/waf/rate-limiting-rules/
- D1: Time Travel and backups https://developers.cloudflare.com/d1/reference/time-travel/
- Workers Logs (observability) https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- GitHub: Configuring Dependabot version updates https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/configure-version-updates
- Lovable: Security checks https://docs.lovable.dev/features/security
- GitHub: Two-factor authentication https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa

connects: امنیت از فصل اتصال Agent شروع شده بود، وقتی Tokenهای محدود ساختیم. فصل قبل کافه را در گوگل پیداشدنی کرد؛ حالا که دیده می‌شود، باید امن هم باشد. اینجا امنیت را برای سایت زنده روی cafe-sahar.ir کامل می‌کنیم. نگهداری هم همان حلقه Vibe Coding است، فقط آهسته‌تر و منظم: بررسی، تغییر کوچک، تست، انتشار.
takeaways:
- 2FA روی همه حساب‌ها و Tokenهای با کمترین دسترسی، بیشترین خطرها را از بین می‌برند.
- Secretها با `wrangler secret put`؛ `.dev.vars` هرگز در گیت.
- Turnstile بدون تأیید سمت سرور محافظتی نمی‌کند.
- Dependabot، Time Travel در D1، لاگ‌ها و یک چک‌لیست ماهانه، سایت را سالم نگه می‌دارند.
