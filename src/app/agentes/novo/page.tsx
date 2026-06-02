import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { AgentForm } from '@/components/forms/AgentForm';

export default function NewAgentPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Novo canal"
        title="Cadastrar agente"
        description="Cria agente comercial com código próprio para rastreio de vendas e comissões."
      />

      <div className="card">
        <AgentForm />
      </div>
    </AppShell>
  );
}
