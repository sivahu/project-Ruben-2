"use client";

import { useState } from "react";
import { PageHeader, Card, DemoBanner } from "@/components/dashboard/ui";
import { Button } from "@/components/ui/Button";
import { demoPlaybooks } from "@/lib/demo-data";

const inputClass =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-forest";

export default function PlaybooksPage() {
  const [playbooks, setPlaybooks] = useState(demoPlaybooks);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [trigger, setTrigger] = useState("");
  const [strategy, setStrategy] = useState("");

  function toggle(id: string) {
    setPlaybooks((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p))
    );
  }

  function addPlaybook() {
    setPlaybooks((prev) => [
      ...prev,
      {
        id: `p${Date.now()}`,
        name,
        trigger,
        strategy,
        enabled: true,
      },
    ]);
    setName("");
    setTrigger("");
    setStrategy("");
    setShowForm(false);
  }

  return (
    <>
      <PageHeader
        title="Playbooks"
        description="Rule templates and response strategies for the categories your inbox sees every week."
        action={
          <Button variant="lime" size="sm" onClick={() => setShowForm((v) => !v)}>
            {showForm ? "Cancel" : "New playbook"}
          </Button>
        }
      />
      <DemoBanner />

      {showForm && (
        <Card className="mb-6 p-6">
          <h2 className="font-semibold text-forest">New playbook</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/70">
                Name
              </label>
              <input
                className={inputClass}
                placeholder="e.g. Refund requests under €100"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/70">
                Trigger
              </label>
              <input
                className={inputClass}
                placeholder="e.g. Billing · refund request"
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-ink/70">
              Response strategy
            </label>
            <textarea
              rows={3}
              className={inputClass}
              placeholder="How should Ruben structure the reply?"
              value={strategy}
              onChange={(e) => setStrategy(e.target.value)}
            />
          </div>
          <Button
            variant="primary"
            size="sm"
            className="mt-4"
            disabled={!name.trim() || !trigger.trim() || !strategy.trim()}
            onClick={addPlaybook}
          >
            Create playbook
          </Button>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {playbooks.map((p) => (
          <Card key={p.id} className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-ink">{p.name}</h2>
                <p className="mt-1 text-xs font-medium text-forest">
                  {p.trigger}
                </p>
              </div>
              <button
                onClick={() => toggle(p.id)}
                aria-label={p.enabled ? "Disable playbook" : "Enable playbook"}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
                  p.enabled ? "bg-forest" : "bg-line"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-paper shadow transition-all duration-300 ${
                    p.enabled ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {p.strategy}
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
              {p.enabled ? "Active — drafts use this strategy" : "Paused"}
            </p>
          </Card>
        ))}
      </div>
    </>
  );
}
