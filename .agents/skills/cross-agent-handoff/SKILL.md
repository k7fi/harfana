---
name: cross-agent-handoff
description: >-
  Procedure for synchronizing project state and handing off work cleanly between Google Antigravity
  and OpenAI Codex. Use this skill at the start and end of every task or milestone.
---

# Cross-Agent Handoff Skill (Antigravity ↔ Codex)

Use this procedure to maintain a single source of truth across **Google Antigravity** and **OpenAI Codex** sessions.

## 1. Session Start Procedure (Context Recovery)
1. Read [`AGENTS.md`](../../../AGENTS.md).
2. Read [`docs/PROJECT_STATUS.md`](../../../docs/PROJECT_STATUS.md) and [`docs/HANDOFF.md`](../../../docs/HANDOFF.md).
3. Inspect Git status inside `C:\Users\hemob\OneDrive\Desktop\projects\harfana` to verify the active branch and any uncommitted changes.
4. Confirm there are no unauthorized edits or port conflicts with sibling projects.

## 2. Session End Procedure (Handoff Recording)
Before completing a task or pausing for owner approval:
1. **Verify Truthfulness:** Ensure no unimplemented features or unrun tests are claimed as complete.
2. **Update [`docs/PROJECT_STATUS.md`](../../../docs/PROJECT_STATUS.md):**
   - Update the current phase, completed items, open decisions, and recommended next task.
3. **Update [`docs/ROADMAP.md`](../../../docs/ROADMAP.md) & [`docs/DECISIONS.md`](../../../docs/DECISIONS.md):**
   - Check off completed roadmap items and record any newly approved architectural decisions.
4. **Update [`docs/HANDOFF.md`](../../../docs/HANDOFF.md):**
   - Record the date, agent name (`Google Antigravity` or `OpenAI Codex`), files created/modified, verification commands run and their results, active blockers, and the exact next task.
5. **Secret Check:** Run `git status` to verify that no `.env` files, credentials, or temporary logs are staged or untracked in a way that risks accidental commit.
