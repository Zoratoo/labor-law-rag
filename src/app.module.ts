import { Module } from '@nestjs/common';
import { HealthController } from './adapters/http/health.controller.js';
import { PersistenceModule } from './adapters/persistence/persistence.module.js';

// Wires ports to adapters. Each port gets its adapter here as the features arrive.
@Module({
  imports: [PersistenceModule],
  controllers: [HealthController],
})
export class AppModule {}
