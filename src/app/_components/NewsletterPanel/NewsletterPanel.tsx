import Link from 'next/link';
import { Mail, ShieldCheck } from 'lucide-react';

export default function NewsletterPanel() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="relative grid gap-8 overflow-hidden rounded-3xl bg-mint p-6 sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:p-12">
        {/* Newsletter-style title  */}
        <div className="relative z-10">
          <p className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Mail className="size-4" /> FreshCart notes
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight text-[#152c20] sm:text-4xl">
            Get the freshest updates delivered first.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">
            New arrivals, seasonal picks, and useful offers from the FreshCart
            team.
          </p>
          <Link
            href="mailto:support@freshcart.com?subject=FreshCart%20updates"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
          >
            Ask us about updates <Mail className="size-4" />
          </Link>
        </div>

        <div className="relative z-10 rounded-2xl bg-navy p-5 text-white sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-[#58d989]">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <p className="font-semibold">FreshCart promise</p>
              <p className="text-xs text-white/60">
                Good products. Clear updates.
              </p>
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-white/80">
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#55d885]" />
              New arrivals and seasonal picks
            </p>
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#55d885]" />
              Useful shopping updates
            </p>
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#55d885]" />
              Thoughtful picks for your home
            </p>
          </div>
        </div>

        {/* Decorative ring sits behind the two content panels. */}
        <span
          aria-hidden="true"
          className="absolute -bottom-36 -right-12 size-80 rounded-full border-40 border-white/45"
        />
      </div>
    </section>
  );
}
