import { CommissionType, PaymentStatus } from '@prisma/client';

type CommissionInput = {
  paymentStatus: PaymentStatus;
  paymentAmountCents: number;
  type: CommissionType;
  percentageBps?: number;
  fixedAmountCents?: number;
};

export function calculateCommission(input: CommissionInput) {
  const eligibleStatuses: PaymentStatus[] = ['CONFIRMED', 'RECEIVED_IN_CASH'];

  if (!eligibleStatuses.includes(input.paymentStatus)) {
    return {
      eligible: false,
      amountCents: 0,
      reason: 'Pagamento ainda não confirmado.',
    };
  }

  if (input.fixedAmountCents) {
    return {
      eligible: true,
      amountCents: input.fixedAmountCents,
      reason: 'Comissão fixa aplicada.',
    };
  }

  if (!input.percentageBps) {
    throw new Error('Percentual da comissão não informado.');
  }

  const amountCents = Math.round((input.paymentAmountCents * input.percentageBps) / 10000);

  return {
    eligible: true,
    amountCents,
    reason: 'Comissão percentual aplicada sobre pagamento confirmado.',
  };
}
