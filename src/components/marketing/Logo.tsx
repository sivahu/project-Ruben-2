export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold ${
          dark ? "bg-lime text-forest-deep" : "bg-forest text-lime"
        }`}
      >
        R
      </span>
      <span
        className={`text-lg font-semibold tracking-tight ${
          dark ? "text-paper" : "text-forest"
        }`}
      >
        Ruben
      </span>
    </span>
  );
}
