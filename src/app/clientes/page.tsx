import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { StatusBadge } from '@/components/StatusBadge';
import { listCustomers } from '@/domain/customers/customer.service';

export const dynamic = 'force-dynamic';

export default async function CustomersPage() {
  let customers: Awaited<ReturnType<typeof listCustomers>> = [];

  try {
    customers = await listCustomers();
  } catch {
    customers = [];
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow="Gestão de beneficiários"
        title="Clientes PF/PJ"
        description="Controle de titulares, empresas, status operacional, agente responsável, pagamentos e histórico."
        action={<Link className="button" href="/clientes/novo">Novo cliente</Link>}
      />

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Tipo</th>
              <th>Status</th>
              <th>Agente</th>
              <th>Criado em</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan={5}>Nenhum cliente encontrado. Cadastre o primeiro cliente ou rode o seed.</td>
              </tr>
            ) : customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.person?.fullName ?? customer.company?.tradeName ?? customer.company?.legalName ?? '-'}</td>
                <td>{customer.type}</td>
                <td>
                  <StatusBadge tone={customer.status === 'OVERDUE' || customer.status === 'SUSPENDED' ? 'danger' : 'default'}>
                    {customer.status}
                  </StatusBadge>
                </td>
                <td>{customer.agent?.name ?? '-'}</td>
                <td>{customer.createdAt.toLocaleDateString('pt-BR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
