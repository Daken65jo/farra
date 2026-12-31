# فرّة (Farra) — لعبة المسابقات الجماعية العربية

لعبة مسابقات جماعية عربية مجانية بالكامل للجلسات العائلية والأصدقاء، تعمل مباشرة في المتصفح دون الحاجة لخادم أو تسجيل حساب، وتدعم العمل دون إنترنت كتطبيق ويب تقدمي (PWA).

**الرابط المباشر:** [https://daken65jo.github.io/farra/](https://daken65jo.github.io/farra/)

---

## أبرز المميزات

- **61 فئة عائلية (1,845 سؤالًا مُراجَعًا — 30 سؤالًا لكل فئة، و45 سؤالًا لكلاسيكيات سبيستون)** موزعة على عشر مجموعات: إسلاميات وتراث، والأردن، ودول وخرائط وتاريخ، وأنمي وكرتون، وألعاب فيديو (شاملة «غلاف الألعاب» و«مقاطع ألعاب» و«طقم ألعاب» و«أوفرواتش»)، وكرة قدم ورياضة، وعلوم وتقنية وسيارات، ومعلومات عامة وجلسات عائلية، وحروف، وولا كلمة (QR) — ببطاقات فنية مخصّصة لكل فئة، وخالية تمامًا من الموسيقى والأغاني.
- **لوحة تتسع مع عدد الفرق**. لفريقين 6 فئات و36 سؤالًا، ولثلاثة فرق 9 فئات و54 سؤالًا، ولأربعة فرق 12 فئة و72 سؤالًا. ينتقل الدور بالتناوب حتى لو سرق فريق آخر النقاط.
- **ختم السرعة**. يمرّر الهوست فرصة الإجابة إلى كل فريق منافس بالترتيب، لمدة 10 أو 15 ثانية لكل فريق، ثم يكشف الإجابة ويمنح النقاط.
- **غرفة الهوست**. أنشئ غرفة من الإعدادات أو اللوحة، وشارك الرابط أو رمز QR. يمكن للاعبين الانضمام أيضًا من `#/join`. يعرض «سين جرس» أول ضغطة تصل إلى الهوست، وتصل كلمة التمثيل إلى هاتف الممثّل وحده مع مؤقّت دقيقة. يظل خيار QR متاحًا.
- تحتاج الغرفة إلى الإنترنت وخدمة PeerJS العامة لتنسيق الاتصال المباشر عبر WebRTC. قد تمنع بعض الشبكات هذا الاتصال. أبقِ صفحة الهوست مفتوحة، فإعادة تحميلها تنهي الغرفة وتبقى الجولة محفوظة محليًا.
- **7 وسائل مساعدة مع 4 قواعد توازن صارمة**: قفل وسائل ما قبل الكشف (دبل النقاط ×2 والحفرة)، منع التكديس (وسيلة واحدة لكل دور)، سقف خصم الحفرة دون النزول عن الصفر مع مخاطرة ‎-25% عند الخطأ، ودرع منع الاستهداف المتكرر في مباريات 3–4 فرق.
- **6 أنماط أسئلة ووسائط متخصّصة**: إجابة مباشرة، 4 خيارات اختيارية (أو الوضع العائلي)، التحدي البصري (تغبيش / تكبير / بيكسلة / ظل أسود / غلاف كامل دون عنوان)، مقاطع اللعب المحمية بقناع منع الحرق، حوارات صوتية ناطقة بدون موسيقى، سلم التلميحات (`100% ← 67% ← 33%`)، تحدي الأقرب للرقم، و«ولا كلمة» عبر رمز QR خاص (`/reveal`) يعمل دون إنترنت، إلى جانب فئات «حروف» مع ميدالية الحرف العربي.
- **التحدي البصري الحر اللانهائي (`/live`)**: أعلام الدول (FlagCDN)، عواصم العالم، ظلال الحيوانات، شخصيات الأنمي المباشرة من AniList GraphQL (مع 10 فلاتر لأشهر المسلسلات)، وظلال البوكيمون الشفافة من PokéAPI.
- **سجل منع التكرار + مزامنة الأجهزة**: ترميز مضغوط (1 بت لكل سؤال) مع حفظ تلقائي للجولة النشطة ونقل السجل بين الجوال والتلفاز عبر رمز `FARRA1:`.
- **مؤثرات صوتية غير موسيقية 100%**: مولّدة فوريًا عبر Web Audio API (ضوضاء بيضاء وفلاتر فقط، دون أي نغمات أو آلات موسيقية).
- **تصميم RTL متجاوب بالكامل**: وضع عمودي مريح للجوال، لوحة متجاوبة للأجهزة اللوحية والحواسيب، ووضع التلفاز (Fullscreen + هوامش أمان + اختصارات لوحة المفاتيح)، مع تبديل بين الوضع الليلي والنهاري.

---

## English Overview

**Farra (فرّة)** is a free, zero-backend, family-safe Arabic party trivia web game built with React 19, TypeScript, Vite, Tailwind CSS v4, Zod, and Vitest, hosted statically on GitHub Pages.

- **Live Demo:** https://daken65jo.github.io/farra/
- **Architecture:** Pure state-machine engine (`src/engine/`), 61 Zod-validated JSON content packs (1,845 questions across 10 groups including a dedicated Jordan group, flag colors, anime/gaming outfits, Overwatch, title-free Steam game covers, verified YouTube gameplay clips, spoken-dialogue cartoon questions, Arabic Letters, and offline QR Charades) with 61 custom WebP category artworks, resilient `localStorage` + `IndexedDB` storage with Base64 bitset anti-repetition, procedural non-musical Web Audio SFX, browser-native visual effects (Blur, Zoom, Canvas Pixelation, Transparent Silhouette, Clear Cover), live public API trivia (AniList GraphQL, FlagCDN, PokéAPI), and offline-ready PWA service worker.

## Local Development

Requires **Node.js 22.18+**:

```bash
npm install
npm run dev              # Start local Vite dev server (/farra/)
npm run validate:packs   # Validate all 61 JSON packs & category artworks against Zod schema
npm run test             # Run Vitest unit test suite
npm run build            # Type-check and build production bundle to dist/
npm run preview          # Preview production build locally
```

## License

Released under the [MIT License](https://opensource.org/licenses/MIT).
