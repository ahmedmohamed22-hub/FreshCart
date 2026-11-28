
import { z } from 'zod';


export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, 'Enter your current password.'),
  password: z.string().min(8, 'Use at least 8 characters for your new password.'),
  rePassword: z.string().min(8, 'Confirm your new password using at least 8 characters.'),
}).refine((values) => values.password === values.rePassword, {
  path: ['rePassword'],
  message: 'The new passwords do not match.',
});

export type ChangePasswordSchemaType = z.infer<typeof changePasswordSchema>;
