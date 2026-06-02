import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { StatusBadge } from '@/components/StatusBadge';
import { listAgents } from '@/domain/agents/agent.service';

export const dynamic = 'force-dynamic';

export default async function AgentsPage() {
  let agents: Awaited<ReturnType<typeof listAgents>> = [];

  try {
    agents = await listAgents();
  } catch {
    agents = [];
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow="Canais e vendas"
        title="Agentes Conecta"
        description="Gestão de agentes, códigos, carteiras, vendas, recorrência e comissões."
        action={<Link className="button" href="/agentes/novo">Novo agente</Link>}
      />

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Agente</th>
              <th>Código</th>
              <th>Clientes</th>
              <th>Comissões</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {agents.length === 0 ? (
              <tr>
                <td colSpan={5}>Nenhum agente encontrado. Cadastre o primeiro agente ou rode o seed.</td>
              </tr>
            ) : agents.map((agent) => (
              <tr key={agent.id}>
                <td>{agent.name}</td>
                <td>{agent.code}</td>
                <td>{agent._count.customers}</td>
                <td>{agent._count.commissions}</td>
                <td><StatusBadge tone={agent.status === 'SUSPENDED' ? 'danger' : 'default'}>{agent.status}</StatusBadge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
