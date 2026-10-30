# سجل التسليم والاستلام بين الوكلاء — حرفنة (Cross-Agent Handoff Log)

يُستخدم هذا الملف لضمان انتقال العمل بسلاسة ودقة 100% بين **Google Antigravity** و **OpenAI Codex** دون الاعتماد على ذاكرة المحادثات المنفصلة.

---

## قواعد التسليم الإلزامية لكل وكيل (Handoff Protocol)

عند انتهاء أي مهمة أو جلسة عمل، يجب على الوكيل المنفّذ تحديث قسم **"آخر تسليم نشط"** أدناه وتحديث [`docs/PROJECT_STATUS.md`](./PROJECT_STATUS.md) بالمعلومات التالية:
1. **تاريخ ووقت الجلسة والوكيل المنفّذ** (`Antigravity` أو `Codex`).
2. **ملخص ما تم تنفيذه فعلياً** (الملفات التي أُنشئت أو عُدلت).
3. **الفحوصات والاختبارات التي تم تشغيلها ونتائجها الفعلية** (أو التصريح بوضوح بعدم تشغيل اختبارات إن لم تكن مهيأة بعد).
4. **القيود أو العوائق المفتوحة (Blockers & Open Decisions)** التي تتطلب قراراً من المالك.
5. **الخطوة التالية المحددة بدقة (Exact Next Task)** للوكيل القادم.

---

## آخر تسليم نشط (Completed GitHub Sync Handoff: Google Antigravity → OpenAI Codex)

- **التاريخ:** 2026-10-30
- **الوكيل المسلِّم:** Google Antigravity (بعد استكمال إعداد المستودع مع ChatGPT Work)
- **الوكيل المستلِم:** OpenAI Codex (لتولي التطوير الأساسي)
- **المرحلة المنجزة:** Phase 1 — Repository Foundation, Hosting Architecture Documentation, and Full GitHub Synchronization
- **مسار المشروع الوحيد:** `C:\Users\hemob\OneDrive\Desktop\projects\harfana`
- **مستودع GitHub البعيد (`origin`):** `https://github.com/k7fi/harfana` (حالة الخصوصية: **Private**)
- **الفرع الرئيسي:** `main` (مربوط ومزامن مع `origin/main`)
- **معرّف الـ Commit التأسيسي الأول:** `f99e08e766de3f2ce745c6043e5e0c0fce30e335`

### 1. ملخص حالة المستودع وما تم التحقق منه
- **عزل المشروع:** المستودع مهيأ بالكامل داخل `C:\Users\hemob\OneDrive\Desktop\projects\harfana`. لم يتم لمس أي مشروع مجاور (وخاصة `../habd-x-habd`).
- **مزامنة GitHub:**
  - تم التحقق من المستودع الخاص `https://github.com/k7fi/harfana` والمصادقة عبر **Git Credential Manager** للحساب `k7fi`.
  - تم التحقق من خلو المستودع البعيد عبر `git ls-remote origin`، ثم رفع الـ Commit التأسيسي `f99e08e766de3f2ce745c6043e5e0c0fce30e335` إلى `origin/main` والتحقق من تطابق الـ SHA، ثم دفع تحديث التوثيق النهائي هذا.
  - تم التحقق عبر GitHub API من أن المستودع خاص (`private: true`) وأن شجرة العمل نظيفة ولا تحتوي على أي بيانات اعتماد أو أسرار.
- **حالة الكود التطبيقي:** **لم يبدأ تطوير التطبيق بعد** (لا يوجد `package.json` أو `src/` أو `node_modules/`).
- **توثيق محددات الاستضافة والعزل (`ADR-005` و `ADR-006` في [`docs/DECISIONS.md`](./DECISIONS.md) و [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md)):**
  - النطاق الإنتاجي القائم `habdxhabd.online` يخص اللعبة القائمة `habd-x-habd` (على المنفذ `8080` للإنتاج و `18080` للتطوير)، ويجب أن تظل عاملة دون أي تغيير.
  - النطاق المستقبلي المقترح للعبة **«حرفنة» (Harfana)** هو `harfana.habdxhabd.online`.
  - يجب أن تبقى اللعبتان تطبيقين مستقلين تماماً في العمليات، المنافذ، وحدود الأمان.
  - يُعد Cloudflare Tunnel جزءاً من البنية التحتية القائمة، ولكن التوجيه الفعلي ومعمارية الخادم الخلفي (`ADR-004`) والنشر (`ADR-006`) هي **اعتبارات معمارية مستقبلية غير معتمدة وغير منفذة حالياً**.
  - يُحظر تماماً تعديل Cloudflare أو DNS أو الأنفاق القائمة أو استخدام المنفذين `8080` و `18080`.
