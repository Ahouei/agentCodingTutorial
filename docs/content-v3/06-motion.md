# Motion graphics

## 1. Where the course stands

| Kind | Today | Gap |
|---|---|---|
| Interactive labs | 23, one or two per chapter | Chapter 18 has none |
| Bit | Alive everywhere: idle life, reactions, tap lines, naps, milestones | None in this plan |
| Home | `HeroStory`, the whole course as one looping vignette | None |
| Trailer | 20 seconds, four renders | None |
| Concept animation inside chapters | None | One short opener per chapter (§2) |

Scope note: this review read the course text. It did not audit the animation quality of the 23 existing labs. Run the
`improve-animations` audit on `src/components/widgets/` as a separate task if that is wanted.

## 2. Chapter openers

One clip per chapter, 30 to 45 seconds, that plays the chapter's `story` block and ends on the question the chapter answers.
It is the story made visible, not a summary of the lesson. The lab remains the place where the concept is handled.

### Production standard (decision D-4: Remotion)

- Built in `video/` with the existing Remotion setup and the frame-driven `Bit` (`video/src/Bit.tsx`). One composition per
  chapter in `video/src/chapters/<slug>.tsx`, registered in `Root.tsx` as `Ch<NN>Fa` and `Ch<NN>En`.
- 1080 × 1080, 30 fps. Square reads well inside a chapter column on a phone and on a desktop.
- The sticker style of the site: same palette tokens (copy the Candy light values into `video/src/theme.ts`), same fonts
  (Vazirmatn, Nunito, already in `video/public/fonts`), thick outlines, flat fills, no gradients, no photographs.
- Motion rules as in `AGENTS.md`: transform and opacity; ease-out `cubic-bezier(0.23, 1, 0.32, 1)` to enter and leave,
  `cubic-bezier(0.77, 0, 0.175, 1)` for movement on screen; nothing scales from zero; one thing moves at a time.
- Characters: Bit as he is. Sahar and the others are never drawn as faces: hands, an apron, a phone, a silhouette behind
  the counter. This keeps the style and avoids designing new characters.
- Text on screen: at most seven words per card, from the `story` block. Persian and English versions differ only in text
  and direction.
- Sound: the narrator's line from the narration cues (`05-audio.md` §4) once recorded; until then, synthesized effects only,
  made by `video/scripts/make_sfx.py`. A clip must make sense with the sound off.
- Captions: a WebVTT file per language, generated from the same cues.
- Output: `public/media/ch/<slug>-<lang>.mp4` (H.264, under 1.5 MB), a poster `…-<lang>.jpg` taken from the last beat, and
  `public/media/ch/manifest.json` listing what exists.
- On the page: `Chapter.clip` (`03-schema.md` §8). No autoplay. The poster alone is a complete image for anyone who never
  presses play, including under reduced motion.

If the owner chooses in-page animation instead, build each storyboard as a component like `HeroStory.tsx`: same beats, same
text, paused off-screen, finished state under reduced motion, no video files.

### Storyboards

Each row is one clip: three to five beats. Beat text is the Persian that appears on screen.

