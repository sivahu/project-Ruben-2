import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/fx/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Integrations" };

const live = [
  {
    name: "Gmail",
    color: "#ea4335",
    body: "Full OAuth connection with mailbox sync, sent-mail tone import, and draft-in-place replies.",
  },
  {
    name: "Microsoft 365",
    color: "#0078d4",
    body: "Microsoft Graph integration for shared mailboxes, with the same review-first workflow.",
  },
];

const next = [
  { name: "Google Drive", color: "#fbbc04", body: "Answer from your documents." },
  { name: "OneDrive", color: "#0364b8", body: "Answer from your documents." },
  { name: "Slack", color: "#611f69", body: "Escalation notifications where your team lives." },
  { name: "Microsoft Teams", color: "#6264a7", body: "Escalation notifications for Microsoft shops." },
  { name: "HubSpot", color: "#ff7a59", body: "Lead and customer context in every draft." },
  { name: "Pipedrive", color: "#1a1a1a", body: "Deal context synced to conversations." },
  { name: "Google Calendar", color: "#188038", body: "Appointment-aware replies." },
  { name: "Outlook Calendar", color: "#0078d4", body: "Appointment-aware replies." },
];

const later = [
  { name: "Stripe", color: "#635bff", body: "Billing and invoice status checks." },
  { name: "Notion", color: "#111111", body: "Knowledge sync from your wiki." },
  { name: "Confluence", color: "#0052cc", body: "Knowledge sync for Atlassian teams." },
];

function IntegrationCard({
  name,
  color,
  body,
  tag,
}: {
  name: string;
  color: string;
  body: string;
  tag?: string;
}) {
  return (
    <div className="group h-full rounded-2xl border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_14px_30px_-14px_rgba(28,63,46,0.3)]">
      <div className="flex items-center justify-between">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white transition-transform duration-300 group-hover:scale-110"
          style={{ background: color }}
        >
          {name[0]}
        </span>
        {tag && (
          <span className="rounded-full bg-lime px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-forest-deep">
            {tag}
          </span>
        )}
      </div>
      <h3 className="mt-4 font-semibold text-forest">{name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        badge="Integrations"
        title={
          <>
            Your stack, <span className="highlight-underline">connected</span>
          </>
        }
        subtitle="Gmail and Microsoft 365 are fully supported at launch. The rest of your tools follow, prioritised by what service SMEs actually use."
      />

      <section className="px-4 pb-24">
        <div className="mx-auto max-w-6xl space-y-16">
          <div>
            <Reveal>
              <h2 className="text-xl font-semibold tracking-tight text-forest">
                Available now
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {live.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.06}>
                  <IntegrationCard {...item} tag="Live" />
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h2 className="text-xl font-semibold tracking-tight text-forest">
                Coming next
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {next.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.04}>
                  <IntegrationCard {...item} />
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h2 className="text-xl font-semibold tracking-tight text-forest">
                On the roadmap
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {later.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.04}>
                  <IntegrationCard {...item} />
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="rounded-3xl bg-forest-deep px-8 py-12 text-center md:px-16">
              <h2 className="text-2xl font-semibold tracking-tight text-paper">
                Missing something you rely on?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-paper/60">
                Integration priority follows customer demand. Tell us what your
                team needs and we will slot it into the roadmap.
              </p>
              <div className="mt-6">
                <ButtonLink href="/contact" variant="lime">
                  Request an integration
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
