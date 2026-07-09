"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-forest";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex h-full min-h-72 flex-col items-center justify-center rounded-3xl border border-line bg-paper p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime text-lg font-bold text-forest-deep">
          ✓
        </span>
        <h3 className="mt-4 text-xl font-semibold text-forest">
          Message received
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Thanks for reaching out. A member of our team will get back to you
          within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      className="rounded-3xl border border-line bg-paper p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/70">
            Name
          </label>
          <input required className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/70">
            Work email
          </label>
          <input
            required
            type="email"
            className={inputClass}
            placeholder="you@company.eu"
          />
        </div>
      </div>
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold text-ink/70">
          Company
        </label>
        <input required className={inputClass} placeholder="Company name" />
      </div>
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold text-ink/70">
          How can we help?
        </label>
        <textarea
          required
          rows={5}
          className={inputClass}
          placeholder="Tell us about your inboxes, volume, and what you'd like to see."
        />
      </div>
      <div className="mt-6">
        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          Send message
        </Button>
      </div>
    </form>
  );
}
