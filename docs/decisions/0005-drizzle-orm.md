# 0005: Drizzle ORM for data access

## Context

The core feature of the project is storing and searching vectors in pgvector. The data access tool must handle the `vector` type and distance functions well.

## Options

- **Drizzle ORM:** lightweight and typed, with native pgvector support (`vector` column type, `cosineDistance` and other distance helpers) and migrations. Queries read close to SQL.
- **TypeORM:** the most common choice with NestJS and the one the author uses at work, but it has no native pgvector support, so vector search becomes raw SQL.
- **Prisma:** popular and easy, but it does not support the `vector` type, so inserting and searching embeddings needs raw SQL.
- **Plain SQL with `pg`:** full control, but more repetitive code and no typed queries.

## Decision

Drizzle ORM.

## Reasons

- Native support for the part of the project that matters most.
- Typed queries that stay close to SQL, so the vector search is written and understood, not hidden.
- Growing adoption in the TypeScript ecosystem, and a new tool for the author's portfolio.

## Consequences

- Drizzle lives only in `src/adapters/persistence/`. The core talks to the database through repository ports.
