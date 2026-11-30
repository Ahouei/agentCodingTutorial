# 3. domains-dns — Domain، DNS و Nameserver (act 1, 17 min)
tagline: اسم سایت شما چطور به سرور درست می‌رسد
mascotLine: DNS مثل دفترچه تلفن اینترنت است. بیایید ببینیم چه کسی این دفترچه را نگه می‌دارد!
mission.outcome: بعد از این فصل می‌دانید وقتی کسی `cafe-sahar.ir` را تایپ می‌کند، دقیقاً چه کسی و چطور جواب می‌دهد.
mission.cafe: کافه سحر آدرس اینترنتی‌اش را می‌گیرد: `cafe-sahar.ir`.
voice: /audio/voice1.mp3 236–390s
warmup: از فصل قبل: کدام بخش سایت در مرورگر کاربر اجرا می‌شود؟
    Database ⟶ Database روی سرور یا یک سرویس داده است و داده‌ها را نگه می‌دارد.
    Backend ⟶ Backend روی سرور اجرا می‌شود و رازها را همان‌جا نگه می‌دارد.
  ✓ Frontend ⟶ درست است: HTML، CSS و JavaScript در مرورگر اجرا می‌شوند.
  explain: HTML، CSS و JavaScript در مرورگر اجرا می‌شوند؛ Backend و Database روی سرور می‌مانند.

## §what-is-a-domain — Domain چیست؟

