import ResetPasswordForm from './ResetPasswordForm';

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email = '' } = await searchParams;
  return (
    <main className="flex flex-1 items-center bg-slate-50 px-5 py-12 sm:px-8">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        {/* Left panel */}
        <div className="flex min-h-64 flex-col items-center justify-center bg-[#f0fbf4] p-8 text-center">
          <div className="flex size-24 items-center justify-center rounded-full bg-white text-primary shadow-sm">
            <span className="text-4xl">🔐</span>
          </div>
          <h1 className="mt-5 text-xl font-bold text-slate-900">
            Reset your password
          </h1>
          <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
            Choose a new password to get back to your FreshCart account.
          </p>
          <p className="mt-5 text-xs text-slate-500">
            Secure reset · Protected account · Encrypted
          </p>
        </div>

        {/* Right panel  */}
        <div className="p-6 sm:p-10">
          <p className="text-sm font-semibold text-primary">FreshCart</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            Create a new password
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Use at least 8 characters and keep it unique.
          </p>
          <div className="mt-6">
            <ResetPasswordForm email={email} />
          </div>
        </div>
      </div>
    </main>
  );
}
