"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-forest";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      company: String(form.get("company") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    };

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Something went wrong. Please try again.");
      setLoading(false);
      return;
    }

    const result = await signIn("credentials", {
      email: payload.email,
      password: payload.password,
      redirect: false,
    });
    setLoading(false);

    if (result?.error) {
      router.push("/login");
      return;
    }
    router.push("/onboarding");
    router.refresh();
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-line bg-paper p-8 shadow-[0_20px_50px_-25px_rgba(28,63,46,0.3)] md:p-10">
      <h1 className="text-2xl font-semibold tracking-tight text-forest">
        Create your workspace
      </h1>
      <p className="mt-1.5 text-sm text-muted">
        14-day free trial. Draft-only by default. No card required.
      </p>

      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/70">
            Your name
          </label>
          <input
            name="name"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Jane Peters"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/70">
            Company name
          </label>
          <input
            name="company"
            required
            autoComplete="organization"
            className={inputClass}
            placeholder="Peters Services BV"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/70">
            Work email
          </label>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@company.eu"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/70">
            Password
          </label>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className={inputClass}
            placeholder="At least 8 characters"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="lime"
          className="w-full"
          disabled={loading}
        >
          {loading ? "Creating workspace…" : "Create workspace"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-forest underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
