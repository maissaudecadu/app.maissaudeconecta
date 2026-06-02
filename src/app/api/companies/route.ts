import { NextRequest, NextResponse } from 'next/server';
import { createCompanySchema } from '@/domain/companies/company.schemas';
import { createCompany, listCompanies } from '@/domain/companies/company.service';

export async function GET() {
  const companies = await listCompanies();
  return NextResponse.json({ companies });
}

export async function POST(request: NextRequest) {
  const raw = await request.formData().catch(() => null);

  const body = raw
    ? Object.fromEntries(raw.entries())
    : await request.json();

  const parsed = createCompanySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Dados inválidos.', details: parsed.error.flatten() }, { status: 400 });
  }

  await createCompany(parsed.data);

  return NextResponse.redirect(new URL('/empresas', request.url));
}
