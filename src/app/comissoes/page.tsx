import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { StatCard } from '@/components/StatCard';

export default function CommissionsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Remuneração comercial"
        title="Comissões"
        description="Motor de comissão por adesão, recorrência, campanhas, bloqueios, estornos e fechamento de lotes."
      />

      <div className="grid4">
        <StatCard label="Pendentes" value="R$ 12.430" hint="Aguardando aprovação" />
        <StatCard label="Aprovadas" value="R$ 8.921" hint="Prontas para pagamento" />
        <StatCard label="Pagas" value="R$ 36.580" hint="Mês atual" />
        <StatCard label="Bloqueadas" value="R$ 1.204" hint="Verificar estornos" />
      </div>

      <div style={{ height: 22 }} />

      <div className="card">
        <h2>Regra central</h2>
        <p className="description">
          Comissão só pode ser gerada a partir de pagamento confirmado e conciliado. Venda cadastrada não é suficiente para gerar direito financeiro.
        </p>
      </div>
    </AppShell>
  );
}
