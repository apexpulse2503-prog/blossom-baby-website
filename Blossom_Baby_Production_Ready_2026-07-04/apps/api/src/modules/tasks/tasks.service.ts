import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { FamilyService } from '../family/family.service';
import type { CreateTaskDto, UpdateTaskDto } from '../orchestration/dto/orchestration.dto';
@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService, private readonly families: FamilyService) {}
  async create(userId: string, dto: CreateTaskDto) {
    await this.families.assertPermission(dto.familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.familyTask.create({ data: {
      familyId: dto.familyId, childId: dto.childId, pregnancyId: dto.pregnancyId,
      title: dto.title, description: dto.description, category: dto.category, priority: dto.priority ?? 0,
      dueAt: dto.dueAt ? new Date(dto.dueAt) : undefined, recurrenceRule: dto.recurrenceRule,
      assignedTo: dto.assignedTo, createdBy: userId,
    } });
  }
  async list(familyId: string, userId: string) {
    await this.families.assertPermission(familyId, userId);
    return this.prisma.familyTask.findMany({ where: { familyId }, orderBy: [{ status: 'asc' }, { priority: 'desc' }, { dueAt: 'asc' }] });
  }
  async update(id: string, userId: string, dto: UpdateTaskDto) {
    const task = await this.prisma.familyTask.findUniqueOrThrow({ where: { id } });
    await this.families.assertPermission(task.familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.familyTask.update({ where: { id }, data: {
      status: dto.status, assignedTo: dto.assignedTo, dueAt: dto.dueAt ? new Date(dto.dueAt) : undefined,
      completedAt: dto.status === 'COMPLETED' ? new Date() : undefined,
    } });
  }
}
