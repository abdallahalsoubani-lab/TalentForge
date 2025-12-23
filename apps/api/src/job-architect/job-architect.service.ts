import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JobArchitectService {
  constructor(private prisma: PrismaService) {}

  // ========== JOB FAMILIES ==========
  async createJobFamily(organizationId: string, data: any) {
    return this.prisma.jobFamily.create({
      data: {
        name: data.name,
        code: data.code,
        description: data.description,
        parentId: data.parentId,
        organizationId,
      },
      include: {
        parent: true,
        children: true,
      },
    });
  }

  async getJobFamilies(organizationId: string) {
    return this.prisma.jobFamily.findMany({
      where: { organizationId },
      include: {
        parent: true,
        children: true,
        _count: {
          select: {
            jobRoles: true,
          },
        },
      },
    });
  }

  async updateJobFamily(id: string, data: any) {
    return this.prisma.jobFamily.update({
      where: { id },
      data,
    });
  }

  async deleteJobFamily(id: string) {
    return this.prisma.jobFamily.delete({
      where: { id },
    });
  }

  // ========== JOB ROLES ==========
  async createJobRole(organizationId: string, data: any) {
    return this.prisma.jobRole.create({
      data: {
        title: data.title,
        code: data.code,
        familyId: data.familyId,
        level: data.level,
        grade: data.grade,
        description: data.description,
        responsibilities: data.responsibilities || [],
        accountabilities: data.accountabilities || [],
        requiredSkills: data.requiredSkills || [],
        preferredSkills: data.preferredSkills || [],
        organizationId,
      },
      include: {
        family: true,
      },
    });
  }

  async getJobRoles(organizationId: string, familyId?: string) {
    const where: any = { organizationId };
    if (familyId) {
      where.familyId = familyId;
    }

    return this.prisma.jobRole.findMany({
      where,
      include: {
        family: true,
        _count: {
          select: {
            positions: true,
            jobDescriptions: true,
            kpis: true,
          },
        },
      },
    });
  }

  async getJobRole(id: string) {
    return this.prisma.jobRole.findUnique({
      where: { id },
      include: {
        family: true,
        jobDescriptions: true,
        kpis: true,
        competencies: {
          include: {
            competency: true,
          },
        },
        positions: true,
      },
    });
  }

  async updateJobRole(id: string, data: any) {
    return this.prisma.jobRole.update({
      where: { id },
      data,
      include: {
        family: true,
      },
    });
  }

  async deleteJobRole(id: string) {
    return this.prisma.jobRole.delete({
      where: { id },
    });
  }

  // ========== JOB DESCRIPTIONS ==========
  async createJobDescription(data: any) {
    return this.prisma.jobDescription.create({
      data: {
        roleId: data.roleId,
        title: data.title,
        summary: data.summary,
        responsibilities: data.responsibilities || [],
        requirements: data.requirements || [],
        qualifications: data.qualifications || [],
        generatedByAI: data.generatedByAI || false,
        organizationId: data.organizationId,
      },
    });
  }

  async getJobDescriptions(roleId: string) {
    return this.prisma.jobDescription.findMany({
      where: { roleId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // ========== JOB KPIs ==========
  async createKPI(data: any) {
    return this.prisma.jobKPI.create({
      data: {
        roleId: data.roleId,
        name: data.name,
        description: data.description,
        target: data.target,
        unit: data.unit,
      },
    });
  }

  async getKPIs(roleId: string) {
    return this.prisma.jobKPI.findMany({
      where: { roleId },
    });
  }

  async deleteKPI(id: string) {
    return this.prisma.jobKPI.delete({
      where: { id },
    });
  }
}
