---
name: prepare-v2
description: Prepare a product or codebase change end-to-end through requirements, technical review, fresh-context critique, and task planning in a single main agent loop. Use whenever asked to prepare, spec, or plan a feature or system change across requirements, technical approach, and implementation tasks before coding.
---

# Prepare a change in one main agent loop

Run the entire preparation workflow from this main agent loop. Talk directly to the user, hold unified write ownership of `requirements-brief.md`, `technical-approach.md`, and `tasks.md`, and advance through the stages with progressive skill loading.

## Scope

Treat the requested change as the subject of planning. Keep all target project files read-only throughout preparation; write only the preparation artifacts and any explicitly requested supporting notes.

Begin implementation as separate work only when the user explicitly asks for it. A request to prepare the change and then implement it authorizes both in sequence.

## Load stage skills progressively

Locate `prepare-requirements-v2`, `prepare-approach-v2`, and `prepare-tasks-v2` beside this skill or among the installed skills. Read each stage's `SKILL.md` only when entering that stage so each phase runs with focused instructions instead of a combined mega-prompt. If a stage skill is missing, name it and stop.

## Draw subagent boundaries by context, not role

Keep stakeholder dialogue, product and technical decisions, and edits to all three preparation files inside this main loop so context never degrades across lossy role handoffs.

Dispatch subagents only as **disposable, read-only helpers with fresh contexts** for two structural jobs:

1. **Code scouts** — when searching across many files, tracing wide call graphs, or running verbose non-destructive checks would flood this conversation with raw code or logs. Ask scouts to return a compact `file:line`-cited summary. Read 1–3 known files directly instead of micro-delegating.
2. **Fresh-context critic** — during Stage 2, to challenge `requirements-brief.md` and `technical-approach.md` against the real codebase without conversational confirmation bias.

If subagents are unavailable in the current environment, perform the read-only scout and cold-audit checks directly against files on disk and note in `technical-approach.md` that fresh-context isolation was unavailable.

## Run the two-checkpoint flow

1. **Checkpoint 1 — Requirements (`prepare-requirements-v2`).** Read `prepare-requirements-v2/SKILL.md` and execute it directly with the user: ground the interview with a quick read-only code orientation when a codebase exists, resolve open in-scope product decisions in short rounds, and maintain `requirements-brief.md`. Pause once all in-scope product choices are answered or explicitly deferred, show a concise summary with a link to `requirements-brief.md`, and get explicit user confirmation before setting **Ready for technical review**.
2. **Checkpoint 2 — Technical approach, critic pass, and task plan (`prepare-approach-v2` → `prepare-tasks-v2`).** Read `prepare-approach-v2/SKILL.md`: verify the codebase, draft `technical-approach.md`, and run the fresh-context read-only critic subagent against both documents and the code.
   - If code verification or the critic uncovers **any** behavioral gaps (reopening `C*` criteria) **or** material implementation choices, present **all** pending product and technical questions to the user in **one combined batch** with links to the relevant files. When the user replies, update **both** `requirements-brief.md` (preserving `C*` IDs) and `technical-approach.md` directly in place — without an extra re-confirmation hop unless an answer introduces new ambiguity.
   - If the review proves **No change needed**, close the workflow with cited code evidence. If **Blocked**, report the concrete blocker, affected `C*` criteria, and the condition that unblocks work.
   - As soon as the review reaches **Ready for decomposition** (or **Partially ready** for an independent slice) with no open user decisions remaining, read `prepare-tasks-v2/SKILL.md` in the **same turn** and write `tasks.md`. If decomposition exposes a dependency cycle or missed gap, fix technical grouping directly in `technical-approach.md` (or ask the user directly if a product or material technical choice is required) and finish `tasks.md`.

On completion, link `requirements-brief.md`, `technical-approach.md`, and `tasks.md`, highlight any deferred or blocked scope, and report the first tasks ready to start. If paused awaiting user input, state the current stage and the exact decisions needed to continue.
