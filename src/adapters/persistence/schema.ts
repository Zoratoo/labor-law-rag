import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  vector,
  unique,
} from 'drizzle-orm/pg-core';

// Must match the embedding model output size (decision 0006: voyage-4, 1024).
export const EMBEDDING_DIMENSIONS = 1024;

// A group of documents on one topic and in one language (for example clt-br).
export const collections = pgTable('collections', {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull().unique(),
  language: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

// An ingested file. content_hash detects a file that was already ingested.
export const documents = pgTable('documents', {
  id: uuid().primaryKey().defaultRandom(),
  collectionId: uuid()
    .notNull()
    .references(() => collections.id, { onDelete: 'cascade' }),
  fileName: text().notNull(),
  contentHash: text().notNull().unique('documents_content_hash_unique'),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

// A piece of a document with its embedding, the unit that retrieval returns.
// The vector index is added with decision 0009.
export const documentChunks = pgTable(
  'document_chunks',
  {
    id: uuid().primaryKey().defaultRandom(),
    documentId: uuid()
      .notNull()
      .references(() => documents.id, { onDelete: 'cascade' }),
    chunkIndex: integer().notNull(),
    content: text().notNull(),
    article: text(),
    page: integer().notNull(),
    embedding: vector({ dimensions: EMBEDDING_DIMENSIONS }).notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    unique('document_chunks_document_id_chunk_index_unique').on(
      table.documentId,
      table.chunkIndex,
    ),
  ],
);
