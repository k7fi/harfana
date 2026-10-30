# حرفنة (Harfana)

> **حرف واحد يقلب اللعبة**
> لعبة كلمات جماعية عربية تفاعلية تعتمد على الذكاء اللغوي، سرعة البديهة، والمحاكمة الاجتماعية المرحة.

---

## الحالة الراهنة للمشروع (Current Status)

المشروع حالياً في نهاية **المرحلة 1: تأسيس المستودع والتوثيق وتجهيز التسليم لـ OpenAI Codex (Phase 1 — Repository Foundation & Handoff)**.
- **الكود البرمجي:** لم يبدأ بناء التطبيق أو تثبيت الحزم البرمجية بعد.
- **وثيقة التصميم:** تم استيراد الجزء المتوفر من المواصفات حرفياً في [`docs/GAME_DESIGN_SPEC.md`](docs/GAME_DESIGN_SPEC.md)، مع توثيق صريح بأن الأقسام (1 إلى 11 جزئياً) غير موجودة في الملف الأصلي المزود.
- **الحزمة التقنية المقترحة (قيد التنفيذ في المرحلة 2):** `React + TypeScript + Vite`، `Tailwind CSS`، `Zustand`، واختبارات `Vitest + Playwright`، مع بقاء خيار المزامنة الجماعية اللحظية (`ADR-004`) ومعمارية النشر (`ADR-006`) كقرارات معمارية مفتوحة.

---

## خريطة التوثيق (Documentation Map)

للمطورين ووكلاء الذكاء الاصطناعي (**OpenAI Codex** و **Google Antigravity**)، يُرجى البدء من الملفات التالية:

- [`AGENTS.md`](AGENTS.md) — نقطة الدخول الموحدة وقواعد العمل الصارمة للوكلاء.
- [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md) — الحالة الراهنة الموثقة، التنبيهات، والمهمة التالية.
- [`docs/HANDOFF.md`](docs/HANDOFF.md) — سجل التسليم والاستلام الكامل لانتقال العمل إلى OpenAI Codex.
- [`docs/GAME_DESIGN_SPEC.md`](docs/GAME_DESIGN_SPEC.md) — وثيقة تصميم اللعبة المتوفرة وتوثيق الأقسام المفقودة (1–11).
- [`docs/BRAND_GUIDELINES.md`](docs/BRAND_GUIDELINES.md) — الهوية البصرية، الألوان المعتمدة، والخطوط العربية (`Alexandria` و `Cairo`).
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — المقترح المعماري، هيكلة الحالة (`RoomState`)، ومحددات الاستضافة والعزل (`harfana.habdxhabd.online` مقابل `habdxhabd.online`).
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — سجل القرارات المعمارية والتقنية (`ADR-001` إلى `ADR-006`).
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — خارطة الطريق المرحلية لبناء المشروع.
- [`docs/TESTING.md`](docs/TESTING.md) — استراتيجية الاختبار والتحقق الآلي.

---

## قواعد العزل ومحددات الاستضافة (Isolation & Hosting Constraints)

1. هذا المشروع معزول بالكامل داخل المسار `C:\Users\hemob\OneDrive\Desktop\projects\harfana`.
2. اللعبة القائمة حالياً `habd-x-habd` تعمل على النطاق الإنتاجي `habdxhabd.online` عبر Cloudflare Tunnel (منفذ الخدمة `8080` ومنفذ التطوير `18080`). يجب أن تظل `habd-x-habd` عاملة بدون أي تغيير أو مساس بها.
3. النطاق المستقبلي المقترح للعبة «حرفنة» هو `harfana.habdxhabd.online` كاعتبار معماري مستقبلي، مع بقاء اللعبتين تطبيقين مستقلين تماماً في المنافذ والعمليات وحدود الأمان.
4. يُحظر استخدام المنفذين `8080` و `18080` في تطوير أو اختبار «حرفنة»، ويُحظر تعديل إعدادات Cloudflare أو DNS أو الأنفاق القائمة.
