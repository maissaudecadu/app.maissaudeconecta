import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { dashboardStats, issues } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Central operacional"
        title="Dashboard executivo"
        description="Visão inicial de vidas, receita recorrente, inadimplência, comissões e inconsistências críticas."
      />

      <div className="grid4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div style={{ height: 22 }} />

      <div className="grid2">
        <div className="card">
          <h2>Alertas críticos</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Ocorrência</th>
                <th>Severidade</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((issue) => (
                <tr key={issue.title}>
                  <td>{issue.title}</td>
                  <td><StatusBadge tone={issue.severity === 'Crítico' ? 'danger' : 'warning'}>{issue.severity}</StatusBadge></td>
                  <td>{issue.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>Prioridade da Sprint 3</h2>
          <p className="description">
            Conectar fluxo completo Asaas: criação de cobrança, recebimento de webhook, conciliação, ativação automática e geração de comissão recorrente.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
