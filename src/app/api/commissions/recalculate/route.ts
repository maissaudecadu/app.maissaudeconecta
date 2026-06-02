import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { calculateCommission } from '@/domain/commissions/commission.rules';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const paymentId = body.paymentId;

  if (!paymentId) {
    return NextResponse.json({ error: 'paymentId é obrigatório.' }, { status: 400 });
  }

  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { customer: true },
  });

  if (!payment) {
    return NextResponse.json({ error: 'Pagamento não encontrado.' }, { status: 404 });
  }

  if (!payment.customer.agentId) {
    return NextResponse.json({ error: 'Cliente sem agente vinculado.' }, { status: 422 });
  }

  const result = calculateCommission({
    paymentStatus: payment.status,
    paymentAmountCents: payment.amountCents,
    type: 'RECURRING',
    percentageBps: 1000,
  });

  if (!result.eligible) {
    return NextResponse.json({ eligible: false, reason: result.reason });
  }

  const commission = await prisma.commission.create({
    data: {
      agentId: payment.customer.agentId,
      customerId: payment.customerId,
      paymentId: payment.id,
      type: 'RECURRING',
      status: 'PENDING',
      amountCents: result.amountCents,
      basisAmountCents: payment.amountCents,
      percentageBps: 1000,
      competenceMonth: payment.competenceMonth,
      competenceYear: payment.competenceYear,
      notes: 'Reprocessamento manual de comissão recorrente.',
    },
  });

  await prisma.auditLog.create({
    data: {
      action: 'COMMISSION_GENERATED',
      entity: 'Commission',
      entityId: commission.id,
      reason: 'Comissão recalculada manualmente a partir de pagamento confirmado.',
      after: commission,
    },
  });

  return NextResponse.json({ commission });
}