[domains-dns/what-is-a-domain#0 · p]
کامپیوترها همدیگر را با **IP Address** پیدا می‌کنند؛ عددهایی مثل `203.0.113.10` که به خاطر سپردنشان سخت است. **Domain** یک اسم قابل‌خواندن است، مثل `cafe-sahar.ir`، که به‌جای آن عدد استفاده می‌کنیم. تقریباً هر وب‌سایت جدی به یک Domain نیاز دارد.

[domains-dns/what-is-a-domain#1 · p]
یک Domain از راست به چپ خوانده می‌شود: بخش آخر (`.com`، `.ir`، `.dev`) **TLD** یا دامنه سطح بالاست. بخش قبلی (`cafe-sahar`) اسمی است که شما ثبت می‌کنید. هر چیزی که جلوتر بیاید، مثل `blog.cafe-sahar.ir` یا `menu.cafe-sahar.ir`، یک **Subdomain** است که خودتان بدون خرید جداگانه می‌سازید.

[domains-dns/what-is-a-domain#2 · callout:tip]
**شما Domain را «اجاره» می‌کنید** ثبت Domain معمولاً سالانه است و باید تمدید شود. **تمدید خودکار** را روشن کنید و ایمیل حساب را همیشه فعال نگه دارید؛ از دست دادن دامنه به خاطر یک تمدید فراموش‌شده خیلی رایج است.

[domains-dns/what-is-a-domain#3 · terms]
- IP Address: آدرس عددی یک دستگاه در اینترنت (IPv4 یا IPv6).
- TLD: بخش آخر دامنه، مثل `.com` یا `.ir`.
- Subdomain: زیربخشی از دامنه شما، مثل `blog.cafe-sahar.ir`.
- Nameserver: سروری که به سؤال‌های DNS درباره یک دامنه، جواب رسمی (Authoritative) می‌دهد.

## §who-is-who — Registry، Registrar و DNS Provider: چه کسی چه کاره است؟

[domains-dns/who-is-who#0 · p]
سه بازیگر مختلف در داستان Domain هستند و قاطی کردن‌شان منبع بیشتر سردرگمی‌هاست:

[domains-dns/who-is-who#1 · compare]
بازیگر | کارش چیست | شما با آن چه کار دارید
Registry | مدیر یک TLD است (مثلاً `.com`) و فهرست رسمی دامنه‌های آن را نگه می‌دارد، از جمله اینکه Nameserverهای هر دامنه کدام‌اند. | مستقیم با آن کار ندارید.
Registrar | فروشنده‌ای که Domain را از طرف شما نزد Registry ثبت می‌کند. | Domain را از آن می‌خرید، تمدید می‌کنید و Nameserverها را آنجا تعیین می‌کنید.
DNS Provider (Authoritative Nameserver) | به سؤال‌های DNS درباره دامنه و همه Subdomainهایش جواب می‌دهد. | رکوردهای DNS (مثل A و CNAME) را آنجا می‌سازید و ویرایش می‌کنید.

[domains-dns/who-is-who#2 · callout:fix]
**دقیق‌تر بگوییم** Nameserver خودش را به دنیا «اعلام» نمی‌کند. روند این است: شما در پنل **Registrar** می‌نویسید Nameserverهای دامنه‌تان کدام‌اند؛ Registrar این را به **Registry** می‌دهد؛ Registry آن را در Nameserverهای TLD منتشر می‌کند (به این **NS Delegation** می‌گویند). از آن به بعد هر کس دامنه شما را جست‌وجو کند، به Nameserverهایی که تعیین کرده‌اید فرستاده می‌شود و آن‌ها برای دامنه و همه Subdomainها جواب می‌دهند. Registrar و DNS Provider می‌توانند یک شرکت باشند یا دو شرکت جدا.

## §how-lookup-works — یک جست‌وجوی DNS قدم به قدم

[domains-dns/how-lookup-works#0 · p]
وقتی `www.cafe-sahar.ir` را باز می‌کنید، دستگاه شما سؤال را به یک **Resolver** می‌دهد (معمولاً مال اینترنت‌دهنده یا سرویسی مثل `1.1.1.1`). Resolver اگر جواب را از قبل در حافظه (Cache) نداشته باشد، این مسیر را می‌رود:

[domains-dns/how-lookup-works#1 · steps]
1. Root — از سرورهای ریشه می‌پرسد: «`.ir` را چه کسی می‌داند؟»
2. TLD — از Nameserverهای `.ir` می‌پرسد: «Nameserverهای `cafe-sahar.ir` کدام‌اند؟»
3. Authoritative — از Nameserver رسمی دامنه (مثلاً Cloudflare) می‌پرسد: «IP آدرس `www.cafe-sahar.ir` چیست؟» و جواب نهایی را می‌گیرد.
4. Cache — جواب را برای مدتی که **TTL** تعیین کرده نگه می‌دارد تا دفعه بعد سریع‌تر جواب دهد.

[domains-dns/how-lookup-works#2 · widget:dns-lookup]


[domains-dns/how-lookup-works#3 · callout:why]
**چرا تغییرات DNS «فوری» نیستند؟** چون Resolverها در سراسر دنیا جواب‌ها را تا پایان TTL نگه می‌دارند. برای همین بعد از تغییر یک رکورد یا Nameserver، بعضی‌ها نسخه جدید را زودتر می‌بینند و بعضی دیرتر. به این **Propagation** می‌گویند. تغییر رکوردها معمولاً سریع دیده می‌شود، ولی تغییر Nameserver ممکن است تا چند ساعت (و گاهی بیشتر) طول بکشد. صبور باشید و قبل از تغییرهای مهم، TTL را پایین بیاورید.

## §dns-records — رکوردهای DNS که باید بشناسید

[domains-dns/dns-records#0 · p]
در پنل DNS Provider، هر خط یک **رکورد** است: یک اسم، یک نوع، یک مقدار و یک TTL. این‌ها مهم‌ترین نوع‌ها هستند:

[domains-dns/dns-records#1 · compare]
نوع | چه می‌گوید | مثال
A | این اسم به این IPv4 اشاره می‌کند. | `cafe-sahar.ir → 203.0.113.10`
AAAA | همان A، ولی برای IPv6. | `cafe-sahar.ir → 2001:db8::10`
CNAME | این اسم، نام مستعار یک اسم دیگر است. | `www → cafe-sahar.ir`
MX | ایمیل‌های این دامنه را به کدام سرور ایمیل بفرستید. | `cafe-sahar.ir → mail.provider.com`
TXT | متن آزاد؛ برای تأیید مالکیت دامنه و تنظیمات امنیتی ایمیل (SPF، DKIM، DMARC). | `v=spf1 include:... ~all`
NS | کدام Nameserverها مسئول این دامنه هستند. | `cafe-sahar.ir → ada.ns.cloudflare.com`

[domains-dns/dns-records#2 · callout:warn]
**رکوردهای ایمیل را خراب نکنید** اگر روی دامنه‌تان ایمیل دارید، وقتی Nameserver را عوض می‌کنید یا به Agent اجازه ویرایش DNS می‌دهید، مطمئن شوید رکوردهای MX و TXT قبلی دقیقاً منتقل شده‌اند. از Agent بخواهید قبل از هر تغییر DNS، فهرست تغییرات را نشان دهد و منتظر تأیید شما بماند.

[domains-dns/dns-records#3 · terms]
- TTL: مدتی (به ثانیه) که Resolverها می‌توانند یک جواب DNS را در حافظه نگه دارند.
- Propagation: زمانی که طول می‌کشد تا تغییر DNS همه‌جا دیده شود.
- Resolver: سرویسی که از طرف دستگاه شما، جواب DNS را پیدا می‌کند.

## §why-cloudflare-dns — چرا Nameserverها را به Cloudflare می‌سپاریم؟

[domains-dns/why-cloudflare-dns#0 · p]
وقتی Nameserverهای دامنه را روی Cloudflare می‌گذارید (به این **Full Setup** می‌گویند)، Cloudflare به DNS Provider رسمی شما تبدیل می‌شود. از آن به بعد فقط یک دفترچه آدرس نیست: می‌تواند ترافیک سایت را از شبکه خودش عبور دهد (**Proxy**، همان ابر نارنجی)، گواهی **SSL/TLS** را خودکار فراهم کند، جلوی حمله‌ها را بگیرد و دامنه یا Subdomainها را مستقیم به **Workers** شما وصل کند.

[domains-dns/why-cloudflare-dns#1 · callout:tip]
**تغییر Nameserver را بعداً با هم انجام می‌دهیم** لازم نیست الان چیزی را عوض کنید. در فصل «دامنه اختصاصی» قدم به قدم دامنه را به Cloudflare اضافه می‌کنیم، Nameserverها را در Registrar عوض می‌کنیم و سایت را به آن وصل می‌کنیم. فعلاً فقط بدانید هر بخش چه کاره است.

[domains-dns/why-cloudflare-dns#2 · prompt]
(از Agent بخواهید DNS فعلی را بررسی کند)
دامنه کافه من `cafe-sahar.ir` است. با ابزارهایی مثل `dig` یا `nslookup` بررسی کن: Nameserverهای فعلی‌اش کدام‌اند، چه رکوردهای A، AAAA، CNAME، MX و TXT دارد و TTL هر کدام چقدر است. نتیجه را در یک جدول ساده به من نشان بده و توضیح بده هر رکورد احتمالاً برای چه کاری است. هیچ چیزی را تغییر نده.

[domains-dns/why-cloudflare-dns#3 · quiz]
می‌خواهید DNS دامنه `cafe-sahar.ir` را Cloudflare مدیریت کند. Nameserverهای جدید را کجا وارد می‌کنید؟
    در یک رکورد CNAME داخل Cloudflare ⟶ رکوردهای داخل Cloudflare فقط بعد از تغییر Nameserver اعتبار پیدا می‌کنند.
    در تنظیمات Hosting یا Worker سایت ⟶ Hosting کد را اجرا می‌کند؛ Nameserverهای دامنه را تعیین نمی‌کند.
  ✓ در پنل Registrar که دامنه را خریدید ⟶ درست است: Registrar آن را به Registry می‌دهد تا برای TLD منتشر شود.
    با نامه‌نگاری مستقیم با خود Registry ⟶ Registry با Registrarها کار می‌کند، نه مستقیم با صاحب دامنه.
  explain: Nameserverها در Registrar تعیین می‌شوند؛ Registrar آن را به Registry می‌دهد و Registry برای TLD منتشرش می‌کند.

[domains-dns/why-cloudflare-dns#4 · links]
- Cloudflare Learning: What is DNS? https://www.cloudflare.com/learning/dns/what-is-dns/
- Cloudflare Learning: DNS records https://www.cloudflare.com/learning/dns/dns-records/
- Cloudflare DNS: Full setup https://developers.cloudflare.com/dns/zone-setups/full-setup/
- MDN: What is a domain name? https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_domain_name

connects: حالا می‌دانید اسم سایت چطور به سرور می‌رسد. قطعه بعدی پازل، جایی است که کد سایت در آن زندگی می‌کند و تاریخچه‌اش نگه داشته می‌شود: GitHub. بعد از آن به Cloudflare می‌رسیم که هم DNS و هم میزبانی را یک‌جا می‌دهد.
takeaways:
- Domain اسم قابل‌خواندن یک IP است و سالانه تمدید می‌شود.
- از Registrar می‌خرید؛ Registry مدیر TLD است؛ DNS Provider به سؤال‌ها جواب می‌دهد.
- A و AAAA به IP، CNAME به اسم دیگر، MX به ایمیل و TXT به تأیید و امنیت مربوط است.
- تغییرات DNS به خاطر TTL و Cache کم‌کم همه‌جا دیده می‌شوند.
