# 18. be-found — پیدا شدن: گوگل، کارت اشتراک و آمار (act 4, 13 min)
tagline: تا کسی پیدایتان نکند، سایت زنده هم دیده نمی‌شود
mascotLine: کافه سحر حالا روی دامنه خودش است. بیایید کاری کنیم گوگل پیدایش کند و لینکش در تلگرام یک کارت قشنگ نشان بدهد.
mission.outcome: سایت شما عنوان و توضیح درست، کارت اشتراک، Sitemap و آمار بازدید دارد و در Google Search Console ثبت شده است.
mission.cafe: کافه سحر در گوگل پیدا می‌شود و لینکش در تلگرام و واتس‌اپ یک کارت زیبا نشان می‌دهد.
warmup: وقتی یک Custom Domain را به Worker وصل می‌کنید، رکورد DNS و گواهی HTTPS را چه کسی می‌سازد؟
    خودتان، دستی در پنل Registrar ⟶ در Registrar فقط Nameserverها را عوض کردید؛ بقیه با Cloudflare است.
  ✓ Cloudflare، به‌صورت خودکار ⟶ درست است. برای همین بعد از وصل کردن، قفل HTTPS خودکار ظاهر می‌شود.
    مرورگر، در اولین بازدید ⟶ مرورگر فقط گواهی را بررسی می‌کند؛ آن را نمی‌سازد.
  explain: با Custom Domain، Cloudflare هم رکورد DNS را می‌سازد و هم گواهی را صادر و تمدید می‌کند.

## §why-be-found — چرا پیدا شدن مهم است

