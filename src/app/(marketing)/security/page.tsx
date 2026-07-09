import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/fx/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Security & GDPR" };

const pillars = [
  {
    title: "EU hosting, always",
    body: "Your data lives in a single EU SaaS environment with strict tenant isolation. No transatlantic transfers, no exceptions.",
  },
  {
    title: "DPA-ready from day one",
    body: "A signable Data Processing Agreement, a documented sub-processor list, and configurable retention per workspace.",
  },
  {
    title: "No training on your data",
    body: "Customer content is never used to train public AI models. AI processing happens with an EU data processing path.",
  },
  {
    title: "Full auditability",
    body: "Every classification, draft version, edit, approval and send is captured as an immutable event with actor and timestamp.",
  },
  {
    title: "Human in the loop",
    body: "Draft-only mode means nothing is sent without explicit human approval. Risky emails escalate to people, by rule.",
  },
  {
    title: "Configurable retention",
    body: "You decide how long email content and drafts are kept — from 30 days to 10 years — and deletion is enforced automatically.",
  },
];

const escalationRules = [
  "Low AI confidence",
  "Legal, medical or financial sensitivity",
  "Angry or distressed tone",
  "Contract language",
  "High-value refunds",
  "Personal sensitive data",
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        badge="Security & GDPR"
        title={
          <>
            Privacy-first is the{" "}
            <span className="highlight-underline">product</span>, not a page
          </>
        }
        subtitle="Ruben is built EU-first for companies that cannot compromise on GDPR — because their customers' emails are their customers' data."
      />

      <section className="bg-paper px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-line bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(28,63,46,0.3)]">
                  <h3 className="font-semibold text-forest">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <Reveal>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-forest">
                  Emails that never go to the AI alone
                </h2>
                <p className="mt-4 leading-relaxed text-muted">
                  Some emails should always reach a person first. Ruben ships
                  with escalation rules that route sensitive mail straight to
                  your escalation queue — before any draft is written.
                </p>
                <div className="mt-8">
                  <ButtonLink href="/contact" variant="primary">
                    Talk to us about compliance
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="space-y-3">
                {escalationRules.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/30"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-xs font-bold text-forest-deep">
                      ✓
                    </span>
                    <span className="text-sm text-ink/85">{rule}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
