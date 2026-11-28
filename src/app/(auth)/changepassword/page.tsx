import Link from 'next/link';
import { KeyRound, ShieldCheck } from 'lucide-react';
import ChangePasswordForm from './_components/ChangePasswordForm';

export default function ChangePasswordPage() {
  return (
    <main className="min-h-[65vh] bg-slate-50/70 px-5 py-12">
      <section className="mx-auto max-w-xl rounded-3xl bg-white p-7 shadow-sm sm:p-10">
        {/* Page heading */}
        <span className="flex size-12 items-center justify-center rounded-xl bg-green-50 text-primary">
          <KeyRound className="size-6" />
        </span>
        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          Change password
        </h1>
        <p className="mt-2 text-slate-500">
          Use at least 8 characters for your new FreshCart password.
        </p>

        {/* Security reminder  */}
        <div className="my-6 flex items-start gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-900">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
          <p>Enter your current password to confirm this change.</p>
        </div>

        {/* Interactive fields  */}
        <ChangePasswordForm />
        <Link
          href="/profile"
          className="mt-5 block text-center text-sm font-medium text-primary hover:underline"
        >
          Back to profile
        </Link>
      </section>
    </main>
  );
}
