import { Provider } from '@nestjs/common';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import { requireEnv } from '../../config/env.js';
import * as schema from './schema.js';

export const DATABASE = Symbol('DATABASE');
export const DATABASE_POOL = Symbol('DATABASE_POOL');

export type Database = NodePgDatabase<typeof schema>;

export const databasePoolProvider: Provider = {
  provide: DATABASE_POOL,
  useFactory: (): pg.Pool =>
    new pg.Pool({ connectionString: requireEnv('DATABASE_URL') }),
};

export const databaseProvider: Provider = {
  provide: DATABASE,
  inject: [DATABASE_POOL],
  useFactory: (pool: pg.Pool): Database => drizzle({ client: pool, schema }),
};
