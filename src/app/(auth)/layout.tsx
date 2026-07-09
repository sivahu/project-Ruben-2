import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/marketing/Logo";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="flex items-center justify-between px-6 py-5">
        <Link href="/">
          <Logo />
        </Link>
        <p className="text-xs text-muted">EU-hosted · GDPR-first</p>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        {children}
      </main>
      <footer className="px-6 py-5 text-center text-xs text-muted">
        Customer content is never used to train public AI models.
      </footer>
    </div>
  );
}
