# Harfana Project Engineering & Quality Rules

These project-scoped rules apply to all work inside `harfana/`. Refer to [`AGENTS.md`](../../AGENTS.md) and [`docs/GAME_DESIGN_SPEC.md`](../../docs/GAME_DESIGN_SPEC.md) for detailed specifications.

## 1. Safe Incremental Development, Process & Hosting Isolation
- Operate strictly within `C:\Users\hemob\OneDrive\Desktop\projects\harfana`.
- Never modify sibling projects (especially `../habd-x-habd` running on `habdxhabd.online`), Cloudflare Tunnel configs, DNS, or running system processes.
- Keep `Harfana` (proposed future hostname: `harfana.habdxhabd.online`) strictly independent in ports, processes, and security boundaries. Never bind to ports `8080` or `18080`; use dedicated loopback ports (`5173`, `19080`, `8090`).
- Implement changes in small, testable slices aligned with [`docs/ROADMAP.md`](../../docs/ROADMAP.md).
- Respect approval gates before installing dependencies, modifying core architecture, or touching deployment infrastructure.

## 2. Arabic RTL & Brand Quality
- Root layout must enforce `dir="rtl"` and `lang="ar"`.
- Index letter tiles from right to left (`0` = rightmost letter).
- Apply Harfana brand typography (`Alexandria` for display/tiles/headings, `Cairo` for UI/body) and primary palette (`#5B2EFF`, `#2D9CFF`, `#1DD3B0`, `#FFC83D`) per [`docs/BRAND_GUIDELINES.md`](../../docs/BRAND_GUIDELINES.md).
- Enforce `100dvh` (`min-h-[100dvh]` / `h-[100dvh]`) with zero vertical scrolling on mobile during active gameplay.
- Never use `<input type="text">` on the active match screen; always use the custom in-game Arabic letter dock so mobile OS keyboards never cover the viewport.

## 3. Multiplayer State Integrity
- Keep `RoomState`, `Player`, and `ChallengeCourtState` transitions deterministic and type-safe.
- Enforce single-letter substitution rules, `wordHistory` deduplication, and Arabic orthography settings (`unifyHamza`, `flexibleTaMarbuta`).
- Freeze the turn timer immediately when a challenge is triggered (`ChallengeCourtState.isActive = true`).

## 4. Automated Testing & Truthful Reporting
- Pair domain logic and UI slices with `Vitest` unit tests and `Playwright` RTL/viewport tests once initialized (see [`docs/TESTING.md`](../../docs/TESTING.md)).
- Never claim tests passed or features work without executing and verifying them.

## 5. Documentation & Cross-Agent Handoffs
- Keep [`docs/PROJECT_STATUS.md`](../../docs/PROJECT_STATUS.md), [`docs/DECISIONS.md`](../../docs/DECISIONS.md), and [`docs/HANDOFF.md`](../../docs/HANDOFF.md) updated after every milestone so OpenAI Codex and Google Antigravity share an accurate source of truth.
