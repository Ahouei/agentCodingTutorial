# 5. cloudflare — Cloudflare: خیلی بیشتر از DNS (act 1, 20 min)
tagline: یک شبکه جهانی که هم دامنه شما را می‌گرداند، هم سایت و Database شما را میزبانی می‌کند
mascotLine: Cloudflare مثل یک شهر بزرگ است: هم تابلوی آدرس دارد، هم نگهبان، هم کارگاه و انبار. بیایید با محله‌هایش آشنا شویم.
mission.outcome: می‌فهمید Cloudflare چه سرویس‌هایی دارد و برای هر نوع داده (جدول، کلید-مقدار، فایل) کدام انبار مناسب است.
mission.cafe: تصمیم می‌گیریم کافه سحر کجا اجرا شود: یک Worker برای سایت و D1 برای رزرو میزها.
voice: /audio/voice2.mp3 0–200s
warmup: از فصل قبل: Agent تغییرات کافه را چطور برای بازبینی شما می‌فرستد؟
    مستقیم روی main Push می‌کند و منتشر می‌شود ⟶ Push مستقیم روی main یعنی تغییر بدون بازبینی شما روی سایت می‌رود.
  ✓ روی یک Branch کار می‌کند و Pull Request باز می‌کند ⟶ درست است: Branch کار را جدا نگه می‌دارد و Pull Request جای بازبینی است.
    فایل‌ها را برایتان ایمیل می‌کند تا خودتان کپی کنید ⟶ کپی دستی فایل‌ها همان دردسری است که GitHub و Agent حذفش می‌کنند.
  explain: Branch و Pull Request یعنی تغییرات جدا می‌ماند تا شما ببینید و تأیید کنید؛ بعد Merge و منتشر می‌شود.

## §what-is-cloudflare — Cloudflare چیست؟

