"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/marketing/Logo";

const nav = [
  { href: "/product", label: "Product" },
  { href: "/solutions", label: "Solutions" },
  { href: "/integrations", label: "Integrations" },
  { href: "/security", label: "Security" },
  { href: "/pricing", label: "Pricing" },
];

export function MarketingHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "border-line bg-paper/90 shadow-[0_8px_30px_-12px_rgba(28,63,46,0.25)] backdrop-blur"
              : "border-transparent bg-forest text-paper"
          }`}
        >
          <Link href="/" className="flex items-center gap-2">
            <Logo dark={!scrolled} />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                  scrolled
                    ? "text-ink/80 hover:bg-forest/8 hover:text-forest"
                    : "text-paper/80 hover:bg-paper/10 hover:text-paper"
                } ${pathname === item.href ? (scrolled ? "text-forest font-medium" : "text-lime") : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ButtonLink
              href="/login"
              variant={scrolled ? "ghost" : "outline"}
              size="sm"
              className={scrolled ? "" : "border-paper/30 text-paper hover:bg-paper hover:text-forest hover:border-paper"}
            >
              Log in
            </ButtonLink>
            <ButtonLink href="/signup" variant="lime" size="sm">
              Get started
            </ButtonLink>
          </div>

          <button
            className={`md:hidden rounded-full p-2 ${scrolled ? "text-forest" : "text-paper"}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="mt-2 rounded-2xl border border-line bg-paper p-4 shadow-xl md:hidden">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm text-ink/80 hover:bg-forest/8"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" className="rounded-xl px-3 py-2.5 text-sm text-ink/80 hover:bg-forest/8">
                Contact
              </Link>
            </nav>
            <div className="mt-3 flex gap-2">
              <ButtonLink href="/login" variant="outline" size="sm" className="flex-1">
                Log in
              </ButtonLink>
              <ButtonLink href="/signup" variant="lime" size="sm" className="flex-1">
                Get started
              </ButtonLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