[be-found/why-be-found#0 · p]
سایت کافه سحر زنده است، اما هنوز فقط کسی آن را می‌بیند که آدرسش را دارد. بیشتر مشتری‌های تازه از دو راه می‌آیند: **جست‌وجو** (گوگل، بینگ و حالا دستیارهای هوش مصنوعی) و **لینکی که کسی برایشان فرستاده** (تلگرام، واتس‌اپ، اینستاگرام). این فصل هر دو را درست می‌کند.

[be-found/why-be-found#1 · callout:why]
موتورهای جست‌وجو و اپ‌های پیام‌رسان صفحه را مثل آدم نمی‌بینند؛ چند برچسب مشخص در HTML را می‌خوانند. اگر آن برچسب‌ها نباشند یا همه صفحه‌ها یکی باشند، کافه شما در جست‌وجو گم می‌شود و لینکش یک مستطیل خالی نشان می‌دهد.

[be-found/why-be-found#2 · terms]
- SEO: بهینه‌سازی برای موتور جست‌وجو: کارهایی که کمک می‌کند سایت شما در نتایج گوگل و بینگ دیده شود.
- <title>: عنوان صفحه؛ در تب مرورگر و به‌شکل لینک آبی در نتایج جست‌وجو نمایش داده می‌شود.
- meta description: یک خلاصه کوتاه از صفحه که گوگل ممکن است زیر عنوان نشان دهد.
- Open Graph: برچسب‌های `og:` که به تلگرام، واتس‌اپ و دیگران می‌گویند کارت اشتراک چه عنوان، توضیح و تصویری داشته باشد.
- sitemap.xml: فهرست همه صفحه‌های سایت برای موتورهای جست‌وجو.
- robots.txt: فایلی که می‌گوید ربات‌های جست‌وجو کدام بخش‌ها را بخزند یا نخزند.
- Core Web Vitals: سه سنجه سرعت و تجربه کاربر از گوگل: LCP، INP و CLS.

## §titles-and-cards — عنوان، توضیح و کارت اشتراک

[be-found/titles-and-cards#0 · p]
هر صفحه باید یک `<title>` و یک `meta description` **مخصوص خودش** داشته باشد. صفحه منو یک عنوان، صفحه رزرو یک عنوان دیگر. عنوان را کوتاه و روشن بنویسید، مثلاً «منوی کافه سحر · قهوه و کیک خانگی»، و توضیح را در یک یا دو جمله که مشتری را به کلیک دعوت کند.

[be-found/titles-and-cards#1 · p]
برای کارت اشتراک، برچسب‌های **Open Graph** را اضافه کنید: `og:title`، `og:description`، `og:image` و `og:url`. تصویر کارت معمولاً ۱۲۰۰ در ۶۳۰ پیکسل است. برای X (توییتر) هم `twitter:card` با مقدار `summary_large_image` را بگذارید.

[be-found/titles-and-cards#2 · code]
```html
<title>منوی کافه سحر · قهوه و کیک خانگی</title>
<meta name="description" content="منوی روز کافه سحر با قهوه دمی، کیک خانگی و صبحانه. هر روز ۸ صبح تا ۱۱ شب." />
<meta property="og:title" content="منوی کافه سحر" />
<meta property="og:description" content="قهوه دمی، کیک خانگی و صبحانه؛ هر روز ۸ تا ۲۳." />
<meta property="og:image" content="https://cafe-sahar.ir/og/menu.png" />
<meta property="og:url" content="https://cafe-sahar.ir/menu" />
<meta name="twitter:card" content="summary_large_image" />
```
برچسب‌های یک صفحه منو؛ هر صفحه مقدارهای خودش را دارد.

[be-found/titles-and-cards#3 · callout:fix]
**چرا این دوره به آدرس‌های واقعی کوچ کرد** نسخه اول همین سایت آدرس‌هایی مثل `/#/c/cloudflare` داشت. هر چیزی بعد از `#` اصلاً به سرور فرستاده نمی‌شود؛ پس سرور نمی‌تواند برای هر فصل عنوان و کارت جدا بفرستد و گوگل همه فصل‌ها را یک صفحه می‌بیند. برای همین به آدرس‌های واقعی مثل `/c/cloudflare` رفتیم و Worker برای هر فصل برچسب‌های خودش را در HTML می‌گذارد. ربات تلگرام هم JavaScript اجرا نمی‌کند؛ برچسب‌ها باید از همان اول در HTML باشند.

## §sitemap-console — Sitemap، robots.txt و Search Console

[be-found/sitemap-console#0 · steps]
1. sitemap.xml بسازید — فهرست همه صفحه‌های عمومی با آدرس کامل؛ با هر صفحه تازه به‌روز شود.
2. robots.txt را بررسی کنید — مطمئن شوید صفحه‌های اصلی بسته نیستند و آدرس Sitemap در آن آمده است.
3. ثبت در Google Search Console — یک Domain property بسازید؛ گوگل یک رکورد TXT می‌دهد که در DNS کافه روی Cloudflare اضافه می‌کنید.
4. Sitemap را معرفی کنید — در Search Console آدرس `sitemap.xml` را ثبت کنید و گزارش «صفحه‌ها» را ببینید.
5. بینگ را هم فراموش نکنید — Bing Webmaster Tools می‌تواند سایت را مستقیم از Search Console وارد کند.

[be-found/sitemap-console#1 · path]
CODEX:
[be-found/sitemap-console#1.codex0 · p]
از Codex بخواهید برای هر صفحه عنوان، توضیح و برچسب‌های Open Graph بگذارد، تصویر کارت بسازد، `sitemap.xml` و `robots.txt` را تولید کند و یک تست بنویسد که نبودن این برچسب‌ها را بگیرد. اگر سایت تک‌صفحه‌ای (SPA) است، از او بخواهید برچسب‌ها را در Worker به HTML هر آدرس اضافه کند، نه فقط با JavaScript.
LOVABLE:
[be-found/sitemap-console#1.lovable0 · p]
در Lovable، از **More → Analytics** به زبانه **SEO & AI** بروید و بررسی را اجرا کنید. این بررسی Sitemap، `robots.txt`، برچسب‌ها، داده ساخت‌یافته و آمادگی برای جست‌وجوی هوش مصنوعی را می‌سنجد و بیشتر ایرادها را با یک کلیک درست می‌کند (اعتبار مصرف می‌شود). Lovable برای هر پروژه `robots.txt` می‌سازد، اما Sitemap را نه همیشه، و برچسب‌های اولیه کلی‌اند. فقط اپ‌های **منتشرشده عمومی** در جست‌وجو می‌آیند؛ برای حضور واقعی، دامنه اختصاصی وصل کنید. Search Console را هم از همان زبانه وصل کنید.

[be-found/sitemap-console#2 · prompt]
(یک دور SEO برای کافه سحر)
برای سایت کافه سحر (https://cafe-sahar.ir) یک دور SEO انجام بده:
۱. برای هر صفحه یک <title> و meta description مخصوص، به فارسی.
۲. برچسب‌های Open Graph و twitter:card برای هر صفحه، با تصویر کارت ۱۲۰۰×۶۳۰.
۳. فایل‌های sitemap.xml و robots.txt.
۴. lang="fa" و dir="rtl" روی <html>.
۵. یک تست که اگر صفحه‌ای عنوان یا og:image نداشت، خطا بدهد.
برچسب‌ها باید در خود HTML باشند، نه فقط با JavaScript اضافه شوند. اول برنامه‌ات را بگو و منتظر تأیید من بمان.

## §measure-and-speed — آمار بازدید و سرعت

[be-found/measure-and-speed#0 · p]
**Cloudflare Web Analytics** آمار بازدید را بدون کوکی و بدون دنبال کردن کاربران نشان می‌دهد: چند نفر آمدند، از کجا، و کدام صفحه‌ها را دیدند. برای سایتی که روی Cloudflare است، فعال کردنش چند کلیک است.

[be-found/measure-and-speed#1 · p]
سرعت هم بخشی از پیدا شدن است. گوگل سه سنجه **Core Web Vitals** را می‌سنجد: **LCP** (بزرگ‌ترین بخش صفحه چقدر زود دیده می‌شود)، **INP** (صفحه چقدر سریع به کلیک جواب می‌دهد) و **CLS** (چقدر چیزها هنگام بارگذاری جابه‌جا می‌شوند). عکس‌های بزرگ کافه را فشرده کنید و از Agent بخواهید گزارش Lighthouse بگیرد.

[be-found/measure-and-speed#2 · quiz]
لینک کافه سحر در تلگرام فقط یک مستطیل خالی نشان می‌دهد. محتمل‌ترین علت چیست؟
    سرعت سایت برای تلگرام خیلی کند است ⟶ کندی ممکن است پیش‌نمایش را دیر کند، اما معمولاً علت کارت خالی نیست.
    فایل robots.txt کل سایت را بسته است ⟶ ممکن است، اما کمتر رایج است؛ اول برچسب‌ها را بررسی کنید.
  ✓ برچسب‌های og: در HTML صفحه نیستند ⟶ درست است. اگر برچسب‌ها فقط با JavaScript اضافه شوند هم همین اتفاق می‌افتد.
    دامنه هنوز گواهی HTTPS نگرفته است ⟶ با Custom Domain، Cloudflare گواهی را خودکار صادر می‌کند؛ این علت کارت خالی نیست.
  explain: تلگرام کارت را از برچسب‌های Open Graph در HTML می‌سازد؛ JavaScript هم اجرا نمی‌کند.

## §persian-seo — نکته‌های SEO فارسی

[be-found/persian-seo#0 · list]
- روی تگ `<html>` حتماً `lang="fa"` و `dir="rtl"` بگذارید تا موتورها و صفحه‌خوان‌ها زبان را درست بفهمند.
- آدرس صفحه‌ها (Slug) را لاتین و کوتاه نگه دارید، مثل `/menu`. آدرس فارسی هنگام کپی در خیلی از اپ‌ها به رشته‌ای طولانی از `%D9...` تبدیل می‌شود.
- اگر سایت دوزبانه است، برای هر زبان آدرس جدا بگذارید و با برچسب‌های `hreflang` به هم معرفی‌شان کنید.
- متن واقعی فارسی بنویسید، نه متن داخل عکس؛ موتورها متن داخل عکس را نمی‌خوانند. برای هر عکس `alt` فارسی بگذارید.
- از «ی» و «ک» فارسی و نیم‌فاصله درست استفاده کنید تا جست‌وجوهای مردم با متن شما جور شود.

[be-found/persian-seo#1 · callout:tip]
**صبور باشید** دیده شدن در گوگل چند روز تا چند هفته طول می‌کشد. بعد از ثبت در Search Console، گزارش‌ها را هفته‌ای یک بار نگاه کنید و صفحه‌های مفید تازه اضافه کنید؛ مثلاً معرفی هر نوشیدنی کافه.

[be-found/persian-seo#2 · links]
- Google: SEO starter guide https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google: sitemaps https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- Google: robots.txt https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google Search Console https://search.google.com/search-console/about
- Bing Webmaster Tools https://www.bing.com/webmasters/about
- The Open Graph protocol https://ogp.me/
- Cloudflare Web Analytics https://developers.cloudflare.com/web-analytics/
- web.dev: Core Web Vitals https://web.dev/articles/vitals
- Lovable: SEO and AI search https://docs.lovable.dev/features/seo

connects: در فصل قبل کافه روی دامنه خودش رفت؛ اینجا کاری کردید که دیده شود. فصل بعد درباره امنیت و نگهداری است تا این سایت دیده‌شده، سالم هم بماند.
takeaways:
- هر صفحه، عنوان و توضیح مخصوص خودش.
- کارت اشتراک از برچسب‌های og: در HTML ساخته می‌شود، نه با JavaScript.
- Sitemap بسازید و سایت را در Search Console و Bing ثبت کنید.
- آمار بدون کوکی با Cloudflare Web Analytics، و سرعت را با Core Web Vitals بسنجید.
- آدرس‌های واقعی، نه #؛ Slug لاتین و کوتاه.
