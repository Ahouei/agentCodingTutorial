# کلیپ‌های آغاز فصل: قواعد مشترک، خط تولید و پرامپت ساخت

بیست کلیپ، هر فصل یکی. کلیپ ۰۱ ساخته و تأیید شده و الگوی بقیه است.

| فایل | چه دارد |
|---|---|
| `README.md` (همین) | قواعد مشترک همه‌ی کلیپ‌ها، خط تولید، و پرامپت نهایی برای Opus |
| `clip-01-fa.md` | سناریوی فریم‌به‌فریم کلیپ ۰۱ و هر چه در ساختش یاد گرفتیم (بخش‌های ۷ تا ۹ را حتماً بخوان) |
| `scenarios-02-10.md` | سناریوی کلیپ‌های ۲ تا ۱۰ |
| `scenarios-11-20.md` | سناریوی کلیپ‌های ۱۱ تا ۲۰ |
| `video/src/clips/Clip01.tsx` | کد مرجع؛ هر چه لازم است از اینجا بیرون کشیده می‌شود |

## ۱. قالب هر کلیپ

| بخش | طول | محتوا |
|---|---|---|
| اینترو | ۷۵ فریم | بیت سرهم می‌شود و می‌پرد، «از صفر تا قهرمان»، برچسب «فصل N · عنوان». بدون گویندگی. |
| بدنه | از روی صدا | همیشه چهار حرکت: مشکل ← چرا راه معمول جواب نمی‌دهد ← راه این فصل ← نتیجه. |
| اوترو | ۲۲۵ فریم | برچسب «تو این فصل»، دو ردیف که با گویندگی تیک می‌خورند، دکمه‌ی «شروع فصل»، بیت. |

- ۱۰۸۰ × ۱۰۸۰، ۳۰ فریم در ثانیه. طول بدنه = طول فایل گویندگی + ۳۰ فریم مکث پایانی.
- زبان: فقط فارسی در این دور. نسخه‌ی انگلیسی بعداً.

## ۲. لحن و متن گویندگی

- محاوره‌ای، با «تو». جدی در محتوا، بامزه در لحن. بدون شخصیت داستانی، بدون اسم آدم.
- پروژه‌ی نمونه همیشه «کافه سحر» است، فقط به‌عنوان اسم پروژه.
- متن‌های ستون «گویندگی» در سناریوها **همان چیزی است که به موتور صدا داده می‌شود**: کسره‌ی اضافه و حرکت کلمه‌های دوپهلو گذاشته شده، و اصطلاح‌های لاتین با حروف فارسی نوشته شده‌اند (اِیجِنت، گیت‌هاب، کلودفلِر، کُدِکس، لاوِبِل، دی‌اِن‌اِس). این متن را عوض نکن.
- برچسب‌های داخل کروشه (`[playful]`، `[warmly]`، `[happy]`، `[curious]`، `[insistent]`، `[short pause]`) راهنمای لحن برای مدل `eleven_v4` هستند. `[tired]` و `[sighs]` ممنوع (مالک نپسندید). هیجان ملایم: `[happy]` به‌جای `[excited]`، مگر جایی که خود سناریو `[excited]` نوشته.
- روی تصویر، اصطلاح‌ها با حروف لاتین می‌آیند (`AI Agent`، `GitHub`، `DNS`).

## ۳. صدا

**گویندگی**

- صدا: «Ehsan Farsi»، شناسه `zxHtlacBWDgUek6tCdgl`، مدل `eleven_v4`، در حساب ElevenLabs مالک.
- هر خط سناریو (L1، L2، …) یک پاراگراف جدا در متن است (با یک خط خالی بینشان) تا بین خط‌ها مکث بیفتد.
- خروجی اصلی را بدون تبدیل دوباره نگه دار و فقط یک بار پردازش کن، به WAV:

```bash
ffmpeg -i raw.mp3 -af "highpass=f=75,equalizer=f=220:t=q:w=1.1:g=-2,equalizer=f=3200:t=q:w=0.9:g=3.5,equalizer=f=6000:t=q:w=1.2:g=1.5,acompressor=threshold=-22dB:ratio=3.2:attack=6:release=110:makeup=3,loudnorm=I=-15:TP=-1.5:LRA=6" -ar 48000 -ac 1 -c:a pcm_s16le video/public/vo/clipNN-fa.wav
```

