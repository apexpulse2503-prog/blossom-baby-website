import { Injectable, NotFoundException } from '@nestjs/common';
import { IncidentStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import { AuditService } from '../audit/audit.service';
import { MonitoringService } from '../monitoring/monitoring.service';

@Injectable()
export class OperationsService {
  constructor(private readonly prisma: PrismaService, private readonly monitoring: MonitoringService, private readonly queues: QueueService, private readonly audit: AuditService) {}

  async status() {
    const health = await this.monitoring.health();
    const queue = await this.queues.health().catch(() => ({ enabled: true, status: 'down', queues: [] }));
    const level = health.status === 'ok' && queue.status !== 'down' ? 'PASS' : health.status === 'degraded' ? 'WARNING' : 'FAIL';
    return { level, health, queue, checkedAt: new Date().toISOString() };
  }

  incidents(status?: IncidentStatus) { return this.prisma.incident.findMany({ where: status ? { status } : undefined, orderBy: { createdAt: 'desc' }, take: 200 }); }
  async createIncident(input: { title: string; severity: import('@prisma/client').IncidentSeverity; description?: string; service?: string; environment?: string }, actorId: string) {
    const incident = await this.prisma.incident.create({ data: input });
    await this.prisma.incidentTimeline.create({ data: { incidentId: incident.id, actorId, event: 'incident.created', note: input.description } });
    await this.audit.record({ actorId, event: 'operations.incident_created', resource: 'incident', resourceId: incident.id, metadata: { severity: input.severity, service: input.service } });
    return incident;
  }
  async updateIncident(id: string, input: { status: IncidentStatus; note?: string }, actorId: string) {
    const existing = await this.prisma.incident.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Incident not found');
    const resolved = input.status === IncidentStatus.RESOLVED || input.status === IncidentStatus.CLOSED;
    const incident = await this.prisma.incident.update({ where: { id }, data: { status: input.status, resolvedAt: resolved ? new Date() : undefined } });
    await this.prisma.incidentTimeline.create({ data: { incidentId: id, actorId, event: `incident.${input.status.toLowerCase()}`, note: input.note } });
    await this.audit.record({ actorId, event: 'operations.incident_updated', resource: 'incident', resourceId: id, metadata: { status: input.status } });
    return incident;
  }

  async scheduleMaintenance() {
    const schedules = await Promise.all([
      this.queues.schedule('analytics', 'retention-rollup', {}, '20 2 * * *'),
      this.queues.schedule('notifications', 'retention-cleanup', {}, '35 2 * * *'),
      this.queues.schedule('automation', 'session-cleanup', {}, '50 2 * * *'),
      this.queues.schedule('automation', 'campaign-lifecycle', {}, '*/5 * * * *'),
      this.queues.schedule('reports', 'backup-verification', {}, '10 3 * * 1'),
    ]);
    return { scheduled: schedules.length };
  }

  async retentionPreview(days = 90) {
    const before = new Date(Date.now() - Math.min(Math.max(days, 90), 3650) * 86_400_000);
    const [audit, notifications, analytics] = await Promise.all([
      this.prisma.auditLog.count({ where: { occurredAt: { lt: before } } }),
      this.prisma.notification.count({ where: { createdAt: { lt: before } } }),
      this.prisma.adImpression.count({ where: { occurredAt: { lt: before } } }),
    ]);
    return { before, policyDays: days, candidates: { audit, notifications, impressions: analytics }, action: 'archive-before-delete' };
  }
}
