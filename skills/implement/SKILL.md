---
name: implement
description: "Execute or resume an agreed tasks.md implementation plan in a codebase, including plans from prepare-v2 or str0yka:decompose. Use for requests such as «реализуй tasks.md», «продолжи оставшиеся задачи» or «выполни T02–T04». Verify acceptance criteria, track progress, integrate independent work via pstack:swarm where useful, and review the combined change. Excludes planning, estimation and review-only requests."
---

# Implement a task plan

Own the change end to end in the main session. Work in the user's language. Treat each task as a separately verifiable outcome. Keep related implementation context together.

## 1. Recover the plan

- Locate the requested `tasks.md` and read its linked `requirements-brief.md` and `technical-approach.md` when available. Resolve paths relative to the plan. If several plans fit, use the user's feature or path to disambiguate, then ask only if the choice remains unclear.
- Respect the requested task subset, explicit exclusions and deferred scope. Use the brief for behavior, the approach for design, and the task cards for delivery and checks. A self-contained card can proceed without a missing document if the decision it needs is clear.
- Check repository instructions, current edits, relevant code and tests. Protect existing work throughout. On resume, verify recorded results against the current tree. Reuse working changes and reopen only what evidence contradicts. Adapt stale paths and commands to the repository.
- Map each selected task to its criteria, actual required outputs, acceptance check and current state. Distinguish prerequisites **for starting** from those **for verification**. Recompute readiness as outputs appear. A stale list of initially ready tasks is only a hint.

## 2. Execute ready work

Continue until all selected work is verified or only concrete blockers remain. Handle routine implementation choices directly. If a missing input, conflicting requirement, cycle or material design decision blocks part of the plan, identify the affected IDs and the smallest resolution needed. Continue unaffected work. Ask the user only for decisions that the available evidence cannot settle. Respect scope when prerequisites fall outside the selected tasks.

- Implement small tasks and tightly coupled chains directly. Follow existing project conventions. Add or adjust focused tests for changed behavior.
- For substantial independent tasks with stable interfaces, disjoint writes and cheap integration, use `pstack:swarm` in partition mode. Read its installed instructions when using it. Give each worker a separate worktree or output directory, the correct starting code including required prior changes, specific IDs, boundaries, checks and expected evidence. Keep shared wiring and plan edits with the main agent. If isolation, worker slots or Swarm are unavailable, proceed locally.
- Inspect actual changes and integrate accepted results into the target tree. Resolve overlaps and finish missing work. A worker report alone cannot establish that the user's checkout works. Recheck affected behavior after integration.
- For example, once an API contract exists, the UI and backend can proceed independently. If the UI needs a live endpoint only for acceptance, build it now and defer that check. Keep a model and its tightly coupled service changes together.

## 3. Record evidence as you go

Run each card's acceptance check against the integrated code. When the exact command is unavailable, use an equivalent observable check if possible and describe its coverage. Keep missing verification visible. Revisit deferred checks as soon as their inputs exist.

Update status in `tasks.md` as each result becomes known, unless the user restricts edits. Preserve IDs, links, criteria, dependencies and unrelated text. Reuse the plan's format or add one short status line per card. Replace stale status on resume.

- **Done** — verified, with the check and result. This includes behavior already present and confirmed.
- **Awaiting verification** — implemented, with the missing check and what enables it. Leave its checkbox open.
- **Blocked** — cannot proceed, with the specific missing input. Leave its checkbox open.

## 4. Check the combined result

Run the relevant regression suite and cross-task scenarios. Check preserved behavior and trace each in-scope criterion back to evidence. Distinguish pre-existing failures from regressions where possible.

For an implementation change, dispatch a fresh, read-only reviewer without conversation history. Supply the plan and source paths, scope, integrated tree and change boundaries. Ask for reproducible defects, unmet criteria and missing integration checks with file locations. If independent review is unavailable, perform a separate review against the documents yourself and disclose the limitation.

Validate findings, fix confirmed in-scope issues and repeat affected checks. Correct any status invalidated by integration or review. Report verified IDs and behavior, checks actually run, review outcome, and any unverified or blocked IDs with the next required input. Keep commits, pushes and publication subject to the user's instructions.
