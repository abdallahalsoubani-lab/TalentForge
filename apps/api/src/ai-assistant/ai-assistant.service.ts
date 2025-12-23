import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import OpenAI from 'openai';

@Injectable()
export class AIAssistantService {
  private openai: OpenAI;

  constructor(private prisma: PrismaService) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey !== 'your-openai-api-key-here') {
      this.openai = new OpenAI({ apiKey });
    }
  }

  async createConversation(userId: string, organizationId: string, data: any) {
    return this.prisma.conversation.create({
      data: {
        userId,
        organizationId,
        title: data.title,
        context: data.context || {},
      },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  }

  async getConversations(userId: string) {
    return this.prisma.conversation.findMany({
      where: { userId },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async getConversation(id: string) {
    return this.prisma.conversation.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  }

  async sendMessage(conversationId: string, userId: string, content: string) {
    // Save user message
    await this.prisma.chatMessage.create({
      data: {
        conversationId,
        role: 'USER',
        content,
      },
    });

    // Get conversation context
    const conversation = await this.prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
          take: 10, // Last 10 messages for context
        },
        user: {
          include: {
            organization: true,
          },
        },
      },
    });

    let assistantResponse = '';

    if (this.openai) {
      try {
        // Build messages for OpenAI
        const messages = [
          {
            role: 'system',
            content: `You are Henshaw, an AI assistant for TalentCortex, an HR design and workforce planning platform. You help users with:
- Organizational design and analysis
- Workforce planning and gap analysis
- Job architecture and role design
- Skills and competency management
- Career pathways and learning recommendations
- Scenario modeling and comparisons
- Report generation

Provide helpful, professional, and concise responses. When making recommendations, explain your reasoning.`,
          },
          ...conversation.messages.map(m => ({
            role: m.role.toLowerCase() as 'user' | 'assistant' | 'system',
            content: m.content,
          })),
          {
            role: 'user',
            content,
          },
        ];

        const completion = await this.openai.chat.completions.create({
          model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
          messages: messages as any,
          max_tokens: parseInt(process.env.OPENAI_MAX_TOKENS || '2000', 10),
          temperature: 0.7,
        });

        assistantResponse = completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';

        // Log AI usage
        await this.prisma.aIGovernanceLog.create({
          data: {
            actionType: 'CHAT_COMPLETION',
            parameters: { model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview' },
            result: { response: assistantResponse },
            prompt: content,
            response: assistantResponse,
            tokensUsed: completion.usage?.total_tokens,
            userId,
          },
        });
      } catch (error) {
        console.error('OpenAI API Error:', error);
        assistantResponse = 'I apologize, but I encountered an error processing your request. Please try again.';
      }
    } else {
      // Demo mode response
      assistantResponse = this.generateDemoResponse(content);
    }

    // Save assistant message
    const assistantMessage = await this.prisma.chatMessage.create({
      data: {
        conversationId,
        role: 'ASSISTANT',
        content: assistantResponse,
      },
    });

    // Update conversation timestamp
    await this.prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });

    return assistantMessage;
  }

  private generateDemoResponse(userMessage: string): string {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('org') && (lowerMessage.includes('chart') || lowerMessage.includes('structure'))) {
      return `Based on your organization's structure, I can help you:\n\n1. **Analyze Span of Control**: Your current average span is 5.2, which is within the healthy range of 4-8.\n\n2. **Identify Vacancies**: You have 12 vacant positions that need to be filled.\n\n3. **Optimize Structure**: Consider consolidating two small departments to improve efficiency.\n\nWould you like me to generate a detailed org chart analysis report?`;
    }

    if (lowerMessage.includes('job') && lowerMessage.includes('description')) {
      return `I can help you create AI-generated job descriptions. For best results:\n\n1. Provide the job title and level\n2. Specify the department and reporting structure\n3. List key responsibilities\n4. Include required skills and competencies\n\nWould you like me to draft a job description for a specific role?`;
    }

    if (lowerMessage.includes('skill') && (lowerMessage.includes('gap') || lowerMessage.includes('analysis'))) {
      return `To perform a skills gap analysis, I can:\n\n1. **Compare Current vs. Required Skills**: Identify missing competencies across roles\n2. **Prioritize Development Needs**: Focus on high-impact skill gaps\n3. **Recommend Learning Paths**: Suggest courses and certifications\n\nFor your organization, the top 3 skill gaps are:\n- Data Analytics (15 employees need upskilling)\n- Project Management (12 employees)\n- Digital Transformation (10 employees)\n\nWould you like detailed recommendations?`;
    }

    if (lowerMessage.includes('workforce') && (lowerMessage.includes('plan') || lowerMessage.includes('forecast'))) {
      return `I can assist with workforce planning:\n\n1. **Demand Forecasting**: Project future hiring needs based on growth plans\n2. **Supply Analysis**: Assess current workforce and attrition risks\n3. **Gap Identification**: Highlight shortages by role and location\n\nBased on your current data:\n- Projected shortage of 25 FTEs in Q3 2024\n- High attrition risk in Sales (18% annual rate)\n- Succession gaps for 5 critical leadership positions\n\nWould you like a detailed workforce plan?`;
    }

    if (lowerMessage.includes('scenario') || lowerMessage.includes('compare')) {
      return `I can help you compare scenarios:\n\n1. **Cost Impact Analysis**: Calculate the financial implications of each scenario\n2. **Risk Assessment**: Identify potential challenges and mitigation strategies\n3. **Recommendation**: Suggest the optimal path forward\n\nFor example, comparing Scenario A (Internal Promotion) vs. Scenario B (External Hiring):\n- Cost: A is 30% lower\n- Timeline: B is 40% faster\n- Risk: A has higher succession planning benefits\n\nWould you like me to create a detailed comparison?`;
    }

    return `I'm Henshaw, your AI assistant for TalentCortex. I can help you with:\n\n- **Org Design**: Analyze organizational structures and optimize reporting lines\n- **Job Architecture**: Create job descriptions and define role requirements\n- **Skills Management**: Identify skill gaps and recommend development paths\n- **Workforce Planning**: Forecast demand, analyze supply, and plan hiring\n- **Scenario Modeling**: Compare different organizational scenarios\n- **Career Pathways**: Map career progression and learning journeys\n- **Reports**: Generate insights and analytics\n\nWhat would you like to explore?`;
  }

  async generateJobDescription(roleId: string, userId: string) {
    const role = await this.prisma.jobRole.findUnique({
      where: { id: roleId },
      include: {
        family: true,
        competencies: {
          include: {
            competency: true,
          },
        },
      },
    });

    if (!role) {
      throw new Error('Role not found');
    }

    let generatedDescription: any = {
      title: role.title,
      summary: '',
      responsibilities: [],
      requirements: [],
      qualifications: [],
    };

    if (this.openai) {
      try {
        const prompt = `Generate a professional job description for the role of "${role.title}" in the ${role.family.name} family.

Level: ${role.level || 'N/A'}
Grade: ${role.grade || 'N/A'}
Current Description: ${role.description || 'N/A'}

Please provide:
1. A compelling 2-3 sentence summary
2. 5-7 key responsibilities
3. 5-6 requirements (skills, experience, education)
4. 3-4 preferred qualifications

Format the response as JSON with keys: summary, responsibilities (array), requirements (array), qualifications (array).`;

        const completion = await this.openai.chat.completions.create({
          model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
          messages: [
            {
              role: 'system',
              content: 'You are an expert HR professional creating job descriptions. Provide well-structured, professional content.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          response_format: { type: 'json_object' },
          max_tokens: 1500,
        });

        generatedDescription = JSON.parse(completion.choices[0]?.message?.content || '{}');

        // Log AI usage
        await this.prisma.aIGovernanceLog.create({
          data: {
            actionType: 'GENERATE_JOB_DESCRIPTION',
            parameters: { roleId, roleTitle: role.title },
            result: generatedDescription,
            prompt,
            response: JSON.stringify(generatedDescription),
            tokensUsed: completion.usage?.total_tokens,
            userId,
          },
        });
      } catch (error) {
        console.error('OpenAI API Error:', error);
      }
    }

    // Save job description
    return this.prisma.jobDescription.create({
      data: {
        roleId,
        organizationId: role.organizationId,
        title: generatedDescription.title || role.title,
        summary: generatedDescription.summary || `${role.title} role in ${role.family.name}`,
        responsibilities: generatedDescription.responsibilities || role.responsibilities || [],
        requirements: generatedDescription.requirements || [],
        qualifications: generatedDescription.qualifications || [],
        generatedByAI: !!this.openai,
      },
    });
  }
}
