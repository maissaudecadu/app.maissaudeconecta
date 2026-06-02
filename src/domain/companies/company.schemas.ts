import { z } from 'zod';

export const createCompanySchema = z.object({
  legalName: z.string().min(3),
  tradeName: z.string().optional(),
  cnpj: z.string().min(14),
  responsibleName: z.string().min(3),
  responsibleEmail: z.string().email().optional().or(z.literal('')),
  responsiblePhone: z.string().optional(),
  billingCutoffDay: z.coerce.number().min(1).max(28).default(20),
});
