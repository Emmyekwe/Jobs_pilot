import Link from "next/link";

import { Logo } from "@/components/layout/Logo";

const navLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Find Jobs", href: "/find-jobs" },
  { label: "Profile", href: "/profile" },
];

export function Navbar() {
  return (
    <header className="w-full border-b border-border bg-surface">
      <div className="nav-container grid h-16 grid-cols-[1fr_auto_1fr] items-center">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium leading-5 text-text-dark transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex justify-end">
          <Link
            href="/login"
            className="rounded-md bg-overlay-dark px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Start for Free
          </Link>
        </div>
      </div>
    </header>
  );
}
