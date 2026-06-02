export function assertDueDateIsNotRetroactive(dueDate: Date, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const due = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate());

  if (due < today) {
    throw new Error('Vencimento retroativo não permitido.');
  }
}

export function getCompanyCutoffSnapshotDate(year: number, month: number, cutoffDay = 20) {
  return new Date(year, month - 1, cutoffDay, 23, 59, 59, 999);
}

export function resolvePaymentStatusFromAsaas(event: string, status?: string) {
  if (event === 'PAYMENT_CONFIRMED') return 'CONFIRMED';
  if (event === 'PAYMENT_RECEIVED') return 'CONFIRMED';
  if (status === 'RECEIVED_IN_CASH') return 'RECEIVED_IN_CASH';
  if (event === 'PAYMENT_OVERDUE') return 'OVERDUE';
  if (event === 'PAYMENT_REFUNDED') return 'REFUNDED';
  if (event === 'PAYMENT_DELETED') return 'CANCELLED';

  return 'PENDING';
}
