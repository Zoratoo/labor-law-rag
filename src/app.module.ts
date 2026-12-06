import { Module } from '@nestjs/common';
import { HealthController } from './adapters/http/health.controller.js';

// Wires ports to adapters. Each port gets its adapter here as the features arrive.
@Module({
  controllers: [HealthController],
})
export class AppModule {}
