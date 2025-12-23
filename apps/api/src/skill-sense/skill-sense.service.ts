import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SkillSenseService {
  constructor(private prisma: PrismaService) {}

  // ========== COMPETENCIES ==========
  async createCompetency(organizationId: string, data: any) {
    return this.prisma.competency.create({
      data: {
        name: data.name,
        code: data.code,
        category: data.category,
        description: data.description,
        type: data.type || 'TECHNICAL',
        organizationId,
      },
    });
  }

  async getCompetencies(organizationId: string, type?: string) {
    const where: any = { organizationId };
    if (type) {
      where.type = type;
    }

    return this.prisma.competency.findMany({
      where,
      include: {
        _count: {
          select: {
            jobCompetencies: true,
            courses: true,
          },
        },
      },
    });
  }

  async updateCompetency(id: string, data: any) {
    return this.prisma.competency.update({
      where: { id },
      data,
    });
  }

  async deleteCompetency(id: string) {
    return this.prisma.competency.delete({
      where: { id },
    });
  }

  // ========== SKILLS ==========
  async createSkill(organizationId: string, data: any) {
    return this.prisma.skill.create({
      data: {
        name: data.name,
        description: data.description,
        category: data.category,
        subcategory: data.subcategory,
        proficiencyLevels: data.proficiencyLevels,
        organizationId,
      },
    });
  }

  async getSkills(organizationId: string, category?: string) {
    const where: any = { organizationId };
    if (category) {
      where.category = category;
    }

    return this.prisma.skill.findMany({
      where,
      include: {
        _count: {
          select: {
            courses: true,
            certificates: true,
          },
        },
      },
    });
  }

  async getSkill(id: string) {
    return this.prisma.skill.findUnique({
      where: { id },
      include: {
        courses: {
          include: {
            course: true,
          },
        },
        certificates: {
          include: {
            certificate: true,
          },
        },
      },
    });
  }

  async updateSkill(id: string, data: any) {
    return this.prisma.skill.update({
      where: { id },
      data,
    });
  }

  async deleteSkill(id: string) {
    return this.prisma.skill.delete({
      where: { id },
    });
  }

  // ========== ANALYTICS ==========
  async getSkillsAnalytics(organizationId: string) {
    const [skills, competencies, categories] = await Promise.all([
      this.prisma.skill.count({ where: { organizationId } }),
      this.prisma.competency.count({ where: { organizationId } }),
      this.prisma.skill.groupBy({
        by: ['category'],
        where: { organizationId },
        _count: true,
      }),
    ]);

    return {
      totalSkills: skills,
      totalCompetencies: competencies,
      skillsByCategory: categories.map(c => ({
        category: c.category,
        count: c._count,
      })),
    };
  }
}
