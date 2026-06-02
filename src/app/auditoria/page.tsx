import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AuditPage() {
  let logs: any[] = [];

  try {
    logs = await prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: { user: true },
    });
  } catch {
    logs = [];
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow="Governança"
        title="Auditoria"
        description="Histórico de ações críticas: pagamentos, comissões, alterações manuais, status e reprocessamentos."
      />

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Ação</th>
              <th>Entidade</th>
              <th>Usuário</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr>
                <td colSpan={4}>Nenhum log encontrado.</td>
              </tr>
            ) : logs.map((log) => (
              <tr key={log.id}>
                <td>{log.action}</td>
                <td>{log.entity}</td>
                <td>{log.user?.name ?? 'Sistema'}</td>
                <td>{log.createdAt.toLocaleString('pt-BR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
