import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrgDesignService {
  constructor(private prisma: PrismaService) {}

  // ========== ORG CHART VERSIONS ==========
  async createVersion(organizationId: string, data: any, userId: string) {
    return this.prisma.orgChartVersion.create({
      data: {
        name: data.name,
        description: data.description,
        isBaseline: data.isBaseline || false,
        organizationId,
        createdById: userId,
      },
    });
  }

  async getVersions(organizationId: string) {
    return this.prisma.orgChartVersion.findMany({
      where: { organizationId },
      include: {
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        _count: {
          select: {
            orgUnits: true,
            positions: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getVersion(id: string) {
    return this.prisma.orgChartVersion.findUnique({
      where: { id },
      include: {
        orgUnits: {
          include: {
            positions: true,
            children: true,
          },
        },
        positions: {
          include: {
            unit: true,
            jobRole: true,
          },
        },
      },
    });
  }

  // ========== ORG UNITS ==========
  async createOrgUnit(organizationId: string, data: any) {
    return this.prisma.orgUnit.create({
      data: {
        name: data.name,
        code: data.code,
        parentId: data.parentId,
        level: data.level || 0,
        unitType: data.unitType || 'DEPARTMENT',
        description: data.description,
        capabilities: data.capabilities || [],
        status: data.status || 'ACTIVE',
        effectiveDate: data.effectiveDate,
        headPositionId: data.headPositionId,
        organizationId,
        versionId: data.versionId,
      },
      include: {
        parent: true,
        children: true,
        positions: true,
      },
    });
  }

  async getOrgUnits(organizationId: string, versionId?: string) {
    const where: any = { organizationId };
    if (versionId) {
      where.versionId = versionId;
    }

    return this.prisma.orgUnit.findMany({
      where,
      include: {
        parent: true,
        children: true,
        positions: {
          include: {
            jobRole: true,
          },
        },
      },
      orderBy: { level: 'asc' },
    });
  }

  async getOrgUnit(id: string) {
    return this.prisma.orgUnit.findUnique({
      where: { id },
      include: {
        parent: true,
        children: true,
        positions: {
          include: {
            jobRole: true,
            directReports: true,
          },
        },
      },
    });
  }

  async updateOrgUnit(id: string, data: any) {
    return this.prisma.orgUnit.update({
      where: { id },
      data: {
        name: data.name,
        code: data.code,
        parentId: data.parentId,
        level: data.level,
        unitType: data.unitType,
        description: data.description,
        capabilities: data.capabilities,
        status: data.status,
        effectiveDate: data.effectiveDate,
        headPositionId: data.headPositionId,
      },
      include: {
        parent: true,
        children: true,
        positions: true,
      },
    });
  }

  async deleteOrgUnit(id: string) {
    return this.prisma.orgUnit.delete({
      where: { id },
    });
  }

  // ========== POSITIONS ==========
  async createPosition(organizationId: string, data: any) {
    return this.prisma.position.create({
      data: {
        title: data.title,
        code: data.code,
        unitId: data.unitId,
        reportsToId: data.reportsToId,
        jobRoleId: data.jobRoleId,
        employeeId: data.employeeId,
        status: data.status || 'VACANT',
        fte: data.fte || 1.0,
        location: data.location,
        organizationId,
        versionId: data.versionId,
      },
      include: {
        unit: true,
        reportsTo: true,
        jobRole: true,
      },
    });
  }

  async getPositions(organizationId: string, versionId?: string) {
    const where: any = { organizationId };
    if (versionId) {
      where.versionId = versionId;
    }

    return this.prisma.position.findMany({
      where,
      include: {
        unit: true,
        reportsTo: true,
        jobRole: true,
        directReports: true,
      },
    });
  }

  async updatePosition(id: string, data: any) {
    return this.prisma.position.update({
      where: { id },
      data,
      include: {
        unit: true,
        reportsTo: true,
        jobRole: true,
      },
    });
  }

  async deletePosition(id: string) {
    return this.prisma.position.delete({
      where: { id },
    });
  }

  // ========== ANALYTICS ==========
  async getOrgAnalytics(organizationId: string, versionId?: string) {
    const where: any = { organizationId };
    if (versionId) {
      where.versionId = versionId;
    }

    const [units, positions, spanOfControl] = await Promise.all([
      this.prisma.orgUnit.findMany({ where }),
      this.prisma.position.findMany({ where, include: { directReports: true } }),
      this.calculateSpanOfControl(organizationId, versionId),
    ]);

    const vacantPositions = positions.filter(p => p.status === 'VACANT').length;
    const filledPositions = positions.filter(p => p.status === 'FILLED').length;
    const totalFTE = positions.reduce((sum, p) => sum + p.fte, 0);

    return {
      totalUnits: units.length,
      totalPositions: positions.length,
      vacantPositions,
      filledPositions,
      totalFTE,
      spanOfControl,
      hierarchyDepth: Math.max(...units.map(u => u.level), 0) + 1,
    };
  }

  private async calculateSpanOfControl(organizationId: string, versionId?: string) {
    const where: any = { organizationId };
    if (versionId) {
      where.versionId = versionId;
    }

    const positions = await this.prisma.position.findMany({
      where,
      include: {
        directReports: true,
      },
    });

    const spans = positions
      .filter(p => p.directReports.length > 0)
      .map(p => p.directReports.length);

    if (spans.length === 0) return { avg: 0, min: 0, max: 0 };

    return {
      avg: spans.reduce((a, b) => a + b, 0) / spans.length,
      min: Math.min(...spans),
      max: Math.max(...spans),
    };
  }
}
