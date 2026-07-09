import Link from "next/link";
import {
  PageHeader,
  Card,
  StatCard,
  StatusChip,
  DemoBanner,
} from "@/components/dashboard/ui";
import { demoEmails, demoActivity } from "@/lib/demo-data";
import { ButtonLink } from "@/components/ui/Button";

export default function OverviewPage() {
  const inReview = demoEmails.filter((e) => e.status === "in_review").length;
  const escalated = demoEmails.filter((e) => e.status === "escalated").length;

  return (
    <>
      <PageHeader
        title="Overview"
        description="What Ruben handled today, and what needs your attention."
        action={
          <ButtonLink href="/app/review" variant="lime" size="sm">
            Review drafts ({inReview})
          </ButtonLink>
        }
      />
      <DemoBanner />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Emails processed" value="24" hint="today" />
        <StatCard label="Drafts awaiting review" value={String(inReview)} hint="oldest: 42 min" />
        <StatCard label="Escalations open" value={String(escalated)} hint="1 high priority" />
        <StatCard label="Approval rate" value="89%" hint="last 7 days" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* needs attention */}
        <Card className="p-6 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-forest">Needs your attention</h2>
            <Link href="/app/inbox" className="text-xs font-medium text-forest hover:underline">
              Open inbox →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {demoEmails
              .filter((e) => e.status === "in_review" || e.status === "escalated")
              .map((e) => (
                <li key={e.id}>
                  <Link
                    href={e.status === "escalated" ? "/app/escalations" : "/app/review"}
                    className="flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-cream/60"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">
                        {e.from} · {e.subject}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted">
                        {e.mailbox} · {e.intent} · {e.receivedAt}
                      </p>
                    </div>
                    <StatusChip status={e.status} />
                  </Link>
                </li>
              ))}
          </ul>
        </Card>

        {/* activity log */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-forest">Activity log</h2>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted">
              Immutable
            </span>
          </div>
          <ul className="mt-4 space-y-4">
            {demoActivity.map((a) => (
              <li key={a.id} className="flex gap-3">
                <span
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                    a.actor === "Ruben AI" ? "bg-lime" : "bg-forest"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs text-ink/85">
                    <span className="font-semibold">{a.actor}</span> — {a.action}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-muted">
                    {a.target} · {a.time}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
