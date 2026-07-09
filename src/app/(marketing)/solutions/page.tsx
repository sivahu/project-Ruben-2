import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/fx/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Solutions" };

const inboxes = [
  {
    inbox: "info@",
    title: "General enquiries",
    body: "Opening hours, service questions, availability, directions. Ruben answers the repetitive 80% from your FAQ so your team handles the interesting 20%.",
  },
  {
    inbox: "support@",
    title: "Customer support",
    body: "Classified by urgency and sentiment. Angry or churn-risk emails escalate to a human immediately; routine issues get a sourced draft in seconds.",
  },
  {
    inbox: "billing@",
    title: "Billing questions",
    body: "Invoice copies, payment terms, due dates. High-value refunds and disputes always route to a person — by rule, not by luck.",
  },
  {
    inbox: "accounting@",
    title: "Accounting inbox",
    body: "Supplier queries and document requests triaged automatically, with an audit trail your accountant will actually like.",
  },
];

const segments = [
  "Agencies & consultancies",
  "Field & home services",
  "Clinics & practices",
  "Property & facility managers",
  "Local logistics & trades",
  "Training & education providers",
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Solutions"
        title={
          <>
            Made for the <span className="highlight-underline">shared</span>{" "}
            inboxes that run your business
          </>
        }
        subtitle="Service SMEs live in info@, support@ and billing@. Ruben is built for exactly those inboxes — not for personal email."
      />

      <section className="bg-paper px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 md:grid-cols-2">
            {inboxes.map((item, i) => (
              <Reveal key={item.inbox} delay={i * 0.06}>
                <div className="group h-full rounded-3xl bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(28,63,46,0.35)]">
                  <span className="inline-block rounded-full bg-lime px-3 py-1 font-mono text-xs font-bold text-forest-deep">
                    {item.inbox}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-forest md:text-4xl">
              Who Ruben works best for
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {segments.map((s, i) => (
              <Reveal key={s} delay={i * 0.04}>
                <span className="inline-block rounded-full border border-line bg-paper px-5 py-2.5 text-sm text-ink/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-paper">
                  {s}
                </span>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-12">
              <ButtonLink href="/signup" variant="primary" size="lg">
                See it on your own inbox
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
