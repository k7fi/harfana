# حالة المشروع — حرفنة (Harfana Project Status)

## تدقيق القبول المستقل والدمج في الفرع الرئيسي (`main`) — 30 أكتوبر 2026

**تم دمج شريحة الواجهة التأسيسية (Milestone 1) في الفرع الرئيسي `main` عبر الطلب [PR #1](https://github.com/k7fi/harfana/pull/1)** (التزام الميزة: `b38589cf1db2756586aa11c975ffae278a1812f8`، والتزام الدمج: `42422b98974e2fcdbdbf436749139d32a7683d47`) بعد اجتياز تدقيق القبول المستقل (**READY TO MERGE للواجهة التأسيسية Milestone 1 فقط**). لم يتم النشر للإنتاج.

- TypeScript: PASS؛ Vitest: **59/59** (أربعة ملفات)؛ production build: PASS.
- متصفح Edge/Chromium: **72/72** مجموعة تحقق على 390×844 و768×1024 و1440×900؛ صفر أخطاء page/console وHTTP فاشل في التشغيل النهائي.
- فحص بصري: **18/18** (ثلاثة ثيمات × طورين × ثلاثة مقاسات)، مع فحص حدود جميع أزرار اللعب ووضوح حروف اليد. فحص ملفات dist: **3/3** على خادم مؤقت 19080 أُغلق بعد الاختبار.
- مراجعة وكيل QA مستقل للقراءة فقط: READY TO MERGE لشريحة الواجهة المحلية المعلنة كمحاكاة.
- الإصلاحات: أوزان 15 حرفًا وفق GDD، منع حرف خارج اليد واستعادة تحديد صالح بعد الرفض، حماية المكافأة واليد أثناء معاينة المحكمة، تطبيق رصيد الصفر واختيار الطور، اختصارات عربية وأرقام تعمل بعد تركيز الأزرار، احتواء اللعب في الشاشة مع لوحة تفاصيل ثانوية، وتوضيح المحاكاة.
- لم تُغيّر سياسات PROVISIONAL ولم تُنفذ المحكمة النهائية. المؤقت الحي وتناوب الدور والانضمام والمزامنة والنتائج غير منفذة؛ القيم المعروضة واللاعبون محاكاة. نجاح الواجهة لا يثبت جاهزية اللعبة الكاملة.
- مصدر القبول: [QA_ACCEPTANCE_M1.md](./QA_ACCEPTANCE_M1.md). أدلة الجلسة: C:/Users/hemob/Documents/Codex/2026-10-30/referenced-chatgpt-conversation-this-is-an-2/outputs.
- كانت شجرة العمل غير نظيفة قبل التدقيق، وملفات التطبيق untracked أصلًا. لا تنسب كامل التغييرات إلى هذه الجلسة؛ قائمة ملفاتها في files-changed.txt.
- لم يُمس مشروع habd-x-habd أو Cloudflare أو 8080/18080. خادم 5173 الموجود سابقًا تُرك كما هو.

إعادة فحص المتصفح من جذر المستودع: tools/node.cmd tools/qa/milestone1-browser.mjs <مجلد-الأدلة>. يتطلب خادم Vite الموجود على 127.0.0.1:5173 ومسار Playwright الموثق. يستخدم المتصفح تفاعلات الواجهة، وتُقرأ وحدة الحالة ذات رابط Vite الفعلي للتأكيد؛ لا تُحقن حالة نجاح.

الخطوة التالية: مراجعة المالك لشريحة Milestone 1 وتجهيز التغييرات للالتزام والدمج؛ ثم حسم السياسات وبدء المرحلة التالية، دون اعتبار المحاكاة لعبًا جماعيًا جاهزًا.

---


**آخر تحديث:** 2026-10-30
**المرحلة الحالية:** المرحلة 2 (Milestone 1) — تأسيس الواجهة الأمامية، نظام التصميم ذو الـ 3 ثيمات، الإملاء العربي الهجين، والشاشات التفاعلية 1–5 (مدمجة في الفرع الرئيسي `main` عبر [PR #1](https://github.com/k7fi/harfana/pull/1) ✅)
**الفرع النشط الحالي:** `main` (مزامن مع `origin/main`)
**مستودع GitHub الخاص:** `https://github.com/k7fi/harfana` (`Private`)
**خادم التطوير والمعاينة المحلي:** `http://127.0.0.1:5173/` (`strictPort: true` — معزول تماماً عن منافذ `habd-x-habd` وهي `8080` و`18080`)

---

## 1. ما تم إنجازه والتحقق منه في المرحلة التأسيسية الأولى (Milestone 1 Completed Work)

1. **استرجاع وتضمين وثيقة التصميم الكاملة v2.0 والنموذج البصري المعتمد داخل المستودع:**
   - تم تحديث [`docs/GAME_DESIGN_SPEC.md`](./GAME_DESIGN_SPEC.md) بنسخة **GDD v2.0 الكاملة** مع ترويسة توضح بدقة التمييز بين القواعد المعتمدة (`APPROVED`) والسياسات المؤقتة (`PROVISIONAL`).
   - تم حفظ النموذج البصري التفاعلي المعتمد في [`docs/prototypes/harfana_design_exploration.html`](./prototypes/harfana_design_exploration.html) و[`docs/prototypes/harfana_inline_preview.html`](./prototypes/harfana_inline_preview.html).
2. **أغلفة الأدوات الذكية وتأسيس تطبيق React + TypeScript + Vite + Tailwind + Zustand + Vitest:**
   - تم إنشاء أغلفة أوامر ذكية ([`tools/node.cmd`](../tools/node.cmd)، [`tools/npm.cmd`](../tools/npm.cmd)، [`tools/pnpm.cmd`](../tools/pnpm.cmd)، [`tools/git.cmd`](../tools/git.cmd)) تتحقق من `PATH` العام أولاً ثم المسارات القياسية لـ Windows ثم بيئة التشغيل المحلية الاحتياطية.
   - تم ضبط [`vite.config.ts`](../vite.config.ts) للعمل حصرياً على `127.0.0.1:5173` (`strictPort: true`).
3. **نظام التصميم متعدد الثيمات والمكونات التفاعلية (`WS-1`):**
   - تنفيذ التوجهات البصرية الثلاثة المعتمدة (`⚡ نيون بلاي`، `☕ المجلس الفاخر`، `✨ البساطة العصرية`) في [`src/styles/index.css`](../src/styles/index.css) و[`src/constants/themes.ts`](../src/constants/themes.ts).
   - بناء الحاوية المتجاوبة [`ResponsiveShell.tsx`](../src/components/layout/ResponsiveShell.tsx) (`dir="rtl"`, `100dvh`) ومكونات ساحة الكلمة ([`ConnectedWordView.tsx`](../src/components/word-board/ConnectedWordView.tsx)، [`RtlLetterTiles.tsx`](../src/components/word-board/RtlLetterTiles.tsx)، [`WordHistoryTrail.tsx`](../src/components/word-board/WordHistoryTrail.tsx)) ولوحات الحروف ([`InventoryDock.tsx`](../src/components/docks/InventoryDock.tsx)، [`OpenKeyboardDock.tsx`](../src/components/docks/OpenKeyboardDock.tsx) بـ **30 حرفاً عربياً قابلاً للاختيار شاملة `ة` و`ى`** وبدون أي `<input type="text">`، و[`ActionControlBar.tsx`](../src/components/docks/ActionControlBar.tsx)).
4. **منطق الإملاء العربي الهجين، المكافآت المعلقة، والسياسات المؤقتة (`WS-2B`):**
   - تنفيذ الـ 30 حرفاً عربياً في [`src/constants/arabicLetters.ts`](../src/constants/arabicLetters.ts) مع وسم نقاط ندرة `ى` بـ **`PROVISIONAL`** (`alifMaqsuraRarityPoints`).
   - تنفيذ دوال الإملاء العربي الهجين في [`src/utils/arabicOrthography.ts`](../src/utils/arabicOrthography.ts) (`unifyHamza`, `flexibleTaMarbuta`, التحقق من تبديل حرف واحد، منع تكرار الكلمات، ودعم الوقت المفتوح `maxMatchDurationMin: null`).
   - بناء متجر [`src/store/useGameStore.ts`](../src/store/useGameStore.ts) مع إدارة المكافآت المعلقة (`pendingReward`) وهيكل السياسات المؤقتة (`ProvisionalRulePolicies` بما فيها `rejectedWordInventoryPolicy`).
5. **بناء الشاشات الـ 6 وتجربة اللعب السريع والمخصص (`WS-3`):**
   - تنفيذ الشاشات [`01_SplashScreen.tsx`](../src/components/screens/01_SplashScreen.tsx)، [`02_HomeScreen.tsx`](../src/components/screens/02_HomeScreen.tsx)، [`02b_PlaySelectScreen.tsx`](../src/components/screens/02b_PlaySelectScreen.tsx)، [`03_CreateMatchScreen.tsx`](../src/components/screens/03_CreateMatchScreen.tsx) (مع الإفصاح التدريجي، دعم `♾️ وقت مفتوح`، وشارات `PROVISIONAL`)، [`04_LobbyScreen.tsx`](../src/components/screens/04_LobbyScreen.tsx)، و[`05_ActiveMatchScreen.tsx`](../src/components/screens/05_ActiveMatchScreen.tsx) (شاملة نافذة معاينة الاعتراض التمهيدية الموسومة بـ `PROVISIONAL` دون تنفيذ سلوك محكمة نهائي في Milestone 1).
6. **الاختبار الآلي والتحقق البصري عبر المتصفح (`WS-4`):**
   - اجتياز فحص الأنواع (`tsc --noEmit` — 0 أخطاء)، واجتياز حزمة اختبارات `Vitest` بالكامل (**3 ملفات اختبار، 16/16 اختباراً ناجحاً**)، ونجاح البناء الإنتاجي (`vite build`).
   - التحقق البصري عبر المتصفح (Playwright Chromium/Edge) على `http://127.0.0.1:5173/` لسطح المكتب (`1440x900`) والجوال (`390x844`) والتقاط 7 لقطات شاشة موثقة.

---

## 2. السياسات المؤقتة قيد اعتماد مالك المنتج (`PROVISIONAL — Pending Product Sign-Off`)

| البند | الحقل البرمجي في `RoomSettings` | القيمة الافتراضية المؤقتة | الحالة |
| :--- | :--- | :--- | :--- |
| **نقاط ندرة الألف المقصورة (`ى`)** | `provisionalPolicies.alifMaqsuraRarityPoints` | `15` (`10 \| 15 \| 20`) | `PROVISIONAL` |
| **مصير أوراق اليد عند رفض الكلمة** | `provisionalPolicies.rejectedWordInventoryPolicy` | `'restore_previous_hand'` | `PROVISIONAL` |
| **سياسة كسر التعادل في المحكمة** | `provisionalPolicies.tieBreakerPolicy` | `'favor_accused'` | `PROVISIONAL` |
| **تكلفة الاعتراض الخاطئ** | `provisionalPolicies.falseChallengePolicy` | `'lose_attempt_only_on_fail'` | `PROVISIONAL` |
| **حد سحب حرف جديد (`-2` نقطة)** | `provisionalPolicies.drawLetterCostPolicy` | `'require_min_2_points'` | `PROVISIONAL` |
| **رصيد البداية الاحتياطي** | `startingScore` | `0` (`0 \| 50 \| 100`) | `PROVISIONAL` |

---

## 3. المهمة التالية الموصى بها بعد مراجعة المالك (Milestone 2 Next Steps)

1. مراجعة مالك المنتج للفرع `task/phase2-frontend-foundation` ولقطات الشاشة والمعاينة الحية على `http://127.0.0.1:5173/` واعتماد دمج الفرع في `main`.
2. حسم السياسات المؤقتة (`PROVISIONAL`) الخاصة بالمحكمة ونقاط ندرة `ى` ومصير أوراق اليد عند الرفض للبدء في **Milestone 2 (شاشات الاعتراض، المرافعة، التصويت المباشر، حسم الحكم، وشاشات تتويج الفائزين)**.
