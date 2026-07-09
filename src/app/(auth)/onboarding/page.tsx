"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-forest";

const companySizes = ["1–5", "6–20", "21–50", "51–200"];
const providers = [
  { id: "gmail", label: "Gmail / Google Workspace" },
  { id: "microsoft365", label: "Microsoft 365 / Outlook" },
] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [companySize, setCompanySize] = useState("");
  const [industry, setIndustry] = useState("");
  const [retentionDays, setRetentionDays] = useState(365);
  const [provider, setProvider] = useState<"gmail" | "microsoft365" | null>(
    null
  );
  const [sharedInbox, setSharedInbox] = useState("");

  async function finish() {
    setError(null);
    setLoading(true);
    const res = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companySize,
        industry,
        retentionDays,
        provider,
        sharedInbox,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Could not save onboarding. Please try again.");
      return;
    }
    router.push("/app");
    router.refresh();
  }

  return (
    <div className="w-full max-w-lg rounded-3xl border border-line bg-paper p-8 shadow-[0_20px_50px_-25px_rgba(28,63,46,0.3)] md:p-10">
      {/* progress */}
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i <= step ? "bg-forest" : "bg-line"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <div className="mt-8">
          <h1 className="text-2xl font-semibold tracking-tight text-forest">
            Tell us about your company
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            This helps Ruben calibrate tone and escalation defaults.
          </p>

          <label className="mb-1.5 mt-7 block text-xs font-semibold text-ink/70">
            Company size
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {companySizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setCompanySize(size)}
                className={`rounded-xl border px-3 py-2.5 text-sm transition-all duration-200 ${
                  companySize === size
                    ? "border-forest bg-forest text-paper"
                    : "border-line bg-cream text-ink/80 hover:border-forest/40"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <label className="mb-1.5 mt-5 block text-xs font-semibold text-ink/70">
            Industry
          </label>
          <input
            className={inputClass}
            placeholder="e.g. Facility services, dental clinic, agency…"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          />

          <Button
            variant="primary"
            className="mt-8 w-full"
            disabled={!companySize || !industry.trim()}
            onClick={() => setStep(1)}
          >
            Continue
          </Button>
        </div>
      )}

      {step === 1 && (
        <div className="mt-8">
          <h1 className="text-2xl font-semibold tracking-tight text-forest">
            Which inbox should Ruben join?
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            You&apos;ll complete the secure OAuth connection from the dashboard.
          </p>

          <div className="mt-7 space-y-2">
            {providers.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProvider(p.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-sm transition-all duration-200 ${
                  provider === p.id
                    ? "border-forest bg-forest text-paper"
                    : "border-line bg-cream text-ink/80 hover:border-forest/40"
                }`}
              >
                {p.label}
                {provider === p.id && <span>✓</span>}
              </button>
            ))}
          </div>

          <label className="mb-1.5 mt-5 block text-xs font-semibold text-ink/70">
            Shared inbox address
          </label>
          <input
            type="email"
            className={inputClass}
            placeholder="info@company.eu"
            value={sharedInbox}
            onChange={(e) => setSharedInbox(e.target.value)}
          />

          <div className="mt-8 flex gap-3">
            <Button variant="ghost" onClick={() => setStep(0)}>
              Back
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              disabled={!provider || !sharedInbox.includes("@")}
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-8">
          <h1 className="text-2xl font-semibold tracking-tight text-forest">
            Your privacy defaults
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            EU hosting is always on. Choose how long Ruben keeps email content
            and drafts.
          </p>

          <label className="mb-1.5 mt-7 block text-xs font-semibold text-ink/70">
            Data retention
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[90, 180, 365, 730].map((days) => (
              <button
                key={days}
                type="button"
                onClick={() => setRetentionDays(days)}
                className={`rounded-xl border px-3 py-2.5 text-sm transition-all duration-200 ${
                  retentionDays === days
                    ? "border-forest bg-forest text-paper"
                    : "border-line bg-cream text-ink/80 hover:border-forest/40"
                }`}
              >
                {days >= 365 ? `${days / 365} yr` : `${days} days`}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-sage p-5 text-sm leading-relaxed text-forest">
            Your customer content is never used to train public AI models.
            Every AI and user action is captured in your audit trail.
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
              {error}
            </p>
          )}

          <div className="mt-8 flex gap-3">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button
              variant="lime"
              className="flex-1"
              disabled={loading}
              onClick={finish}
            >
              {loading ? "Setting up…" : "Enter your workspace"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
