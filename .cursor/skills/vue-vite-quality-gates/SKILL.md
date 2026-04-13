---
name: vue-vite-quality-gates
description: Applies project quality gates for Vue 3 + Vite + TypeScript apps. Use when scaffolding or updating linting, formatting, Playwright setup, and test execution workflows.
---

# Vue Vite Quality Gates

## Purpose

Keep project changes consistent with lint, format, and test quality standards.

## Instructions

1. Ensure the project includes ESLint, Prettier, and a unit test framework.
2. Keep Playwright installed and minimally configured.
3. Run lint and unit tests after substantive changes.
4. Resolve issues in modified files before finalizing work.
5. Keep scripts in `package.json` clear and task-oriented.

## Verification Checklist

- Lint passes for changed files.
- Unit tests pass.
- Playwright package and baseline config exist.
- Formatting is consistent with Prettier.
