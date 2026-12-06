# 0004: Code conventions

## Context

Before writing code, the project needs one standard for strictness, formatting, naming and commits, so that every file reads the same.

## Decisions

- **TypeScript strict mode**, with the tooling the NestJS 12 CLI generates: oxlint (type-aware) for linting, Prettier for formatting and Vitest for tests. Stricter than the author's day-job codebase, which runs without `strictNullChecks`; strict mode catches null and typing bugs at compile time. Two generated defaults are tightened: `strictPropertyInitialization` is on and oxlint's `no-explicit-any` is an error.
- **ES modules:** NestJS 12 packages are ESM only, so the project is ESM too. Relative imports end in `.js`.
- **File names:** kebab-case with the role as a suffix. Class names in PascalCase with the same suffix (for example `answer-question.use-case.ts` exports `AnswerQuestionUseCase`).
- **Database names:** snake_case, plural table names (for example `document_chunks`, `collection_id`, `created_at`).
- **Commits:** Conventional Commits (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`) with an optional scope (for example `feat(ingestion): split documents by article`).
- **Language:** code, comments, docs and commits in English.

## Options considered

- Loose TypeScript like the day-job codebase: rejected, it lets null bugs through.
- Strict mode plus commit hooks (Husky): rejected for now, one more tool to learn; may be added later.
- ESLint and Jest, as first written in this record: replaced by the NestJS 12 defaults (oxlint and Vitest). Nest is ESM only now, and both tools are faster and need less setup there.
- File names without role suffixes: rejected, files with the same name in different folders are hard to tell apart in the editor.

See [CONVENTIONS.md](../CONVENTIONS.md) for the quick reference.

## Changes

- 2026-12-06: switched from ESLint and Jest to oxlint and Vitest, and to ES modules, when the project was generated with the NestJS 12 CLI.
