---
name: arabic-rtl-and-game-verification
description: >-
  Checklist and workflow to verify Arabic RTL layout rules, 100dvh mobile viewport constraints,
  Arabic orthography logic, and multiplayer RoomState integrity for Harfana. Use this skill when
  implementing or testing gameplay logic, Arabic word validation, or UI screens.
---

# Arabic RTL & Multiplayer Game Verification Skill

Follow this procedure when building or verifying gameplay rules, Arabic text handling, or UI screens in **حرفنة (Harfana)**.

## 1. Pre-Implementation Check
1. Read [`docs/ARCHITECTURE.md`](../../../docs/ARCHITECTURE.md) and [`docs/BRAND_GUIDELINES.md`](../../../docs/BRAND_GUIDELINES.md).
2. Confirm which screen phase (`ScreenPhase`) or state transition (`RoomState`) is in scope.

## 2. Arabic Orthography & State Integrity Checklist
When modifying word validation or `useGameStore`:
1. **Single-Letter Diff:** Verify the candidate word has the exact configured `wordLength` (`3 | 4 | 5 | 6`) and differs from `currentWord` at exactly one index (`0` from right to left).
2. **Orthography Normalization:**
   - When `settings.unifyHamza` is enabled, normalize `أ`, `إ`, `آ`, `ا` consistently before comparison and history lookup.
   - When `settings.flexibleTaMarbuta` is enabled, treat trailing `ة` and `ه` according to the configured rule.
3. **History Deduplication:** Reject any word already present in `RoomState.wordHistory` (using normalized comparison).
4. **Challenge & Court State:** Ensure triggering a challenge immediately halts turn progression, records `challengerId`, `accusedId`, `previousWord`, `challengedWord`, and `changedLetterIndex`, and resolves majority votes deterministically.

## 3. RTL UI & Viewport Verification Checklist
When modifying UI components or screens:
1. **Direction & Fonts:** Verify `dir="rtl"` is active and `Alexandria` / `Cairo` fonts render properly without disconnected Arabic ligatures in `ConnectedWordView`.
2. **Mobile `100dvh` & No Native Keyboard:**
   - Ensure active gameplay screens use `100dvh` and fit within mobile portrait viewports (`< 640px`) with zero vertical scrolling.
   - Confirm no `<input type="text">` exists on `05_ActiveMatchScreen` that could trigger the mobile OS keyboard.
3. **Responsive Breakpoints:** Verify layout behavior across Mobile (`< 640px`), Tablet (`640px–1024px`), and Desktop 3-column arena (`> 1024px`).

## 4. Automated Test Execution
Once the test toolchain (`Vitest` + `Playwright`) is initialized in Phase 2+:
1. Run unit tests for orthography and store transitions.
2. Run browser tests on an isolated loopback port (never use ports `8080` or `18080`).
3. Record actual command outputs in [`docs/PROJECT_STATUS.md`](../../../docs/PROJECT_STATUS.md) and [`docs/HANDOFF.md`](../../../docs/HANDOFF.md).
