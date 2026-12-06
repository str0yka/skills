# str0yka

Agent Skills for defining requirements, assessing feasibility, and planning implementation. Run the stages individually or coordinate them from one Codex chat.

## Install as a Codex plugin

Run these commands, then open a new Codex chat and use a command from the **Codex plugin** column.

```sh
codex plugin marketplace add str0yka/skills
codex plugin add str0yka@str0yka
```

## Install in a project for Codex and Claude Code

Run this command from the project root. It copies the skills into `.agents/skills/` for Codex and `.claude/skills/` for Claude Code. Open a new session in that project and use the matching command below.

```sh
npx skills add str0yka/skills --skill '*' --agent codex claude-code --copy --yes
```

## Commands

| What the skill does | Codex plugin | Codex project | Claude Code project |
| --- | --- | --- | --- |
| Turn a rough request into `requirements-brief.md` and confirm requirements before technical review. | `$str0yka:prepare-requirements` | `$prepare-requirements` | `/prepare-requirements` |
| Assess the confirmed brief and write `technical-approach.md` beside it. | `$str0yka:prepare-approach` | `$prepare-approach` | `/prepare-approach` |
| Use the brief and approach to write `tasks.md` with checks and dependencies. | `$str0yka:prepare-tasks` | `$prepare-tasks` | `/prepare-tasks` |
| Run all three stages in one chat and answer each stage's questions there. | `$str0yka:prepare` | `$prepare` | — |

`prepare` requires Codex subagents.

## Contributing

See the [contribution guide](CONTRIBUTING.md) to set up the Git hooks and run the Git tests.
