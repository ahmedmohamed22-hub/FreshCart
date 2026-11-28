'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Controller, useForm } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { zodResolver } from '@hookform/resolvers/zod';
import img1 from '@/assets/imgs/login.png';
import { RotateCcw, Lock, Users, UserPlus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import PerkItem from '@/app/_components/PerkItem/PerkItem';

import SocialLogin from '@/app/_components/SocialLogin/SocialLogin';
import { toast } from 'sonner';

import { LoginSchema, LoginSchemaType } from '@/schemas/auth.schema';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import badges from '@/data/badges';
import { perks } from '@/data/perks';

export default function Login() {
  const router = useRouter();

  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(LoginSchema),
  });

  async function handleLogin(values: LoginSchemaType) {
    const response = await signIn('credentials', {
      ...values,
      redirect: false,
      callbackUrl: '/',
    });

    if (response?.ok) {
      toast.success('Logged in Successfully', {
        duration: 3000,
      });

      setTimeout(() => {
        router.push('/');
      }, 2000);
    } else {
      toast.error(response?.error, {});
    }
  }

  const { handleSubmit, control } = form;
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2">
        {/* Left: illustration (hidden on mobile) */}
        <div className="hidden text-center md:block">
          <Image
            src={img1}
            alt="Fresh groceries"
            width={500}
            height={400}
            className="rounded-md shadow-sm"
            priority
          />
          <h2 className="mt-6 text-2xl font-bold text-gray-900">
            <span className="text-green-600">FreshCart</span> - Your One-Stop
            Shop for Fresh Products
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>
          <div className="mt-4 flex justify-center gap-6 text-xs text-gray-600">
            {badges.map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-1.5">
                <Icon size={14} className="text-green-600" />
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Right: form card */}
        <div className="mx-auto w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
          <div className="text-center">
            <h1 className="inline-flex items-center gap-2 text-3xl font-bold ">
              <span className="text-primary">
                Fresh<span className="text-gray-800">Cart</span>
              </span>
            </h1>

            <h2 className="mt-3 text-2xl font-bold text-gray-900">
              {' '}
              Welcome Back!
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Sign in to continue your fresh shopping experience
            </p>
          </div>

          <SocialLogin />
          <div className="my-6 flex items-center gap-3 text-xs text-gray-400">
            <span className="h-px flex-1 bg-gray-200" />
            or continue with email
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <form className="space-y-4" onSubmit={handleSubmit(handleLogin)}>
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
                      Email Address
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
                      className="mb-1  text-sm font-medium text-gray-700 flex justify-between"
                    >
                      Password
                      <Link href="/forgetpassword" className="text-primary">
                        {' '}
                        Forget Password
                      </Link>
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

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="h-4 w-4 accent-green-600" />
              <span>Keep Me Signed In</span>
            </label>

            <Button
              type="submit"
              className="h-12 w-full cursor-pointer rounded-md bg-green-600 text-sm font-semibold text-white hover:bg-green-700"
            >
              <UserPlus size={16} />
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            New to FreshCart?{' '}
            <Link
              href="/register"
              className="font-medium text-green-600 hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="mt-5 flex justify-center gap-4 border-t border-gray-100 pt-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Lock size={12} /> SSL Secured
            </span>
            <span className="flex items-center gap-1">
              <RotateCcw size={12} /> Free Returns
            </span>
            <span className="flex items-center gap-1">
              <Users size={12} /> 50K+ Users
            </span>
          </div>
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
