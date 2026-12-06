# 0007: Hybrid chunking, by article with recursive fallback

## Context

Documents are split into chunks, and each chunk gets its own embedding. The chunk is what retrieval returns and what the answer model reads, so its boundaries decide both retrieval quality and whether a citation can name the article (FR3).

The CLT is structured by article (`Art. 130.`), with items (`I –`) and paragraphs (`§ 1o`, `Parágrafo único.`). A count on the extracted text of our edition found about 900 articles: half are under ~380 characters, 90% under ~1,400, and the longest is ~10,500. The guides (TRT4, MPT) have no articles.

Example, Art. 130 on vacation days: the rule only makes sense with all its items together (30, 24, 18 or 12 days depending on absences).

## Options

- **Fixed size with overlap:** cut every N characters, repeating a tail of each chunk at the start of the next. Simple and works on any text, but ignores the structure: a rule can be cut in half and only the first chunk carries the `Art. X` marker, so later chunks cannot be cited by article.
- **By article:** one chunk per article. Keeps each rule whole and fills the `article` column for free. Sizes vary a lot (long articles dilute the embedding) and the guides have no articles.
- **Recursive:** split on the largest separator first (paragraph, then line, then sentence) and go down a level only when a piece is above the maximum size. Respects text structure and works on any document, but does not know what an article is.

## Decision

A hybrid:

- **CLT and other legal texts:** one chunk per article. An article above the maximum size (starting at ~1,500 characters) is split recursively on its paragraphs and items, and every piece starts with its `Art. X` marker.
- **Guides and texts without articles:** recursive splitting with a maximum size and a small overlap.
- **Before splitting:** remove the repeated page header, join lines broken in the middle of sentences and normalize `§ 1o` to `§ 1º`.
- **Revoked articles** (`Art. 130-A. (Revogado)`) are dropped.

## Reasons

- The article is the natural unit of the law: rules stay whole and citations always name the article.
- The recursive fallback keeps long articles from producing vague embeddings, without losing the article marker.
- One strategy covers both kinds of documents.
- Revoked articles carry no content and would only add noise to retrieval.

## Consequences

- The chunking function is pure (text in, chunks out) and lives in the core, so it can be unit tested with real CLT excerpts.
- Each chunk carries its page. An article that crosses a page break takes the page where it starts.
- The maximum size and overlap are starting values. Phase 2 evals compare other values and, if needed, other strategies.
