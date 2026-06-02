import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: 'admin@maissaudeconecta.com.br' },
    update: {},
    create: {
      name: 'Administrador Mais Saúde',
      email: 'admin@maissaudeconecta.com.br',
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });

  const amanda = await prisma.agent.upsert({
    where: { code: 'AMANDA10' },
    update: {},
    create: {
      name: 'Amanda Carolina',
      email: 'amanda@example.com',
      phone: '65999990000',
      code: 'AMANDA10',
      status: 'ACTIVE',
    },
  });

  const filipe = await prisma.agent.upsert({
    where: { code: 'FILIPE10' },
    update: {},
    create: {
      name: 'Filipe Lima',
      email: 'filipe@example.com',
      phone: '65999991111',
      code: 'FILIPE10',
      status: 'ACTIVE',
    },
  });

  const existingAna = await prisma.personProfile.findUnique({
    where: { cpf: '12345678901' },
  });

  if (!existingAna) {
    await prisma.customer.create({
      data: {
        type: 'PF',
        status: 'ACTIVE',
        agentId: amanda.id,
        person: {
          create: {
            fullName: 'Ana Paula Barbosa',
            cpf: '12345678901',
            email: 'ana@example.com',
            phone: '65999992222',
          },
        },
        beneficiaries: {
          create: {
            fullName: 'Ana Paula Barbosa',
            cpf: '12345678901',
            email: 'ana@example.com',
            phone: '65999992222',
            isHolder: true,
            status: 'ACTIVE',
          },
        },
      },
    });
  }

  const existingCompany = await prisma.company.findUnique({
    where: { cnpj: '12345678000199' },
  });

  if (!existingCompany) {
    await prisma.customer.create({
      data: {
        type: 'PJ',
        status: 'ACTIVE',
        company: {
          create: {
            legalName: 'Hospital Modelo LTDA',
            tradeName: 'Hospital Modelo',
            cnpj: '12345678000199',
            responsibleName: 'Kelly Responsável',
            responsibleEmail: 'kelly@example.com',
            responsiblePhone: '65999993333',
            billingCutoffDay: 20,
          },
        },
      },
    });
  }

  await prisma.operationalIssue.create({
    data: {
      title: 'Pagamento confirmado sem comissão recorrente',
      description: 'Exemplo de alerta crítico para validação do fluxo de recorrência.',
      severity: 'CRITICAL',
      entity: 'Commission',
    },
  });

  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      action: 'CREATE',
      entity: 'Seed',
      entityId: 'initial-data',
      reason: 'Carga inicial de dados da Sprint 2.',
      after: {
        agents: [amanda.code, filipe.code],
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
