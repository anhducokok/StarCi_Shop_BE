import { Module } from '@nestjs/common';
import { HealthController } from '../http/health.controller';
import { HealthService } from '../domain/health.service';
import { DbRepository } from '../data/health.repository';

@Module({
  controllers: [HealthController],
  providers: [HealthService, DbRepository],
})
export class HealthModule {}
