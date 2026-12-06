---
name: prepare
description: Prepare a change through requirements, technical review, and task planning in one session. Use when asked to coordinate all three stages and relay user decisions between independent agents.
---

# Prepare a change in one session

Coordinate the workflow from this session. Delegate each stage to its own agent. Collect the user's decisions here and advance through the planning stages until a decision or an external dependency requires a reply.

## Scope

Treat the change named in a `prepare` request as the subject of planning. During preparation, keep the target files read-only. Write the preparation artifacts and any separately requested supporting artifacts.

Apply each confirmation to the decision it answers. Confirmation of a brief authorizes technical review of that version. Approval of an approach or plan resolves that planning decision.

Begin implementation as separate work only when the user explicitly asks for it. A request to prepare the change and then implement it authorizes both.

## Check the environment

Use the capabilities available in this session to start independent agents with fresh contexts, receive their replies, and resume the same agents by ID. The agents need access to the stage instructions and current project files, including write access for their own artifacts. If a capability is unavailable, name it, point the user to [Run the stages manually](https://github.com/str0yka/skills#run-the-stages-manually), and stop the coordinated run.

## Set up the handoffs

- Locate `prepare-requirements`, `prepare-approach`, and `prepare-tasks` beside this skill or among the installed skills. Give each agent the absolute path to its stage's `SKILL.md` and ask it to read the entire file and follow it. If a stage skill is missing, name it and point to the [installation instructions](https://github.com/str0yka/skills#install-and-run-with-agent-skills).
- Start each stage when its inputs are ready. Start the agent with a fresh context that excludes this session's history. Pass the user's language and the materials for that stage. For follow-ups, pass the relevant questions, answers, and document changes.
- Give each stage exclusive write ownership of its artifact. The analyst owns `requirements-brief.md`, the reviewer owns `technical-approach.md`, and the planner owns `tasks.md`. Ask each agent to return its output path and status, any questions or handoffs, and any blocker with the next action. When the user needs to reply, have the agent end its turn so you can relay the request.
- Track the stage agent IDs, artifact paths, brief version sent for review, and pending questions in this session. Keep the stage agents available for follow-up turns. If delivery is unclear, check the existing agent's status before retrying. If a required capability or stage agent becomes unavailable, report the blocker, the current artifacts, and the unanswered questions. Point the user to the manual workflow to continue.

## Run the stages

1. **Requirements.** Start the analyst with the user's request and relevant project paths or attachments. Present its questions and its request to confirm the brief in this session. Forward the user's decisions to the analyst, preserving partial answers and deferrals. Start the reviewer only after the analyst has recorded **Ready for technical review** following explicit user confirmation of that brief version.
2. **Technical approach.** Give the reviewer the confirmed brief path and the project location. Ask it to record the reviewed brief's version or file fingerprint in `technical-approach.md` after each review. Present implementation questions to the user and forward the answers to the reviewer. When the reviewer raises a question about behavior, resume the same analyst with the review path, affected criteria, evidence, decision needed, and relevant answers already given. Have the analyst return the brief to **Draft** and seek confirmation of the revised version through this session. When the brief is ready again, resume the same reviewer with the revised brief path and affected criteria. If implementation choices depend on the product decision, resolve the product decision first and have the reviewer recheck those choices.
3. **Task plan.** Compare the version or fingerprint in the review with the current brief before acting on the review status. If they differ, resume the same reviewer for revalidation. For **Partially ready**, **Blocked**, or **In progress**, continue the review where possible and surface the decision or dependency that prevents full readiness. For **No change needed** on the current brief, close the workflow with evidence from the review. Start the planner with the paths to both documents when the current brief is **Ready for technical review** and its review is **Ready for decomposition**. If the planner finds a conflict, resume the analyst or reviewer who owns the affected document. Apply the same confirmation and review steps to any changes, then resume the same planner after both inputs pass the version and readiness checks.

When input is needed, show the pending questions with their stage and links to the relevant files. Wait for the user's reply in this session, then resume the agent for that stage. Forward each decision with its question or criterion. For a brief confirmation, include the version the user saw. If the brief changed before confirmation, have the analyst present the current version for confirmation.

On completion, link the artifacts produced and report the first tasks that can start, if any. This closes the preparation run. Keep a paused workflow at its current stage and report the concrete input needed to continue.
