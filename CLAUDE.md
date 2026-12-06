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
| 0004 | TS strict + ESLint/Prettier, kebab-case files with role suffix, camelCase variables, snake_case plural tables, Conventional Commits, no Husky for now | `docs/decisions/0004-code-conventions.md` |
| 0005 | Drizzle ORM (native pgvector support), only inside `adapters/persistence` | `docs/decisions/0005-drizzle-orm.md` |

Quick reference of all conventions: `docs/CONVENTIONS.md`.

## Decisions still open (phase 1)

| # | Decision | Notes |
|---|----------|-------|
| 0006 | Embedding model | Anthropic has no embedding model. Options: Voyage AI (recommended by Anthropic, access via MongoDB Atlas keys), OpenAI embeddings, or an open model run locally (e.g. bge-m3 via Ollama, free, good in Portuguese). The user should first study what an embedding is and what cosine similarity measures. |
| 0007 | Chunking strategy | Fixed size with overlap vs by CLT article vs recursive |
| 0008 | PDF extraction | pdf-parse vs pdfjs-dist vs official HTML of the law |
| 0009 | Similarity search | Cosine vs inner product, top-k, HNSW vs IVFFlat |
| 0010 | Answer model and prompt | **The user wants a Claude model.** Strong candidate: Claude Haiku 5.5 (`claude-haiku-5-5`, US$0.10 / US$0.50 per 1M input/output tokens). Check current models before recording. The API is billed in the Anthropic Console, separately from a Claude subscription. |

## Current state

- Folder: `~/Documents/labor-law-rag`, git initialized on `main`, **no commits yet**.
- Done:
  - `docker-compose.yml`: Postgres 17 with pgvector 0.8.7 on port 5433, with the `vector` extension created by `db/init/001_vector_extension.sql`.
  - `.env.example` and `.env`, both without keys.
  - `.gitignore`, `README.md`, ADRs 0001 to 0005, `docs/CONVENTIONS.md`, `docs/phase-1-plan.md` (requirements, acceptance criteria, weekly tasks).
  - `docs/progress/TEMPLATE.md`: the step log template.
- No NestJS code yet.
- `data/documents/` is empty.
- The user keeps a study diary in Portuguese **outside the repo** at `~/Documents/RoadMap/diario-ia/` (template `MODELO.md`).
- Docs and `.env.example` are provider-neutral (`EMBEDDING_API_KEY`, `LLM_API_KEY`, `<provider>/` adapters). The user's local `.env` may still have `OPENAI_API_KEY`; they update it themselves.

## Next steps (Week 1 of phase 1)

1. The user skims ADRs 0003 to 0005 and CONVENTIONS, then makes the first commit (suggested: `docs: add project plan, conventions and decision records`) after checking `.env` is not staged.
2. The user studies embeddings and cosine similarity (about 30 minutes) and explains them back.
3. Present the options for decision 0006 and record the chosen one. Record 0010 (Claude model) when we get to it, or earlier if the user asks.
4. Download the documents into `data/documents/` (the user or Claude, with permission):
   - CLT: https://www2.senado.leg.br/bdsf/bitstream/handle/id/799978/CLT_normas_correlatas_8ed.pdf (Senado, 8th edition, updated Sept 2025)
   - Guide: https://www.trt4.jus.br/portais/media/503644143/Cartilha_Direito_e_Obrigacoes_no_Trabalho_site.pdf (TRT4, 2026)
   - Guide: https://mpt.mp.br/pgt/publicacoes/cartilhas/cartilha-direitos-das-trabalhadoras-domesticas/@@display-file/arquivo_pdf (MPT, domestic workers)
5. The user creates the API keys and sets a monthly spending limit.
6. Create the NestJS project with the hexagonal layout and strict TS, then set up Drizzle and the first migration.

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
