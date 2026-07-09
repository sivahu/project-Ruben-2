import { PageHeader, Card } from "@/components/dashboard/ui";
import { Button } from "@/components/ui/Button";

const mailboxes = [
  {
    name: "Gmail / Google Workspace",
    color: "#ea4335",
    letter: "G",
    description:
      "Connect a shared Gmail inbox via secure OAuth. Ruben imports sent mail for tone, then syncs new incoming email.",
  },
  {
    name: "Microsoft 365 / Outlook",
    color: "#0078d4",
    letter: "M",
    description:
      "Connect a shared Microsoft 365 mailbox via Microsoft Graph with the same review-first workflow.",
  },
];

const upcoming = [
  { name: "Google Drive", color: "#fbbc04", note: "Document retrieval" },
  { name: "OneDrive", color: "#0364b8", note: "Document retrieval" },
  { name: "Slack", color: "#611f69", note: "Escalation alerts" },
  { name: "Microsoft Teams", color: "#6264a7", note: "Escalation alerts" },
  { name: "HubSpot", color: "#ff7a59", note: "Customer context" },
  { name: "Pipedrive", color: "#1a1a1a", note: "Deal context" },
  { name: "Google Calendar", color: "#188038", note: "Appointment replies" },
  { name: "Stripe", color: "#635bff", note: "Invoice status" },
];

export default function IntegrationsPage() {
  return (
    <>
      <PageHeader
        title="Integrations"
        description="Connect your mailboxes now — more of your stack lands here soon."
      />

      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
        Mailboxes
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {mailboxes.map((m) => (
          <Card key={m.name} className="p-6">
            <div className="flex items-center justify-between">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl text-base font-bold text-white"
                style={{ background: m.color }}
              >
                {m.letter}
              </span>
              <span className="rounded-full bg-amber/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber">
                Not connected
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-ink">{m.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {m.description}
            </p>
            <Button variant="primary" size="sm" className="mt-5" disabled>
              Connect (OAuth coming in Phase 2)
            </Button>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wide text-muted">
        Coming soon
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {upcoming.map((u) => (
          <Card key={u.name} className="p-5 opacity-75">
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white"
                style={{ background: u.color }}
              >
                {u.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{u.name}</p>
                <p className="text-[11px] text-muted">{u.note}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
