export function CompanyForm() {
  return (
    <form className="form" action="/api/companies" method="post">
      <div className="formGrid">
        <input className="input" name="legalName" placeholder="Razão social" required />
        <input className="input" name="tradeName" placeholder="Nome fantasia" />
        <input className="input" name="cnpj" placeholder="CNPJ" required />
        <input className="input" name="responsibleName" placeholder="Responsável financeiro" required />
        <input className="input" name="responsibleEmail" placeholder="E-mail do responsável" type="email" />
        <input className="input" name="responsiblePhone" placeholder="Telefone do responsável" />
        <input className="input" name="billingCutoffDay" placeholder="Dia de corte" defaultValue="20" />
      </div>
      <div className="actions">
        <button className="button" type="submit">Cadastrar empresa</button>
        <a className="secondaryButton" href="/empresas">Voltar</a>
      </div>
    </form>
  );
}
