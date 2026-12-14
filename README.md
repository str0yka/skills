# str0yka

Agent Skills for planning and implementing changes. Run the planning stages individually or use `prepare` or `prepare-v2` to coordinate them in one session. Once you agree on a plan, run `implement` with the path to `tasks.md`.

## Install and run with Agent Skills

If your client supports Agent Skills, install each whole skill directory from `skills/` in the location your client uses to discover skills. Open a new session and invoke the skill using your client's commands or controls. [Agent Skills specification](https://agentskills.io/specification)

To run `prepare`, your client needs to start independent agents with fresh contexts, receive their replies, resume them by ID, and give them access to the project files. Use the [manual workflow](#run-the-stages-manually) if your client lacks any of these capabilities.

## Run the stages manually

To run a skill by file, give the agent the path to its `SKILL.md`. Ask the agent to read the entire file and follow its instructions with the input materials you provide. Give each session access to the same project files.

1. In a fresh session, give the analyst `skills/prepare-requirements/SKILL.md`, your request, and the relevant project materials. Answer the analyst's questions and confirm the current version of `requirements-brief.md`. The analyst records **Ready for technical review** after confirmation.
2. In a second fresh session, give the technical reviewer `skills/prepare-approach/SKILL.md`, the confirmed brief path, and the project location. Ask the reviewer to record the brief version or file fingerprint in `technical-approach.md`. Answer implementation questions in that session. If the reviewer raises a question about behavior, take it back to the original analyst session. Confirm the revised brief there, then resume the original reviewer with the updated brief.
3. Check that the current brief is **Ready for technical review** and that the review covers that version. If the version differs, ask the original reviewer to revalidate it. When `technical-approach.md` is **Ready for decomposition**, give a third fresh session `skills/prepare-tasks/SKILL.md` and the paths to both documents. The planner writes `tasks.md`. If the planner finds a contradiction, resume the session that owns the affected document. Recheck both statuses and the version before resuming the original planner.

## Install as a Codex plugin

Run these commands, then open a new Codex chat and use a command from the **Codex plugin** column.

```sh
codex plugin marketplace add str0yka/skills
codex plugin add str0yka@str0yka
```

## Install with the Skills CLI

Run this command from your project root and select the skills and agents when prompted.

```sh
npx skills add str0yka/skills
```

## Commands

For `prepare-v2`, install all four skills ending in `-v2`. The main agent writes all three documents and asks you to confirm the requirements before technical review. If subagents are available, a second agent reviews the brief and technical approach with a fresh context. Otherwise, the main agent performs the review.

| What the skill does | Codex plugin | Codex project | Claude Code project |
| --- | --- | --- | --- |
| Plan a change in one session with one agent responsible for all three documents. | `$str0yka:prepare-v2` | `$prepare-v2` | `/prepare-v2` |
| Turn a rough request into `requirements-brief.md` and confirm requirements before technical review. | `$str0yka:prepare-requirements` | `$prepare-requirements` | `/prepare-requirements` |
| Assess the confirmed brief and write `technical-approach.md` beside it. | `$str0yka:prepare-approach` | `$prepare-approach` | `/prepare-approach` |
| Use the brief and approach to write `tasks.md` with checks and dependencies. | `$str0yka:prepare-tasks` | `$prepare-tasks` | `/prepare-tasks` |
| Run all three stages in one session and answer each stage's questions there. | `$str0yka:prepare` | `$prepare` | `/prepare` |
| Execute or resume tasks from `tasks.md`, verify acceptance criteria, and record progress. | `$str0yka:implement` | `$implement` | `/implement` |

## Contributing

See the [contribution guide](CONTRIBUTING.md) to set up the Git hooks and run the Git tests.