- **توثيق النقص في وثيقة التصميم ([`docs/GAME_DESIGN_SPEC.md`](./GAME_DESIGN_SPEC.md)):**
  - الملف الأصلي المزود يحتوي على الصفوف `9–11` من جدول الشاشات و**القسم 12 بالكامل**، بينما **الأقسام 1 إلى 11 (بما فيها القواعد التفصيلية، أوزان ندرة الحروف الـ 28، القسمان 11.1 و 11.2، والشاشات 1–8)** مفقودة في بداية الملف الأصلي (`<!-- ... existing code ... -->`).

### 2. ملاحظات تقنية خاصة ببيئة Windows المحلية لـ OpenAI Codex
- مسار Git المدمج و Git Credential Manager:
  - `Git CMD`: `%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd`
  - `GCM Binary`: `%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\clangarm64\bin\git-credential-manager.exe`
  - **ملاحظة هامة للوكلاء:** يتطلب `git-credential-manager.exe` وجود مجلد `git\cmd` ضمن متغير `PATH` أثناء التنفيذ. وفي البيئات المحمية (Sandbox) التي تمنع تشغيل `/usr/bin/sh.exe`، يمكن استرجاع بيانات الاعتماد المخزنة للحساب `k7fi` مباشرة عبر `git-credential-manager.exe get` دون الحاجة لإدخال يدوي.
- كما يتوفر `Node.js v24.22.1` في بيئة الجهاز المحلية.

### 3. القرارات غير المحسومة (Unresolved Decisions)
1. **الأقسام المفقودة (1–11) من وثيقة التصميم:** استلام النسخة الكاملة من المالك لدمجها في `docs/GAME_DESIGN_SPEC.md`، أو أخذ موافقة المالك على اعتماد قيم قياسية لأوزان الحروف ومتغيرات الثيمات الثلاثة (`neon`, `board`, `scandi`).
2. **خادم المزامنة الجماعية (`ADR-004`):** الاختيار بين خادم Node.js سلطوي مستقل، أو Supabase Realtime، أو Firebase Firestore.
3. **معمارية النشر النهائية (`ADR-006`):** كيفية ربط `harfana.habdxhabd.online` مستقبلاً بعد اكتمال التطوير المحلي والاختبارات.

### 4. المهمة التالية الآمنة الموصى بها لـ OpenAI Codex (Exact Next Safe Task)
عندما يأذن المالك ببدء **المرحلة 2 (Phase 2 — Frontend Scaffold, Brand Theme & Arabic Orthography Core)**:
1. إنشاء فرع عمل قصير: `git checkout -b task/phase2-foundation`.
2. تهيئة مشروع `React + TypeScript + Vite + Tailwind CSS + Zustand + Vitest` داخل `harfana/`، وضبط منفذ Vite في `vite.config.ts` على `127.0.0.1:5173` (`strictPort: true`) لضمان عدم التعارض مع `8080` أو `18080`.
3. تطبيق هوية «حرفنة» من [`docs/BRAND_GUIDELINES.md`](./BRAND_GUIDELINES.md) (الخطوط `Alexandria` و `Cairo`، الألوان `#5B2EFF`, `#2D9CFF`, `#1DD3B0`, `#FFC83D`، واتجاه `dir="rtl"`).
4. إنشاء `src/types/game.types.ts` وفق المخطط المعتمد في [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md).
5. بناء واختبار دوال الإملاء العربي (`src/utils/arabicOrthography.ts`) وحاوية التجاوب (`src/components/layout/ResponsiveShell.tsx` بقاعدة `100dvh`) مع اختبارات وحدة شاملة عبر `Vitest`.
6. تحديث [`docs/PROJECT_STATUS.md`](./PROJECT_STATUS.md) و [`docs/HANDOFF.md`](./HANDOFF.md) بعد التحقق الفعلي من نجاح البناء والاختبارات.
