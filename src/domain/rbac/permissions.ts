export type AppRole =
  | 'SUPER_ADMIN'
  | 'ADMIN_OPERACIONAL'
  | 'FINANCEIRO'
  | 'COMERCIAL'
  | 'SUPORTE'
  | 'AGENTE'
  | 'EMPRESA'
  | 'BENEFICIARIO';

export type Resource =
  | 'customers'
  | 'companies'
  | 'payments'
  | 'commissions'
  | 'audit'
  | 'issues'
  | 'settings';

const permissions: Record<AppRole, Resource[]> = {
  SUPER_ADMIN: ['customers', 'companies', 'payments', 'commissions', 'audit', 'issues', 'settings'],
  ADMIN_OPERACIONAL: ['customers', 'companies', 'issues', 'audit'],
  FINANCEIRO: ['customers', 'companies', 'payments', 'commissions', 'issues', 'audit'],
  COMERCIAL: ['customers', 'companies', 'commissions'],
  SUPORTE: ['customers', 'companies', 'issues'],
  AGENTE: ['customers', 'commissions'],
  EMPRESA: ['companies', 'payments'],
  BENEFICIARIO: ['customers', 'payments'],
};

export function canAccess(role: AppRole, resource: Resource) {
  return permissions[role]?.includes(resource) ?? false;
}
