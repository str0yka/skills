---
name: prepare-tasks-v2
description: Turn a confirmed requirements-brief.md and ready technical-approach.md into an executable, dependency-checked tasks.md plan with observable acceptance checks.
---

# Prepare implementation tasks

Plan the ready work from `requirements-brief.md` and `technical-approach.md` into `tasks.md`. Keep target project files read-only, work in the user's language, and produce the plan without implementing code or publishing items to an external tracker.

## 1. Establish the ready scope

- Read `requirements-brief.md` for confirmed `C*` behavior and acceptance rules, and `technical-approach.md` for the agreed technical approach, verified code locations, readiness, dependencies, and already-satisfied criteria.
- When continuing directly from `prepare-approach-v2` in the same session, reuse verified codebase context from the session rather than re-reading inspected files; when invoked standalone, check linked files or tests selectively only where needed to confirm an entry point or verification command.
- Plan tasks only for confirmed scope marked **Ready for decomposition** (or the ready slice of **Partially ready**, recording outside blockers with affected `C*` IDs, owner when known, and resolution condition). Record already-satisfied criteria as behavior to preserve; if all criteria are satisfied, record that no implementation tasks are needed.
- If decomposition reveals a technical ordering conflict or dependency cycle, resolve the grouping directly and keep `technical-approach.md` aligned. If it exposes an unresolved product or material engineering choice, ask the user directly and update the affected upstream file (`requirements-brief.md` or `technical-approach.md`) in place before finalizing affected tasks.

## 2. Choose task boundaries

- Give each task one concrete, verifiable result that a person or agent can own and check once prerequisites are met. Prefer small working scenarios that keep tightly coupled changes together.
- Extract a prerequisite task only when it produces a distinct, verifiable output that another task needs (for example, an agreed contract or schema that lets backend and UI work proceed in parallel).
- Use roughly 500 changed lines (including tests) as a signal to reconsider boundaries against review effort, risk, and verifiability. Keep a larger coherent task when splitting would obscure the result or create artificial handoffs, and record why in a sizing note.
- Add a separate integration task only when distinct wiring or combined verification remains after individual tasks; otherwise place the end-to-end check in the task that completes the scenario.

## 3. Verify acceptance checks and dependency DAG

- Assign stable IDs (`T01`, `T02`, ...) and list **direct prerequisites only**: state the task ID or external condition, the specific output required (confirmed contract, reachable endpoint, verified migration), and whether it is needed before starting or before verifying the result. Keep soft sequencing preferences and shared-file notes separate from hard prerequisites.
- Give each task an observable acceptance check (`starting state or input → action or event → expected result`), citing existing test commands, scripts, or entry points from `technical-approach.md` when known.
- Verify that ready `C*` criteria are fully covered and that the prerequisite graph is acyclic and feasible. Mark a task independently startable only when all of its start inputs already exist.

## 4. Write `tasks.md`

Write one `tasks.md` beside `requirements-brief.md` and `technical-approach.md` (preserving unchanged `T*` IDs on revision; ask for another path if an existing file belongs to a different feature).

At the top, link both source documents, summarize planned scope, and name the tasks that can start immediately. Give each task a self-contained card usable by an executor in a fresh chat:

- **ID and title** naming the concrete result.
- **Outcome and scope** with `C*` IDs, key design decisions, touched files/modules, boundaries, source links, and context needed in a fresh session.
- **Acceptance check** with the observable expected result and how to verify it.
- **Dependencies** naming the required output and whether needed at start or verification.
- **Sizing note** when size drove a split or justified keeping a larger coherent task.

Record preserved behavior, explicitly excluded scope (citing the decision), and open blockers linked to their sources. Report the path to `tasks.md`, the immediately startable tasks, and any decision still blocking deferred scope.
