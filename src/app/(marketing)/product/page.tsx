import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/fx/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Product" };

const steps = [
  {
    n: "01",
    title: "Connect your inbox",
    body: "OAuth into Gmail or Microsoft 365 in minutes. Ruben imports your sent mail to learn your tone — no setup documents required.",
  },
  {
    n: "02",
    title: "Every email gets classified",
    body: "Intent, urgency, risk and category are detected the moment mail arrives. Sensitive emails are escalated to a human by rule.",
  },
  {
    n: "03",
    title: "Drafts appear with receipts",
    body: "Each draft shows a confidence score, the reasoning behind it, and the knowledge base entries it cites.",
  },
  {
    n: "04",
    title: "You approve, Ruben logs",
    body: "Edit, approve, reject or regenerate. Every action lands in an immutable audit trail — who did what, and when.",
  },
];

const features = [
  {
    title: "Draft-only by default",
    body: "Ruben never auto-sends in v1. A human approves every outgoing reply — that is the product, not a limitation.",
  },
  {
    title: "Tone bootstrapping",
    body: "Sent-mail import teaches Ruben how your team actually writes, so drafts sound like you from day one.",
  },
  {
    title: "Knowledge base",
    body: "FAQ entries and uploaded documents power every answer. Drafts cite their sources so reviewers can verify instantly.",
  },
  {
    title: "Playbooks",
    body: "Turn repetitive categories — booking changes, invoice questions, quotes — into rule templates with response strategies.",
  },
  {
    title: "Escalation queue",
    body: "Low confidence, legal language, angry tone, high-value refunds: all routed to humans automatically.",
  },
  {
    title: "Full audit trail",
    body: "Classification results, draft versions, edits, approvals, sends — captured immutably with actor and timestamp.",
  },
];

export default function ProductPage() {
  return (
    <>
      <PageHero
        badge="Product"
        title={
          <>
            An AI teammate that <span className="highlight-underline">drafts</span>
            , never decides
          </>
        }
        subtitle="Ruben handles the reading, sorting and writing. Your team keeps the judgement, the approval, and the send button."
      >
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/signup" variant="primary" size="lg">
            Start for free
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-paper px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 md:grid-cols-2">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06}>
                <div className="group h-full rounded-3xl bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(28,63,46,0.35)]">
                  <span className="text-sm font-bold text-forest/40 transition-colors duration-300 group-hover:text-forest">
                    {step.n}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-center text-3xl font-semibold tracking-tight text-forest md:text-4xl">
              Built for trust, end to end
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_14px_30px_-14px_rgba(28,63,46,0.3)]">
                  <h3 className="font-semibold text-forest">{f.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {f.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
