# 17. custom-domain — دامنه اختصاصی و HTTPS (act 4, 25 min)
tagline: سایت را از آدرس آزمایشی به دامنه خودتان ببرید، با قفل سبز HTTPS و بدون خراب‌شدن ایمیل‌ها
mascotLine: وقتشه سایتمون یک اسم واقعی داشته باشه! فقط با دقت تابلوها را عوض می‌کنیم تا هیچ نامه‌ای گم نشود.
mission.outcome: بعد از این فصل سایت روی دامنه خودتان با HTTPS باز می‌شود، بدون اینکه ایمیل‌های دامنه از کار بیفتند، و یک نقشه B برای مخاطبان داخل ایران دارید.
mission.cafe: cafe-sahar.ir با قفل HTTPS زنده می‌شود.
warmup: در Workers Builds، Push به یک Branch غیر از main (با Preview builds روشن) چه می‌کند؟
  ✓ یک آدرس Preview جدا می‌سازد و سایت اصلی می‌ماند ⟶ درست است: هر Branch آدرس Preview خودش را می‌گیرد و Production دست نمی‌خورد.
    سایت اصلی را فوراً با نسخه Branch جدید عوض می‌کند ⟶ فقط Production branch سایت اصلی را عوض می‌کند.
    Branch اصلی را حذف می‌کند تا فقط Branch جدید بماند ⟶ Workers Builds هیچ Branchی را حذف نمی‌کند.
    هیچ کاری نمی‌کند، چون فقط main ساخته می‌شود ⟶ با Preview builds روشن، Branchهای دیگر هم ساخته می‌شوند.
  explain: Preview یعنی دیدن تغییر روی آدرس جدا، قبل از اینکه با Merge به سایت اصلی برسد.

## §the-big-picture — نقشه کلی: سه بازیگر

