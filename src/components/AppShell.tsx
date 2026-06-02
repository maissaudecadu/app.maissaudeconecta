import Link from 'next/link';

const items = [
  ['Dashboard', '/dashboard'],
  ['Clientes', '/clientes'],
  ['Empresas PJ', '/empresas'],
  ['Agentes', '/agentes'],
  ['Financeiro', '/financeiro'],
  ['Comissões', '/comissoes'],
  ['Inconsistências', '/inconsistencias'],
  ['Auditoria', '/auditoria'],
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="logoBox">
          <div className="logoTitle">Mais Saúde<br />Conecta</div>
          <div className="logoSubtitle">SaaS Operacional</div>
        </div>

        <nav className="nav">
          {items.map(([label, href]) => (
            <Link href={href} key={href}>{label}</Link>
          ))}
        </nav>
      </aside>

      <section className="content">{children}</section>
    </div>
  );
}
