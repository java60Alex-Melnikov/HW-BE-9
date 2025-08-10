import { z } from 'zod';

export const EmployeeSchema = z.object({
  id: z.string().optional(),
  fullName: z.string().min(1),
  avatar: z.union([z.url(), z.literal('')]),
  department: z.string().min(1),
  birthDate: z.iso.date(),
  salary: z.number().positive()
});

export const PartialEmployeeSchema = EmployeeSchema.partial().omit({ id: true });