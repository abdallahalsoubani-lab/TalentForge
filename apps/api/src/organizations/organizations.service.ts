import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrganizationsService {
  constructor(private prisma: PrismaService) {}

  async findOne(id: string) {
    return this.prisma.organization.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            users: true,
            projects: true,
            orgUnits: true,
            positions: true,
          },
        },
      },
    });
  }

  async update(id: string, updateData: any) {
    return this.prisma.organization.update({
      where: { id },
      data: updateData,
    });
  }

  async getStats(organizationId: string) {
    const [users, projects, orgUnits, positions, jobRoles] = await Promise.all([
      this.prisma.user.count({ where: { organizationId } }),
      this.prisma.project.count({ where: { organizationId } }),
      this.prisma.orgUnit.count({ where: { organizationId } }),
      this.prisma.position.count({ where: { organizationId } }),
      this.prisma.jobRole.count({ where: { organizationId } }),
    ]);

    return {
      users,
      projects,
      orgUnits,
      positions,
      jobRoles,
    };
  }
}
