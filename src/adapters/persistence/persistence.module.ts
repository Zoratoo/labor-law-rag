import { Inject, Module, OnApplicationShutdown } from '@nestjs/common';
import pg from 'pg';
import {
  DATABASE,
  DATABASE_POOL,
  databasePoolProvider,
  databaseProvider,
} from './database.provider.js';

// The only place that knows about Drizzle and pg. Repositories that implement
// the core ports are added here and exported.
@Module({
  providers: [databasePoolProvider, databaseProvider],
  exports: [DATABASE],
})
export class PersistenceModule implements OnApplicationShutdown {
  constructor(@Inject(DATABASE_POOL) private readonly pool: pg.Pool) {}

  async onApplicationShutdown(): Promise<void> {
    await this.pool.end();
  }
}
