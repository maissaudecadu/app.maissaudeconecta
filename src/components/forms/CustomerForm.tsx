export function CustomerForm() {
  return (
    <form className="form" action="/api/customers" method="post">
      <div className="formGrid">
        <input className="input" name="fullName" placeholder="Nome completo" required />
        <input className="input" name="cpf" placeholder="CPF" required />
        <input className="input" name="email" placeholder="E-mail" type="email" />
        <input className="input" name="phone" placeholder="Telefone/WhatsApp" />
        <input className="input" name="birthDate" placeholder="Data de nascimento" type="date" />
        <input className="input" name="agentId" placeholder="ID do agente vinculado" />
      </div>
      <div className="actions">
        <button className="button" type="submit">Cadastrar cliente</button>
        <a className="secondaryButton" href="/clientes">Voltar</a>
      </div>
    </form>
  );
}
