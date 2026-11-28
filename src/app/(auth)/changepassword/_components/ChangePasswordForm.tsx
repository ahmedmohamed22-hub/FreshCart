'use client';

import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { changeLoggedUserPassword } from '@/actions/auth.action';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  changePasswordSchema,
  type ChangePasswordSchemaType,
} from '@/schemas/changePassword.schema';

const passwordFields = [
  {
    name: 'currentPassword',
    label: 'Current password',
    placeholder: 'Enter your current password',
    autoComplete: 'current-password',
  },
  {
    name: 'password',
    label: 'New password',
    placeholder: 'Enter your new password',
    autoComplete: 'new-password',
  },
  {
    name: 'rePassword',
    label: 'Confirm new password',
    placeholder: 'Confirm your new password',
    autoComplete: 'new-password',
  },
] as const;

export default function ChangePasswordForm() {
  const router = useRouter();
  const form = useForm<ChangePasswordSchemaType>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', password: '', rePassword: '' },
  });

  async function submit(values: ChangePasswordSchemaType) {
    const result = await changeLoggedUserPassword(values);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    form.reset();
    router.push('/profile');
  }

  return (
    <form onSubmit={form.handleSubmit(submit)} className="space-y-5">
      {passwordFields.map(({ name, label, placeholder, autoComplete }) => (
        <Controller
          key={name}
          control={form.control}
          name={name}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={`change-${name}`}
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                {label}
              </FieldLabel>
              <Input
                {...field}
                id={`change-${name}`}
                type="password"
                autoComplete={autoComplete}
                placeholder={placeholder}
                aria-invalid={fieldState.invalid}
                className="h-12 rounded-xl border-slate-200 bg-white px-4 text-sm shadow-none focus-visible:border-green-600 focus-visible:ring-0"
              />
              {name === 'password' && (
                <p className="mt-1 text-xs text-slate-500">
                  Use at least 8 characters.
                </p>
              )}
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      ))}

      <Button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-white shadow-sm shadow-green-900/15 hover:bg-primary-dark disabled:cursor-wait"
      >
        {form.formState.isSubmitting ? 'Updating password…' : 'Change password'}
      </Button>
    </form>
  );
}
