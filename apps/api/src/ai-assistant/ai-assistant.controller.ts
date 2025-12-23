import { Controller, Get, Post, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AIAssistantService } from './ai-assistant.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('ai-assistant')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('ai-assistant')
export class AIAssistantController {
  constructor(private aiAssistantService: AIAssistantService) {}

  @ApiOperation({ summary: 'Create conversation' })
  @Post('conversations')
  async createConversation(@Request() req, @Body() data: any) {
    return this.aiAssistantService.createConversation(req.user.userId, req.user.organizationId, data);
  }

  @ApiOperation({ summary: 'Get user conversations' })
  @Get('conversations')
  async getConversations(@Request() req) {
    return this.aiAssistantService.getConversations(req.user.userId);
  }

  @ApiOperation({ summary: 'Get conversation by ID' })
  @Get('conversations/:id')
  async getConversation(@Param('id') id: string) {
    return this.aiAssistantService.getConversation(id);
  }

  @ApiOperation({ summary: 'Send message' })
  @Post('conversations/:id/messages')
  async sendMessage(@Param('id') id: string, @Request() req, @Body() data: { content: string }) {
    return this.aiAssistantService.sendMessage(id, req.user.userId, data.content);
  }

  @ApiOperation({ summary: 'Generate job description with AI' })
  @Post('generate/job-description')
  async generateJobDescription(@Request() req, @Body() data: { roleId: string }) {
    return this.aiAssistantService.generateJobDescription(data.roleId, req.user.userId);
  }
}
