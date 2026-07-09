import {
  PageHeader,
  Card,
  StatCard,
  DemoBanner,
} from "@/components/dashboard/ui";

const weekly = [
  { day: "Mon", processed: 31, approved: 26 },
  { day: "Tue", processed: 44, approved: 39 },
  { day: "Wed", processed: 38, approved: 33 },
  { day: "Thu", processed: 52, approved: 47 },
  { day: "Fri", processed: 41, approved: 38 },
  { day: "Sat", processed: 12, approved: 11 },
  { day: "Sun", processed: 8, approved: 7 },
];

const categories = [
  { name: "Scheduling", share: 34 },
  { name: "Billing", share: 27 },
  { name: "FAQ / general", share: 19 },
  { name: "Sales / quotes", share: 12 },
  { name: "Support / complaints", share: 8 },
];

export default function AnalyticsPage() {
  const max = Math.max(...weekly.map((w) => w.processed));

  return (
    <>
      <PageHeader
        title="Analytics"
        description="How much inbox work Ruben is taking off your team's plate."
      />
      <DemoBanner />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Processed this week" value="226" hint="+18% vs last week" />
        <StatCard label="Approval rate" value="89%" hint="drafts approved as-is or with edits" />
        <StatCard label="Avg. review time" value="38s" hint="from draft to send" />
        <StatCard label="Time saved" value="9.4h" hint="this week, estimated" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Card className="p-6 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-forest">Emails processed</h2>
            <div className="flex items-center gap-4 text-[11px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sage-2" /> Processed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-forest" /> Approved
              </span>
            </div>
          </div>
          <div className="mt-6 flex h-48 items-end gap-3">
            {weekly.map((w, i) => (
              <div key={w.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative flex w-full flex-1 items-end justify-center gap-1">
                  <div
                    className="w-1/2 rounded-t-md bg-sage-2 transition-colors duration-300 hover:bg-sage animate-grow-bar"
                    style={{
                      height: `${(w.processed / max) * 100}%`,
                      animationDelay: `${i * 80}ms`,
                    }}
                  />
                  <div
                    className="w-1/2 rounded-t-md bg-forest transition-colors duration-300 hover:bg-forest-2 animate-grow-bar"
                    style={{
                      height: `${(w.approved / max) * 100}%`,
                      animationDelay: `${i * 80 + 40}ms`,
                    }}
                  />
                </div>
                <span className="text-[10px] text-muted">{w.day}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <h2 className="font-semibold text-forest">Categories</h2>
          <ul className="mt-5 space-y-4">
            {categories.map((c) => (
              <li key={c.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink/85">{c.name}</span>
                  <span className="font-semibold text-forest">{c.share}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-forest"
                    style={{ width: `${c.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
