import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/marketing/Logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Why Ruben", href: "/product" },
      { label: "Solutions", href: "/solutions" },
      { label: "Integrations", href: "/integrations" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Security", href: "/security" },
      { label: "Contact", href: "/contact" },
      { label: "Log in", href: "/login" },
      { label: "Get started", href: "/signup" },
    ],
  },
  {
    title: "Compliance",
    links: [
      { label: "GDPR", href: "/security" },
      { label: "Data processing", href: "/security" },
      { label: "EU hosting", href: "/security" },
      { label: "Audit trail", href: "/security" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="bg-forest-deep text-paper">
      {/* CTA band */}
      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Discover the full scale of{" "}
            <span className="text-lime">Ruben</span> capabilities
          </h2>
          <div className="flex gap-3">
            <ButtonLink
              href="/contact"
              variant="outline"
              className="border-paper/30 text-paper hover:bg-paper hover:text-forest hover:border-paper"
            >
              Book a demo
            </ButtonLink>
            <ButtonLink href="/signup" variant="lime">
              Start for free
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-paper/10 pt-12 md:grid-cols-5">
          <div className="col-span-2">
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              The AI email teammate for European SMEs. Privacy-first,
              GDPR-first, hosted in the EU.
            </p>
            <p className="mt-4 text-sm text-paper/60">hello@ruben.eu</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-paper/90">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-paper/60 transition-colors duration-200 hover:text-lime"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 text-xs text-paper/50 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Ruben. All rights reserved.</p>
          <p>
            Customer content is never used to train public AI models. EU data
            residency by default.
          </p>
        </div>
      </div>
    </footer>
  );
}
