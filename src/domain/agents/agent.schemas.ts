import { z } from 'zod';

export const createAgentSchema = z.object({
  name: z.string().min(3),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  code: z.string().min(3),
});
