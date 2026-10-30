# المعمارية الهندسية المقترحة — حرفنة (Harfana Architecture)

> **تنبيه حالة التنفيذ:** هذه الوثيقة تصف **المعمارية المقترحة (Provisional Architecture)** والاعتبارات الهندسية للاستضافة لمشروع «حرفنة». لم يتم تهيئة التطبيق، أو تثبيت أي حزم برمجية، أو اعتماد بنية الخادم والنشر النهائية بعد.

---

## 1. الحزمة التقنية المقترحة للواجهة والاختبار (Proposed Frontend & Testing Stack)

| الطبقة | التقنية المقترحة | الحالة | مبررات الاختيار |
| :--- | :--- | :--- | :--- |
| **إطار الواجهة الأمامية** | **React + TypeScript + Vite** | مقترح (بانتظار بدء المرحلة 2) | أمان الأنواع الصارم (Type Safety) لحالة الغرفة (`RoomState`)، سرعة التطوير المحلي، ودعم ممتاز للمكونات المقسمة (11 شاشة). |
| **التنسيق والهوية البصرية** | **Tailwind CSS + CSS Variables** | مقترح | بناء واجهات عربية (`dir="rtl"`) متجاوبة عبر المقاسات الثلاثة (جوال `< 640px`، تابلت `640px–1024px`، سطح مكتب `> 1024px`) مع دعم الثيمات الحيّة. |
| **إدارة الحالة المحلية** | **Zustand** | مقترح | إدارة مركزة وخفيفة الوزن لحالة اللعبة (`useGameStore.ts`) ومنطق تبديل الحروف والاعتراض دون تعقيد. |
| **اختبارات الوحدة والمنطق** | **Vitest** | مقترح | اختبار فوري لدوال الإملاء العربي (الهمزات، التاء المربوطة، التحقق من تغيير حرف واحد) وانتقالات آلة الحالة (State Machine). |
| **اختبارات المتصفح الشاملة (E2E)** | **Playwright** | مقترح | التحقق الآلي من اتجاه RTL، قاعدة `100dvh` على الجوال، عدم ظهور كيبورد النظام، ومحاكاة غرف متعددة اللاعبين. |

---

## 2. متطلبات ومحددات بنية الاستضافة والعزل (Confirmed Hosting Requirements & Architectural Considerations)

> [!IMPORTANT]
> **الوضع الحالي:** المتطلبات أدناه هي **اعتبارات ومحددات معمارية مؤكدة للتصميم المستقبلي**، وليست إعدادات منفذة حالياً. لم يتم اعتماد معمارية النشر النهائية بعد، و**يُحظر تماماً** تعديل Cloudflare أو DNS أو الأنفاق القائمة أو خوادم المشاريع المجاورة.

### 2.1 الحقائق والمحددات المؤكدة (Confirmed Infrastructure Facts)
- **النطاق الإنتاجي القائم (Existing Production Domain):** `habdxhabd.online`
- **اللعبة القائمة حالياً (Existing Game):** `habd-x-habd` (تعمل من المجلد المجاور `../habd-x-habd`، ويجب أن تظل عاملة ومستقرة دون أي تغيير أو مساس بها).
- **اللعبة الجديدة (New Game):** `Harfana` (حرفنة).
- **الاسم المضيف المستقبلي المقترح (Proposed Future Hostname):** `harfana.habdxhabd.online`
- **استقلالية التطبيقين (Strict Application Independence):** يجب أن تظل لعبتا `habd-x-habd` و `Harfana` تطبيقين مستقلين تماماً في الكود، العمليات، المنافذ، وإدارة الجلسات.
- **البنية التحتية الحالية للاستضافة:** يُعد **Cloudflare Tunnel** جزءاً من البنية التحتية الحالية للاستضافة على جهاز المالك.

### 2.2 الاعتبارات الهندسية للعزل والتوجيه المستقبلي (Architectural Considerations — Not Implemented Yet)

| البُعد المعماري | تطبيق `habd-x-habd` القائم (محظور المساس به) | الاعتبارات التصميمية لتطبيق `Harfana` الجديد (مقترحة للمستقبل) |
| :--- | :--- | :--- |
| **النطاق / Hostname** | `habdxhabd.online` | `harfana.habdxhabd.online` (مقترح مستقبلي غير مفعّل بعد) |
| **منفذ الخدمة المستضافة (Origin Port)** | `127.0.0.1:8080` (محجوز حصرياً لـ `habd-x-habd`) | منفذ محلي مستقل تماماً (مثل `127.0.0.1:8090` أو `127.0.0.1:3090`) في حال اختيار استضافة محلية عبر Node.js |
| **منافذ التطوير والاختبار المعزول** | `127.0.0.1:18080` (محجوز لاختبارات وتطوير `habd-x-habd`) | منفذ تطوير Vite مستقل (مثل `127.0.0.1:5173`) ومنفذ اختبارات Playwright مستقل (مثل `127.0.0.1:19080`) |
| **استقلالية العمليات (Processes)** | عملية Node.js يدوية مستقلة خاصة بـ `habd-x-habd` | عملية مستقلة تماماً بـ PID ودورة حياة منفصلة؛ إيقاف أو إعادة تشغيل إحدى اللعبتين لا يؤثر مطلقاً على الأخرى |
| **توجيه Cloudflare Tunnel** | يوجه `habdxhabd.online` إلى `http://127.0.0.1:8080` | مستقبلاً (بعد موافقة المالك الصريحة فقط): إما إضافة قاعدة Ingress مستقلة لـ `harfana.habdxhabd.online` إلى المنفذ المحلي الخاص بـ Harfana، أو ربط النطاق الفرعي بمنصة استضافة سحابية |
| **حدود الأمان (Security Boundaries)** | جلسات ورموز غرف معزولة في ذاكرة `habd-x-habd` | عزل كامل للبيانات، رموز الجلسات (Session Credentials)، وسياسات CORS/Origin (`https://harfana.habdxhabd.online`) بحيث لا تشترك اللعبتان في أي تخزين أو حالة |

