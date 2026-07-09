"use client";

import { useMemo, useState } from "react";
import {
  PageHeader,
  Card,
  ConfidenceBar,
  DemoBanner,
} from "@/components/dashboard/ui";
import { Button } from "@/components/ui/Button";
import { demoEmails, demoDrafts } from "@/lib/demo-data";

type Decision = "approved" | "rejected";

export default function ReviewPage() {
  const queue = useMemo(
    () => demoEmails.filter((e) => e.status === "in_review"),
    []
  );
  const [selectedId, setSelectedId] = useState(queue[0]?.id ?? null);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(demoDrafts.map((d) => [d.emailId, d.body]))
  );
  const [editing, setEditing] = useState(false);

  const selected = queue.find((e) => e.id === selectedId) ?? null;
  const draftMeta = demoDrafts.find((d) => d.emailId === selectedId) ?? null;

  function decide(decision: Decision) {
    if (!selectedId) return;
    setDecisions((prev) => ({ ...prev, [selectedId]: decision }));
    setEditing(false);
    const next = queue.find((e) => e.id !== selectedId && !decisions[e.id]);
    if (next) setSelectedId(next.id);
  }

  return (
    <>
      <PageHeader
        title="Review queue"
        description="Edit, approve, reject or regenerate AI drafts. Nothing is sent without your approval."
      />
      <DemoBanner />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* queue list */}
        <Card className="self-start lg:col-span-2">
          <ul className="divide-y divide-line">
            {queue.map((e) => {
              const decision = decisions[e.id];
              return (
                <li key={e.id}>
                  <button
                    onClick={() => {
                      setSelectedId(e.id);
                      setEditing(false);
                    }}
                    className={`w-full px-5 py-4 text-left transition-colors ${
                      selectedId === e.id ? "bg-cream" : "hover:bg-cream/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-ink">
                        {e.from}
                      </p>
                      {decision ? (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            decision === "approved"
                              ? "bg-forest text-paper"
                              : "bg-danger/15 text-danger"
                          }`}
                        >
                          {decision}
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-forest">
                          {e.confidence}%
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink/75">
                      {e.subject}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-muted">
                      {e.mailbox} · {e.intent} · {e.receivedAt}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* detail */}
        {selected && draftMeta ? (
          <div className="space-y-4 lg:col-span-3">
            <Card className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Incoming email
              </p>
              <h2 className="mt-1.5 font-semibold text-ink">
                {selected.subject}
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                {selected.from} &lt;{selected.fromEmail}&gt; · {selected.mailbox}
                {" "}· {selected.receivedAt}
              </p>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink/85">
                {selected.body}
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  AI draft
                </p>
                <ConfidenceBar value={draftMeta.confidence} />
              </div>

              {editing ? (
                <textarea
                  value={drafts[selected.id]}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [selected.id]: e.target.value,
                    }))
                  }
                  rows={9}
                  className="mt-4 w-full rounded-xl border border-forest/30 bg-cream px-4 py-3 text-sm leading-relaxed text-ink outline-none focus:border-forest"
                />
              ) : (
                <p className="mt-4 whitespace-pre-line rounded-xl bg-cream px-4 py-3 text-sm leading-relaxed text-ink/90">
                  {drafts[selected.id]}
                </p>
              )}

              <div className="mt-5 rounded-xl border border-line p-4">
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
                  Why this draft
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
                  {draftMeta.rationale}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {draftMeta.citedKnowledge.map((k) => (
                    <span
                      key={k}
                      className="rounded-full bg-sage px-2.5 py-1 text-[10px] font-semibold text-forest"
                    >
                      📎 {k}
                    </span>
                  ))}
                </div>
              </div>

              {decisions[selected.id] ? (
                <p
                  className={`mt-5 rounded-xl px-4 py-3 text-sm font-medium ${
                    decisions[selected.id] === "approved"
                      ? "bg-forest/10 text-forest"
                      : "bg-danger/10 text-danger"
                  }`}
                >
                  {decisions[selected.id] === "approved"
                    ? "Approved — the reply was sent and logged to the audit trail."
                    : "Rejected — logged to the audit trail. The email stays in your inbox."}
                </p>
              ) : (
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button variant="lime" size="sm" onClick={() => decide("approved")}>
                    Approve & send
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditing((v) => !v)}
                  >
                    {editing ? "Done editing" : "Edit draft"}
                  </Button>
                  <Button variant="ghost" size="sm">
                    Regenerate
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-danger hover:bg-danger/10"
                    onClick={() => decide("rejected")}
                  >
                    Reject
                  </Button>
                </div>
              )}
            </Card>
          </div>
        ) : (
          <Card className="flex items-center justify-center p-16 lg:col-span-3">
            <p className="text-sm text-muted">Select a draft to review.</p>
          </Card>
        )}
      </div>
    </>
  );
}
