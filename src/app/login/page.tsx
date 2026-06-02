export default function LoginPage() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div className="card" style={{ width: '100%', maxWidth: 460 }}>
        <div className="eyebrow">Acesso administrativo</div>
        <h1>Entrar no SaaS</h1>
        <p className="description">Autenticação real será implementada com RBAC, sessão segura e auditoria.</p>

        <div style={{ height: 22 }} />

        <form className="form">
          <input className="input" placeholder="E-mail" />
          <input className="input" placeholder="Senha" type="password" />
          <button className="button" type="button">Entrar</button>
        </form>
      </div>
    </main>
  );
}
