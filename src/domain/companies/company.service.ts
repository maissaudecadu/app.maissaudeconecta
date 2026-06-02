import { prisma } from '@/lib/prisma';
import { assertCnpjBasicFormat } from '@/domain/customers/customer.rules';

type CreateCompanyInput = {
  legalName: string;
  tradeName?: string;
  cnpj: string;
  responsibleName: string;
  responsibleEmail?: string;
  responsiblePhone?: string;
  billingCutoffDay?: number;
};

export async function listCompanies() {
  return prisma.company.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      customer: true,
    },
  });
}

export async function createCompany(input: CreateCompanyInput) {
  const cnpj = assertCnpjBasicFormat(input.cnpj);

  return prisma.customer.create({
    data: {
      type: 'PJ',
      status: 'PENDING_PAYMENT',
      company: {
        create: {
          legalName: input.legalName,
          tradeName: input.tradeName,
          cnpj,
          responsibleName: input.responsibleName,
          responsibleEmail: input.responsibleEmail || undefined,
          responsiblePhone: input.responsiblePhone,
          billingCutoffDay: input.billingCutoffDay ?? 20,
        },
      },
    },
    include: {
      company: true,
    },
  });
}
