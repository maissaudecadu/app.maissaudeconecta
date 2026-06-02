import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageHeader';
import { CompanyForm } from '@/components/forms/CompanyForm';

export default function NewCompanyPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Novo cadastro PJ"
        title="Cadastrar empresa"
        description="Cria empresa, responsável financeiro, regra de corte e cliente PJ vinculado."
      />

      <div className="card">
        <CompanyForm />
      </div>
    </AppShell>
  );
}
