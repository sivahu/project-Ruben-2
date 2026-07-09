import type { ReactNode } from "react";
import type { AiStatus, Risk } from "@/lib/demo-data";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-forest">
          {title}
        </h1>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-line bg-paper transition-shadow duration-300 hover:shadow-[0_10px_30px_-18px_rgba(28,63,46,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}

const statusStyles: Record<AiStatus, { label: string; cls: string }> = {
  classified: { label: "Classified", cls: "bg-sage text-forest" },
  drafted: { label: "Draft ready", cls: "bg-lime-soft text-forest-deep" },
  in_review: { label: "In review", cls: "bg-lime text-forest-deep" },
  escalated: { label: "Escalated", cls: "bg-danger/15 text-danger" },
  sent: { label: "Sent", cls: "bg-forest text-paper" },
};

export function StatusChip({ status }: { status: AiStatus }) {
  const s = statusStyles[status];
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${s.cls}`}
    >
      {s.label}
    </span>
  );
}

const riskStyles: Record<Risk, string> = {
  low: "bg-sage text-forest",
  medium: "bg-amber/15 text-amber",
  high: "bg-danger/15 text-danger",
};

export function RiskChip({ risk }: { risk: Risk }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${riskStyles[risk]}`}
    >
      {risk} risk
    </span>
  );
}

export function ConfidenceBar({ value }: { value: number }) {
  const color =
    value >= 85 ? "bg-forest" : value >= 70 ? "bg-amber" : "bg-danger";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-line">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-ink/70">{value}%</span>
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card className="p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-forest">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </Card>
  );
}

export function DemoBanner() {
  return (
    <div className="mb-6 rounded-xl border border-amber/30 bg-amber/10 px-4 py-3 text-xs text-ink/80">
      <strong className="font-semibold">Sample data.</strong> Connect your
      mailbox under Integrations to replace this with live email — this preview
      shows how the workflow behaves.
    </div>
  );
}
