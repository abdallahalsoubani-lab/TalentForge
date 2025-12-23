import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SkillSenseService } from './skill-sense.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('skill-sense')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('skill-sense')
export class SkillSenseController {
  constructor(private skillSenseService: SkillSenseService) {}

  // ========== COMPETENCIES ==========
  @ApiOperation({ summary: 'Create competency' })
  @Post('competencies')
  async createCompetency(@Request() req, @Body() data: any) {
    return this.skillSenseService.createCompetency(req.user.organizationId, data);
  }

  @ApiOperation({ summary: 'Get all competencies' })
  @Get('competencies')
  async getCompetencies(@Request() req, @Query('type') type?: string) {
    return this.skillSenseService.getCompetencies(req.user.organizationId, type);
  }

  @ApiOperation({ summary: 'Update competency' })
  @Put('competencies/:id')
  async updateCompetency(@Param('id') id: string, @Body() data: any) {
    return this.skillSenseService.updateCompetency(id, data);
  }

  @ApiOperation({ summary: 'Delete competency' })
  @Delete('competencies/:id')
  async deleteCompetency(@Param('id') id: string) {
    return this.skillSenseService.deleteCompetency(id);
  }

  // ========== SKILLS ==========
  @ApiOperation({ summary: 'Create skill' })
  @Post('skills')
  async createSkill(@Request() req, @Body() data: any) {
    return this.skillSenseService.createSkill(req.user.organizationId, data);
  }

  @ApiOperation({ summary: 'Get all skills' })
  @Get('skills')
  async getSkills(@Request() req, @Query('category') category?: string) {
    return this.skillSenseService.getSkills(req.user.organizationId, category);
  }

  @ApiOperation({ summary: 'Get skill by ID' })
  @Get('skills/:id')
  async getSkill(@Param('id') id: string) {
    return this.skillSenseService.getSkill(id);
  }

  @ApiOperation({ summary: 'Update skill' })
  @Put('skills/:id')
  async updateSkill(@Param('id') id: string, @Body() data: any) {
    return this.skillSenseService.updateSkill(id, data);
  }

  @ApiOperation({ summary: 'Delete skill' })
  @Delete('skills/:id')
  async deleteSkill(@Param('id') id: string) {
    return this.skillSenseService.deleteSkill(id);
  }

  // ========== ANALYTICS ==========
  @ApiOperation({ summary: 'Get skills analytics' })
  @Get('analytics')
  async getSkillsAnalytics(@Request() req) {
    return this.skillSenseService.getSkillsAnalytics(req.user.organizationId);
  }
}
