import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JobArchitectService } from './job-architect.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('job-architect')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('job-architect')
export class JobArchitectController {
  constructor(private jobArchitectService: JobArchitectService) {}

  // ========== JOB FAMILIES ==========
  @ApiOperation({ summary: 'Create job family' })
  @Post('families')
  async createJobFamily(@Request() req, @Body() data: any) {
    return this.jobArchitectService.createJobFamily(req.user.organizationId, data);
  }

  @ApiOperation({ summary: 'Get all job families' })
  @Get('families')
  async getJobFamilies(@Request() req) {
    return this.jobArchitectService.getJobFamilies(req.user.organizationId);
  }

  @ApiOperation({ summary: 'Update job family' })
  @Put('families/:id')
  async updateJobFamily(@Param('id') id: string, @Body() data: any) {
    return this.jobArchitectService.updateJobFamily(id, data);
  }

  @ApiOperation({ summary: 'Delete job family' })
  @Delete('families/:id')
  async deleteJobFamily(@Param('id') id: string) {
    return this.jobArchitectService.deleteJobFamily(id);
  }

  // ========== JOB ROLES ==========
  @ApiOperation({ summary: 'Create job role' })
  @Post('roles')
  async createJobRole(@Request() req, @Body() data: any) {
    return this.jobArchitectService.createJobRole(req.user.organizationId, data);
  }

  @ApiOperation({ summary: 'Get all job roles' })
  @Get('roles')
  async getJobRoles(@Request() req, @Query('familyId') familyId?: string) {
    return this.jobArchitectService.getJobRoles(req.user.organizationId, familyId);
  }

  @ApiOperation({ summary: 'Get job role by ID' })
  @Get('roles/:id')
  async getJobRole(@Param('id') id: string) {
    return this.jobArchitectService.getJobRole(id);
  }

  @ApiOperation({ summary: 'Update job role' })
  @Put('roles/:id')
  async updateJobRole(@Param('id') id: string, @Body() data: any) {
    return this.jobArchitectService.updateJobRole(id, data);
  }

  @ApiOperation({ summary: 'Delete job role' })
  @Delete('roles/:id')
  async deleteJobRole(@Param('id') id: string) {
    return this.jobArchitectService.deleteJobRole(id);
  }

  // ========== JOB DESCRIPTIONS ==========
  @ApiOperation({ summary: 'Create job description' })
  @Post('descriptions')
  async createJobDescription(@Request() req, @Body() data: any) {
    return this.jobArchitectService.createJobDescription({
      ...data,
      organizationId: req.user.organizationId,
    });
  }

  @ApiOperation({ summary: 'Get job descriptions for a role' })
  @Get('roles/:roleId/descriptions')
  async getJobDescriptions(@Param('roleId') roleId: string) {
    return this.jobArchitectService.getJobDescriptions(roleId);
  }

  // ========== KPIs ==========
  @ApiOperation({ summary: 'Create KPI' })
  @Post('kpis')
  async createKPI(@Body() data: any) {
    return this.jobArchitectService.createKPI(data);
  }

  @ApiOperation({ summary: 'Get KPIs for a role' })
  @Get('roles/:roleId/kpis')
  async getKPIs(@Param('roleId') roleId: string) {
    return this.jobArchitectService.getKPIs(roleId);
  }

  @ApiOperation({ summary: 'Delete KPI' })
  @Delete('kpis/:id')
  async deleteKPI(@Param('id') id: string) {
    return this.jobArchitectService.deleteKPI(id);
  }
}
