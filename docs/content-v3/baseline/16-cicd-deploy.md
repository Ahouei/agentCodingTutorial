# 16. cicd-deploy — CI/CD و Deploy: از Push تا سایت زنده (act 4, 21 min)
tagline: کاری کنید که هر بار کد را Push می‌کنید، سایت خودش Build، تست و منتشر شود
mascotLine: دیگر لازم نیست هر بار دستی سایت را بالا بیاوریم. یک خط تولید کوچک می‌سازیم که خودش همه کار را می‌کند!
mission.outcome: بعد از این فصل یک خط تولید خودکار دارید: هر Push ساخته، تست و منتشر می‌شود و اگر نسخه‌ای خراب بود، با یک Rollback برمی‌گردید.
mission.cafe: هر Push به main، کافه سحر را خودکار به‌روز و منتشر می‌کند.
warmup: چرا از Agent می‌خواهیم تست را اول بدون اصلاح اجرا کند؟
    تا کل مجموعه تست‌ها کمی سریع‌تر و سبک‌تر اجرا شود ⟶ سرعت ربطی به این کار ندارد؛ هدف اثبات است، نه سرعت.
    چون تست‌ها اجازه ندارند بار اول پاس شوند ⟶ چنین قانونی وجود ندارد؛ تست فقط باید نشان دهد خطا را می‌گیرد.
  ✓ تا قرمز شدنش را ببینیم و بدانیم چیزی را می‌سنجد ⟶ درست است: قرمز شدن بدون اصلاح ثابت می‌کند تست واقعاً همان مشکل را می‌سنجد.
    تا اگر شکست خورد، Agent دیگر اصلاح را ننویسد ⟶ برعکس: شکست تست یعنی اصلاح لازم است، نه اینکه کنار گذاشته شود.
  explain: تستی که هیچ‌وقت ندیده‌اید قرمز شود، ممکن است اصلاً چیزی را چک نکند. قرمز بعد سبز یعنی شاهد واقعی.

## §what-is-cicd — CI/CD به زبان ساده

