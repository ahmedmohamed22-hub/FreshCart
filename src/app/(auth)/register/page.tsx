'use client';

import Link from 'next/link';

import { Controller, useForm, useWatch } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterSchemaType } from '@/schemas/auth.schema';

import { userRegister } from '@/actions/auth.action';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import PasswordStrength from '@/app/_components/PasswordStrength/PasswordStrength';

import Testimonial from '@/app/_components/Testimonial/Testimonial';
import { UserPlus } from 'lucide-react';
import PerkItem from '@/app/_components/PerkItem/PerkItem';
import SocialLogin from '@/app/_components/SocialLogin/SocialLogin';
import { perks } from '../login/data';

export default function Register() {
  const router = useRouter();

  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: '',
    },
    resolver: zodResolver(registerSchema),
  });

  const { control, handleSubmit } = form;

  const password = useWatch({
    control,
    name: 'password',
  });

  async function handleRegister(values: RegisterSchemaType) {
    const isRegistered = await userRegister(values);

    if (isRegistered?.ok) {
      toast.success('Registered Successfully', {
        duration: 3000,
        position: 'bottom-right',
        className: 'bg-black! text-white! rounded-md!',
      });

      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } else {
      toast.error(isRegistered?.message ?? 'Could not create your account.', {
        position: 'bottom-right',
        className: 'bg-black! text-white! rounded-md!',
      });
    }
  }

  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-12 lg:grid-cols-2">
        {/* Left: welcome */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          {/* Testimonial */}
          <Testimonial
            name={'Sarah Johnson'}
            rating={5}
            text="FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"
          />
        </div>

        {/* Right: form card */}
        <div className="rounded-xl bg-white p-8 shadow-lg">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Create Your Account
          </h2>
          <p className="mt-1 text-center text-sm text-gray-500">
            Start your fresh journey with us today
          </p>
          <SocialLogin />

          <div className="my-6 flex items-center gap-3 text-xs text-gray-400">
            <span className="h-px flex-1 bg-gray-200" />
            or
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <form className="space-y-4" onSubmit={handleSubmit(handleRegister)}>
            <div>
              {/* name Input */}
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="nameInput"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Name<span className="text-red-500">*</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      type="text"
                      id="nameInput"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter Your Name"
                      autoComplete="off"
                      className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm  placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0 aria-invalid:focus-visible:border-red-500"
                    />

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <div>
              {/* email input */}
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="emailInput"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Email<span className="text-red-500">*</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      type="email"
                      id="emailInput"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter Your Email"
                      autoComplete="off"
                      className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm  placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0 aria-invalid:focus-visible:border-red-500"
                    />

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <div>
              {/* password input */}
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="password"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Password<span className="text-red-500">*</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      type="password"
                      id="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter Your Password"
                      autoComplete="off"
                      className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm  placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0 aria-invalid:focus-visible:border-red-500"
                    />

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>
            {/* Strength meter */}
            <PasswordStrength password={password} />

            <div>
              {/* resPassword */}
              <Controller
                name="rePassword"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="rePassword"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Confirm Password<span className="text-red-500">*</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      type="password"
                      id="rePassword"
                      aria-invalid={fieldState.invalid}
                      placeholder="Confirm Your Password"
                      autoComplete="off"
                      className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm  placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0 aria-invalid:focus-visible:border-red-500"
                    />

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <div>
              {/* phone */}
              <Controller
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="phone"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Phone Number<span className="text-red-500">*</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      type="tel"
                      id="phone"
                      aria-invalid={fieldState.invalid}
                      placeholder="+1234567900"
                      autoComplete="off"
                      className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm  placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0 aria-invalid:focus-visible:border-red-500"
                    />

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="h-4 w-4 accent-green-600" />
              <span>
                I agree to the{' '}
                <Link href="/terms" className="text-green-600 hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy"
                  className="text-green-600 hover:underline"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            <Button
              type="submit"
              className="h-12 w-full cursor-pointer rounded-md bg-green-600 text-sm font-semibold text-white hover:bg-green-700"
            >
              <UserPlus size={16} />
              Create My Account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-medium text-green-600 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </section>

      {/* Bottom perks strip */}

      <section className="bg-green-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-6 lg:grid-cols-4">
          {perks.map((perk) => (
            <PerkItem
              key={perk.title}
              icon={perk.icon}
              title={perk.title}
              text={perk.text}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
