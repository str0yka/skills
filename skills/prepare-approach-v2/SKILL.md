---
name: prepare-approach-v2
description: Verify a feature brief against the real codebase, audit the proposed design with a fresh-context read-only critic subagent, resolve product and engineering questions in one batch, and record technical-approach.md.
---

# Technical review with fresh-context critique

Turn `requirements-brief.md` into an evidence-backed engineering recommendation in `technical-approach.md` that supports decomposition. Keep target project files read-only, work in the user's language, and leave implementation for separate work.

## 1. Verify the current system

- Read `requirements-brief.md` (`C*` criteria, open product decisions, questions for technical review) and place `technical-approach.md` beside it (ask or choose a distinct name if a sibling file belongs to another brief). If the brief is still a draft, verify confirmed independent scenarios first and note which open decisions block the rest.
- Trace actual execution paths outward from entry points through callers, components, services, data models, tests, and contracts. Read small, known files directly; when exploration requires broad searches across modules or verbose test/script output, dispatch **disposable read-only scout subagents** that return compact `file:line` evidence so raw dumps stay out of the main planning context.
- For each consequential finding, link the affected `C*` criterion, cite `file` and symbol or line (or documented contract), and separate proven facts from inferences and unknowns. Missing client code alone leaves an external capability unverified.
- When reading leaves material uncertainty, run an existing non-destructive test, script, or documented check that preserves project files, stored data, and external state. Record what ran, the result, and what it establishes.

## 2. Draft the note and run a fresh-context critic pass

Write a concise draft of `technical-approach.md` containing:

- **Brief, status, and next step.** Link `requirements-brief.md`, identify reviewed `C*` IDs, and note code revision if relevant.
- **Findings and evidence.** Existing behavior, reusable pieces, gaps, verification runs, and criteria already satisfied (marked as behavior to preserve).
- **Recommended approach and decisions.** Areas changing, how they fit together, routine choices made, and material choices pending.
- **Dependencies, blockers, and open questions.** Affected `C*` criteria, owner when known, concrete unblocking condition, and any independently feasible slice.

Before finalizing readiness or asking the user to decide, dispatch **one stateless, read-only critic subagent with a fresh context** (no conversation history). Pass only the paths to `requirements-brief.md`, `technical-approach.md`, and the codebase, and instruct it to try to break both documents against real code:

- Check every `C*` criterion for contradictions, missing failure/retry/concurrency states, or unverified assumptions;
- Verify cited `file:line` claims and hunt for missed callers, downstream consumers, migrations, or side effects;
- Flag over-engineering where existing project code already solves the problem.

*(Skip the critic only when `No change needed` is already proven by 1–2 direct code lines. If subagents are unavailable, perform an explicit cold audit against the files on disk and note in `technical-approach.md` that fresh-context isolation was unavailable.)* Verify each critic finding against the cited code, fold real gaps into `technical-approach.md`, and discard false positives.

## 3. Resolve product and technical decisions in one batch

- Take routine technical decisions autonomously using established project patterns and record them.
- Collect **every** question requiring user judgment — **both** newly uncovered product/behavioral gaps (affecting `C*` criteria) and material engineering choices (shared contract changes, cross-team dependencies, substantial extra work, temporary workarounds) — and ask the user directly in **one combined batch**, clearly grouped under *Product decisions* and *Technical choices*, with concrete options, consequences, and a labeled recommendation.
- When the user replies, update **both** `requirements-brief.md` (revising affected `C*` criteria in place while preserving stable IDs) and `technical-approach.md` directly so both files stay synchronized without extra handoffs.

## 4. Record final readiness

Report **No change needed** (with code evidence) if the codebase already satisfies the full brief. Otherwise set **Ready for decomposition** when remaining scope has agreed behavior, a verified approach, and material choices resolved; **Partially ready** when a self-contained slice meets that bar (naming the slice and what blocks the rest); **Blocked** when unresolved choices or dependencies prevent any change; or **In progress** while awaiting user answers.
