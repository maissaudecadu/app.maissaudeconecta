import { prisma } from '@/lib/prisma';

export function normalizeAgentCode(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

type CreateAgentInput = {
  name: string;
  email?: string;
  phone?: string;
  code: string;
};

export async function listAgents() {
  return prisma.agent.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: {
          customers: true,
          commissions: true,
        },
      },
    },
  });
}

export async function createAgent(input: CreateAgentInput) {
  return prisma.agent.create({
    data: {
      name: input.name,
      email: input.email || undefined,
      phone: input.phone,
      code: normalizeAgentCode(input.code),
      status: 'ACTIVE',
    },
  });
}
