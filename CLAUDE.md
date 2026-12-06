# CLAUDE.md

Context for Claude Code sessions in this repository. Read it fully before doing anything.

## What this project is

A RAG assistant that answers questions about labor law and cites the passages it used. First dataset: the Brazilian CLT. The engine is generic, so other collections can be added later (an English dataset such as FLSA/OSHA is planned, to compare languages in the evals).

It is a study and portfolio project. The goal is to learn AI engineering (RAG, evals, agents, MCP, production concerns) by building it, and to stand out for AI Engineer roles.

**This project has no connection to the author's job or to any CRM.** Do not bring tools, code or choices from there. Every provider or library choice goes through a decision record.

## How we work together

- **Reply to the user in Portuguese**, simple and direct. Code, docs and commits stay in English.
- **The user decides.** Before any real choice, present 2 to 4 options with tradeoffs and a recommendation, then wait. Ask instead of assuming.
- **Go slowly.** The user wants to understand every decision. Explain the why, not only the what.
- **Learn while building.** Study each concept just before the step that needs it, not everything up front.
- **The user writes the core AI parts:** the database schema, the chunking function, the pgvector similarity query and the answer prompt. Claude does the boilerplate and reviews.
- **The user explains back** each step in their own words before moving on.
- **The user makes the commits.** Claude never commits.
- **Never type or read API keys.** The user pastes keys into `.env` themselves.
- Be honest. If something is a bad idea, say so.

## Decisions already made

| # | Decision | Record |
|---|----------|--------|
| 0001 | PostgreSQL with pgvector (one database, local and free) | `docs/decisions/0001-postgres-with-pgvector.md` |
| 0002 | CLT first, generic engine, repo in English; each chunk stores collection and language | `docs/decisions/0002-topic-and-language.md` |
| 0003 | Full hexagonal architecture (core with domain, ports, use cases; adapters outside) | `docs/decisions/0003-hexagonal-architecture.md` |
| 0004 | TS strict + oxlint/Prettier/Vitest, ESM (NestJS 12 defaults), kebab-case files with role suffix, camelCase variables, snake_case plural tables, Conventional Commits, no Husky for now | `docs/decisions/0004-code-conventions.md` |
| 0005 | Drizzle ORM (native pgvector support), only inside `adapters/persistence` | `docs/decisions/0005-drizzle-orm.md` |
| 0006 | Voyage AI `voyage-4`, 1024 dimensions, as a starting point; final choice from phase 2 evals (vs bge-m3) | `docs/decisions/0006-embedding-model.md` |
| 0007 | Hybrid chunking: one chunk per article, long articles (> ~1,500 chars) split recursively keeping `Art. X`; recursive with overlap for guides; clean headers/line breaks first; drop revoked articles | `docs/decisions/0007-chunking-strategy.md` |
| 0008 | `unpdf` (pdfjs wrapper), text extracted per page; header and line-break cleanup belongs to chunking | `docs/decisions/0008-pdf-extraction.md` |

Quick reference of all conventions: `docs/CONVENTIONS.md`.

## Decisions still open (phase 1)

| # | Decision | Notes |
|---|----------|-------|
| 0009 | Similarity search | Cosine vs inner product, top-k, HNSW vs IVFFlat |
| 0010 | Answer model and prompt | **The user wants a Claude model.** Strong candidate: Claude Haiku 5.5 (`claude-haiku-5-5`, US$0.10 / US$0.50 per 1M input/output tokens). Check current models before recording. The API is billed in the Anthropic Console, separately from a Claude subscription. |

## Current state

- Folder: `~/Documents/labor-law-rag`, git on `main`, public repo at https://github.com/Zoratoo/labor-law-rag. First commit `d785431` pushed.
- Done:
  - `docker-compose.yml`: Postgres 17 with pgvector 0.8.7 on port 5433, with the `vector` extension created by `db/init/001_vector_extension.sql`.
  - `.env.example` and `.env`, both without keys.
  - `.gitignore`, `README.md`, ADRs 0001 to 0005, `docs/CONVENTIONS.md`, `docs/phase-1-plan.md` (requirements, acceptance criteria, weekly tasks).
  - `docs/progress/TEMPLATE.md`: the step log template.
- NestJS 12 project in place (ESM, oxlint, Vitest), hexagonal folders under `src/` (empty ones hold `.gitkeep`), only a `GET /health` endpoint. The `@nestjs/observe` telemetry, `@nestjs/mau` and the `deploy` script the CLI adds were removed on purpose; tracing is a phase 4 decision. The CLI's generated `AGENTS.md`/`CLAUDE.md` were not copied.
- `data/documents/` has the CLT (173 pages, Oct 2025) and the TRT4 and MPT guides. PDFs are git-ignored; `data/documents/README.md` lists names and sources.
- The user keeps a study diary in Portuguese **outside the repo** at `~/Documents/RoadMap/diario-ia/` (template `MODELO.md`).
- Docs use `<provider>/` adapters as the generic example. `.env.example` has `VOYAGE_API_KEY` and `LLM_API_KEY`; the user updates their own `.env` to match.

## Next steps (Week 1 of phase 1)

1. ~~First commit~~ done.
2. ~~Study embeddings~~ done (the user prefers written model answers over re-explaining when a concept is not fixed yet).
3. ~~Decision 0006~~ done. Record 0010 (Claude model) when we get to it, or earlier if the user asks.
4. Download the documents into `data/documents/` (the user or Claude, with permission):
   - CLT: https://www2.senado.leg.br/bdsf/bitstream/handle/id/799978/CLT_normas_correlatas_8ed.pdf (Senado, 8th edition, updated Sept 2025)
   - Guide: https://www.trt4.jus.br/portais/media/503644143/Cartilha_Direito_e_Obrigacoes_no_Trabalho_site.pdf (TRT4, 2026)
   - Guide: https://mpt.mp.br/pgt/publicacoes/cartilhas/cartilha-direitos-das-trabalhadoras-domesticas/@@display-file/arquivo_pdf (MPT, domestic workers)
5. The user creates the API keys and sets a monthly spending limit.
6. ~~NestJS project~~ done. Drizzle is wired (`pg` driver, own provider in `adapters/persistence/`, `db:generate` + `db:migrate` with SQL files in `adapters/persistence/migrations/`, `DATABASE_URL` in `.env`). Schema (`collections`, `documents`, `document_chunks` with `vector(1024)`, no vector index yet) written by Claude at the user's request and applied as migration `0000_init`. Decisions 0007 and 0008 done. Next: ingestion (PDF adapter, text cleaning, chunking function, Voyage adapter, ingest use case, `POST /documents`).

## Roadmap

1. Basic RAG (current)
2. Evals
3. Agent + MCP
4. Production: guardrails, cache, BullMQ, cost caps, tracing
5. Deploy, README and a LinkedIn post

## Commands

```bash
cp .env.example .env
docker compose up -d
docker compose exec postgres psql -U rag -d labor_law_rag -c "select extversion from pg_extension where extname = 'vector';"
```
