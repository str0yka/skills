# Contributing

Use `main` or an issue branch such as `issue/12-git-policy`. Write a Conventional Commit message. The hooks add the branch prefix and 🍚, so `git commit -m "docs: describe the workflow"` on `main` produces `main 🍚 docs: describe the workflow`.

## Set up the Git hooks

Use Node.js 22.12 or later and Git for Windows 2.48.1. From the root of your checkout, run these commands in Windows PowerShell 5.1.

```powershell
npm.cmd ci
.\scripts\use-git-wrapper.ps1
```

`npm.cmd ci` installs the Husky hooks for this checkout. Run `.\scripts\use-git-wrapper.ps1` in each PowerShell session where you amend commits or continue a conflicted reword. The script defines `git` for the current session and applies the policy to the checkout that supplied the script.

Read `$LASTEXITCODE` immediately after a wrapped `git` command for its exit code. In Windows PowerShell 5.1, `$?` can remain `$true` when the wrapped command fails.

Use your regular Git commands after setup. Run `git commit --amend -m "docs: update the workflow"` to replace a heading. To edit a heading during an interactive rebase, choose `reword` in the sequence editor. If a conflict interrupts a reword, resolve it, stage the files, and run `git rebase --continue`. Git opens your configured editor. The hook restores the source branch and 🍚 and checks the updated message.

## Run the Git integration tests

Run `npm.cmd run test:git` on Windows. The tests install the hooks in temporary repositories and run Git through Windows PowerShell 5.1.
