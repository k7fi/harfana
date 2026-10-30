# حرفنة (Harfana) — Instructions for Coding Agents

This file is the shared entry point for **OpenAI Codex**, **Google Antigravity**, and any other AI coding agents working on **حرفنة (Harfana)**.

## 1. Mandatory First Reads
Before making changes or proposing plans, read:
1. [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md) — Current verified state, missing spec notice, blockers, and immediate next task.
2. [`docs/HANDOFF.md`](docs/HANDOFF.md) — Latest cross-agent session handoff notes (Antigravity → Codex).
3. [`docs/DECISIONS.md`](docs/DECISIONS.md) — Approved constraints (`ADR-001`, `ADR-002`, `ADR-005`) vs. provisional/open decisions (`ADR-003`, `ADR-004`, `ADR-006`).
4. [`docs/ROADMAP.md`](docs/ROADMAP.md) — Phased implementation milestones.

For domain, UI, and technical context, consult:
- [`docs/GAME_DESIGN_SPEC.md`](docs/GAME_DESIGN_SPEC.md) — Supplied gameplay specification (Note: Sections 1–11 are incomplete in the supplied source file; Section 12 and screens 9–11 are present verbatim).
- [`docs/BRAND_GUIDELINES.md`](docs/BRAND_GUIDELINES.md) — Brand identity, color palette (`#5B2EFF`, `#2D9CFF`, `#1DD3B0`, `#FFC83D`), and typography (`Alexandria`, `Cairo`).
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Proposed stack, `RoomState` schema, hosting/isolation requirements (`harfana.habdxhabd.online` vs. `habdxhabd.online`), and open backend decision.
- [`docs/TESTING.md`](docs/TESTING.md) — Verification standards (`Vitest` + `Playwright`).

## 2. Current Project State (Truthfulness Rule)
- **Status:** Phase 1 (Repository Foundation, Documentation & GitHub Synchronization) is complete. Private GitHub repository `https://github.com/k7fi/harfana` is configured as `origin`, authenticated via Git Credential Manager (`k7fi`), and synchronized on branch `main` (initial foundation commit `f99e08e766de3f2ce745c6043e5e0c0fce30e335` followed by the GitHub sync handoff commit). Phase 2 has not started.
- **Application Code:** **Not started.** No frontend scaffold, backend server, or `package.json` exists yet.
- **Specification Completeness:** `docs/GAME_DESIGN_SPEC.md` contains the verbatim supplied specification, which is missing Sections 1–11 (starts at `<!-- ... existing code ... -->` with rows 9–11 of the screens table and all of Section 12). Do not fabricate missing rules without owner confirmation or explicit default documentation.
- **Tech Stack Status:** Proposed stack (`React + TypeScript + Vite`, `Tailwind CSS`, `Zustand`, `Vitest + Playwright`) is **provisional** (`ADR-003`). The multiplayer backend (`ADR-004`) and final deployment architecture (`ADR-006`) remain **open architectural decisions**.
- Never claim features, tests, builds, or deployments are implemented when they are not.

## 3. Strict Isolation, Hosting & Safety Boundaries
- **Workspace Root:** Work exclusively inside `C:\Users\hemob\OneDrive\Desktop\projects\harfana`.
- **Existing Game & Domain Protection:**
  - Existing game: `habd-x-habd` (`../habd-x-habd`) running on production domain `habdxhabd.online` via Cloudflare Tunnel (port `8080`, dev port `18080`).
  - `habd-x-habd` must remain operational and completely unchanged. Never read/modify its files, kill its processes, or alter its tunnel/DNS configuration.
- **Harfana Hosting & Port Isolation Considerations:**
  - Proposed future hostname for Harfana: `harfana.habdxhabd.online` (architectural target only — not configured yet).
  - Both games must remain independent applications with separate processes, separate service ports, and strict security boundaries.
  - Never bind Harfana servers or tests to ports `8080` or `18080`. Use dedicated loopback ports (e.g., `5173` for Vite dev, `19080` for Playwright tests, `8090` for any future hosted origin).
  - Never modify Cloudflare, DNS, existing tunnels, or production services without explicit owner approval.
- **Secrets Policy:** Never commit `.env` files, API keys, tunnel tokens, credentials, or logs.

## 4. Core Engineering & UX Priorities
1. **Safe Incremental Development:** Work on short `task/<topic>` branches and verify each slice before moving forward.
2. **Arabic RTL Quality:** Enforce `dir="rtl"` root layout, `Alexandria` and `Cairo` fonts, `100dvh` mobile viewport height (zero vertical scroll during active play), custom on-screen Arabic letter docks (never trigger native mobile OS keyboards during active play), and Arabic orthography rules (`unifyHamza`, `flexibleTaMarbuta`).
3. **Multiplayer State Integrity:** Keep `RoomState` transitions deterministic. Prevent duplicate words in `wordHistory`, validate single-letter substitutions accurately from right to left, and enforce timer/court vote consistency.
4. **Automated Testing:** Pair every gameplay rule, orthography utility, and UI screen flow with automated checks (`Vitest` + `Playwright`) once initialized.
5. **Documentation & Handoff Discipline:** Before ending any task, update [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md) and [`docs/HANDOFF.md`](docs/HANDOFF.md) so Codex and Antigravity stay synchronized.
