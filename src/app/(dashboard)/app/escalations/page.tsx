"use client";

import { useState } from "react";
import {
  PageHeader,
  Card,
  RiskChip,
  DemoBanner,
} from "@/components/dashboard/ui";
import { Button } from "@/components/ui/Button";
import { demoEmails, demoEscalations } from "@/lib/demo-data";

type Status = "open" | "in_progress" | "resolved";

const statusLabel: Record<Status, { label: string; cls: string }> = {
  open: { label: "Open", cls: "bg-danger/15 text-danger" },
  in_progress: { label: "In progress", cls: "bg-amber/15 text-amber" },
  resolved: { label: "Resolved", cls: "bg-forest text-paper" },
};

export default function EscalationsPage() {
  const [statuses, setStatuses] = useState<Record<string, Status>>(() =>
    Object.fromEntries(demoEscalations.map((e) => [e.id, e.status]))
  );

  return (
    <>
      <PageHeader
        title="Escalations"
        description="Emails routed to humans by rule — the AI never drafts these on its own."
      />
      <DemoBanner />

      <div className="space-y-4">
        {demoEscalations.map((esc) => {
          const email = demoEmails.find((e) => e.id === esc.emailId)!;
          const status = statuses[esc.id];
          const s = statusLabel[status];
          return (
            <Card key={esc.id} className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${s.cls}`}
                    >
                      {s.label}
                    </span>
                    <RiskChip risk={email.risk} />
                    <span className="rounded-full bg-sage px-2 py-0.5 font-mono text-[10px] font-bold text-forest">
                      {email.mailbox}
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-semibold text-ink">
                    {email.subject}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    {email.from} &lt;{email.fromEmail}&gt; · opened {esc.openedAt}
                  </p>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line rounded-xl bg-cream px-4 py-3 text-sm leading-relaxed text-ink/85">
                {email.body}
              </p>

              <div className="mt-4 rounded-xl border border-danger/20 bg-danger/5 px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-danger">
                  Escalation rule triggered
                </p>
                <p className="mt-1 text-xs text-ink/80">
                  <span className="font-semibold">{esc.rule}</span> — {esc.reason}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {status === "open" && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      setStatuses((p) => ({ ...p, [esc.id]: "in_progress" }))
                    }
                  >
                    Take this case
                  </Button>
                )}
                {status === "in_progress" && (
                  <Button
                    variant="lime"
                    size="sm"
                    onClick={() =>
                      setStatuses((p) => ({ ...p, [esc.id]: "resolved" }))
                    }
                  >
                    Mark resolved
                  </Button>
                )}
                {status === "resolved" && (
                  <p className="text-sm font-medium text-forest">
                    Resolved and logged to the audit trail.
                  </p>
                )}
                {status !== "resolved" && (
                  <Button variant="ghost" size="sm">
                    Reply manually
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
