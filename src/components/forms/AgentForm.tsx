export function AgentForm() {
  return (
    <form className="form" action="/api/agents" method="post">
      <div className="formGrid">
        <input className="input" name="name" placeholder="Nome do agente" required />
        <input className="input" name="code" placeholder="Código comercial" required />
        <input className="input" name="email" placeholder="E-mail" type="email" />
        <input className="input" name="phone" placeholder="Telefone/WhatsApp" />
      </div>
      <div className="actions">
        <button className="button" type="submit">Cadastrar agente</button>
        <a className="secondaryButton" href="/agentes">Voltar</a>
      </div>
    </form>
  );
}
