import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrgDesignService } from './org-design.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('org-design')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('org-design')
export class OrgDesignController {
  constructor(private orgDesignService: OrgDesignService) {}

  // ========== VERSIONS ==========
  @ApiOperation({ summary: 'Create org chart version' })
  @Post('versions')
  async createVersion(@Request() req, @Body() data: any) {
    return this.orgDesignService.createVersion(req.user.organizationId, data, req.user.userId);
  }

  @ApiOperation({ summary: 'Get all org chart versions' })
  @Get('versions')
  async getVersions(@Request() req) {
    return this.orgDesignService.getVersions(req.user.organizationId);
  }

  @ApiOperation({ summary: 'Get org chart version by ID' })
  @Get('versions/:id')
  async getVersion(@Param('id') id: string) {
    return this.orgDesignService.getVersion(id);
  }

  // ========== ORG UNITS ==========
  @ApiOperation({ summary: 'Create org unit' })
  @Post('units')
  async createOrgUnit(@Request() req, @Body() data: any) {
    return this.orgDesignService.createOrgUnit(req.user.organizationId, data);
  }

  @ApiOperation({ summary: 'Get all org units' })
  @Get('units')
  async getOrgUnits(@Request() req, @Query('versionId') versionId?: string) {
    return this.orgDesignService.getOrgUnits(req.user.organizationId, versionId);
  }

  @ApiOperation({ summary: 'Get org unit by ID' })
  @Get('units/:id')
  async getOrgUnit(@Param('id') id: string) {
    return this.orgDesignService.getOrgUnit(id);
  }

  @ApiOperation({ summary: 'Update org unit' })
  @Put('units/:id')
  async updateOrgUnit(@Param('id') id: string, @Body() data: any) {
    return this.orgDesignService.updateOrgUnit(id, data);
  }

  @ApiOperation({ summary: 'Delete org unit' })
  @Delete('units/:id')
  async deleteOrgUnit(@Param('id') id: string) {
    return this.orgDesignService.deleteOrgUnit(id);
  }

  // ========== POSITIONS ==========
  @ApiOperation({ summary: 'Create position' })
  @Post('positions')
  async createPosition(@Request() req, @Body() data: any) {
    return this.orgDesignService.createPosition(req.user.organizationId, data);
  }

  @ApiOperation({ summary: 'Get all positions' })
  @Get('positions')
  async getPositions(@Request() req, @Query('versionId') versionId?: string) {
    return this.orgDesignService.getPositions(req.user.organizationId, versionId);
  }

  @ApiOperation({ summary: 'Update position' })
  @Put('positions/:id')
  async updatePosition(@Param('id') id: string, @Body() data: any) {
    return this.orgDesignService.updatePosition(id, data);
  }

  @ApiOperation({ summary: 'Delete position' })
  @Delete('positions/:id')
  async deletePosition(@Param('id') id: string) {
    return this.orgDesignService.deletePosition(id);
  }

  // ========== ANALYTICS ==========
  @ApiOperation({ summary: 'Get org analytics' })
  @Get('analytics')
  async getOrgAnalytics(@Request() req, @Query('versionId') versionId?: string) {
    return this.orgDesignService.getOrgAnalytics(req.user.organizationId, versionId);
  }
}
