import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { OrganizationsModule } from './organizations/organizations.module';
import { OrgDesignModule } from './org-design/org-design.module';
import { JobArchitectModule } from './job-architect/job-architect.module';
import { SkillSenseModule } from './skill-sense/skill-sense.module';
import { WorkforcePlanningModule } from './workforce-planning/workforce-planning.module';
import { PathwayNavigatorModule } from './pathway-navigator/pathway-navigator.module';
import { ScenariosModule } from './scenarios/scenarios.module';
import { ReportsModule } from './reports/reports.module';
import { AIAssistantModule } from './ai-assistant/ai-assistant.module';
import { IntegrationsModule } from './integrations/integrations.module';
import { AuditModule } from './audit/audit.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    OrganizationsModule,
    OrgDesignModule,
    JobArchitectModule,
    SkillSenseModule,
    WorkforcePlanningModule,
    PathwayNavigatorModule,
    ScenariosModule,
    ReportsModule,
    AIAssistantModule,
    IntegrationsModule,
    AuditModule,
  ],
})
export class AppModule {}