[custom-domain/the-big-picture#0 · p]
در فصل دامنه و DNS دیدیم که Registrar جایی است که دامنه را خریده‌اید و Nameserver کسی است که به دنیا می‌گوید هر زیردامنه به کجا اشاره می‌کند. حالا می‌خواهیم مدیریت DNS دامنه را به Cloudflare بسپاریم و بعد دامنه را به Worker وصل کنیم.

[custom-domain/the-big-picture#1 · terms]
- Zone: در Cloudflare، هر دامنه‌ای که اضافه می‌کنید (مثل `cafe-sahar.ir`) یک Zone است؛ یعنی Cloudflare DNS و ترافیک آن را مدیریت می‌کند.
- Nameserver: سرورهایی که جواب رسمی DNS دامنه شما را می‌دهند. Cloudflare دو Nameserver مخصوص حساب شما معرفی می‌کند.
- Custom Domain (Workers): وصل‌کردن یک دامنه یا زیردامنه به Worker. Cloudflare رکورد DNS و گواهی HTTPS را خودش می‌سازد.
- Apex / www: Apex خود دامنه است (`cafe-sahar.ir`) و `www.cafe-sahar.ir` یک زیردامنه. بهتر است یکی اصلی باشد و دیگری به آن Redirect شود.
- SSL/TLS (HTTPS): رمزنگاری ارتباط بین مرورگر و سایت؛ همان قفل کنار آدرس. بدون آن، مرورگرها سایت را «ناامن» نشان می‌دهند.

[custom-domain/the-big-picture#2 · widget:nameserver-switch]


## §move-dns — قدم‌به‌قدم: انتقال DNS به Cloudflare

[custom-domain/move-dns#0 · callout:warn]
**قبل از هر کاری: از رکوردهای فعلی نسخه بگیرید** اگر دامنه‌تان الان ایمیل دارد (مثلاً با Google Workspace یا سرویس ایمیل هاستینگ)، رکوردهای **MX**، **SPF**، **DKIM** و **DMARC** حیاتی‌اند. اگر بعد از جابه‌جایی جا بیفتند، ایمیل‌ها نمی‌رسند یا اسپم می‌شوند. از پنل فعلی DNS یک Screenshot یا خروجی کامل بگیرید.

[custom-domain/move-dns#1 · steps]
1. دامنه را به Cloudflare اضافه کنید — در داشبورد Cloudflare، دامنه را اضافه کنید و پلن رایگان را انتخاب کنید. Cloudflare تلاش می‌کند رکوردهای فعلی را خودکار پیدا کند.
2. رکوردها را با نسخه خودتان مقایسه کنید — اسکن خودکار ممکن است همه رکوردها را پیدا نکند. هر رکوردی که در نسخه شما هست ولی اینجا نیست (به‌خصوص رکوردهای ایمیل) را دستی اضافه کنید.
3. Nameserverها را در Registrar عوض کنید — Cloudflare دو Nameserver به شما می‌دهد. در پنل Registrar (جایی که دامنه را خریده‌اید) Nameserverهای قبلی را با این دو جایگزین کنید. اگر DNSSEC در Registrar روشن است، طبق راهنمای Cloudflare اول آن را خاموش کنید.
4. صبر کنید تا Zone فعال شود — تغییر Nameserver باید در شبکه جهانی DNS پخش شود (Propagation). معمولاً زود انجام می‌شود ولی ممکن است بیشتر طول بکشد. Cloudflare وقتی فعال شد خبرتان می‌کند.

[custom-domain/move-dns#2 · callout:fix]
**«Propagation» یعنی خرابی نیست** در زمان Propagation ممکن است شما سایت جدید را ببینید و دوستتان هنوز قدیمی را. این طبیعی است: Resolverهای مختلف جواب‌های قبلی را برای مدتی (TTL) نگه می‌دارند. با عجله تنظیمات را عوض نکنید؛ صبر کنید.

## §attach-worker — وصل‌کردن دامنه به Worker

[custom-domain/attach-worker#0 · p]
وقتی Zone فعال شد، دامنه را به Worker وصل می‌کنیم. برای سایتی که کاملاً روی Worker است، بهترین گزینه **Custom Domain** است: Worker خودش «مبدأ» (Origin) سایت است، Cloudflare رکورد DNS را می‌سازد و گواهی HTTPS را خودکار صادر می‌کند. لازم نیست سرور جداگانه یا تنظیم دستی گواهی داشته باشید.

[custom-domain/attach-worker#1 · steps]
1. از داشبورد — در Workers & Pages، Worker خود را باز کنید، به تنظیمات بخش Domains & Routes بروید و یک Custom Domain اضافه کنید، مثلاً `cafe-sahar.ir`.
2. یا از فایل پیکربندی — می‌توانید دامنه را در `wrangler.jsonc` تعریف کنید تا با هر Deploy همان تنظیم بماند (نمونه پایین).
3. www را به دامنه اصلی Redirect کنید — Custom Domain فقط دقیقاً همان نام را می‌گیرد. برای اینکه `www.cafe-sahar.ir` هم کار کند، یک Redirect Rule در Cloudflare بسازید که آن را به `cafe-sahar.ir` بفرستد (یا برعکس).
4. تست کنید — آدرس را با `https://` روی گوشی و کامپیوتر باز کنید، قفل HTTPS را ببینید و یک ایمیل تستی به دامنه بفرستید تا مطمئن شوید ایمیل هم سالم است.

[custom-domain/attach-worker#2 · code]
```jsonc
{
  "name": "cafe-sahar",
  "compatibility_date": "2026-11-01",
  "assets": { "directory": "./dist", "not_found_handling": "single-page-application" },
  "routes": [
    { "pattern": "cafe-sahar.ir", "custom_domain": true }
  ]
}
```
تعریف Custom Domain در فایل پیکربندی برای کافه سحر. برای پروژه خودتان، `cafe-sahar.ir` را با دامنه خودتان عوض کنید.

[custom-domain/attach-worker#3 · path]
CODEX:
[custom-domain/attach-worker#3.codex0 · p]
**در مسیر Codex:** همان قدم‌های بالا. از Codex بخواهید `routes` را در `wrangler.jsonc` اضافه کند، Pull Request بدهد و بعد از Deploy با `curl` نشان دهد `https://cafe-sahar.ir` جواب 200 می‌دهد. Custom Domain روی Cloudflare هزینه جداگانه‌ای ندارد.
LOVABLE:
[custom-domain/attach-worker#3.lovable0 · p]
**در مسیر Lovable:** دامنه اختصاصی در Lovable به پلن پولی (Pro به بالا) نیاز دارد. سه راه دارید: دامنه را از خود Lovable بخرید، دامنه‌ای را که دارید وصل کنید (رکوردهای DNS که Lovable می‌دهد را اضافه کنید، رکوردهای MX را نگه دارید و رکوردهای A، AAAA یا CNAME متضاد روی همان نام را بردارید) یا دامنه را به Lovable منتقل کنید. گواهی HTTPS خودکار است و فعال شدن ممکن است تا ۷۲ ساعت طول بکشد.
[custom-domain/attach-worker#3.lovable1 · callout:tip]
**اگر DNS روی Cloudflare است** اگر Nameserverهای `cafe-sahar.ir` را به Cloudflare داده‌اید، رکوردهایی که Lovable می‌خواهد را در پنل DNS همان Cloudflare اضافه کنید. همان قانون طلایی اینجا هم هست: هیچ رکورد ایمیلی را پاک نکنید.

[custom-domain/attach-worker#4 · callout:tip]
**SSL/TLS mode را کی باید عوض کنید؟** برای Custom Domain روی Worker، چیزی برای تنظیم نیست؛ Worker خودش مبدأ است و گواهی خودکار ساخته می‌شود. اما اگر بعداً بخشی از سایت را به یک سرور جداگانه (Origin) ببرید، حالت SSL/TLS را روی **Full (strict)** بگذارید تا ارتباط Cloudflare با سرور هم رمزنگاری و تأییدشده باشد. حالت Flexible را برای سایت‌های جدی انتخاب نکنید.

[custom-domain/attach-worker#5 · callout:warn]
**یک نکته درباره دسترسی** همان‌طور که در فصل‌های قبل گفتیم، دسترسی به سرویس‌های Cloudflare در بعضی کشورها، از جمله ایران، ممکن است با محدودیت یا فیلترینگ روبه‌رو شود. اگر مخاطبان اصلی‌تان در چنین جایی هستند، قبل از انتشار نهایی، دسترسی سایت را از شبکه‌های مختلف همان منطقه بسنجید و بخش «نقشه B» پایین همین فصل را بخوانید.

[custom-domain/attach-worker#6 · prompt]
(از Agent بخواهید دامنه را وصل کند)
دامنه cafe-sahar.ir روی Cloudflare فعال شده است. لطفاً:
۱. آن را به‌عنوان Custom Domain به Worker همین پروژه وصل کن (از طریق wrangler.jsonc).
۲. یک Redirect Rule برای www.cafe-sahar.ir به cafe-sahar.ir پیشنهاد بده و بگو چه رکورد DNS لازم دارد.
۳. قبل از هر تغییر DNS، فهرست رکوردهای فعلی، به‌خصوص MX و TXT ایمیل، را به من نشان بده و هیچ‌کدام را حذف نکن.
۴. در پایان با curl نشان بده که https://cafe-sahar.ir پاسخ 200 می‌دهد.

[custom-domain/attach-worker#7 · quiz]
قبل از عوض‌کردن Nameserverهای cafe-sahar.ir، مهم‌ترین کار برای سالم ماندن ایمیل‌های دامنه چیست؟
    اول همه رکوردهای قدیمی را پاک کنید تا Zone کاملاً تمیز شروع شود. ⟶ پاک کردن رکوردها دقیقاً همان چیزی است که ایمیل را از کار می‌اندازد.
    HTTPS را تا فعال شدن کامل Nameserverهای جدید خاموش کنید. ⟶ HTTPS ربطی به ایمیل ندارد و خاموش کردنش فقط سایت را ناامن می‌کند.
    یک Worker تازه بسازید تا دامنه جایی برای رفتن داشته باشد. ⟶ Worker برای سایت است؛ ایمیل به رکوردهای MX و همراهانش وابسته است.
  ✓ از رکوردها نسخه بگیرید و MX، SPF، DKIM و DMARC را چک کنید. ⟶ درست است: نسخه کامل از رکوردها و اطمینان از وجود رکوردهای ایمیل در Cloudflare.
  explain: بعد از تغییر Nameserver، فقط رکوردهایی که در Cloudflare هستند جواب داده می‌شوند. اگر رکوردهای ایمیل جا بیفتند، ایمیل‌ها نمی‌رسند.

[custom-domain/attach-worker#8 · links]
- Cloudflare: Add a site https://developers.cloudflare.com/fundamentals/manage-domains/add-site/
- Cloudflare DNS: Full setup (change nameservers) https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
- Workers: Custom Domains https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- Redirect www to root domain https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/
- SSL/TLS encryption modes https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/
- Lovable: Launch on a custom domain https://docs.lovable.dev/tips-tricks/launch-on-a-custom-domain

## §plan-b-iran — نقشه B: اگر Cloudflare برای مخاطبان داخل ایران در دسترس نبود

[custom-domain/plan-b-iran#0 · p]
Cloudflare در ایران سرور ندارد و در دوره‌های فیلترینگ شدید، معمولاً جزو اولین سرویس‌هایی است که آسیب می‌بیند. اگر بیشتر مشتری‌های کافه سحر داخل ایران هستند، خوب است یک **نسخه آینه (Mirror)** روی یک میزبان ایرانی داشته باشید. ایده ساده است: همان Build سایت را دو جا منتشر کنید و هر دامنه را به یکی وصل کنید.

[custom-domain/plan-b-iran#1 · compare]
گزینه | چه چیزی ارائه می‌دهد | مناسب برای
**Liara (لیارا)** | میزبانی ابری ایرانی (PaaS)، Object Storage، Database مدیریت‌شده، DNS و ابزار خط فرمان با دستور `liara deploy`. | آینه کامل سایت، چه استاتیک چه با سرور
**Hamravesh (هم‌روش) / Darkube** | ابر مبتنی بر Kubernetes؛ Darkube برای اجرای اپ‌های Container، به‌همراه Database مدیریت‌شده. | اپ‌هایی که به‌صورت Container آماده‌اند
**ArvanCloud (ابرآروان)** | معمولاً CDN، DNS، سرور ابری و Object Storage معرفی می‌شود؛ فهرست دقیق و به‌روز را در سایت خود سرویس ببینید. | بعد از بررسی سایت سرویس
**دامنه .ir (IRNIC)** | ثبت دامنه .ir از طریق ایرنیک یا نمایندگان رسمی آن؛ شرایط ثبت را در سایت ایرنیک بخوانید. | آدرس محلی و آشنا برای مخاطب ایرانی

[custom-domain/plan-b-iran#2 · steps]
1. Build را قابل‌حمل نگه دارید — خروجی `npm run build` (پوشه `dist`) برای یک سایت استاتیک روی هر میزبان یا Object Storage کار می‌کند. اپ‌هایی که سرور دارند (مثل اپ‌های جدید Lovable با TanStack Start) به یک PaaS نیاز دارند، نه فقط فضای فایل.
2. همان Build را روی میزبان ایرانی منتشر کنید — مثلاً با `liara deploy` روی Liara، یا به‌صورت Container روی Darkube. از Agent بخواهید یک اسکریپت انتشار جدا برای آینه بنویسد تا هر بار همان نسخه دو جا برود.
3. دامنه‌ها را جدا کنید — در این دوره `cafe-sahar.ir` روی Cloudflare است. اگر مخاطب اصلی‌تان داخل ایران است، می‌توانید نقش‌ها را عوض کنید: یک دامنه بین‌المللی (مثلاً `cafe-sahar.com`) روی Cloudflare و Worker، و `cafe-sahar.ir` روی آینه ایرانی. هر دامنه در پنل DNS خودش مدیریت شود؛ قاطی‌کردن هر دو در یک Zone فقط برای کسی است که Geo-DNS را خوب می‌شناسد.
4. درباره Backend تصمیم بگیرید — D1 و Workerهای Cloudflare روی شبکه بین‌المللی می‌مانند. برای فرم رزرو روی آینه، یا از Database همان میزبان ایرانی استفاده کنید یا آینه را فقط‌خواندنی نگه دارید (منو و ساعت کاری، با شماره تماس برای رزرو).
5. از شبکه مخاطب تست کنید — دسترسی هر سرویس از داخل ایران با گذشت زمان تغییر می‌کند. قبل از اعلام، هر دو آدرس را از چند اپراتور موبایل و اینترنت خانگی باز کنید.

[custom-domain/plan-b-iran#3 · callout:warn]
**دو نسخه یعنی دو برابر دقت** هر تغییری باید به هر دو نسخه برسد، وگرنه منو یا ساعت کاری در یکی قدیمی می‌ماند. برای همین انتشار هر دو را در همان خط تولید CI/CD بگذارید و در `AGENTS.md` بنویسید که پروژه یک آینه دارد.

[custom-domain/plan-b-iran#4 · prompt]
(از Agent بخواهید آینه را آماده کند)
کافه سحر روی Cloudflare Workers منتشر شده است. می‌خواهم یک آینه روی Liara برای بازدیدکننده‌های داخل ایران داشته باشم:
۱. بررسی کن Build ما (`npm run build` و پوشه dist) بدون Worker هم کامل کار می‌کند یا نه، و هر بخشی که به Worker یا D1 وابسته است را فهرست کن.
۲. پیشنهاد بده آینه فقط‌خواندنی باشد (منو، ساعت کاری، شماره تماس) و فرم رزرو در آن به تماس تلفنی تبدیل شود.
۳. یک اسکریپت انتشار جدا برای Liara بنویس و آن را به همان GitHub Actions اضافه کن، ولی هیچ Token یا Secretی را در کد نگذار؛ بگو کدام Secret را کجا بسازم.
۴. در AGENTS.md یک بخش «آینه ایران» اضافه کن.
قبل از هر تغییر، برنامه را نشان بده و منتظر تأیید من بمان.

[custom-domain/plan-b-iran#5 · links]
- Liara documentation https://docs.liara.ir/
- Hamravesh https://hamravesh.com/
- IANA: .ir delegation record https://www.iana.org/domains/root/db/ir.html

connects: اینجا همه مفاهیم پرده اول به هم می‌رسند: Registrar و Nameserver از فصل DNS، Worker از فصل Cloudflare، و خط تولید فصل قبل. از این به بعد، هر Push به main مستقیم روی cafe-sahar.ir دیده می‌شود. فصل بعد درباره این است که مردم کافه را در گوگل پیدا کنند (Title و Description، پیش‌نمایش اشتراک، Sitemap و Search Console)، و بعد از آن سراغ امن و سالم نگه‌داشتن سایت زنده می‌رویم.
takeaways:
- قبل از جابه‌جایی DNS از همه رکوردها، به‌خصوص ایمیل، نسخه بگیرید.
- دامنه را به Cloudflare اضافه کنید، Nameserverها را در Registrar عوض کنید و تا فعال‌شدن Zone صبر کنید.
- Custom Domain روی Worker، رکورد DNS و گواهی HTTPS را خودکار می‌سازد.
- برای www یک Redirect Rule بسازید؛ اگر سرور جدا دارید از Full (strict) استفاده کنید.
- برای مخاطبان داخل ایران، یک آینه روی میزبان ایرانی با دامنه جدا، نقشه B شماست.