---

## 3. القرار المعماري المفتوح: خادم المزامنة الجماعية (Multiplayer Backend — Open Decision)

تُعامل طبقة المزامنة الجماعية اللحظية حالياً كـ **قرار معماري مفتوح (`ADR-004`)** لم يُعتمد بعد:

1. **الخيار (أ) — خادم Node.js سلطوي مخصص (Custom Authoritative Node.js Server):**
   - يعمل كعملية مستقلة على منفذ مخصص (مثل `8090` عند الاستضافة أو `19080` في الاختبار)، ويمكن تقديمه لاحقاً عبر `harfana.habdxhabd.online` من خلال Cloudflare Tunnel دون الحاجة لخدمات سحابية خارجية.
   - يمنح تحكماً كاملاً بسلطة الغرفة، المؤقتات (`turnExpiresAt` و `discussionEndsAt`)، والتحقق من النقاط والأصوات.
2. **الخيار (ب) — Supabase Realtime (Broadcast + Presence):**
   - مذكور كمقترح في القسم 12.1 من وثيقة التصميم؛ يتيح مزامنة سحابية للغرف، لكنه يتطلب إعداد مشروع خارجي وحسم آلية سلطة الغرفة (Host Authority أو Edge Functions).
3. **الخيار (ج) — Firebase Firestore / Realtime Database:**
   - بديل سحابي آخر مذكور في وثيقة التصميم، يتطلب إعداد Firebase وقواعد أمان مخصصة.

> **التصميم الوقائي للواجهة (Transport Abstraction):** يتم بناء متجر الحالة المحلي (`useGameStore.ts`) في المراحل الأولى بمعزل عن طبقة الشبكة عبر واجهة محول (`RoomSyncAdapter`)، مما يسمح ببناء واختبار اللعبة محلياً أولاً قبل ربط الخادم الجماعي المعتمد.

---

## 4. القواعد المعمارية الإلزامية لتجربة المستخدم (Mandatory RTL & Responsive Rules)

1. **اتجاه RTL الأصيل:** جذر التطبيق يحمل `dir="rtl"` و `lang="ar"`. فهرسة مربعات الحروف تبدأ من اليمين إلى اليسار (`0` هو الحرف الأول يميناً).
2. **قاعدة `100dvh` الصارمة على الجوال:** استخدام `h-[100dvh]` و `min-h-[100dvh]` مع مراعاة `env(safe-area-inset-bottom)` لمنع التمرير العمودي (`Zero Vertical Scroll`) أثناء اللعب النشط.
3. **منع كيبورد النظام في شاشة اللعب (`No Native OS Keyboard`):** يُحظر استخدام `<input type="text">` في شاشة اللعب النشط (`05_ActiveMatchScreen`)؛ يتم الإدخال حصرياً عبر لوحة الحروف المدمجة داخل اللعبة (7 أوراق أو 28 حرفاً).
4. **نظام المقاسات الثلاثة (3 Responsive Breakpoints):**
   - **Mobile (`< 640px`):** عمود واحد مركزي مدمج لمنطقة الإبهام (One-Handed Thumb Zone).
   - **Tablet (`640px – 1024px`):** حاوية وسطية موسعة (`max-w-[680px]`).
   - **Desktop (`> 1024px`):** تخطيط 3 أعمدة (الأيمن: اللاعبون وكود الغرفة؛ الأوسط: ساحة الكلمة ولوحة الحروف؛ الأيسر: سجل الكلمات ودردشة المحكمة واختصارات الكيبورد).

---

## 5. مخطط حالة الغرفة القياسي (Canonical RoomState Domain Model)

يمثل المخطط التالي (المستمد من القسم 12.4 في [`docs/GAME_DESIGN_SPEC.md`](./GAME_DESIGN_SPEC.md)) العقد البرمجي الأساسي لحالة الغرفة:

```typescript
export type VisualTheme = 'neon' | 'board' | 'scandi';
export type GameMode = 'open' | 'inventory';
export type ScreenPhase =
  | 'splash' | 'home' | 'create' | 'lobby' | 'match'
  | 'challenge' | 'discussion' | 'voting' | 'results' | 'stats' | 'settings';

export interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  challengesLeft: number;
  inventory: string[];        // 7 حروف خاصة في طور أوراق الحروف
  isHost: boolean;
  isOnline: boolean;
  statusText: string;
}

export interface ChallengeCourtState {
  isActive: boolean;
  challengerId: string;
  challengerName: string;
  accusedId: string;
  accusedName: string;
  previousWord: string;
  challengedWord: string;
  changedLetterIndex: number; // الخانة التي تم تغييرها (0 من اليمين)
  discussionEndsAt: number;
  votes: {
    acceptPlayerIds: string[];
    rejectPlayerIds: string[];
  };
  resolution: 'pending' | 'accepted' | 'rejected_action_required' | 'resolved';
}

export interface RoomState {
  roomCode: string;
  phase: ScreenPhase;
  settings: {
    gameMode: GameMode;
    wordLength: 3 | 4 | 5 | 6;
    turnDurationSec: number;
    winningScore: number;
    penaltyPoints: number;
    allowReplaceOnReject: boolean;
    unifyHamza: boolean;
    flexibleTaMarbuta: boolean;
  };
  currentWord: string;
  previousWord: string;
  wordHistory: string[];
  activePlayerId: string;
  turnExpiresAt: number;
  players: Player[];
  court: ChallengeCourtState | null;
}
```
