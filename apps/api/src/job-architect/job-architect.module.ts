import { Module } from '@nestjs/common';
import { JobArchitectService } from './job-architect.service';
import { JobArchitectController } from './job-architect.controller';

@Module({
  controllers: [JobArchitectController],
  providers: [JobArchitectService],
  exports: [JobArchitectService],
})
export class JobArchitectModule {}
