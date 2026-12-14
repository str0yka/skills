---
name: prepare-requirements-v2
description: Ground a rough product or system change in existing codebase facts and interview the stakeholder directly to produce a confirmed requirements-brief.md. Use for vague feature requests, missing behavioral specs, or revisions to an existing requirements brief.
---

# Requirements discovery and brief

Find out what the stakeholder wants to achieve and what observable behavior meets that need. Treat the user as the decision-maker for product behavior, work in the user's language, and ask them to resolve every open product choice in scope, including small details. Keep target project files read-only; leave architecture design and task breakdown for the next stages.

## 1. Ground the request before asking

- Read the request, any existing brief, and available materials such as tickets, designs, product docs, published contracts, or the current interface.
- When a codebase is available, run a fast read-only orientation check on the touched entry points, UI copy/states, data models, or published contracts before the first question round. Read 1–3 obvious files directly, or dispatch one disposable read-only scout subagent if locating the area requires broad search so raw search noise stays out of the interview context.
- Use proven codebase facts to eliminate moot questions, adopt project terminology, and surface immediate collisions between current and requested behavior (citing `file:line` when asking whether existing rules should stay or change). Distinguish current behavior from desired behavior.
- Identify who needs the result, who or what triggers the scenario (person, client app, service, background job), and what outcome solves the problem. Carry forward behavior the user already specified, approved, or asked to preserve.

## 2. Ask before choosing behavior

- Turn every relevant behavioral gap into a direct question for the stakeholder — including copy, empty and error states, retries, defaults, permissions, and boundary conditions. Ask shaping decisions first, batch independent questions into short rounds, and wait for answers before treating any option as a requirement.
- When options help, offer plausible choices and explain their observable consequences. Label any recommendation explicitly as a proposal and keep it under open decisions until the user chooses it, including suggested wording.
- Treat a partial answer as resolving only what it addresses. An acknowledgement, silence, or a broad request to continue leaves unanswered choices open. Carry a choice out of scope only when the user explicitly defers or excludes it.
- Write criteria as a **condition, action or event, and observable result** (UI response, API response, state change, emitted event, or async completion notification). For asynchronous work, separate the immediate response from how the recipient learns the final outcome. Record remaining feasibility checks for technical review alongside the `C*` criterion they affect.

## 3. Maintain one brief

Update `requirements-brief.md` (in the project's requirements location or working directory; use a distinct name if that path belongs to another change) after each substantive round. Put status and next step at the top, keep it concise, and include applicable sections:

- **Goal and scope.** Problem, participants, desired outcome, and boundaries.
- **Confirmed scenarios and rules.** Behavior backed by an explicit user choice or adopted existing rule, with stable IDs (`C1`, `C2`, ...). On revision, keep affected IDs, replace superseded rules, and preserve untouched criteria.
- **Open product decisions.** Concrete question, proposals awaiting choice, affected scenario, and explicit deferrals with their scope.
- **Questions for technical review.** What code verification must check and which `C*` criteria depend on the result.

Keep the brief in **Draft** until every in-scope product choice has an explicit answer or deferral and the user confirms the brief.

## 4. Confirm the brief

When all in-scope product choices have explicit answers or deferrals, present a short summary with a link to `requirements-brief.md` and ask the user once to confirm that version.

After confirmation, set **Ready for technical review** and list any remaining feasibility questions. If later technical review exposes a behavioral gap, update only the affected `C*` criteria from the user's explicit decision while preserving stable IDs.
