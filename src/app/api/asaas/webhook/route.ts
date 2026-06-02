import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { resolvePaymentStatusFromAsaas } from '@/domain/billing/billing.rules';
import { createOperationalIssue } from '@/domain/issues/issue.service';

export async function POST(request: NextRequest) {
  const payload = await request.json();

  const eventType = payload.event;
  const payment = payload.payment;
  const asaasPaymentId = payment?.id;
  const eventId = payload.id ?? `${eventType}:${asaasPaymentId}`;

  const savedEvent = await prisma.asaasWebhookEvent.upsert({
    where: { eventId },
    update: { payload },
    create: {
      eventId,
      eventType,
      asaasPaymentId,
      payload,
    },
  });

  try {
    if (!asaasPaymentId) {
      throw new Error('Webhook sem payment.id.');
    }

    const localPayment = await prisma.payment.findUnique({
      where: { asaasPaymentId },
      include: { customer: true },
    });

    if (!localPayment) {
      await createOperationalIssue({
        title: 'Webhook Asaas sem pagamento local correspondente',
        description: `Pagamento Asaas não encontrado localmente: ${asaasPaymentId}`,
        severity: 'HIGH',
        entity: 'Payment',
        entityId: asaasPaymentId,
      });

      throw new Error(`Pagamento local não encontrado para Asaas ID ${asaasPaymentId}.`);
    }

    const resolvedStatus = resolvePaymentStatusFromAsaas(eventType, payment?.status) as any;

    await prisma.payment.update({
      where: { id: localPayment.id },
      data: {
        status: resolvedStatus,
        paidAt: resolvedStatus === 'CONFIRMED' || resolvedStatus === 'RECEIVED_IN_CASH'
          ? new Date(payment?.paymentDate ?? Date.now())
          : localPayment.paidAt,
        rawPayload: payload,
      },
    });

    if (resolvedStatus === 'CONFIRMED' || resolvedStatus === 'RECEIVED_IN_CASH') {
      await prisma.customer.update({
        where: { id: localPayment.customerId },
        data: { status: 'ACTIVE' },
      });

      await prisma.auditLog.create({
        data: {
          action: 'PAYMENT_CONFIRMED',
          entity: 'Payment',
          entityId: localPayment.id,
          after: payload,
          reason: 'Pagamento confirmado via webhook Asaas.',
        },
      });
    }

    await prisma.asaasWebhookEvent.update({
      where: { id: savedEvent.id },
      data: { processed: true, processedAt: new Date(), processingError: null },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    await prisma.asaasWebhookEvent.update({
      where: { id: savedEvent.id },
      data: {
        processed: false,
        processingError: error instanceof Error ? error.message : 'Erro desconhecido',
      },
    });

    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Erro desconhecido' },
      { status: 202 }
    );
  }
}
