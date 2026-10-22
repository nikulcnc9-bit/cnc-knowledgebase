---
title: Code Review Checklist
description: A practical checklist for reviewing code, documentation, and site changes.
sidebar_position: 6
pagination_prev: development/git-workflow
pagination_next: figma-design-standards/figma-design-standards-guide
---

# Code Review Checklist

Use this checklist to make reviews consistent and actionable. Apply the sections relevant to the change; explain any skipped validation that matters to the change.

## Scope and correctness

- [ ] The change solves the stated problem and stays within the intended scope.
- [ ] The implementation follows the existing project structure and conventions.
- [ ] Edge cases, empty states, error states, and invalid input are handled where relevant.
- [ ] No unrelated files, generated output, secrets, credentials, or local configuration were added.
- [ ] Dependencies changed only when needed, and `package-lock.json` matches any intentional `package.json` changes.

## Security and privacy

- [ ] User input is validated and safely rendered or stored.
- [ ] Authorization is checked on the server or trusted boundary, not only by hiding UI controls.
- [ ] No secrets, personal data, or sensitive internal information are exposed in code, logs, documentation, or screenshots.
- [ ] External links, downloads, and embedded content are appropriate and use safe handling.
- [ ] Security-sensitive changes include enough context for a reviewer to verify the protection.

## User experience and accessibility

- [ ] The layout works at narrow and wide viewport sizes.
- [ ] Interactive controls can be used with a keyboard and have visible focus styles.
- [ ] Controls and images have appropriate accessible names or alternative text.
- [ ] Text has sufficient contrast and meaning is not conveyed by color alone.
- [ ] Motion respects reduced-motion preferences when relevant.
- [ ] Navigation, labels, and empty/error states are clear and consistent.

## Documentation and content

- [ ] Instructions match the current application, scripts, dependencies, and supported setup.
- [ ] Links and file paths resolve, and commands are safe to copy and run.
- [ ] Wording is clear, specific, and free of project-specific placeholders unless clearly marked.
- [ ] Technical claims are supported by the project or an authoritative source.
- [ ] New documents have suitable titles, descriptions, category placement, and navigation links.

## Validation

- [ ] `git diff --check` passes.
- [ ] Relevant tests, linting, type checks, or builds were run when available.
- [ ] Any failed or skipped check is reported with the reason.
- [ ] UI changes were inspected at relevant screen sizes; screenshots are attached when helpful.
- [ ] The reviewer can understand the change from the diff and pull request description.

## Feedback and approval

- [ ] Comments identify a concrete issue and explain its impact.
- [ ] Suggested fixes are specific enough to act on.
- [ ] Blocking issues are distinguished from optional improvements.
- [ ] The review does not approve unresolved correctness, security, or data-loss risks.
- [ ] Approval follows the repository's documented review rules.
