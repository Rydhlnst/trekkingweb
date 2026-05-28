import Link from "next/link";
import { navItems } from "./data";

export function Footer() {
  return (
    <footer className="bg-[var(--surface-4)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <p className="text-xl text-[var(--foreground)]">Trekking Sentul</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)]">
            Private trekking experience di Sentul dengan jalur terkurasi, guide lokal, dan ritme perjalanan yang lebih tenang.
          </p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Quick Links</p>
          <div className="mt-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="block text-sm text-[var(--foreground)]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Kontak</p>
          <div className="mt-4 space-y-2 text-sm text-[var(--foreground)]">
            <p>WhatsApp: 0858-1407-3172</p>
            <p>Email: leuwihejotrekking@gmail.com</p>
            <p>Instagram: @leuwihejo_treking_sentul</p>
          </div>
        </div>
      </div>
      <div className="py-5">
        <p className="mx-auto max-w-7xl px-4 text-xs text-[var(--muted)] sm:px-6 lg:px-8">
          (c) {new Date().getFullYear()} Trekking Sentul. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
