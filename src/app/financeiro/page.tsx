import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { StatCard } from '@/components/StatCard';

export default function FinancePage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Cobranças e conciliação"
        title="Financeiro"
        description="Controle de cobranças, recebimentos, vencimentos, inadimplência, Asaas e reprocessamentos."
      />

      <div className="grid4">
        <StatCard label="Recebido no mês" value="R$ 51.641" hint="Pagamentos confirmados" />
        <StatCard label="Em aberto" value="R$ 18.920" hint="Cobranças pendentes" />
        <StatCard label="Vencido" value="R$ 5.002" hint="Ação necessária" />
        <StatCard label="Falhas Asaas" value="3" hint="Reprocessar" />
      </div>

      <div style={{ height: 22 }} />

      <div className="card">
        <h2>Próxima implementação</h2>
        <p className="description">
          Criar cobrança no Asaas, persistir cobrança local, receber webhook, conciliar pagamento e acionar ativação/comissão automaticamente.
        </p>
      </div>
    </AppShell>
  );
}
