import { Module } from '@nestjs/common';
import { SkillSenseService } from './skill-sense.service';
import { SkillSenseController } from './skill-sense.controller';

@Module({
  controllers: [SkillSenseController],
  providers: [SkillSenseService],
  exports: [SkillSenseService],
})
export class SkillSenseModule {}