- حذف نویز و تقویت فرکانس‌های خیلی بالا ممنوع است (صدا را «هوادار» می‌کند).
- هر مکث بین دو خط که از ۰٫۶ ثانیه بلندتر شد را تا ۰٫۴۵ ثانیه کوتاه کن (مالک مکث بلند نمی‌خواهد).

**زمان‌بندی**

مرز خط‌ها را از خود فایل دربیاور، نه از حدس:

```bash
ffmpeg -i video/public/vo/clipNN-fa.wav -af silencedetect=noise=-35dB:d=0.28 -f null - 2>&1 | grep silence_
```

تعداد مکث‌ها باید با تعداد خط‌ها جور باشد. اگر یک خط داخل خودش مکث دارد (ویرگول، سه‌نقطه)، با ترتیب و طول خط‌ها تطبیقش بده. نتیجه را در `video/src/clips/timing/clipNN.json` بنویس: برای هر خط، فریم شروع و پایان. همه‌ی «روی L3» های سناریو از این فایل خوانده می‌شود.

**موسیقی**

- `video/public/music/theme.mp3` (نسخه‌ی کامل) و `theme-bed.mp3` (نسخه‌ی زیر صدا). هر دو آماده‌اند؛ موسیقی تازه نساز.
- اینترو: نسخه‌ی کامل با بلندی ۰٫۵. زیر گویندگی: فقط نسخه‌ی bed با بلندی ۰٫۰۷، و از لحظه‌ی «راه این فصل» (در سناریو با ★ علامت خورده) ۰٫۱۱. بعد از آخرین کلمه‌ی اوترو: نسخه‌ی کامل ۰٫۴۵ و محو در ۲۰ فریم آخر.

**افکت‌ها** (`video/public/fx/`؛ افکت تازه نساز مگر سناریو صریح بخواهد)

| نام | برای |
|---|---|
| `pop` | نشستن یا ظاهر شدن یک شیء کوچک |
| `whoosh` | ورود کارت، گوشی، پنجره، تغییر صحنه |
| `notify` | اعلان |
| `buzz` | لرزش گوشی |
| `paper` | افتادن برگه یا کارت کاغذی |
| `error` | چیزی غلط است |
| `click` | زدن دکمه، ظاهر شدن یک قلم از فهرست |
| `scratch` | خط خوردن |
| `typing` | تایپ (طولش را با `dur` ببُر) |
| `check` | تیک خوردن |
| `lock` | بسته شدن قفل |
| `success` | نتیجه‌ی خوب پایانی |

بلندی افکت‌ها بین ۰٫۲۵ و ۰٫۵؛ همیشه زیر صدا. بلندی کل خروجی حدود ‎−۱۵ LUFS.

## ۴. تصویر

- سبک، رنگ‌ها، قلم‌ها و قواعد حرکت: دقیقاً بخش ۲ از `clip-01-fa.md`.
- بدون آدم و چهره. فقط اشیا، صفحه‌ها، کارت‌ها، نمودارها، و بیت.
- **صحنه** (جای اصلی تصویر): از y = ۱۲۰ تا y = ۸۶۰. **نوار متن**: همیشه در y = ۹۵۰. هیچ چیز دیگری زیر y = ۸۸۰ نمی‌آید، جز بیت در گوشه‌ی پایین-چپ.
- جاهای استاندارد (مرکز شکل): وسط ‎(۵۴۰، ۴۸۰)‎ · راست ‎(۷۸۰، ۴۸۰)‎ · چپ ‎(۳۰۰، ۴۸۰)‎ · برچسب بالا ‎(۵۴۰، ۲۰۰)‎ · سه‌تایی افقی: ‎x = ۸۰۰، ۵۴۰، ۲۸۰‎.
- چون فارسی است، ترتیب «اول، دوم، سوم» از راست به چپ است.
- هر صحنه با محو شدن یا کنار رفتن صحنه‌ی قبل شروع می‌شود (۱۲ تا ۱۶ فریم). دو صحنه هیچ‌وقت روی هم نمی‌مانند.
- **بیت**: از صحنه‌ای که سناریو می‌گوید، گوشه‌ی پایین-چپ ‎(۱۳۰، ۸۱۰)‎ با اندازه‌ی ۱۵۰، ساکت. در لحظه‌ی ★ یا نتیجه‌ی پایانی یک بار `cheer` با پرش.
- **نوار متن**: متن ستون «نوار متن» سناریو. حداکثر ۵ کلمه؛ اگر بلندتر شد قلم ۴۶.

