# Conventions

Quick reference. The reasons are in the decision records linked at the end.

## Folders

```
src/
  core/
    domain/       entities and value objects
    ports/        interfaces the core depends on
    use-cases/    application logic
  adapters/
    http/         controllers and DTOs
    <provider>/   one folder per external provider (embedding, LLM)
    persistence/  Drizzle schema, migrations, repositories
    pdf/          text extraction
  config/
```

Rule: `core/` never imports from `adapters/`, NestJS HTTP classes or external SDKs.

## Naming

| Kind | File | Class or symbol |
|------|------|-----------------|
| Use case | `answer-question.use-case.ts` | `AnswerQuestionUseCase` |
| Port | `embedding.port.ts` | `EmbeddingPort` |
| Adapter | `<provider>-embedding.adapter.ts` | `<Provider>EmbeddingAdapter` |
| Entity | `chunk.entity.ts` | `Chunk` |
| Controller | `questions.controller.ts` | `QuestionsController` |
| DTO | `ask-question.dto.ts` | `AskQuestionDto` |
| Test | `answer-question.use-case.spec.ts` | |
| Variables and functions | | `camelCase` |
| Constants | | `UPPER_SNAKE_CASE` |
| Tables and columns | | `snake_case`, plural tables (`document_chunks`) |

## Code

- TypeScript strict mode. No `any` unless there is a comment explaining why.
- ESLint and Prettier with the NestJS defaults. Run `npm run lint` and `npm run format` before committing.

## Commits

Conventional Commits: `type(scope): description`, in English and in the imperative.

- `feat(ingestion): split documents by article`
- `fix(retrieval): ignore chunks from other collections`
- `docs: add decision record 0006`
- Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.

## Documentation

- **Decision records** in `docs/decisions/NNNN-title.md` for every choice with real alternatives.
- **Progress log** in `docs/progress/` at the end of each step, using the [template](progress/TEMPLATE.md).
- **README** updated at the end of each phase.

## Decision records

- [0001 PostgreSQL with pgvector](decisions/0001-postgres-with-pgvector.md)
- [0002 Topic and language](decisions/0002-topic-and-language.md)
- [0003 Hexagonal architecture](decisions/0003-hexagonal-architecture.md)
- [0004 Code conventions](decisions/0004-code-conventions.md)
- [0005 Drizzle ORM](decisions/0005-drizzle-orm.md)
