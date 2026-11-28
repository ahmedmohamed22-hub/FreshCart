
import { z } from 'zod';


export const profileSchema = z.object({
  name: z.string().min(3, 'Enter at least 3 characters.'),
  email: z.email('Enter a valid email address.'),
  phone: z.string().refine(
    (value) => !value || /^01[0125][0-9]{8}$/.test(value),
    'Enter a valid Egyptian phone number.',
  ),
});


export const addressSchema = z.object({
  name: z.string().min(2, 'Enter a name for this address.'),
  details: z.string().min(5, 'Enter the street and address details.'),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, 'Enter a valid Egyptian phone number.'),
  city: z.string().min(2, 'Enter a city.'),
});


export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Use at least 8 characters.'),
    rePassword: z.string().min(8, 'Confirm your new password using at least 8 characters.'),
  })
  .refine((values) => values.password === values.rePassword, {
    path: ['rePassword'],
    message: 'The passwords do not match.',
  });


export const forgotPasswordEmailSchema = z.object({
  email: z.string().trim().pipe(z.email('Enter a valid email address.')),
});

export const verifyResetCodeSchema = z.object({
  resetCode: z.string().trim().regex(/^\d{6}$/, 'Enter the 6-digit reset code from your email.'),
});

export type ProfileSchemaType = z.infer<typeof profileSchema>;
export type AddressSchemaType = z.infer<typeof addressSchema>;
export type ResetPasswordSchemaType = z.infer<typeof resetPasswordSchema>;
export type ForgotPasswordEmailSchemaType = z.infer<
  typeof forgotPasswordEmailSchema
>;
export type VerifyResetCodeSchemaType = z.infer<typeof verifyResetCodeSchema>;
