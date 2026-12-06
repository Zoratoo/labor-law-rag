# 0006: Voyage AI voyage-4 as the starting embedding model

## Context

Retrieval quality depends on the embedding model: it decides which CLT passages end up close to a user's question. The corpus is legal text in Portuguese, and questions are written by lay people, so the model must match informal wording to formal legal language.

Anthropic, the answer model provider, has no embedding model. Cost is not a real constraint: the whole corpus is around 1 to 2 million tokens, so embedding it costs cents with any hosted option.

The right way to choose an embedding model is to measure several on our own data (questions with the expected passages, recall@k, MRR). That needs a working pipeline, an eval set and a final chunking strategy, which only exist in phase 2. This decision picks a reasonable starting point.

## Options

- **Voyage AI `voyage-4` (hosted):** US$0.06 per 1M tokens with 200M free tokens, output size of 256, 512, 1024 or 2048, 32K token context, multilingual, recommended by Anthropic. Needs another account and API key.
- **OpenAI `text-embedding-3-small` (hosted):** US$0.02 per 1M tokens, 1536 dimensions, widely used in tutorials. Older model (2024) and another vendor only for embeddings.
- **`bge-m3` via Ollama (open model, local):** free, 1024 dimensions, 8K token context, no key or internet needed. Ollama to install and maintain, slower ingestion on CPU, and likely lower quality in Portuguese than the best hosted models (no Portuguese benchmark found to confirm).

## Decision

Voyage AI `voyage-4` with 1024 dimensions, as the starting model. The final choice comes from the phase 2 evals.

## Reasons

- Best expected quality at no real cost, since the corpus fits in the free tier.
- Stays in the ecosystem Anthropic recommends, next to a Claude answer model.
- 1024 dimensions keep storage and search lighter than 2048, with a quality loss we can measure later. It also matches `bge-m3`, which keeps a later comparison simple.

## Consequences

- The Voyage client lives only in `src/adapters/voyage/`, behind `EmbeddingPort`. Swapping models means a new adapter and re-embedding the corpus.
- The chunk embedding column is `vector(1024)`.
- Chunks are embedded with `input_type: "document"` and questions with `input_type: "query"`, which is how Voyage expects retrieval to be done. Both must always use the same model and dimension.
- The API key goes in `.env` as `VOYAGE_API_KEY`.
- Phase 2 compares `voyage-4` against `bge-m3` (and possibly OpenAI) on the same eval set, and this record is updated or superseded with the result.