| # | Chapter | Beats |
|---|---|---|
| 1 | welcome | A phone rings on the counter, three rings, each drawn as a wobble · Two hands hold two booking slips for one table · The shutter comes down; a calendar page shows «شب یلدا» · Bit pops up from behind the counter: «با هم می‌سازیمش.» |
| 2 | how-the-web-works | The café cut open like a doll's house: hall, kitchen, storeroom · A waiter's tray travels hall → kitchen → hall; the tray is labelled «Request», then «Response» · Labels flip to «Frontend», «Backend», «Database» · «سایت هم همین است.» |
| 3 | domains-dns | A shop sign «کتاب‌فروشی مهسا» · An unopened envelope «تمدید» slides under the door · The sign is unscrewed and a stranger's sign goes up · Cut to Sahar's laptop: «cafe-sahar.ir را از کجا خریده بودم؟» |
| 4 | github | Four files drop onto a desktop: «منو», «منو-جدید», «منو-نهایی», «منو-نهایی-واقعاً» · A latte price differs in each · The four collapse into one file with a neat timeline of dots under it · «هر تغییر، یک نقطه. هر نقطه، قابل برگشت.» |
| 5 | cloudflare | A small city map unfolds · Pins drop one by one: address board, guard, workshop, three storerooms · The café's sign lights up in the workshop · «همه در یک شهر.» |
| 6 | generative-vs-agentic | Left: a chat bubble hands over a sheet of code and stops · The sheet sits on a laptop; nobody else can see it · Right: Bit takes the same request, and four ticks appear: «ساخت · تست · ذخیره · انتشار» · «جواب دادن. انجام دادن.» |
| 7 | meet-the-agents | Two doors · Door one opens on a workbench and a key: «کلید کارگاه را بدهید» · Door two opens on a table and a live preview: «همین‌جا بنشینید» · Both stay open: «دو راه. یکی را خوب یاد بگیرید.» |
| 8 | compare-platforms | Six shop signs light up around a round table · Each sign sends a question mark to the centre · The question marks settle onto a radar chart that draws itself · «برای هر کار، یک مسیر.» |
| 9 | accounts-and-tools | A key ring with one key opening five doors · A crack runs through all five · The ring is replaced by five keys in a small vault with a second lock · «اول قفل‌ها.» |
| 10 | connect-agent | Sahar's hand holds two keys: door, safe · Only the door key goes to Bit · Bit opens the door; a browser bar types an address ending `workers.dev`; the page says «کافه سحر» · A phone sends the link to «مامان» |
| 11 | project-brief | A speech bubble: «یک سایت قشنگ بساز» · A purple, glossy, generic page builds itself; a button says «همین حالا سفارش دهید» · A big question mark over the café's brick wall · A one-page sheet «Brief» slides in |
| 12 | prompts-and-skills | A message: «صفحه تماس را درست کن.» · On a page, font, colours and map all change, one after another; only the phone number was wrong · Rewind · The same message grows four labelled parts: «زمینه · هدف · محدودیت · تمام‌شدن» |
| 13 | design-first | A clean corporate mockup · Camera pulls back to the café's brick wall and yellow lamps; the two do not match · An eraser clears the mockup in one stroke: «پنج دقیقه» · A brick being pulled from a built wall: «یک روز» |
| 14 | vibe-coding-loop | A clock: twenty minutes to opening · A ring of five stations lights up in turn: «بخواه · بساز · ببین · بازبینی · ذخیره» · A card «پیشنهاد امروز» appears on the menu · The clock stops with time to spare |
| 15 | testing-debugging | A laptop screen: a green tick · A phone screen: a spinner that never ends · The two side by side: «روی دستگاه من کار می‌کند» · A red test turns green |
| 16 | cicd-deploy | A price tag: «لاته ۹٬۰۰۰» with a missing zero, live · A customer's phone held up · A lever marked «Rollback» is pulled; the tag flips back · A checkpoint gate appears on a conveyor: «تست، بعد انتشار» |
| 17 | custom-domain | A van labelled `workers.dev` parked outside · A new sign `cafe-sahar.ir` is hoisted · Envelopes marked «info@» keep arriving through the letterbox the whole time · A padlock clicks shut on the sign |
| 18 | be-found | A chat window; a link is posted · A grey rectangle appears under it; three «؟» reactions · Rewind: the same link, now with a card: photo, «کافه سحر», one line · Hearts replace the question marks |
| 19 | security-maintenance | A phone on a bedside table, 3:00, buzzing · A list scrolls: «asdf, asdf, asdf…», a counter races to 400 · A small gate drops in front of the form; the counter stops · Morning: forty real names |
| 20 | hero | Lamps, pomegranates, forty chairs filling one by one, each with a small tick from the site · The café phone on the counter, silent · Bit waves from the espresso machine · «قهرمان شدید.» |

Pilots: chapters 1, 3 and 14. They cover an emotional scene, an explained concept and a process. Ship the other seventeen
only after the owner has approved the pilots.

## 3. New lab: `share-card` (chapter 18)

The one chapter without a lab is the one whose idea is easiest to feel by doing.

- **Goal chip:** «کارت اشتراک کافه سحر را از خاکستری به کامل برسانید» / "Take Café Sahar's share card from grey to complete".
- **Layout:** on the inline-start side, three fields (title, description, image: a choice of three stock drawings of the
  café in the sticker style) and a switch «برچسب‌ها در خود HTML هستند» / "The tags are in the HTML itself". On the other
  side, a mock chat bubble with the link and the card as a messaging app would draw it.
- **Behaviour:** with everything empty, the card is the grey rectangle from the story. Each field fills its part of the
  card as it is typed. With the switch off, the card stays grey whatever is typed, and a line explains that messaging apps
  do not run JavaScript. A hint appears if the title is over about 60 characters or the description over about 160 (verify
  the commonly recommended lengths on Google's documentation before fixing the numbers).
- **Done when:** title, description and image are set and the switch is on. Calls `useLab().complete()`.
- **Standard:** the existing `Frame` (goal chip, footer with Reset at the start and the action at the end, done stamp), live
  region for the card's state, all controls at least 44 px, every string in both languages, feedback translated at render
  time, no storage beyond lab completion.
- **Motion:** the card's parts fade and rise 8 px as they fill (200 ms, ease-out); the grey state does not animate.
- **Registration:** `WidgetId` in `types.ts`, `WIDGETS` in the validator, `widgets/index.tsx`, CSS in `set4.css`.
