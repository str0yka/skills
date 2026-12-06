---
name: prepare
description: Run the full requirements, technical approach, and task planning workflow in one Codex chat. Use when asked to coordinate all three stages and relay stakeholder decisions between independent subagents.
---

# Prepare a change in one chat

Coordinate the workflow in this chat. Delegate each stage to its own subagent. Collect the user's decisions here and advance automatically until a decision or an external dependency requires a reply.

## Set up the handoffs

- Locate `prepare-requirements`, `prepare-approach`, and `prepare-tasks` beside this skill or among the installed skills. Give each subagent the absolute path to its stage's `SKILL.md` and tell it to read and follow that file. This also works for skills that require explicit invocation.
- Start stages as direct children with a fresh context. Set `fork_turns` to `none`, or `fork_context` to `false` on clients that use it. Give each stage the user's language. Give the analyst the feature request and relevant paths or attachments. Give the reviewer the confirmed brief path and project location. Give the planner the paths to the brief and review. For follow-ups, pass the specific answers, questions, or document changes needed for that turn. Keep the parent transcript, agent identifiers, and orchestration instructions in this chat.
- Give each stage exclusive write ownership of its artifact. The analyst owns the brief, the reviewer owns the technical approach, and the planner owns the task plan. Ask each agent to return its output path and status, questions for the user, product handoffs, or blockers with a next action to this chat. When a reply is needed, the agent ends its current turn so you can relay the request.
- Track the stage agent identifiers, artifact paths, brief version sent for review, and pending questions in this chat. Keep the stage threads available while the workflow runs. Use `followup_task` to start another turn on the same agent, or use `send_input` on clients that expose that tool. If the client closed an agent and exposes `resume_agent`, reopen the same thread by ID first. Check the existing thread status before retrying an ambiguous delivery. If a required skill, fresh-context spawn, or existing agent is unavailable, report the blocker with the current artifacts and unanswered questions.

## Run the stages

1. **Requirements.** Start only the analyst with `prepare-requirements`. Present its questions and its request to confirm the brief in this chat. Forward the user's decisions to the analyst, preserving partial answers and deferrals. Start the reviewer only after the analyst has recorded **Ready for technical review** in the brief, following explicit user confirmation of that version.
2. **Technical approach.** Start the reviewer with `prepare-approach`. Present its implementation questions to the user and forward the relevant answers to the reviewer. When it raises a product question, send the same analyst the review path and the affected criteria, evidence, and decision needed. Give the analyst any relevant product answers the user already supplied. The analyst reopens the affected requirements in **Draft** and uses `prepare-requirements` to confirm the revised brief. Relay its questions and confirmation request to the user as before. Once the brief is ready again, send its path and the affected criteria to the same reviewer for revalidation. Repeat as needed. If a return contains both product questions and implementation choices that depend on them, resolve the product questions first and have the reviewer recheck the choices.
3. **Task plan.** Before starting `prepare-tasks`, verify **Ready for technical review** on the current brief and **Ready for decomposition** on its review. Use a revision identifier or file fingerprint to check that the review covers the current brief. If the brief changed during review, send it back to the reviewer for revalidation. For **Partially ready**, **Blocked**, or **In progress**, continue the review where possible and surface any decision or dependency that prevents full readiness. For **No change needed** on the current brief, close the workflow with the evidence in the review. If the planner finds a conflict, send the finding to the analyst or reviewer who owns it, then resume the same planner after both inputs pass the readiness checks again.

When input is needed, show the pending questions with their stage and the links to the relevant files, then wait for a reply in this chat. Resume the active run on the next message. Forward decision text and its question or criterion together. For a brief confirmation, include the version the user saw. If that version changed before confirmation, ask the analyst to present the current brief.

On completion, link the artifacts produced and report the first tasks that can start, if any. Keep a paused workflow at its current stage and report the concrete input needed to continue.
