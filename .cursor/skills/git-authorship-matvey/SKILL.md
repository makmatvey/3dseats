---
name: git-authorship-matvey
description: >-
  Git/GitHub authorship must be Matvey Makushenko only for 3dseats. Use before
  any commit, amend, rebase, PR, or push in this repository.
---

# Git authorship — Matvey only

## Required identity

Every Git and GitHub action (commits, branches, PRs, pushes when approved) must be authored only as:

- **Name:** `Matvey Makushenko`
- **Email:** `matvey.myown@gmail.com`

Never commit as an agent, Cursor, or cloud-runner identity.

## Before every commit

```powershell
git config user.name
git config user.email
```

If either value differs, set **local** (repo) config only:

```powershell
git config user.name "Matvey Makushenko"
git config user.email "matvey.myown@gmail.com"
```

Then commit with a HEREDOC/here-string message. Verify `git log -1 --format="%an <%ae>"`.

## Push policy

- Prefer local-first development on Matvey’s machine.
- Push only when approved (project already has standing push approval for normal updates).
- Still ask before force-push, history rewrite, or destructive remote ops.
- No `--force` unless Matvey explicitly requests it.

## PR / co-authors

- Do not add `Co-authored-by` for agents.
- PR author must remain Matvey’s GitHub account when opening from this machine’s credentials.
