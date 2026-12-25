---
description: Git workflow: one branch per task, merged into dev
---

# Git Workflow

Every task gets its own branch from `dev`, except small document-only changes, which are committed straight to `dev`. When it is finished, the agent merges it into `dev` and pushes `dev`. The owner merges `dev` into `live`, which is the only branch that deploys.

## Steps

1. **Look at the starting point.** Note any uncommitted work that belongs to something else, and leave it alone:
```bash
git fetch origin
git status -sb
```

2. **Create the branch** from an up-to-date `dev`:
```bash
git switch dev
git pull --ff-only origin dev
git switch -c feature/<short-description>
```

3. **Do the task,** and update the docs it affects.

4. **Check it.** Both must pass:
```bash
npm run lint
npm run test:ci
```

5. **Commit only the task's own files,** by name. Don't use `git add .`:
```bash
git diff
git add <files>
git commit -m "<what changed>"
```

6. **Merge into `dev` and push:**
```bash
git switch dev
git pull --ff-only origin dev
git merge --no-ff feature/<short-description>
git push origin dev
```

7. **Delete the merged branch:**
```bash
git branch -d feature/<short-description>
```

## Branch names

Use a type and a short kebab-case description: `feature/fly-away-scholarships`, `bugfix/project-details-scroll`, `docs/git-workflow`.

## Rules

- Always branch from `dev`, never from `main` or another task's branch.
- Never merge into or push to `live` or `main`, and never force-push.
- If the merge has a conflict that isn't clearly yours to settle, stop and ask the owner.
- Never commit `CLAUDE.md`, `private/` or `latex/private/`. They are git-ignored.
- `CLAUDE.md` exists only on each computer. Older branches still track it, and git overwrites or deletes an ignored file when you switch to or from them. Copy it somewhere safe first.
