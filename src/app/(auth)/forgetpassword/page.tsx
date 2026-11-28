import Link from 'next/link';
import { FaLock, FaEnvelope, FaShieldAlt } from 'react-icons/fa';
import PerkItem from '@/app/_components/PerkItem/PerkItem';
import { perks } from '@/data/perks';
import ForgotPasswordForm from './_components/ForgotPasswordForm';

const badges = [
  { icon: FaEnvelope, text: 'Email Verification' },
  { icon: FaShieldAlt, text: 'Secure Reset' },
  { icon: FaLock, text: 'Encrypted' },
];

export default function ForgotPasswordPage() {
  return (
    <main className="bg-gray-50">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2">
        {/* Left: illustration (hidden on mobile) */}
        <div className="hidden overflow-hidden rounded-2xl bg-linear-to-br from-green-50 to-white p-8 text-center shadow-sm md:block">
          {/* Illustration */}
          <div className="relative mx-auto h-48 w-full max-w-xs">
            <span className="absolute left-2 top-2 h-20 w-20 rounded-full bg-green-100/70" />
            <span className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-green-100/70" />
            <span className="absolute right-6 top-4 h-8 w-8 rounded-full bg-green-100" />

            <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-white shadow-lg">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-600 text-white">
                <FaLock size={26} />
              </span>
            </div>

            <span className="absolute left-6 top-14 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-green-600 shadow-md">
              <FaEnvelope size={16} />
            </span>
            <span className="absolute right-8 top-20 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-green-600 shadow-md">
              <FaShieldAlt size={14} />
            </span>

            <div className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
              <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-green-200" />
            </div>
          </div>

          <h2 className="mt-8 text-2xl font-bold text-gray-900">
            Reset Your Password
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
            Don&apos;t worry, it happens to the best of us. We&apos;ll help you
            get back into your account in no time.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-gray-600">
            {badges.map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-1.5">
                <Icon size={12} className="text-green-600" />
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Right: form card */}
        <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
          <div className="text-center">
            <Link
              href="/"
              className="text-xl font-bold text-gray-900 hover:text-green-600"
            >
              Fresh<span className="text-green-600">Cart</span>
            </Link>
            <h1 className="mt-3 text-2xl font-bold text-gray-900">
              Forgot Password?
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              No worries, we&apos;ll send you a reset code
            </p>
          </div>

          <ForgotPasswordForm />

          <div className="mt-6 border-t border-gray-100 pt-5 text-center text-sm text-gray-600">
            Remember your password?{' '}
            <Link
              href="/login"
              className="font-medium text-green-600 hover:underline"
            >
              Sign In
            </Link>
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
