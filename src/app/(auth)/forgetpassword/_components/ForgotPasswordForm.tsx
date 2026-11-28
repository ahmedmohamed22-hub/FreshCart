'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FaArrowLeft, FaEnvelope, FaKey, FaLock } from 'react-icons/fa';
import { toast } from 'sonner';
import {
  requestPasswordReset,
  verifyPasswordResetCode,
} from '@/actions/auth.action';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  forgotPasswordEmailSchema,
  verifyResetCodeSchema,
  type ForgotPasswordEmailSchemaType,
  type VerifyResetCodeSchemaType,
} from '@/schemas/account.schema';

type Step = 'email' | 'code';

export default function ForgotPasswordForm() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const router = useRouter();
  const emailForm = useForm<ForgotPasswordEmailSchemaType>({
    resolver: zodResolver(forgotPasswordEmailSchema),
    defaultValues: { email: '' },
  });
  const codeForm = useForm<VerifyResetCodeSchemaType>({
    resolver: zodResolver(verifyResetCodeSchema),
    defaultValues: { resetCode: '' },
  });

  const submitEmail = emailForm.handleSubmit(async (values) => {
    const normalizedEmail = values.email.trim();
    const result = await requestPasswordReset(normalizedEmail);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    setEmail(normalizedEmail);
    toast.success(result.message);
    setStep('code');
  });

  const submitCode = codeForm.handleSubmit(async (values) => {
    const result = await verifyPasswordResetCode(values.resetCode.trim());
    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success('Reset code verified.');
    router.push(`/resetpassword?email=${encodeURIComponent(email)}`);
  });

  const activeIndex = step === 'email' ? 0 : 1;
  const pending = emailForm.formState.isSubmitting || codeForm.formState.isSubmitting;
  const icons = [FaEnvelope, FaKey, FaLock];

  return (
    <>
      {/* Progress indicator reflects whether the shopper is entering email or reset code. */}
      <div
        className="my-6 flex items-center justify-center"
        aria-label={`Step ${activeIndex + 1} of 3`}
      >
        {icons.map((Icon, index) => (
          <div key={index} className="flex items-center">
            <span
              className={`flex size-9 items-center justify-center rounded-full ${index <= activeIndex ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}
            >
              <Icon size={13} />
            </span>
            {index < icons.length - 1 && (
              <span
                className={`h-px w-12 ${index < activeIndex ? 'bg-primary' : 'bg-gray-200'}`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Recovery switches between requesting a code and verifying that code. */}
      {step === 'email' ? (
        <form onSubmit={submitEmail} className="space-y-4">
          <Controller
            control={emailForm.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="reset-email">Email address</FieldLabel>
                <Input
                  {...field}
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={fieldState.invalid}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm shadow-none outline-none placeholder:text-slate-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Button
            type="submit"
            disabled={pending}
            className="h-11 w-full cursor-pointer bg-primary text-white hover:bg-primary-dark disabled:cursor-not-allowed"
          >
            {pending ? 'Sending…' : 'Send reset code'}
          </Button>
        </form>
      ) : (
        <form onSubmit={submitCode} className="space-y-4">
          <p className="text-sm text-gray-600">
            Enter the reset code sent to{' '}
            <span className="font-medium text-gray-900">{email}</span>.
          </p>
          <Controller
            control={codeForm.control}
            name="resetCode"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="reset-code">Reset code</FieldLabel>
                <Input
                  {...field}
                  id="reset-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="Enter your code"
                  aria-invalid={fieldState.invalid}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm shadow-none outline-none placeholder:text-slate-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Button
            type="submit"
            disabled={pending}
            className="h-11 w-full cursor-pointer bg-primary text-white hover:bg-primary-dark disabled:cursor-not-allowed"
          >
            {pending ? 'Checking…' : 'Verify code'}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => setStep('email')}
            className="w-full cursor-pointer text-primary"
          >
            Use another email
          </Button>
        </form>
      )}

      {/* Shared route back to sign-in, available at either recovery step. */}
      <Link
        href="/login"
        className="mt-4 flex cursor-pointer items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <FaArrowLeft size={11} />
        Back to sign in
      </Link>
    </>
  );
}
