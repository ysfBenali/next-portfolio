# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues. Use the `gh` CLI for all operations.

## Conventions

- **Create an issue**: `gh issue create --title "..." --body "..."`. Use a heredoc for multi-line bodies.
- **Read an issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **List issues**: `gh issue list --state open --json number,title,body,labels,comments` with appropriate `--label` and `--state` filters.
- **Make an issue a sub-issue of a parent**: `gh issue create --parent <parent> ...`, or `gh issue edit <parent> --add-sub-issue <child>` afterwards. Where sub-issues are unavailable, add `Part of #<parent>` to the child issue.
- **Blocking**: use GitHub native issue dependencies. Where unavailable, add a `Blocked by: #<n>` line to the child issue.
- **Comment on an issue**: `gh issue comment <number> --body "..."`.
- **Apply or remove labels**: `gh issue edit <number> --add-label "..."` or `--remove-label "..."`.
- **Close**: post the explanation with `gh issue comment <number> --body "..."`, then `gh issue close <number>`.

Infer the repo from `git remote -v`; `gh` does this automatically when run inside a clone. File issues only into the user's own repository.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## When a skill says "publish to the issue tracker"

Create a GitHub issue.

## When a skill says "fetch the relevant ticket"

Read it using the **Read an issue** convention above.

## Wayfinding operations

The map is a single issue labelled `wayfinder:map`, holding Notes, Decisions-so-far, and Fog. Its child tickets are GitHub sub-issues (or task-list items when sub-issues are unavailable) labelled `wayfinder:<type>`. Use GitHub native issue dependencies for blocking. The frontier consists of open, unassigned children with no open blockers.
