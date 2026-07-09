import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/fx/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Pricing" };

const plans = [
  {
    name: "Starter",
    price: "€49",
    per: "/month",
    blurb: "For one shared inbox getting started with AI drafts.",
    features: [
      "1 shared mailbox (Gmail or Microsoft 365)",
      "500 AI drafts per month",
      "Knowledge base (50 entries)",
      "Escalation rules",
      "Full audit trail",
      "EU hosting & DPA",
    ],
    cta: "Start free trial",
    featured: false,
  },
  {
    name: "Team",
    price: "€149",
    per: "/month",
    blurb: "For teams running multiple inboxes with playbooks.",
    features: [
      "3 shared mailboxes",
      "2,500 AI drafts per month",
      "Unlimited knowledge base",
      "Playbooks & response strategies",
      "Analytics & KPIs",
      "Priority support",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Business",
    price: "Custom",
    per: "",
    blurb: "For larger operations with compliance requirements.",
    features: [
      "Unlimited mailboxes",
      "Custom draft volume",
      "Custom retention policies",
      "Onboarding & migration help",
      "Security review support",
      "SLA",
    ],
    cta: "Contact sales",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Pricing"
        title={
          <>
            Simple plans, <span className="highlight-underline">honest</span>{" "}
            pricing
          </>
        }
        subtitle="Every plan is draft-only, human-approved, EU-hosted and GDPR-first. Start with a 14-day free trial — no card required."
      />

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <div
                className={`flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                  plan.featured
                    ? "bg-forest text-paper shadow-[0_30px_60px_-20px_rgba(28,63,46,0.5)]"
                    : "border border-line bg-paper hover:shadow-[0_20px_40px_-20px_rgba(28,63,46,0.3)]"
                }`}
              >
                {plan.featured && (
                  <span className="mb-4 self-start rounded-full bg-lime px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-forest-deep">
                    Most popular
                  </span>
                )}
                <h3
                  className={`text-lg font-semibold ${plan.featured ? "text-paper" : "text-forest"}`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-1 text-sm ${plan.featured ? "text-paper/60" : "text-muted"}`}
                >
                  {plan.blurb}
                </p>
                <p className="mt-6">
                  <span
                    className={`text-4xl font-semibold tracking-tight ${plan.featured ? "text-lime" : "text-forest"}`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${plan.featured ? "text-paper/60" : "text-muted"}`}
                  >
                    {plan.per}
                  </span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                          plan.featured
                            ? "bg-lime text-forest-deep"
                            : "bg-forest text-lime"
                        }`}
                      >
                        ✓
                      </span>
                      <span
                        className={plan.featured ? "text-paper/85" : "text-ink/80"}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink
                    href={plan.price === "Custom" ? "/contact" : "/signup"}
                    variant={plan.featured ? "lime" : "primary"}
                    className="w-full"
                  >
                    {plan.cta}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-sm text-muted">
            All prices exclude VAT. Annual billing saves 20%.
          </p>
        </Reveal>
      </section>
    </>
  );
}
