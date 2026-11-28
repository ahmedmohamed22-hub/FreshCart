

import {

  FiHeadphones,
  FiHelpCircle,

} from 'react-icons/fi';
import { socialIcons, supportDetails } from '../data';



export default function SupportPage() {
  return (
    <main className="flex-1 bg-[#f8fafc]">
      {/* Static green heading band mirrors the supplied contact-page reference. */}
      <section className="bg-linear-to-r from-[#16b957] to-[#39d777] text-white">
        <div className="mx-auto max-w-350 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <div className="mb-5 flex items-center gap-2 text-xs font-medium text-white/85">
            <span>Home</span><span aria-hidden="true">/</span><span className="text-white">Contact Us</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-md ring-1 ring-white/15">
              <FiHeadphones className="size-7" />
            </span>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact Us</h1>
              <p className="mt-1 text-sm text-white/90 sm:text-base">We&apos;d love to hear from you. Get in touch with our team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Static contact information and visual message panel stack on small screens. */}
      <section className="mx-auto grid max-w-350 gap-6 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[0.9fr_1.8fr] lg:px-10">
        <aside className="space-y-4">
          {/* Contact details are text and icons only, with no clickable controls. */}
          {supportDetails.map(({ title, description, value, icon: Icon }) => (
            <article key={title} className="flex min-h-25 items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#effbf3] text-[#16a653]">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 pt-0.5">
                <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
                <p className="mt-1 whitespace-pre-line text-xs leading-5 text-slate-500">{description}</p>
                {value && <p className="mt-1.5 text-sm font-medium text-[#12a650]">{value}</p>}
              </div>
            </article>
          ))}

          {/* Social icons are decorative elements only. */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Follow Us</h2>
            <div className="mt-4 flex gap-2.5" aria-hidden="true">
              {socialIcons.map(({ label, icon: Icon }) => (
                <button key={label} type="button" aria-label={label} className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-[#eaf9ef] hover:text-[#12a650]">
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-5">
          {/* Non-interactive mock form preserves the reference layout without actions. */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#effbf3] text-[#16a653]">
                <FiHeadphones className="size-5" />
              </span>
              <div>
                <h2 className="font-semibold text-slate-900">Send us a Message</h2>
                <p className="text-xs text-slate-500">Fill out the form and we&apos;ll get back to you</p>
              </div>
            </div>

            <div className="space-y-4" aria-hidden="true">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="text-xs font-medium text-slate-700">Full Name<div className="mt-2 flex h-11 items-center rounded-xl border border-slate-200 px-3.5 text-sm font-normal text-slate-400">John Doe</div></div>
                <div className="text-xs font-medium text-slate-700">Email Address<div className="mt-2 flex h-11 items-center rounded-xl border border-slate-200 px-3.5 text-sm font-normal text-slate-400">john@example.com</div></div>
              </div>
              <div className="text-xs font-medium text-slate-700">Subject<div className="mt-2 flex h-11 items-center justify-between rounded-xl border border-slate-200 px-3.5 text-sm font-normal text-slate-500"><span>Select a subject</span><span aria-hidden="true">⌄</span></div></div>
              <div className="text-xs font-medium text-slate-700">Message<div className="mt-2 min-h-28 rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal text-slate-400">How can we help you?</div></div>
            </div>
          </section>

          {/* Help note is decorative content and has no navigation behavior. */}
          <section className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-[#effbf3] p-5 sm:p-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#16a653] shadow-sm">
              <FiHelpCircle className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Looking for quick answers?</h2>
              <p className="mt-1 text-xs leading-5 text-slate-600">Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.</p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
