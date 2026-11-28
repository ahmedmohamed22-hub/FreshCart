import * as zod from 'zod';

export const registerSchema = zod
  .object({
    name: zod
      .string('name must bet text')
      .nonempty('name is required')
      .min(3, 'name is to short')
      .max(20, 'name is too long'),
    email: zod.email('invalid email').nonempty('email is required'),
    phone: zod
      .string()
      .nonempty('phone is required')
      .regex(/^01[0125][0-9]{8}$/, 'invalid phone number'),
    password: zod
      .string()
      .nonempty('password is required')
      .min(8, '*Password must be at least 8 characters long')
      .regex(
        /^(?=.*\d)(?=.*[a-zA-Z])[0-9a-zA-Z$&+,:;=?@#|'<>.-^*()%!]{8,16}$/,
        'invalid Password',
      ),
    rePassword: zod.string().nonempty('rePassword Is Required'),
  })
  .refine(
    (object) => {
      return object.password === object.rePassword;
    },
    {
      error: 'password does not match',
      path: ['rePassword'],
    },
  );

export type RegisterSchemaType = zod.infer<typeof registerSchema>;

//////////////////////////

export const LoginSchema = zod.object({
  email: zod.email('invalid email').nonempty('email is required'),
  // Login should accept existing account passwords; complexity is validated during registration/reset.
  password: zod.string().min(1, 'password is required'),
});

export type LoginSchemaType = zod.infer<typeof LoginSchema>;
