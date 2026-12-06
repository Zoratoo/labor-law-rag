# 0004: Code conventions

## Context

Before writing code, the project needs one standard for strictness, formatting, naming and commits, so that every file reads the same.

## Decisions

- **TypeScript strict mode**, with ESLint and Prettier using the NestJS defaults. Stricter than the author's day-job codebase, which runs without `strictNullChecks`; strict mode catches null and typing bugs at compile time.
- **File names:** kebab-case with the role as a suffix. Class names in PascalCase with the same suffix (for example `answer-question.use-case.ts` exports `AnswerQuestionUseCase`).
- **Database names:** snake_case, plural table names (for example `document_chunks`, `collection_id`, `created_at`).
- **Commits:** Conventional Commits (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`) with an optional scope (for example `feat(ingestion): split documents by article`).
- **Language:** code, comments, docs and commits in English.

## Options considered

- Loose TypeScript like the day-job codebase: rejected, it lets null bugs through.
- Strict mode plus commit hooks (Husky): rejected for now, one more tool to learn; may be added later.
- File names without role suffixes: rejected, files with the same name in different folders are hard to tell apart in the editor.

See [CONVENTIONS.md](../CONVENTIONS.md) for the quick reference.
