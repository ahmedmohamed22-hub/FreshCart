import * as zod from 'zod';

export const CheckOutSchema = zod.object({
  details: zod.string().nonempty('details is required'),
  phone: zod.string().regex(/^01[0125][0-9]{8}$/, 'invalid phone number'),
  city: zod.string().nonempty('city is required'),
  paymentMethod: zod.enum(['cash', 'visa']),
});

export type CheckOutSchemaType = zod.infer<typeof CheckOutSchema>;
