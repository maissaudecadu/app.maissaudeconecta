import { prisma } from '@/lib/prisma';
import { assertCpfBasicFormat } from './customer.rules';

type CreateCustomerInput = {
  fullName: string;
  cpf: string;
  email?: string;
  phone?: string;
  birthDate?: string;
  agentId?: string;
};

export async function listCustomers() {
  return prisma.customer.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      person: true,
      company: true,
      agent: true,
    },
  });
}

export async function createPersonCustomer(input: CreateCustomerInput) {
  const cpf = assertCpfBasicFormat(input.cpf);

  return prisma.customer.create({
    data: {
      type: 'PF',
      status: 'PENDING_PAYMENT',
      agentId: input.agentId || undefined,
      person: {
        create: {
          fullName: input.fullName,
          cpf,
          email: input.email || undefined,
          phone: input.phone,
          birthDate: input.birthDate ? new Date(input.birthDate) : undefined,
        },
      },
      beneficiaries: {
        create: {
          fullName: input.fullName,
          cpf,
          email: input.email || undefined,
          phone: input.phone,
          birthDate: input.birthDate ? new Date(input.birthDate) : undefined,
          isHolder: true,
          status: 'PENDING_PAYMENT',
        },
      },
    },
    include: {
      person: true,
      beneficiaries: true,
      agent: true,
    },
  });
}

export async function changeCustomerStatus(customerId: string, status: any, reason: string) {
  const before = await prisma.customer.findUnique({ where: { id: customerId } });

  if (!before) {
    throw new Error('Cliente não encontrado.');
  }

  const after = await prisma.customer.update({
    where: { id: customerId },
    data: { status },
  });

  await prisma.auditLog.create({
    data: {
      action: 'STATUS_CHANGE',
      entity: 'Customer',
      entityId: customerId,
      reason,
      before,
      after,
    },
  });

  return after;
}
