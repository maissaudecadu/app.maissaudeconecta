import { z } from 'zod';

export const createCustomerSchema = z.object({
  fullName: z.string().min(3),
  cpf: z.string().min(11),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  birthDate: z.string().optional(),
  agentId: z.string().optional(),
});

export const changeCustomerStatusSchema = z.object({
  status: z.enum(['LEAD', 'PENDING_PAYMENT', 'ACTIVE', 'OVERDUE', 'SUSPENDED', 'CANCELLED', 'REACTIVATION_PENDING']),
  reason: z.string().min(5),
});
