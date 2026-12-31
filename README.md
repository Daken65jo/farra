# فرّة (Farra) — لعبة المسابقات الجماعية العربية

لعبة مسابقات جماعية عربية مجانية بالكامل للجلسات العائلية والأصدقاء، تعمل مباشرة في المتصفح دون الحاجة لخادم أو تسجيل حساب، وتدعم العمل دون إنترنت كتطبيق ويب تقدمي (PWA).

**الرابط المباشر:** [https://daken65jo.github.io/farra/](https://daken65jo.github.io/farra/)

---

## أبرز المميزات

- **52 فئة عائلية (1,560 سؤالًا مُراجَعًا — 30 سؤالًا لكل فئة)** موزعة على تسع مجموعات: إسلاميات وتراث، ودول وخرائط وتاريخ، وأنمي وكرتون، وألعاب فيديو، وكرة قدم ورياضة، وعلوم وتقنية وسيارات، ومعلومات عامة وجلسات عائلية، وحروف، وولا كلمة (QR) — خالية تمامًا من الموسيقى والأغاني.
- **لوحة 6×6 متوازنة** لـ 2 إلى 4 فرق (14,400 نقطة أساسية)، مع تناوب إجباري للأدوار، مؤقت ذكي بمرحلتين (رئيسي + سرقة)، كسر تعادل تلقائي، وتعديل يدوي فوري للنقاط مع زر تراجع كامل.
- **7 وسائل مساعدة مع 4 قواعد توازن صارمة**: قفل وسائل ما قبل الكشف (دبل النقاط ×2 والحفرة)، منع التكديس (وسيلة واحدة لكل دور)، سقف خصم الحفرة دون النزول عن الصفر مع مخاطرة ‎-25% عند الخطأ، ودرع منع الاستهداف المتكرر في مباريات 3–4 فرق.
- **6 أنماط أسئلة**: إجابة مباشرة، 4 خيارات اختيارية (أو الوضع العائلي)، التحدي البصري (تغبيش / تكبير / بيكسلة / ظل أسود)، سلم التلميحات (`100% ← 67% ← 33%`)، تحدي الأقرب للرقم، و«ولا كلمة» عبر رمز QR خاص (`/reveal`) يعمل دون إنترنت، إلى جانب فئات «حروف» مع ميدالية الحرف العربي.
- **التحدي البصري الحر اللانهائي (`/live`)**: أعلام الدول (FlagCDN)، عواصم العالم، ظلال الحيوانات، شخصيات الأنمي المباشرة من AniList GraphQL (مع 10 فلاتر لأشهر المسلسلات)، وظلال البوكيمون الشفافة من PokéAPI.
- **سجل منع التكرار + مزامنة الأجهزة**: ترميز مضغوط (1 بت لكل سؤال) مع حفظ تلقائي للجولة النشطة ونقل السجل بين الجوال والتلفاز عبر رمز `FARRA1:`.
- **مؤثرات صوتية غير موسيقية 100%**: مولّدة فوريًا عبر Web Audio API (ضوضاء بيضاء وفلاتر فقط، دون أي نغمات أو آلات موسيقية).
- **تصميم RTL متجاوب بالكامل**: وضع عمودي مريح للجوال، وضع 6×6 للأجهزة اللوحية والحواسيب، ووضع التلفاز (Fullscreen + هوامش أمان + اختصارات لوحة المفاتيح)، مع تبديل بين الوضع الليلي والنهاري.

---

## English Overview

**Farra (فرّة)** is a free, zero-backend, family-safe Arabic party trivia web game built with React 19, TypeScript, Vite, Tailwind CSS v4, Zod, and Vitest, hosted statically on GitHub Pages.

- **Live Demo:** https://daken65jo.github.io/farra/
- **Architecture:** Pure state-machine engine (`src/engine/`), 52 Zod-validated JSON content packs (1,560 questions — 30 per pack across 9 groups including Arabic Letters and offline QR Charades), resilient `localStorage` + `IndexedDB` storage with Base64 bitset anti-repetition, procedural non-musical Web Audio SFX, browser-native visual effects (Blur, Zoom, Canvas Pixelation, Transparent Silhouette), live public API trivia (AniList GraphQL, FlagCDN, PokéAPI), and offline-ready PWA service worker.

## Local Development

Requires **Node.js 22.18+**:

```bash
npm install
npm run dev              # Start local Vite dev server (/farra/)
npm run validate:packs   # Validate all 52 JSON packs against Zod schema
npm run test             # Run Vitest unit test suite
npm run build            # Type-check and build production bundle to dist/
npm run preview          # Preview production build locally
```

## License

Released under the [MIT License](https://opensource.org/licenses/MIT).
