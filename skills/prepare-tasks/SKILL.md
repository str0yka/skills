---
name: prepare-tasks
description: Turn a confirmed feature brief and its technical review into a tasks.md plan. Use to break ready work into verifiable tasks, establish execution dependencies, and record blockers outside the ready scope.
---

# Prepare implementation tasks

Plan the remaining work using the supplied brief and review, or locate `requirements-brief.md` and `technical-approach.md` for the change. Treat both inputs as read-only. Work in the user's language. Produce the plan without implementing it or publishing work items to a tracker.

## 1. Establish the ready scope

- Read both inputs. Use the brief for confirmed behavior and acceptance criteria. Use the review for the agreed technical approach, readiness, dependencies, and behavior the code already satisfies. Check that the review applies to the current brief and matches the affected criteria.
- Plan changes only for the confirmed scope the technical review marks ready. On a partial handoff, plan the independently ready work and identify the remaining blockers with their affected criteria, owner when known, and resolution condition. Record already satisfied criteria as behavior to preserve. When the review confirms that all criteria are already satisfied, record that no implementation tasks are needed.
- Use linked code or tests selectively to locate an implementation area or verify a reference for a check. Return unresolved behavior to the analyst and unresolved feasibility or design decisions to the technical reviewer. Point to the conflicting or missing evidence and continue with unaffected ready work.

## 2. Choose task boundaries

- Give each task one concrete result that a person or agent can take ownership of and verify after its prerequisites are met. Prefer a small working scenario that keeps tightly coupled changes together. Keep a small change in one task.
- Extract a prerequisite only when it produces a distinct, verifiable result that another task needs. For example, an agreed API contract can let a UI and a backend change proceed in parallel, each with its own acceptance check. A bundle of tightly related components can also be one task if it delivers one result and is best verified together.
- Use roughly 500 changed lines, including related tests, as a signal to reconsider the boundary. Weigh review effort, affected areas, uncertainty, and how the work can be verified. Use an approximate range when the review supports it. Keep a larger coherent task when splitting it would obscure the result or add needless handoffs, and record why. A task may span several PRs.
- Add an integration task only when distinct wiring or combined verification remains after the other tasks. Otherwise put the end-to-end check in the task that completes the scenario. An isolated check and a real integration check can cover different outcomes.

## 3. Record checks and dependencies

- Give each task a stable ID such as `T01`. Use direct prerequisites only. State the task ID or external condition, what it supplies, and whether it is needed before starting or before verifying the result. Name the specific output required, such as a confirmed contract, a reachable implementation, or a verified result. Describe parallel work by the inputs it can already use. Keep sequencing preferences and shared-file coordination separate from actual prerequisites.
- Give each task an observable acceptance check. Specify the relevant starting state or input, action or event, and expected result. Cite an existing test, command, or entry point when supported by the inputs or linked evidence. Use the observable check when the exact command is unknown.
- Verify that the plan covers the ready criteria and respects agreed constraints. Check that prerequisite IDs exist and that their outputs can become available in a feasible order. Check for cycles at the required output or checkpoint. Two tasks may start separately and share a later verification step. Call a task independently startable only when all of its start inputs are available. If a true cycle remains after grouping or redrawing the tasks, return the affected gap to the technical reviewer.

## 4. Write the plan

Use one `tasks.md` beside the brief and review. If the inputs are in different folders, put the plan beside the brief unless the user specifies another location. Update an existing plan for the same feature and keep the IDs of unchanged tasks. If the file belongs to another feature, ask for a different location before replacing it.

At the top, link both source documents, summarize the planned scope, and say which tasks can start. Give each task a compact card:

- **ID and title** that name the result.
- **Outcome and scope** with the criterion IDs, relevant decisions, boundaries, and source links. Include the context an executor needs in a fresh chat.
- **Acceptance check** with the observable expected result and how to verify it.
- **Dependencies** with the required result and when it is needed.
- **Sizing note** when the size influenced the split or a larger coherent task was kept.

Record already satisfied criteria and open blockers in the plan as applicable, linked to their sources. When an explicitly excluded criterion helps explain the scope boundary, label it as out of scope and cite the decision. Give the user the path to the plan, the first available work, and any decision that still prevents part of the feature from being planned.
