---
name: prepare-approach
description: Assess the feasibility of a product or system brief against an existing codebase. Trace the relevant behavior, identify dependencies and blockers, and record a recommended technical approach in technical-approach.md.
---

# Technical review of a feature brief

Turn the brief into an engineering recommendation that can support decomposition. Treat the analyst's brief as read-only and write only the review note. Work in the user's language. Changes to requirements belong in the analyst chat. Implementation and decomposition are separate steps.

## 1. Establish what can be reviewed

- Read the supplied brief or locate `requirements-brief.md` for the change. Check its status, criterion IDs, confirmed behavior, open product decisions, and questions for engineering. If it is a draft, start with confirmed scenarios that can be investigated independently. Record which decisions prevent you from reviewing the rest.
- Use `technical-approach.md` alongside the brief. If a review already exists for this brief, update it. Keep the link to the source brief and its version or state if known. If the sibling file belongs to another brief, ask for a separate location before overwriting it.

## 2. Verify the current system

- Work outward from the relevant entry points or the closest existing implementation. Follow the actual path through callers, components, services, data, and documented contracts where they affect the requirements. Look for reusable behavior, affected consumers, and dependencies. Read only the areas needed to explain the finding.
- For each consequential finding, note the affected criterion, the evidence, and what it means for the proposed change. Cite a file and symbol or line, or link the contract or document. Separate what the evidence establishes from an inference or an unknown. Missing client code alone leaves the external capability unverified.
- When reading leaves a material uncertainty, or the user requests a relevant check, choose a test, script, or documented local scenario already present in the project. Use checks that preserve project files, stored application data, and external state. Leave new verification code for implementation. Record what ran, the result, and what it establishes. If no suitable check is available, record what remains unverified.

## 3. Resolve decisions in the right chat

- Take routine technical decisions using established project patterns. Record decisions that affect the later work. For a material choice about implementation, explain the options, their consequences, and your recommendation, then seek the user's decision in the developer chat. This includes changes to a shared contract, new cross-team dependencies, substantial extra work, and temporary workarounds. Record the choice as pending until the user decides.
- Route every new question or proposed change about expected behavior to the analyst chat, including small details. Prepare a short handoff with the criterion ID, the finding and its evidence, the choice or clarification needed, and the consequences of the available options. The analyst checks related criteria, asks any follow-up questions, and updates the brief.
- Use the brief updated by the analyst as the source for any changed requirement. If the user offers a product answer in the developer chat, include it in the handoff for the analyst and keep the affected criterion pending until the brief reflects it. Continue independent checks where possible. When the brief returns, recheck the affected criteria and update your own note.

## 4. Record the engineering recommendation

Keep the note short enough to work as a handoff. Include:

- **Brief, status, and next step.** Link the brief and identify the reviewed scope by criterion ID where available. Record the code revision if available and relevant to the findings.
- **Findings and evidence.** Describe relevant existing behavior, reusable pieces, gaps, and verification results. Show which criteria the findings affect. Mark criteria already satisfied as behavior to preserve.
- **Recommended approach and decisions.** Explain which areas would change, how they would fit together, and which options are agreed or pending. Describe the approach at the level needed to understand dependencies and scope.
- **Dependencies and blockers.** Identify the affected criteria, the owner when known, and the concrete condition that would remove each blocker. Identify any independently feasible scope.
- **Open questions.** Identify the recipient and the effect of each answer. Include product questions as handoff items for the analyst.

Assess readiness based on the work still needed. If the code already satisfies the full brief, report **No change needed** and cite the evidence. Otherwise use **Ready for decomposition** when the remaining scope has agreed behavior and a feasible approach, with its material choices resolved and prerequisites understood. Use **Partially ready** when a self-contained piece of remaining work meets that bar and name the piece. Use **Blocked** when unresolved choices or dependencies prevent any necessary change from proceeding. Leave the review **In progress** while investigation is still underway. Show the status and the link to the note when handing back the result.
