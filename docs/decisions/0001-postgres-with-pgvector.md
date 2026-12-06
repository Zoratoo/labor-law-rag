# 0001: Use PostgreSQL with pgvector as the vector store

## Context

The RAG pipeline needs to store an embedding for each document chunk and find the chunks most similar to a question.

## Options

- **PostgreSQL with pgvector:** a Postgres extension that stores vectors and runs similarity search.
- **Dedicated vector database (Pinecone, Qdrant, Weaviate):** built only for vectors, with more search features.

## Decision

PostgreSQL with pgvector.

## Reasons

- Chunks, metadata (document, article, page) and vectors live in the same database and can be queried together.
- It runs locally in Docker, with no cost and no extra account.
- The dataset is small (thousands of chunks), far below the scale where a dedicated database makes a difference.

## Revisit when

The data grows to millions of vectors, or search stays slow even with an index.
