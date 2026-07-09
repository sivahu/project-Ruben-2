import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "lime";
  className?: string;
}) {
  const tones = {
    light: "border-forest/20 text-forest bg-paper/60",
    dark: "border-paper/25 text-paper/90 bg-paper/5",
    lime: "border-transparent text-forest-deep bg-lime",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${tones[tone]} ${className}`}
    >
      <span aria-hidden>✦</span>
      {children}
    </span>
  );
}
