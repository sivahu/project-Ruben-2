import {
  PageHeader,
  Card,
  StatusChip,
  RiskChip,
  ConfidenceBar,
  DemoBanner,
} from "@/components/dashboard/ui";
import { demoEmails } from "@/lib/demo-data";

export default function InboxPage() {
  return (
    <>
      <PageHeader
        title="Inbox"
        description="Every incoming email with its AI status — classified, drafted, in review, escalated, or sent."
      />
      <DemoBanner />

      <Card>
        <ul className="divide-y divide-line">
          {demoEmails.map((e) => (
            <li
              key={e.id}
              className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-cream/60 md:flex-row md:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sage px-2 py-0.5 font-mono text-[10px] font-bold text-forest">
                    {e.mailbox}
                  </span>
                  <p className="truncate text-sm font-semibold text-ink">
                    {e.from}
                  </p>
                  <span className="text-xs text-muted">{e.receivedAt}</span>
                </div>
                <p className="mt-1 truncate text-sm text-ink/85">{e.subject}</p>
                <p className="mt-0.5 truncate text-xs text-muted">{e.preview}</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2 md:flex-col md:items-end">
                <div className="flex gap-2">
                  <StatusChip status={e.status} />
                  <RiskChip risk={e.risk} />
                </div>
                <ConfidenceBar value={e.confidence} />
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
