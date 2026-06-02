import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { StatCard } from '@/components/StatCard';
import { listCompanies } from '@/domain/companies/company.service';

export const dynamic = 'force-dynamic';

export default async function CompaniesPage() {
  let companies: Awaited<ReturnType<typeof listCompanies>> = [];

  try {
    companies = await listCompanies();
  } catch {
    companies = [];
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow="Carteira corporativa"
        title="Empresas PJ"
        description="Gestão de empresas, vidas, responsáveis financeiros, corte mensal, competência e faturamento."
        action={<Link className="button" href="/empresas/nova">Nova empresa</Link>}
      />

      <div className="grid4">
        <StatCard label="Empresas cadastradas" value={String(companies.length)} hint="Base PJ" />
        <StatCard label="Corte padrão" value="Dia 20" hint="Snapshot mensal" />
        <StatCard label="Modelo de cobrança" value="Competência" hint="Sem retroatividade" />
        <StatCard label="Status" value="Sprint 2" hint="CRUD inicial" />
      </div>

      <div style={{ height: 22 }} />

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Empresa</th>
              <th>CNPJ</th>
              <th>Responsável</th>
              <th>Corte</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {companies.length === 0 ? (
              <tr>
                <td colSpan={5}>Nenhuma empresa encontrada. Cadastre a primeira empresa ou rode o seed.</td>
              </tr>
            ) : companies.map((company) => (
              <tr key={company.id}>
                <td>{company.tradeName ?? company.legalName}</td>
                <td>{company.cnpj}</td>
                <td>{company.responsibleName}</td>
                <td>Dia {company.billingCutoffDay}</td>
                <td>{company.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
