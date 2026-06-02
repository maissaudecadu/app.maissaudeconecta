import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { StatusBadge } from '@/components/StatusBadge';
import { listOpenOperationalIssues } from '@/domain/issues/issue.service';

export const dynamic = 'force-dynamic';

export default async function IssuesPage() {
  let issues: Awaited<ReturnType<typeof listOpenOperationalIssues>> = [];

  try {
    issues = await listOpenOperationalIssues();
  } catch {
    issues = [];
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow="Controle de falhas"
        title="Inconsistências operacionais"
        description="Fila de divergências para proteger ativação, cobrança, comissão, status e integração Asaas."
      />

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Falha</th>
              <th>Entidade</th>
              <th>Severidade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {issues.length === 0 ? (
              <tr>
                <td colSpan={4}>Nenhuma inconsistência aberta.</td>
              </tr>
            ) : issues.map((issue) => (
              <tr key={issue.id}>
                <td>{issue.title}</td>
                <td>{issue.entity ?? '-'}</td>
                <td><StatusBadge tone={issue.severity === 'CRITICAL' ? 'danger' : 'warning'}>{issue.severity}</StatusBadge></td>
                <td>{issue.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
