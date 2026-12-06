# 0002: Labor law as the topic, multi-dataset design, English repository

## Context

The project is a portfolio piece for AI engineering roles in Brazil and abroad. A topic tied only to Brazil is easy for Brazilian recruiters to understand but less relevant abroad.

## Options

1. Brazilian labor law (CLT) only.
2. CLT first, with an engine that accepts any dataset and a repository written in English.
3. Switch to an English-only topic (for example SEC 10-K filings or open-source documentation).

## Decision

Option 2. Start with the CLT, keep the retrieval engine independent of the dataset, and write the repository in English.

## Reasons

- Brazilian recruiters understand the use case right away; recruiters abroad can read the repository.
- Keeping the engine generic allows adding an English dataset later (for example US labor law), which makes it possible to compare answer quality across two languages in the evals. Few portfolio projects test multilingual RAG.
- English-only topics such as 10-K filings are common in portfolios and lose the Portuguese angle.

## Consequences

- Each chunk stores which collection and language it belongs to.
- Code, README and decision records are in English. Study notes can stay in Portuguese.
