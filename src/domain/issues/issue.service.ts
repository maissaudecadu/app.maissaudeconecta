import { prisma } from '@/lib/prisma';

type IssueInput = {
  title: string;
  description: string;
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  entity?: string;
  entityId?: string;
};

export async function createOperationalIssue(input: IssueInput) {
  return prisma.operationalIssue.create({
    data: {
      title: input.title,
      description: input.description,
      severity: input.severity ?? 'MEDIUM',
      entity: input.entity,
      entityId: input.entityId,
    },
  });
}

export async function listOpenOperationalIssues() {
  return prisma.operationalIssue.findMany({
    where: {
      status: {
        in: ['OPEN', 'IN_PROGRESS'],
      },
    },
    orderBy: [
      { severity: 'desc' },
      { createdAt: 'desc' },
    ],
  });
}