[cloudflare/what-is-cloudflare#0 · p]
Cloudflare یک **شبکه جهانی** است با مراکز داده در شهرهای زیادی در سراسر دنیا. بخش بزرگی از وب‌سایت‌های اینترنت امروز به نوعی از سرویس‌های آن استفاده می‌کنند. بیشتر آدم‌ها Cloudflare را با DNS می‌شناسند، ولی DNS فقط درِ ورودی است.

[cloudflare/what-is-cloudflare#1 · terms]
- DNS: دفترچه تلفن اینترنت: نام دامنه شما را به آدرس سرورها ترجمه می‌کند. Cloudflare می‌تواند Nameserver دامنه شما باشد.
- CDN / Proxy: Cloudflare جلوی سایت شما می‌ایستد، محتوا را در نزدیک‌ترین نقطه به کاربر نگه می‌دارد و سایت را سریع‌تر می‌کند.
- SSL/TLS: همان قفل کنار آدرس سایت (HTTPS). Cloudflare گواهی آن را برای شما صادر و تمدید می‌کند.
- WAF / DDoS: نگهبان‌ها: جلوی حمله‌ها و ترافیک مخرب را قبل از رسیدن به سایت شما می‌گیرند.
- Developer Platform: کارگاه و انبارها: Workers برای اجرای کد، و D1، KV و R2 برای نگهداری داده.

[cloudflare/what-is-cloudflare#2 · callout:why]
**چرا این دوره Cloudflare را انتخاب کرده؟** چون دامنه، DNS، HTTPS، میزبانی، Database و ذخیره فایل همه در یک جا هستند. برای شروع پروژه‌های کوچک تا متوسط، پلن رایگان آن سخاوتمند است و لازم نیست سرور اجاره کنید یا Web Server نصب و نگهداری کنید. و مهم‌تر از همه: Agent فقط باید به **یک** حساب وصل شود تا کل زیرساخت را راه بیندازد.

## §workers-and-pages — Workers: جایی که سایت و کد شما اجرا می‌شود

[cloudflare/workers-and-pages#0 · p]
**Worker** یک تکه کد است که روی شبکه Cloudflare اجرا می‌شود، نه روی سروری که شما اجاره کرده باشید. به این سبک **Serverless** می‌گویند: سرور هست، ولی مدیریتش با شما نیست. کد شما در مرکز داده‌ای اجرا می‌شود که به کاربر نزدیک‌تر است (به این می‌گویند **Edge**).

[cloudflare/workers-and-pages#1 · p]
Worker فقط برای Backend نیست. با قابلیت **Workers Static Assets** همان Worker می‌تواند فایل‌های Frontend شما (HTML، CSS، JavaScript و تصاویر) را هم سرو کند. یعنی یک سایت ساده یا یک Single Page App حتی بدون نوشتن یک خط کد سمت سرور روی Workers منتشر می‌شود، و هر وقت Backend لازم شد، همان پروژه را گسترش می‌دهید.

[cloudflare/workers-and-pages#2 · callout:fix]
**Pages یا Workers؟** در آموزش‌های قدیمی‌تر برای سایت‌ها همیشه **Cloudflare Pages** پیشنهاد می‌شد. Pages هنوز کار می‌کند، اما مستندات رسمی Cloudflare اکنون می‌گوید پروژه‌های جدید را با **Workers** شروع کنید؛ ویژگی‌ها و بهبودهای جدید روی Workers متمرکز است. در این دوره هم از Workers با Static Assets استفاده می‌کنیم.

[cloudflare/workers-and-pages#3 · code]
```jsonc
{
  "name": "cafe-sahar",
  "compatibility_date": "2026-11-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```
فایل `wrangler.jsonc`: به Cloudflare می‌گوید فایل‌های ساخته‌شده در پوشه `dist` را منتشر کند

[cloudflare/workers-and-pages#4 · p]
**Wrangler** ابزار خط فرمان Cloudflare است. Agent با آن پروژه را می‌سازد، اجرا می‌کند و منتشر می‌کند. شما هم می‌توانید Repo را در داشبورد Cloudflare به Worker وصل کنید تا هر Push روی main خودکار منتشر شود.

[cloudflare/workers-and-pages#5 · callout:tip]
**Lovable هم روی همین Workers اجرا می‌شود** به گفته وبلاگ رسمی Lovable، اپ‌هایی که از اواسط ۲۰۲۶ در Lovable ساخته می‌شوند روی **Cloudflare Workers** اجرا می‌شوند. یعنی چه مسیر Codex را بروید و چه Lovable، آخرش با همین مفاهیم سروکار دارید، و می‌توانید کد ساخته‌شده در Lovable را به GitHub ببرید و روی Workers حساب خودتان هم منتشر کنید.

## §storage — سه انبار: D1، KV و R2

[cloudflare/storage#0 · p]
سایت‌ها معمولاً باید چیزی را نگه دارند: کاربران، سفارش‌ها، تنظیمات، عکس‌ها. Cloudflare برای هر نوع داده یک انبار مناسب دارد، و انتخاب درست یکی از تصمیم‌های مهمی است که باید بفهمید، حتی اگر Agent آن را پیاده کند.

[cloudflare/storage#1 · compare]
سرویس | چه نوع داده‌ای | مثال | نکته
D1 | داده جدولی و مرتبط به هم (SQL، بر پایه SQLite) | کاربران، سفارش‌ها، نظرات | وقتی جست‌وجو، فیلتر و رابطه بین داده‌ها لازم است
KV | جفت کلید و مقدار، با خواندن خیلی سریع در سراسر دنیا | تنظیمات، Cache، Session، Feature Flag | Eventually Consistent: تغییر ممکن است کمی طول بکشد تا همه جا دیده شود
R2 | فایل‌ها (Object Storage)، سازگار با S3 | عکس، ویدیو، PDF، فایل‌های آپلودی کاربران | بدون هزینه Egress (خروج داده)

[cloudflare/storage#2 · callout:fix]
**R2 یک Database نیست** در صحبت‌های اولیه دوره از «R2 Database» نام برده شد. دقیق‌تر این است: **R2 فضای ذخیره فایل (Object Storage)** است، شبیه یک هارد بزرگ آنلاین. Database از نوع SQL در Cloudflare **D1** است و **KV** یک انبار کلید-مقدار. اگر جای این‌ها را اشتباه بگیرید، مثلاً رزروهای کافه را در R2 بریزید، جست‌وجو و به‌روزرسانی‌شان سخت و کند می‌شود.

[cloudflare/storage#3 · widget:storage-picker]


[cloudflare/storage#4 · callout:tip]
**برای بعد** وقتی پروژه‌تان بزرگ‌تر شد، این‌ها را هم خواهید دید: **Durable Objects** برای داده هم‌زمان و لحظه‌ای مثل چت و همکاری زنده، **Turnstile** به عنوان جایگزین کپچا برای جلوگیری از ربات‌ها، و **Workers AI** برای اجرای مدل‌های هوش مصنوعی روی همین شبکه. فعلاً فقط اسمشان را بدانید.

## §plans-and-access — هزینه و دسترسی

[cloudflare/plans-and-access#0 · p]
Cloudflare برای DNS، HTTPS و Workers یک پلن رایگان دارد که برای شروع و بیشتر پروژه‌های کوچک کافی است. هر سرویس سقف استفاده رایگان خودش را دارد و اگر از آن رد شوید، یا درخواست‌ها محدود می‌شوند یا باید پلن پولی بگیرید. این سقف‌ها گاهی عوض می‌شوند، پس عدد دقیق را همیشه از صفحه رسمی Limits و Pricing هر سرویس بخوانید، نه از یک آموزش.

[cloudflare/plans-and-access#1 · callout:warn]
**دسترسی منطقه‌ای** همان‌طور که در ویس‌های دوره هم گفته شد، Cloudflare در ایران سرور ندارد و در دوره‌های فیلترینگ شدید، اغلب جزو اولین سرویس‌هایی است که تحت تأثیر قرار می‌گیرد. اگر مخاطبان شما در ایران هستند، سایت را از اینترنت همان مخاطبان (اپراتورهای مختلف موبایل و ثابت) تست کنید و برای شرایط اختلال برنامه داشته باشید.

[cloudflare/plans-and-access#2 · prompt]
(از Agent بخواهید معماری Cloudflare را پیشنهاد دهد)
می‌خواهم وب‌سایت کافه سحر (cafe-sahar.ir) را روی Cloudflare بسازم: صفحه منو، ساعت کاری، فرم رزرو میز و آپلود عکس غذاها توسط من. قبل از نوشتن کد، معماری را پیشنهاد بده: کدام بخش روی Workers با Static Assets، چه داده‌ای در D1، چه چیزی در KV و چه فایل‌هایی در R2. برای هر انتخاب یک جمله دلیل بنویس، و بگو کدام بخش‌ها در پلن رایگان جا می‌شوند و کجا باید صفحه Limits رسمی را چک کنم. هنوز چیزی نساز.

[cloudflare/plans-and-access#3 · quiz]
سحر می‌خواهد عکس غذاهای منو را آپلود کند. این عکس‌ها را کجا نگه داریم؟
    در KV، کنار تنظیمات سایت ⟶ KV برای مقدارهای کوچک و خواندن سریع است، نه برای نگهداری فایل‌های عکس.
  ✓ در R2، به‌صورت فایل ⟶ درست است: R2 انبار فایل است و برای عکس و ویدیو ساخته شده.
    در D1، داخل جدول منو ⟶ D1 برای داده جدولی است؛ در جدول منو فقط آدرس عکس را بگذارید، نه خود فایل را.
    داخل کد خود Worker ⟶ هر عکس جدید یعنی انتشار دوباره کد؛ و سحر نمی‌تواند خودش عکس اضافه کند.
  explain: عکس فایل است، و R2 مخصوص ذخیره فایل (Object Storage) است. در D1 فقط نام یا آدرس عکس را کنار اطلاعات غذا نگه می‌دارید.

[cloudflare/plans-and-access#4 · links]
- Cloudflare Workers https://developers.cloudflare.com/workers/
- Workers Static Assets https://developers.cloudflare.com/workers/static-assets/
- Workers best practices (Workers vs Pages) https://developers.cloudflare.com/workers/best-practices/workers-best-practices/
- Choosing a storage option https://developers.cloudflare.com/workers/platform/storage-options/
- Cloudflare D1 https://developers.cloudflare.com/d1/
- How Workers KV works https://developers.cloudflare.com/kv/concepts/how-kv-works/
- Cloudflare R2 https://developers.cloudflare.com/r2/
- Workers limits https://developers.cloudflare.com/workers/platform/limits/
- Workers pricing https://developers.cloudflare.com/workers/platform/pricing/

## §plan-b-iran — اگر Cloudflare برای مخاطبان شما فیلتر شد

[cloudflare/plan-b-iran#0 · p]
Cloudflare برای مخاطب جهانی عالی است، ولی اگر مشتری‌های کافه سحر بیشتر در ایران هستند، باید یک **نقشه دوم** داشته باشید. خبر خوب این است که سایتی که درست ساخته شده، به یک سرویس قفل نیست: همان خروجی Build را می‌شود روی یک میزبان دیگر هم گذاشت.

[cloudflare/plan-b-iran#1 · steps]
1. خروجی را قابل‌حمل نگه دارید — بخش‌های ثابت سایت با `npm run build` به یک پوشه `dist` تبدیل می‌شوند که روی هر میزبان فایل ثابت کار می‌کند. از Agent بخواهید وابستگی غیرضروری به یک سرویس خاص اضافه نکند.
2. یک میزبان ایرانی انتخاب کنید — سرویس‌هایی مثل **Liara** (میزبانی ابری و PaaS با ابزار خط فرمان `liara deploy`) و **همروش / Darkube** (PaaS برای اپ‌های کانتینری و Database مدیریت‌شده) وجود دارند. **ابرآروان** هم CDN و فضای ابری ارائه می‌دهد؛ فهرست دقیق خدماتش را از سایت خودش ببینید.
3. دامنه‌ها را جدا کنید — مثلاً `cafe-sahar.com` روی Cloudflare برای مخاطب جهانی، و `cafe-sahar.ir` جدا، رو به میزبان ایرانی. دو دامنه، دو میزبان؛ مگر اینکه با Geo-DNS کار کرده باشید، این دو را در یک Zone قاطی نکنید.
4. Backend را بسنجید — چیزی که روی Workers و D1 است، بین‌المللی می‌ماند. برای نسخه ایرانی یا از Database همان میزبان ایرانی استفاده کنید، یا آن نسخه را فقط‌خواندنی (مثلاً فقط منو و ساعت کاری) نگه دارید.

[cloudflare/plan-b-iran#2 · callout:warn]
**قبل از اعلام، از شبکه مخاطب تست کنید** دسترس‌پذیری هر سرویس از داخل ایران با زمان تغییر می‌کند. نسخه ایرانی را از چند اپراتور موبایل و اینترنت ثابت باز کنید. قوانین ثبت دامنه `.ir` را هم از سایت رسمی IRNIC (nic.ir) بخوانید؛ منابع مختلف درباره شرایطش یکسان نمی‌گویند.

[cloudflare/plan-b-iran#3 · callout:tip]
یک نکته برای Agent: در فایل دستورالعمل پروژه بنویسید که سایت باید هم روی Workers و هم به شکل فایل‌های ثابت قابل انتشار باشد. این‌طوری نقشه دوم همیشه یک دستور فاصله دارد.

[cloudflare/plan-b-iran#4 · links]
- Liara docs https://docs.liara.ir/
- Hamravesh https://hamravesh.com/
- IANA: .ir domain https://www.iana.org/domains/root/db/ir

connects: Cloudflare به همه فصل‌های قبل وصل است: Nameserver دامنه شما می‌شود (فصل DNS)، کد را از GitHub برمی‌دارد (فصل GitHub) و نقش Hosting و Web Server را بازی می‌کند (فصل «وب چطور کار می‌کند»). در فصل‌های بعد Agent را می‌شناسیم و در پرده دوم یک API Token محدود از Cloudflare به آن می‌دهیم تا Worker، D1، KV و R2 را خودش راه بیندازد.
takeaways:
- Cloudflare یعنی DNS، CDN، HTTPS، امنیت و یک پلتفرم کامل توسعه در یک جا.
- پروژه‌های جدید را روی Workers (با Static Assets) شروع کنید؛ Pages هنوز کار می‌کند.
- D1 برای داده جدولی، KV برای خواندن سریع کلید-مقدار، R2 برای فایل.
- سقف‌های رایگان را از صفحه رسمی بخوانید، نه از حافظه.
- اگر مخاطبتان در ایران است، از شبکه خود او تست کنید و یک نقشه دوم (میزبان ایرانی و دامنه .ir جدا) آماده داشته باشید.
