import { NextRequest, NextResponse } from 'next/server';
import { changeCustomerStatusSchema } from '@/domain/customers/customer.schemas';
import { changeCustomerStatus } from '@/domain/customers/customer.service';

export async function PATCH(request: NextRequest, context: { params: { id: string } }) {
  const body = await request.json();
  const parsed = changeCustomerStatusSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Dados inválidos.', details: parsed.error.flatten() }, { status: 400 });
  }

  const customer = await changeCustomerStatus(context.params.id, parsed.data.status, parsed.data.reason);

  return NextResponse.json({ customer });
}
