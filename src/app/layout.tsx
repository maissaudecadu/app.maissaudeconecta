import './globals.css';

export const metadata = {
  title: 'Mais Saúde Conecta SaaS',
  description: 'Plataforma operacional da Mais Saúde Conecta',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
