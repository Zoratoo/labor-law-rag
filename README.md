# Labor Law RAG

An assistant that answers labor law questions from public legal documents and always cites its sources.

The first dataset is Brazilian labor law (CLT, in Portuguese). The retrieval engine does not depend on the dataset, so new collections, including one in English, can be added later.

This is a study project in AI engineering: retrieval-augmented generation (RAG), evaluation (evals), agents and observability.

## Status

Phase 1 (basic RAG) in progress. See the [phase 1 plan](docs/phase-1-plan.md).

## Running locally

```bash
cp .env.example .env
docker compose up -d
```

## Decisions

Technical decisions are recorded in [`docs/decisions`](docs/decisions). Code standards are in [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md).
