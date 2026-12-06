# 0008: unpdf for PDF text extraction

## Context

The documents are PDFs. A PDF stores glyphs with positions, not running text, so the extractor has to rebuild lines in reading order. The CLT edition we use (Senado, 8th edition, 173 pages) is laid out in two columns, and every page repeats a header with the page number.

Citations (FR3) show the page of each passage, so the extractor must return text per page.

A quick test on page 30 of the CLT compared the options.

## Options

- **`unpdf`:** a small ESM wrapper around Mozilla's `pdfjs`. Returns one string per page with `extractText(pdf, { mergePages: false })`. In the test it read all 173 pages and kept the two columns in the right order. It also exposes `pdfjs` for lower-level access.
- **`pdf-parse`:** the most common choice in tutorials, also built on `pdfjs`. Adds nothing over `unpdf` for our needs and bundles its own `pdfjs` version, which clashed with another copy in the test.
- **`pdfjs-dist` directly:** full control, with each text item and its x/y position, but much more code for what `unpdf` already does.
- **Official HTML of the CLT (Planalto):** clean text with clear article markers, but no page numbers, no related norms, and the guides would still be PDFs, so ingestion would need two paths.

## Decision

`unpdf`, extracting text page by page.

## Reasons

- It handles the two hard parts, column order and page split, with a simple ESM API that fits the NestJS 12 project.
- One extraction path for every document, the CLT and the guides alike.
- If position-level control is ever needed (for example to drop headers by their y position), `pdfjs` is reachable through `unpdf` without changing libraries.

## Consequences

- `unpdf` lives only in `src/adapters/pdf/`, behind a port that returns the text of each page with its page number.
- The raw text still needs cleaning before chunking: the repeated header with the page number glued to it (`30Consolidação das Leis do Trabalho – CLT e normas correlatas`), lines broken in the middle of sentences, and `§ 1o` where the source has `§ 1º`. That cleaning is part of the chunking work (decision 0007).
