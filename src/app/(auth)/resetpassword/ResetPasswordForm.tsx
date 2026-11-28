'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { resetAccountPassword } from '@/actions/auth.action';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  resetPasswordSchema,
  type ResetPasswordSchemaType,
} from '@/schemas/account.schema';

export default function ResetPasswordForm({ email }: { email: string }) {
  const router = useRouter();
  const form = useForm<ResetPasswordSchemaType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', rePassword: '' },
  });

  async function submit(values: ResetPasswordSchemaType) {
    if (!email) {
      toast.error('Return to password recovery and verify your email first.');
      return;
    }

    const result = await resetAccountPassword(email, values.password);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    router.push('/login');
  }

  return (
    <>
      {/* New password  */}
      <form onSubmit={form.handleSubmit(submit)} className="space-y-4">
        <Controller
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="new-password">New password</FieldLabel>
              <Input
                {...field}
                id="new-password"
                type="password"
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm shadow-none outline-none placeholder:text-slate-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0"
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="rePassword"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="confirm-password">Confirm password</FieldLabel>
              <Input
                {...field}
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm shadow-none outline-none placeholder:text-slate-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0"
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting || !email}
          className="h-11 w-full cursor-pointer bg-primary text-white hover:bg-primary-dark disabled:cursor-not-allowed"
        >
          {form.formState.isSubmitting ? 'Updating…' : 'Update password'}
        </Button>
      </form>

      {/* Return path for users who reached password reset by mistake. */}
      <Link
        href="/login"
        className="mt-4 block cursor-pointer text-center text-sm text-primary hover:underline"
      >
        Back to sign in
      </Link>
    </>
  );
}