**جعبه‌ابزار مشترک** (باید از `Clip01.tsx` بیرون کشیده شود؛ نام‌ها در سناریوها با همین اسم می‌آیند)

| نام | چیست |
|---|---|
| `Card` | کارت استیکری با یک نشانه بالا، یک عنوان، و یک برچسب رنگی پایین (مثل دو کارت صحنه‌ی ۶ کلیپ ۰۱) |
| `Strike` | خط مورب مرجانی روی یک کارت |
| `Phone` | گوشی با صفحه‌ای که محتوا می‌گیرد |
| `Notif` | اعلان داخل گوشی |
| `Browser` | پنجره‌ی مرورگر با نوار نشانی (تایپ می‌شود) و قفل |
| `ChatWindow` | پنجره‌ی «AI Agent» با حباب درخواست (تایپ می‌شود) |
| `StepRow` | یک ردیف با دایره‌ی تیک‌خور و عنوان، و جای یک دکمه در سمت چپ |
| `Pill` | برچسب کوچک رنگی با متن |
| `BigLine` | متن خیلی بزرگ وسط قاب، با زیرخط مرجانی زیر یک کلمه |
| `Badge` | دایره‌ی کوچک رنگی با عدد یا علامت |
| `Pointer` | دایره‌ی تیره‌ای که روی دکمه‌ها می‌رود و «کلیک» می‌کند |
| `Part` | سه بخش سایت کافه: منو، ساعت کاری، رزرو میز |
| `Caption` | نوار متن |
| `Sfx` | یک افکت در یک فریم |
| `Intro` / `Outro` | قاب مشترک |

هر شکل تازه‌ای که سناریو می‌خواهد (نقشه‌ی شهر، نمودار راداری، حلقه‌ی پنج‌ایستگاهی، …) با همین سبک و فقط با SVG و `div` ساخته می‌شود.

## ۵. چک‌لیست هر کلیپ

1. از وسط هر خط گویندگی یک عکس بگیر و با ستون «تصویر» مقایسه کن.
2. هیچ متنی بیرون قاب نیست؛ هیچ دو چیزی روی هم نیفتاده.
3. فارسی راست‌به‌چپ و چسبیده؛ لاتین چپ‌به‌راست.
4. بی‌صدا هم فهمیده می‌شود (فقط با نوار متن و تصویر).
5. طول، حجم (زیر ۳ مگابایت) و بلندی خروجی گزارش شود.
6. هر جا ساخت با سناریو فرق کرد، زیر سناریوی همان کلیپ یک بخش «فرق‌ها» اضافه کن، با دلیل.

## ۶. خروجی

- کد: `video/src/clips/ClipNN.tsx`، ثبت در `video/src/Root.tsx` با شناسه‌ی `ClipNNFa`.
- ویدیو: `public/media/ch/<slug>-fa.mp4` و پوستر `public/media/ch/<slug>-fa.jpg` (از ۱ ثانیه مانده به آخر بدنه).

```bash
cd video && npx remotion render src/index.ts ClipNNFa out/ClipNNFa.mp4 --browser-executable=/opt/pw-browsers/chromium --crf=23 --audio-bitrate=320k
ffmpeg -i video/out/ClipNNFa.mp4 -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart public/media/ch/<slug>-fa.mp4
```

| # | slug | برچسب اینترو |
|---|---|---|
| ۲ | `how-the-web-works` | وب چطور کار می‌کنه؟ |
| ۳ | `domains-dns` | دامنه و DNS |
| ۴ | `github` | GitHub |
| ۵ | `cloudflare` | Cloudflare |
| ۶ | `generative-vs-agentic` | چت یا Agent؟ |
| ۷ | `meet-the-agents` | Codex و Lovable |
| ۸ | `compare-platforms` | کدوم ابزار؟ |
| ۹ | `accounts-and-tools` | حساب‌ها و ابزارها |
| ۱۰ | `connect-agent` | وصل کردن Agent |
| ۱۱ | `project-brief` | تعریف پروژه |
| ۱۲ | `prompts-and-skills` | Prompt و Skill |
| ۱۳ | `design-first` | اول طراحی |
| ۱۴ | `vibe-coding-loop` | حلقه‌ی ساخت |
| ۱۵ | `testing-debugging` | تست و رفع اشکال |
| ۱۶ | `cicd-deploy` | انتشار خودکار |
| ۱۷ | `custom-domain` | دامنه‌ی خودت |
| ۱۸ | `be-found` | پیدا شدن |
| ۱۹ | `security-maintenance` | امنیت و نگهداری |
| ۲۰ | `hero` | قهرمان شدی! |

