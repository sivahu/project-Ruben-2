import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/fx/Reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnerStrip />
      <FeatureSection />
      <IntegrateSection />
      <TestimonialSection />
      <StatsSection />
    </>
  );
}

/* ---------------------------------- hero --------------------------------- */

function Avatar({
  initials,
  from,
  to,
  className = "",
}: {
  initials: string;
  from: string;
  to: string;
  className?: string;
}) {
  return (
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-semibold text-white shadow-lg ring-4 ring-paper ${className}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {initials}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-36 md:pt-44">
      {/* decorative floating avatars, like the reference */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-6xl lg:block">
        <div className="absolute left-8 top-40 animate-float">
          <Avatar initials="MK" from="#d98e2b" to="#c2542e" />
        </div>
        <div className="absolute left-24 top-72 animate-float-delay">
          <Avatar initials="AL" from="#2a5540" to="#1c3f2e" />
        </div>
        <div className="absolute right-10 top-44 animate-float-delay">
          <Avatar initials="SB" from="#5b8def" to="#2a5540" />
        </div>
        <div className="absolute right-28 top-80 animate-float">
          <Avatar initials="JV" from="#c2542e" to="#d98e2b" />
        </div>
        {/* hand-drawn style arrows */}
        <svg
          className="absolute left-40 top-56 text-forest/40"
          width="60"
          height="40"
          viewBox="0 0 60 40"
          fill="none"
        >
          <path
            d="M2 4c18 22 34 30 54 24m0 0-8-8m8 8-10 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <svg
          className="absolute right-44 top-64 rotate-[200deg] text-forest/40"
          width="60"
          height="40"
          viewBox="0 0 60 40"
          fill="none"
        >
          <path
            d="M2 4c18 22 34 30 54 24m0 0-8-8m8 8-10 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <Badge>AI email teammate</Badge>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-forest md:text-6xl">
            One teammate to{" "}
            <span className="highlight-underline">manage</span> your shared
            inbox and your team
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Ruben helps European service SMEs answer info@, support@ and
            billing@ faster — with AI-drafted replies, human approval on every
            send, and strict GDPR-first EU hosting.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/signup" variant="primary" size="lg">
              Start for free
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Book a demo
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted">
            Draft-only by default · Nothing sends without your approval
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- partner strip ----------------------------- */

const partners = [
  "Gmail",
  "Microsoft 365",
  "Google Drive",
  "Slack",
  "HubSpot",
  "Stripe",
];

function PartnerStrip() {
  return (
    <section className="px-4 pb-24 pt-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 items-stretch gap-3 md:grid-cols-7">
        <Reveal className="col-span-2 flex items-center rounded-2xl bg-sage px-6 py-5 md:col-span-1">
          <p className="text-sm font-medium leading-snug text-forest">
            Works with the tools your team already uses
          </p>
        </Reveal>
        {partners.map((name, i) => (
          <Reveal key={name} delay={0.05 * (i + 1)}>
            <div className="group flex h-full items-center justify-center rounded-2xl border border-line bg-paper px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_14px_30px_-14px_rgba(28,63,46,0.3)]">
              <span className="text-sm font-semibold text-ink/60 transition-colors duration-300 group-hover:text-forest">
                {name}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------- feature showcase ---------------------------- */

function FeatureSection() {
  return (
    <section className="bg-paper px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge>How it works</Badge>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-forest md:text-4xl">
              Everything you need to keep every inbox answered
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-muted">
              Ruben ingests incoming mail, classifies intent and risk, drafts a
              reply from your knowledge base — and waits for a human to
              approve.
            </p>
          </Reveal>
        </div>

        {/* dashboard card */}
        <Reveal delay={0.1} className="mt-14">
          <div className="grid gap-8 rounded-3xl bg-cream p-8 md:grid-cols-2 md:p-12">
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-semibold tracking-tight text-forest">
                Triage dashboard
              </h3>
              <p className="mt-4 max-w-sm leading-relaxed text-muted">
                See every incoming email with its AI status at a glance:
                classified, drafted, waiting for review, or escalated to a
                human. Nothing slips through.
              </p>
              <div className="mt-8">
                <ButtonLink href="/product" variant="primary" size="sm">
                  Explore the product
                </ButtonLink>
              </div>
            </div>
            <MockDashboard />
          </div>
        </Reveal>

        {/* two feature cards */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="group h-full rounded-3xl bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(28,63,46,0.35)] md:p-10">
              <h3 className="text-xl font-semibold tracking-tight text-forest">
                Smart escalations
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Legal language, angry tone, refunds, sensitive data — risky
                emails skip the AI and go straight to a human, by rule.
              </p>
              <MockEscalations />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="group h-full rounded-3xl bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(28,63,46,0.35)] md:p-10">
              <h3 className="text-xl font-semibold tracking-tight text-forest">
                Review queue
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Every draft shows its confidence and cited sources. Edit,
                approve, or regenerate in one click — you always send.
              </p>
              <MockReviewQueue />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MockDashboard() {
  const bars = [38, 62, 45, 88, 55, 70, 48];
  return (
    <div className="rounded-2xl border border-line bg-paper p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted">This week</p>
          <p className="text-sm font-semibold text-forest">Emails handled</p>
        </div>
        <div className="flex -space-x-2">
          {["#2a5540", "#d98e2b", "#5b8def"].map((c) => (
            <span
              key={c}
              className="h-7 w-7 rounded-full ring-2 ring-paper"
              style={{ background: c }}
            />
          ))}
        </div>
      </div>
      <div className="mt-6 flex h-40 items-end justify-between gap-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`w-full rounded-t-lg transition-colors duration-300 hover:bg-forest ${
              i === 3 ? "bg-forest" : "bg-sage-2"
            } animate-grow-bar`}
            style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[10px] text-muted">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </div>
  );
}

function MockEscalations() {
  const rows = [
    { label: "Refund over €500", on: true },
    { label: "Contract or legal language", on: true },
    { label: "Angry or urgent tone", on: true },
    { label: "Low AI confidence (< 70%)", on: false },
  ];
  return (
    <div className="mt-6 rounded-2xl border border-line bg-paper p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        Escalation rules
      </p>
      <ul className="mt-3 space-y-3">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center justify-between">
            <span className="text-sm text-ink/80">{row.label}</span>
            <span
              className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${
                row.on ? "bg-forest" : "bg-sage-2"
              }`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-paper transition-all duration-300 ${
                  row.on ? "left-[18px]" : "left-0.5"
                }`}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MockReviewQueue() {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-paper p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Drafts awaiting review
        </p>
        <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-bold text-forest-deep">
          3 new
        </span>
      </div>
      <ul className="mt-3 space-y-3">
        {[
          { from: "K. Meyer", subject: "Invoice question", conf: 92 },
          { from: "T. Janssen", subject: "Booking change", conf: 87 },
          { from: "P. Dubois", subject: "Service quote", conf: 74 },
        ].map((d) => (
          <li
            key={d.from}
            className="flex items-center justify-between rounded-xl border border-line px-3 py-2.5 transition-colors duration-200 hover:border-forest/30"
          >
            <div>
              <p className="text-sm font-medium text-ink">{d.from}</p>
              <p className="text-xs text-muted">{d.subject}</p>
            </div>
            <span className="text-xs font-semibold text-forest">
              {d.conf}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------- integrate section --------------------------- */

const integrationTiles = [
  { name: "Gmail", color: "#ea4335" },
  { name: "Microsoft 365", color: "#0078d4" },
  { name: "Google Drive", color: "#fbbc04" },
  { name: "OneDrive", color: "#0364b8" },
  { name: "Slack", color: "#611f69" },
  { name: "Teams", color: "#6264a7" },
  { name: "HubSpot", color: "#ff7a59" },
  { name: "Pipedrive", color: "#1a1a1a" },
  { name: "Stripe", color: "#635bff" },
  { name: "Notion", color: "#111111" },
  { name: "Confluence", color: "#0052cc" },
  { name: "Calendar", color: "#188038" },
];

function Tile({ name, color }: { name: string; color: string }) {
  return (
    <div className="mx-2 flex w-40 shrink-0 items-center gap-3 rounded-2xl bg-paper px-4 py-4 transition-transform duration-300 hover:-translate-y-1">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
        style={{ background: color }}
      >
        {name[0]}
      </span>
      <span className="text-xs font-semibold text-ink">{name}</span>
    </div>
  );
}

function IntegrateSection() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-forest-deep py-20 text-center">
        <Reveal>
          <Badge tone="dark">Integrations</Badge>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-paper md:text-4xl">
            Don&apos;t replace. Integrate.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-paper/60">
            Ruben plugs into your inbox and the tools around it. Gmail and
            Microsoft 365 at launch — your whole stack next.
          </p>
        </Reveal>

        <div className="marquee-mask mt-12 space-y-4">
          <div className="flex w-max animate-marquee">
            {[...integrationTiles, ...integrationTiles].map((t, i) => (
              <Tile key={`a-${i}`} {...t} />
            ))}
          </div>
          <div className="flex w-max animate-marquee-reverse">
            {[...[...integrationTiles].reverse(), ...[...integrationTiles].reverse()].map(
              (t, i) => (
                <Tile key={`b-${i}`} {...t} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- testimonial ------------------------------ */

function TestimonialSection() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="text-5xl text-forest" aria-hidden>
            &ldquo;
          </span>
          <blockquote className="text-2xl font-medium leading-snug tracking-tight text-forest md:text-3xl">
            Ruben cut our response time from a day to under an hour — and every
            reply still goes out in our own words, approved by our own team.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sm font-semibold text-lime">
              DR
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold text-ink">Daniela Romero</p>
              <p className="text-xs text-muted">
                Operations Lead, service SME (Madrid)
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- stats --------------------------------- */

function StatsSection() {
  const stats = [
    { value: "10×", label: "Faster first response" },
    { value: "100%", label: "Human-approved sends" },
    { value: "EU", label: "Data residency, always" },
  ];
  return (
    <section className="px-4 pb-24 pt-14">
      <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="rounded-2xl bg-sage px-8 py-10 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-sage-2">
              <p className="text-4xl font-semibold tracking-tight text-forest">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
