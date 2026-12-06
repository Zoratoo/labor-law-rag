# 0003: Hexagonal architecture (ports and adapters)

## Context

The project calls external services (embedding provider, LLM provider, vector store) that we want to swap and compare during the evals, for example a hosted embedding model against an open model run locally.

## Options

- **By feature:** one folder per module (ingestion, retrieval, answering). The NestJS default and the most common layout.
- **Hybrid:** by feature, with interfaces only around the external providers.
- **Hexagonal:** a core with domain and use cases that depends only on ports (interfaces); adapters implement the ports for the embedding and LLM providers, pgvector and HTTP.

## Decision

Hexagonal architecture.

## Reasons

- Swapping a provider means writing a new adapter, without touching the use cases. This is what the evals need.
- Use cases can be unit tested with fake adapters, without calling paid APIs.
- Hexagonal architecture and clean architecture often appear as a plus in job descriptions, and this project is a place to practice them for real.

## Consequences

- More files and one more layer of indirection than the NestJS default.
- Rule: code in `core/` never imports from `adapters/`, from NestJS HTTP classes or from external SDKs.

## Layout

```
src/
  core/
    domain/       entities and value objects (Chunk, Answer, Source)
    ports/        interfaces the core depends on (EmbeddingPort, LlmPort, ChunkRepositoryPort)
    use-cases/    application logic (IngestDocumentUseCase, AnswerQuestionUseCase)
  adapters/
    http/         NestJS controllers and DTOs (driving side)
    <provider>/   one folder per external provider (embedding, LLM), implementing the ports (driven side)
    persistence/  Drizzle schema, migrations and repositories (driven side)
    pdf/          PDF text extraction
  config/         environment validation
  app.module.ts   wires ports to adapters
  main.ts
```
