import { PageHeader, Card } from "@/components/dashboard/ui";
import { auth } from "@/lib/auth";

const escalationRules = [
  { rule: "Low AI confidence (< 70%)", enabled: true },
  { rule: "Legal, medical or financial sensitivity", enabled: true },
  { rule: "Angry or distressed tone", enabled: true },
  { rule: "Contract language", enabled: true },
  { rule: "High-value refunds (> €250)", enabled: true },
  { rule: "Personal sensitive data", enabled: true },
];

export default async function SettingsPage() {
  const session = await auth();

  return (
    <>
      <PageHeader
        title="Settings"
        description="Workspace, privacy, retention and plan configuration."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-semibold text-forest">Workspace</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between border-b border-line pb-3">
              <dt className="text-muted">Owner</dt>
              <dd className="font-medium text-ink">
                {session?.user?.name ?? "—"}
              </dd>
            </div>
            <div className="flex justify-between border-b border-line pb-3">
              <dt className="text-muted">Email</dt>
              <dd className="font-medium text-ink">
                {session?.user?.email ?? "—"}
              </dd>
            </div>
            <div className="flex justify-between border-b border-line pb-3">
              <dt className="text-muted">Data region</dt>
              <dd className="font-medium text-ink">EU (Frankfurt)</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Plan</dt>
              <dd>
                <span className="rounded-full bg-lime px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-forest-deep">
                  Trial · 14 days
                </span>
              </dd>
            </div>
          </dl>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-forest">Automation mode</h2>
          <div className="mt-4 rounded-xl border-2 border-forest bg-cream p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">Draft-only mode</p>
              <span className="rounded-full bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-lime">
                Active
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Ruben never sends email on its own. Every outgoing reply requires
              explicit approval from a member of your team. Autopilot sending
              is not available in this release — by design.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-forest">Escalation rules</h2>
          <p className="mt-1 text-xs text-muted">
            Emails matching these rules skip AI drafting and go straight to the
            escalation queue.
          </p>
          <ul className="mt-4 space-y-2.5">
            {escalationRules.map((r) => (
              <li
                key={r.rule}
                className="flex items-center justify-between rounded-xl bg-cream px-4 py-3"
              >
                <span className="text-sm text-ink/85">{r.rule}</span>
                <span className="text-[10px] font-bold uppercase tracking-wide text-forest">
                  On
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-forest">Privacy & retention</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between border-b border-line pb-3">
              <dt className="text-muted">Data retention</dt>
              <dd className="font-medium text-ink">365 days</dd>
            </div>
            <div className="flex justify-between border-b border-line pb-3">
              <dt className="text-muted">Audit trail</dt>
              <dd className="font-medium text-ink">Immutable, always on</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">AI training on your data</dt>
              <dd className="font-medium text-forest">Never</dd>
            </div>
          </dl>
          <div className="mt-5 rounded-xl bg-sage p-4 text-xs leading-relaxed text-forest">
            Your customer content is never used to train public AI models. AI
            processing uses an EU data processing path, and your data never
            leaves the EU.
          </div>
        </Card>
      </div>
    </>
  );
}
