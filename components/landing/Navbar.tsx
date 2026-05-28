"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Pengalaman", href: "#pengalaman" },
    { label: "Paket", href: "#paket" },
    { label: "Rute", href: "#rute" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="#home" className="flex items-center">
            <span className="whitespace-nowrap text-sm font-semibold tracking-[0.18em] text-[var(--foreground)] md:text-base">
              TREKKING SENTUL
            </span>
          </Link>
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild className="h-10 rounded-none bg-[var(--accent)] px-5 text-sm font-medium text-white hover:bg-[#253d2b]">
            <Link href="#kontak">Contact</Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-none border border-black/15 text-[var(--foreground)] hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="rounded-none border-l border-black/10 bg-[var(--surface-1)] p-6 text-[var(--foreground)]">
              <SheetTitle className="text-left text-lg font-semibold text-[var(--foreground)]">Trekking Sentul</SheetTitle>
              <div className="mt-8 space-y-4">
                {navLinks.map((item) => (
                  <Link key={item.label} href={item.href} className="block pb-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)]">
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-4 h-10 w-full rounded-none bg-[var(--accent)] text-sm font-medium text-white hover:bg-[#253d2b]">
                  <Link href="#kontak">Contact</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
