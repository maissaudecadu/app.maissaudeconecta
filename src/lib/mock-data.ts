export const dashboardStats = [
  { label: 'Vidas ativas', value: '1.284', hint: '+8,4% no mês' },
  { label: 'MRR previsto', value: 'R$ 64.071', hint: 'Base recorrente' },
  { label: 'Inadimplência', value: '7,8%', hint: 'Acima do alvo' },
  { label: 'Comissões pendentes', value: 'R$ 12.430', hint: 'Aguardando fechamento' },
];

export const issues = [
  { title: 'Pagamento confirmado sem comissão recorrente', severity: 'Crítico', entity: 'Pagamento', status: 'Aberto' },
  { title: 'Cliente ativo com cobrança vencida', severity: 'Alto', entity: 'Cliente', status: 'Aberto' },
  { title: 'Webhook Asaas não conciliado', severity: 'Alto', entity: 'Asaas', status: 'Em análise' },
];

export const auditLogs = [
  { action: 'PAYMENT_CONFIRMED', entity: 'Payment', user: 'Sistema', date: 'Hoje 09:41' },
  { action: 'COMMISSION_GENERATED', entity: 'Commission', user: 'Sistema', date: 'Hoje 09:42' },
  { action: 'STATUS_CHANGE', entity: 'Customer', user: 'Financeiro', date: 'Ontem 17:12' },
];
