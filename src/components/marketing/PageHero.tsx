import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/fx/Reveal";
import type { ReactNode } from "react";

export function PageHero({
  badge,
  title,
  subtitle,
  children,
}: {
  badge: string;
  title: ReactNode;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="px-4 pb-16 pt-36 md:pt-44">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <Badge>{badge}</Badge>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-forest md:text-5xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
            {subtitle}
          </p>
        </Reveal>
        {children && <Reveal delay={0.24}>{children}</Reveal>}
      </div>
    </section>
  );
}
