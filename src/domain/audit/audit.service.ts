import { prisma } from '@/lib/prisma';
import { AuditAction } from '@prisma/client';

type AuditInput = {
  userId?: string;
  action: AuditAction;
  entity: string;
  entityId: string;
  reason?: string;
  before?: unknown;
  after?: unknown;
  ip?: string;
  userAgent?: string;
};

export async function registerAuditLog(input: AuditInput) {
  return prisma.auditLog.create({
    data: {
      userId: input.userId,
      action: input.action,
      entity: input.entity,
      entityId: input.entityId,
      reason: input.reason,
      before: input.before as object | undefined,
      after: input.after as object | undefined,
      ip: input.ip,
      userAgent: input.userAgent,
    },
  });
}
