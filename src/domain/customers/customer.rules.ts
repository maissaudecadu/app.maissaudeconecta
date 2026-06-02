export function normalizeCpf(value: string) {
  return value.replace(/\D/g, '');
}

export function normalizeCnpj(value: string) {
  return value.replace(/\D/g, '');
}

export function assertCpfBasicFormat(cpf: string) {
  const normalized = normalizeCpf(cpf);

  if (normalized.length !== 11) {
    throw new Error('CPF inválido: deve conter 11 dígitos.');
  }

  return normalized;
}

export function assertCnpjBasicFormat(cnpj: string) {
  const normalized = normalizeCnpj(cnpj);

  if (normalized.length !== 14) {
    throw new Error('CNPJ inválido: deve conter 14 dígitos.');
  }

  return normalized;
}
