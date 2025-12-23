import { Module } from '@nestjs/common';
import { OrgDesignService } from './org-design.service';
import { OrgDesignController } from './org-design.controller';

@Module({
  controllers: [OrgDesignController],
  providers: [OrgDesignService],
  exports: [OrgDesignService],
})
export class OrgDesignModule {}
