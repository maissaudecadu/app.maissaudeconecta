import { NextRequest, NextResponse } from 'next/server';
import { createCustomerSchema } from '@/domain/customers/customer.schemas';
import { createPersonCustomer, listCustomers } from '@/domain/customers/customer.service';

export async function GET() {
  const customers = await listCustomers();
  return NextResponse.json({ customers });
}

export async function POST(request: NextRequest) {
  const raw = await request.formData().catch(() => null);

  const body = raw
    ? Object.fromEntries(raw.entries())
    : await request.json();

  const parsed = createCustomerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Dados inválidos.', details: parsed.error.flatten() }, { status: 400 });
  }

  const customer = await createPersonCustomer(parsed.data);

  return NextResponse.redirect(new URL('/clientes', request.url));
}
