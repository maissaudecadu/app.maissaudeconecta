import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { CustomerForm } from '@/components/forms/CustomerForm';

export default function NewCustomerPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Novo cadastro"
        title="Cadastrar cliente PF"
        description="Cria titular, beneficiário principal e vínculo com agente quando informado."
      />

      <div className="card">
        <CustomerForm />
      </div>
    </AppShell>
  );
}
