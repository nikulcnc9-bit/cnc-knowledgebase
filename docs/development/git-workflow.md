---
title: Git Workflow
description: A practical, low-risk Git workflow for making and submitting changes.
sidebar_position: 5
pagination_prev: development/coding-guidelines
pagination_next: development/code-review-checklist
---

# Git Workflow

Use this workflow to keep changes reviewable and reduce accidental edits to shared branches. Follow any repository-specific branch naming or pull request rules if they are documented by the team.

## 1. Start from an up-to-date base branch

Check the current branch and working tree before changing files:

```bash
git status --short --branch
git branch --show-current
```

If the working tree contains changes you did not make, preserve them. Do not discard, reset, or overwrite another person's work. Switch to the repository's base branch and update it (replace `main` if this repository uses another base branch):

```bash
git switch main
git pull --ff-only
```

Create a short-lived branch for one task:

```bash
git switch -c feature/short-description
```

Use a branch name that describes the change. The example is a convention, not a required name.

## 2. Make focused changes

- Keep each branch focused on one related task.
- Check `git status` and review the diff as you work.
- Do not commit secrets, credentials, local environment files, generated output, or unrelated files.
- Preserve existing user changes and avoid broad formatting or dependency updates unrelated to the task.
- For documentation, check headings, links, code blocks, spelling, and whether instructions match the current project.

Useful review commands:

```bash
git status --short
git diff --check
git diff
```

Run the relevant project checks when appropriate. For this Docusaurus site, common checks are:

```bash
npm install
npm run build
```

Use the lockfile and the project's documented Node.js version. Do not run `npm install` just to refresh dependencies when no dependency change is intended.

## 3. Commit the change

Stage only files related to the task. Review the staged diff before committing:

```bash
git add path/to/changed-file
git diff --cached --check
git diff --cached
git commit -m "Describe the change"
```

Write a concise commit message that explains the change. Never include passwords, tokens, private keys, or other sensitive information in commits.

## 4. Push and open a pull request

Push your branch and open a pull request using the repository's hosting platform:

```bash
git push -u origin feature/short-description
```

In the pull request, explain:

- what changed and why;
- how you validated it, including checks that were not run;
- any screenshots needed to review visual changes;
- any known limitations or follow-up work.

Link related issues when available. Request review from the appropriate maintainers and address feedback with additional focused commits. Merge using the team's established process; do not push directly to a protected base branch.

## 5. After the change is merged

Update your local base branch before starting the next task:

```bash
git switch main
git pull --ff-only
```

Remove a local feature branch only after its work is merged or intentionally abandoned and no one needs the branch. Confirm the branch name before deleting it.