---

## ۷. پرامپت نهایی برای Opus

پرامپت انگلیسی است تا مسیر فایل‌ها و دستورها هنگام کپی کردن به هم نریزند و دستورهایی که Opus به ایجنت‌های فرعی می‌دهد دقیق‌تر باشند. سناریوها فارسی می‌مانند، چون متن گویندگی فارسی است.

پیشنهاد: هماهنگ‌کننده روی Opus 5.5 با effort بالا (High). این متن را همان‌طور که هست بده:

```text
In the agentCodingTutorial repository, build the nineteen chapter-opener clips (clips 02 to 20). Clip 01 is built and approved by the owner and is the model for all of them.

Read these first, completely, in this order:
1. docs/content-v3/clips/README.md  (shared rules, audio, picture, checklist, outputs)
2. docs/content-v3/clips/clip-01-fa.md  (sections 7, 8 and 9 in particular)
3. video/src/clips/Clip01.tsx  (reference code)
4. docs/content-v3/clips/scenarios-02-10.md and scenarios-11-20.md

These documents are in Persian on purpose: the narration is Persian and its exact spelling, diacritics and bracketed tone tags are what the voice engine must receive. Do not translate, "correct" or normalize any narration text.

Do this with several agents working in parallel (multi-agent: use subagents or a workflow). Do not build the clips one after another in a single agent; that takes far too long. Split the work like this:

Phase 0 (you alone, before anything else):
- Extract the shared kit from Clip01.tsx into video/src/clips/kit/ (the list is in README section 4): theme, motion helpers, Box and sticker, Caption, Sfx, Card, Strike, Phone, Notif, Browser, ChatWindow, StepRow, Pill, BigLine, Badge, Pointer, Part, Intro, Outro, and the music volume functions. Intro and Outro must take the chapter number, the chapter label and the two outro lines as inputs.
- Rewrite Clip01.tsx to use the kit and prove its output did not change: render stills at ten different frames before and after and compare them.
- Write three scripts: one that turns a raw voice file into the final WAV (the chain in README section 3), one that extracts line timings into timing/clipNN.json, and one that renders a clip and produces the web version and the poster.
- Commit this phase. Do not start any other agent until it is done.

Phase 1 (you): voice
- With the ElevenLabs connection and the voice "Ehsan Farsi" (id zxHtlacBWDgUek6tCdgl, model eleven_v4), make two files per clip: the body narration (all L lines, one paragraph per line) and the outro sentence. Take the text exactly from the scenario, with the same diacritics and tags.
- If you have no access to ElevenLabs, stop here and tell me. Do not substitute another voice and do not continue without voice.
- Keep only the first take of each generation. Convert each file to the final WAV and build its timing file.
- Report the credits spent at the end.

Phase 2 (parallel): build
- Spread the nineteen clips across agents: one clip per agent, at most four agents at a time (rendering is heavy).
- Give each agent exactly this: its clip number, the scenario file and the heading of its own section, the README path, the kit path, its timing file and its voice files, and the checklist in README section 5.
- Each agent creates or changes only: video/src/clips/ClipNN.tsx, its own output files in public/media/ch/, and a "differences" section under its own scenario. It does not touch the kit, Root.tsx or any other clip's file. If something is missing from the kit, it builds it inside its own file and says so in its report.
- Before handing back, each agent really runs the checklist and includes the still frames in its report.

Phase 3 (you): wrap-up
- Register every clip in Root.tsx.
- Look at each clip's stills yourself. Send any clip that fails the checklist back to an agent with a precise list of defects.
- Check consistency across clips: caption font size, Bit's position, loudness (about -15 LUFS), intro and outro length.
- Move anything several agents built separately and identically into the kit.
- Give me a final table: each clip, its length, file size, loudness, and its differences from the scenario.
- Ship the work in several small pull requests (the kit, the voice files, then the clips in batches of five), not one giant one.

Constraints:
- Do not change the narration text, the visual style, the music or the sound effects. Do not generate new music or new effects.
- Persian only. Do not wire the clips into the site's pages yet.
- I will listen to the audio myself afterwards. Wherever you are not sure the picture lands on the right word, say which line of which clip in your report.
- Never declare anything correct from memory; only what you have seen in a still or measured.
- Write your reports to me in Persian.
```
