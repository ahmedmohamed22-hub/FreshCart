import Link from 'next/link';
import { Headset, Mail, MapPin, Phone, ShoppingCart } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { footerGroups } from './Footer.data';

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:gap-10 lg:py-12">
        {/* Store identity */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded bg-white px-2 py-1 text-lg font-bold text-[#1b293d]"
          >
            <ShoppingCart className="size-5 text-primary" />
            FreshCart
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-5 text-slate-300">
            FreshCart is your one-stop destination for quality products, from
            fashion to electronics, we bring you the best brands at competitive
            prices with a seamless shopping experience.
          </p>
          <ul className="mt-4 space-y-2 text-[11px] text-slate-300">
            <li>
              <Link
                href="tel:+18001234567"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone className="size-3 text-primary" />
                +1 (800) 123-4567
              </Link>
            </li>
            <li>
              <Link
                href="mailto:support@freshcart.com"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail className="size-3 text-primary" />
                support@freshcart.com
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-3 shrink-0 text-primary" />
              123 Commerce Street, New York, NY 10001
            </li>
          </ul>

          {/* Social links  */}
          <div
            className="mt-4 flex gap-2 text-slate-300"
            aria-label="Social channels"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
              <FaFacebookF size={12} />
            </span>
            <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
              <FaTwitter size={12} />
            </span>
            <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
              <FaInstagram size={12} />
            </span>
            <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
              <FaYoutube size={12} />
            </span>
          </div>
        </div>

        {/* Shop, account, support, and legal links come from the footerGroups data. */}
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-semibold">{group.title}</h2>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-300">
              {group.links.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Mobile-only  */}
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/4 p-4 text-xs text-slate-300 lg:hidden">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#183c2a] text-[#61d889]">
            <Headset className="size-4" />
          </span>
          <p>
            <span className="block font-semibold text-white">Need help?</span>
            Our support team is here for you.
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>
            © {new Date().getFullYear()} FreshCart. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <span>▤ Visa</span>
            <span>▤ Mastercard</span>
            <span>▤ PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