[cicd-deploy/what-is-cicd#0 · p]
تصور کنید یک نانوایی دارید. هر بار که دستور پخت (کد) عوض می‌شود، یک نفر نان را می‌پزد، مزه می‌کند و اگر خوب بود، در ویترین می‌گذارد. **CI/CD** همین خط تولید است، فقط خودکار.

[cicd-deploy/what-is-cicd#1 · terms]
- CI (Continuous Integration): یکپارچه‌سازی مداوم: با هر Push، کد به‌صورت خودکار Build و تست می‌شود تا خرابی‌ها همان لحظه پیدا شوند.
- CD (Continuous Delivery / Deployment): تحویل یا استقرار مداوم: کدی که تست‌ها را پاس کرده، آماده انتشار است (Delivery) یا خودکار منتشر می‌شود (Deployment).
- Build: تبدیل کد منبع به فایل‌های نهایی که مرورگر می‌فهمد؛ مثلاً پوشه `dist` در پروژه‌های Vite.
- Production / Preview: Production نسخه‌ای است که کاربران واقعی می‌بینند. Preview یک نسخه آزمایشی جداست با آدرس خودش، برای دیدن تغییرها قبل از انتشار.
- Rollback: برگرداندن سایت به نسخه سالم قبلی، وقتی نسخه جدید مشکل دارد.

[cicd-deploy/what-is-cicd#2 · callout:why]
**چرا ارزشش را دارد؟** بدون CI/CD، انتشار یعنی چند قدم دستی که هر بار ممکن است یکی‌اش فراموش شود. با CI/CD، مسیر همیشه یکسان است: Push، Build، تست، انتشار. هم خطای انسانی کم می‌شود، هم Agent می‌تواند با خیال راحت تغییرهای کوچک و پشت‌سرهم بدهد.

[cicd-deploy/what-is-cicd#3 · widget:pipeline]


## §workers-builds — راه اول: Workers Builds (ساده‌ترین مسیر)

[cicd-deploy/workers-builds#0 · p]
Cloudflare یک CI/CD داخلی به اسم **Workers Builds** دارد. Repository گیت‌هاب را یک بار به Worker وصل می‌کنید و از آن به بعد، هر Push به Branch اصلی (Production branch، معمولاً `main`) به‌طور خودکار Build و Deploy می‌شود.

[cicd-deploy/workers-builds#1 · steps]
1. Worker را به Repository وصل کنید — در داشبورد Cloudflare به بخش Workers & Pages بروید، پروژه را از Repository گیت‌هاب Import کنید یا برای یک Worker موجود، در تنظیمات بخش Builds اتصال را برقرار کنید. Cloudflare برای دسترسی، یک GitHub App نصب می‌کند.
2. دستور Build و Deploy را چک کنید — برای پروژه Vite معمولاً Build command برابر `npm run build` و Deploy command برابر `npx wrangler deploy` است. Agent می‌تواند این‌ها را برایتان تنظیم و توضیح دهد.
3. Preview برای Branchها را روشن کنید — با فعال‌کردن Preview builds، هر Push به Branchی غیر از Production یک آدرس پیش‌نمایش جدا می‌گیرد و برای Pull Requestها در گیت‌هاب کامنت وضعیت و لینک گذاشته می‌شود.
4. Merge = انتشار — وقتی پیش‌نمایش را دیدید و راضی بودید، Pull Request را در `main` ادغام (Merge) کنید. همین، نسخه Production را به‌روز می‌کند.

[cicd-deploy/workers-builds#2 · code]
```jsonc
{
  // wrangler.jsonc for a static site or single-page app (React, Vue, Vite...)
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "cafe-sahar",
  "compatibility_date": "2026-11-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  },
  "observability": { "enabled": true }
}
```
پیکربندی کوچک Worker برای یک سایت استاتیک یا SPA: فایل‌های پوشه `dist` منتشر می‌شوند و مسیرهای ناشناخته به صفحه اصلی برمی‌گردند.

[cicd-deploy/workers-builds#3 · callout:tip]
**اول Preview، بعد Production** عادت کنید Agent روی یک Branch جدید کار کند و Pull Request باز کند. لینک Preview را روی گوشی باز کنید، تست‌ها را ببینید و فقط بعد Merge کنید. این ساده‌ترین بیمه برای سایت شماست.

## §publish-paths — دو مسیر انتشار: Codex یا Lovable

[cicd-deploy/publish-paths#0 · p]
خط تولید بالا مسیر Codex است: کد در GitHub، انتشار با Cloudflare. اگر کافه سحر را با Lovable ساخته‌اید، مسیر کمی فرق دارد. هر دو را ببینید، چون در عمل خیلی‌ها ترکیبشان می‌کنند.

[cicd-deploy/publish-paths#1 · path]
CODEX:
[cicd-deploy/publish-paths#1.codex0 · steps]
1. Codex روی Branch کار می‌کند — Codex تغییر را در Repository `cafe-sahar` روی یک Branch جدا می‌سازد و Pull Request باز می‌کند.
2. Preview خودکار — Workers Builds برای همان Branch یک آدرس Preview می‌سازد و لینکش را در Pull Request می‌گذارد.
3. Merge یعنی انتشار — بعد از بررسی Preview و تست‌ها، Merge در `main` نسخه Production کافه را به‌روز می‌کند.
LOVABLE:
[cicd-deploy/publish-paths#1.lovable0 · p]
**در مسیر Lovable:** دکمه **Publish** پروژه را روی آدرسی مثل `cafe-sahar.lovable.app` منتشر می‌کند. در پنجره انتشار، بررسی‌های امنیتی خودکار اجرا می‌شوند و اگر Backend داخلی فعال باشد و یافته Critical حل‌نشده‌ای مانده باشد، Lovable قبل از انتشار یک پنجره بازبینی نشان می‌دهد. یادتان باشد میزبانی و Backend داخلی Lovable هم از اعتبار (Credit) حساب شما مصرف می‌کنند.
[cicd-deploy/publish-paths#1.lovable1 · callout:tip]
**مسیر ترکیبی: Lovable بسازد، Cloudflare منتشر کند** Lovable پروژه را دوطرفه با GitHub همگام می‌کند. همان Repository را می‌توانید به Workers Builds وصل کنید تا Cloudflare منتشرش کند. اپ‌های جدید Lovable با TanStack Start ساخته می‌شوند و طبق راهنمای Cloudflare، `wrangler deploy` آن را خودکار تشخیص می‌دهد. متغیرهای Supabase را در Cloudflare تنظیم کنید، آدرس جدید را به فهرست Redirect URLهای ورود اضافه کنید و اول یک انتشار آزمایشی بگیرید. دکمه Publish در Lovable همچنان فقط روی میزبانی خود Lovable منتشر می‌کند.

[cicd-deploy/publish-paths#2 · callout:warn]
**یک خانه اصلی انتخاب کنید** اگر هم `lovable.app` و هم Cloudflare نسخه‌ای از کافه را منتشر کنند، خیلی زود دو سایت متفاوت خواهید داشت. تصمیم بگیرید کدام «سایت اصلی» است و دامنه `cafe-sahar.ir` فقط به همان اشاره کند.

## §github-actions — راه دوم: GitHub Actions با Wrangler

[cicd-deploy/github-actions#0 · p]
اگر می‌خواهید کنترل بیشتری داشته باشید (مثلاً قبل از Deploy حتماً تست‌ها اجرا شوند یا چند مرحله سفارشی داشته باشید)، می‌توانید از **GitHub Actions** استفاده کنید. Cloudflare یک Action رسمی به اسم `cloudflare/wrangler-action` دارد.

[cicd-deploy/github-actions#1 · steps]
1. یک API Token محدود بسازید — در داشبورد Cloudflare یک API Token با الگوی Edit Cloudflare Workers بسازید و آن را فقط به همان Account محدود کنید.
2. Token را در Secrets گیت‌هاب بگذارید — در Repository به Settings بروید و در بخش Secrets and variables برای Actions، دو Secret بسازید: `CLOUDFLARE_API_TOKEN` و `CLOUDFLARE_ACCOUNT_ID`. هیچ‌وقت Token را داخل کد نگذارید.
3. فایل Workflow را اضافه کنید — یک فایل در مسیر `.github/workflows/deploy.yml` بسازید (یا از Agent بخواهید). نمونه پایین روی هر Push به `main`، نصب، تست، Build و Deploy را انجام می‌دهد.

[cicd-deploy/github-actions#2 · code]
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test          # stop here if a test fails
      - run: npm run build
      - name: Deploy to Cloudflare Workers
        uses: cloudflare/wrangler-action@v4
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
```
اگر هر مرحله شکست بخورد، مراحل بعدی اجرا نمی‌شوند؛ یعنی کد خراب هیچ‌وقت به سایت اصلی نمی‌رسد.

[cicd-deploy/github-actions#3 · callout:warn]
**فقط یکی را انتخاب کنید** اگر هم Workers Builds را وصل کنید و هم GitHub Actions را، هر Push دو بار Deploy می‌شود و ممکن است گیج‌کننده شود. برای شروع، Workers Builds کافی است؛ وقتی نیاز به مراحل سفارشی داشتید سراغ Actions بروید.

[cicd-deploy/github-actions#4 · prompt]
(از Agent بخواهید خط تولید را بسازد)
برای این پروژه CI/CD راه بینداز:
- با GitHub Actions، روی هر Pull Request تست‌ها و Build اجرا شوند.
- روی هر Push به main، اگر تست‌ها پاس شدند، با cloudflare/wrangler-action روی Cloudflare Workers منتشر شود.
- از Secretهای CLOUDFLARE_API_TOKEN و CLOUDFLARE_ACCOUNT_ID استفاده کن و هیچ Tokenی داخل کد نگذار.
- به من بگو دقیقاً چه Secretهایی را کجای گیت‌هاب باید بسازم و Token چه دسترسی‌هایی لازم دارد (کمترین دسترسی ممکن).

## §rollback — وقتی نسخه جدید خراب بود: Rollback

[cicd-deploy/rollback#0 · p]
هر Deploy روی Cloudflare Workers یک **Version** جدید می‌سازد و Cloudflare تاریخچه نسخه‌ها را نگه می‌دارد. اگر نسخه جدید مشکل داشت، لازم نیست با عجله کد را درست کنید؛ اول سایت را به نسخه سالم قبلی برگردانید، بعد با آرامش Debug کنید.

[cicd-deploy/rollback#1 · code]
```bash
# See recent deployments
npx wrangler deployments list

# Roll back to the version before the current one
npx wrangler rollback

# Or roll back to a specific version ID
npx wrangler rollback <VERSION_ID>
```
همین کار را از داشبورد هم می‌توانید انجام دهید: صفحه Worker، تب Deployments.

[cicd-deploy/rollback#2 · callout:fix]
**Rollback داده‌ها را برنمی‌گرداند** Rollback فقط **کد** را برمی‌گرداند. منابع متصل مثل Database در D1 یا فایل‌های R2 تغییر نمی‌کنند. اگر نسخه خراب داده‌ای را عوض کرده، باید جداگانه بازیابی‌اش کنید (در فصل امنیت و نگهداری، با Time Travel در D1 آشنا می‌شوید).

[cicd-deploy/rollback#3 · quiz]
در Workers Builds، یک Push به Branch `new-menu` (که Production branch نیست) معمولاً چه نتیجه‌ای دارد؟
    سایت اصلی کافه فوراً برای همه بازدیدکننده‌ها به‌روز می‌شود. ⟶ فقط Push یا Merge به Production branch (معمولاً main) سایت اصلی را عوض می‌کند.
    تا وقتی Branch را در main ادغام نکنید هیچ اتفاقی نمی‌افتد. ⟶ اگر Preview builds خاموش باشد درست است؛ با Preview روشن، همان Push یک پیش‌نمایش می‌سازد.
  ✓ با Preview روشن، آدرس جدایی ساخته می‌شود و سایت اصلی می‌ماند. ⟶ درست است: یک آدرس Preview جدا، بدون دست‌زدن به سایت زنده کافه.
    بقیه Branchها حذف می‌شوند تا فقط `new-menu` در Repository بماند. ⟶ Workers Builds هیچ Branchی را حذف نمی‌کند؛ فقط Build و Deploy می‌کند.
  explain: Push به Production branch سایت اصلی را به‌روز می‌کند. Push به بقیه Branchها، وقتی Preview builds فعال است، فقط یک پیش‌نمایش جدا می‌سازد تا قبل از Merge بررسی کنید.

[cicd-deploy/rollback#4 · links]
- Cloudflare Workers Builds https://developers.cloudflare.com/workers/ci-cd/builds/
- Workers Builds: Build branches and previews https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/
- Deploy Workers with GitHub Actions https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/
- Workers: Rollbacks https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/
- Workers: Static assets https://developers.cloudflare.com/workers/static-assets/
- GitHub Actions: Using secrets https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions
- Lovable: Publish your app https://docs.lovable.dev/features/publish
- Lovable: Deploy and host outside Lovable https://docs.lovable.dev/tips-tricks/external-deployment-hosting
- Cloudflare Workers: TanStack Start https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/

connects: این فصل GitHub (فصل Version Control)، Cloudflare Workers و تست‌های فصل قبل را به یک خط تولید خودکار وصل می‌کند، چه کد از Codex بیاید چه از Lovable. حالا کافه سحر روی یک آدرس `workers.dev` (یا `lovable.app`) زنده است؛ در فصل بعد آن را روی `cafe-sahar.ir` می‌برید.
takeaways:
- CI یعنی هر Push خودکار Build و تست شود؛ CD یعنی کد سالم خودکار منتشر شود.
- Workers Builds ساده‌ترین شروع است: Push به main یعنی انتشار، Branchهای دیگر یعنی Preview.
- برای کنترل بیشتر، GitHub Actions با cloudflare/wrangler-action و Tokenی که در Secrets نگه داشته شده.
- اگر نسخه جدید خراب بود، اول Rollback، بعد Debug. Rollback داده را برنمی‌گرداند.
