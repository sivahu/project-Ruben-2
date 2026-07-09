import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/fx/Reveal";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact"
        title={
          <>
            Let&apos;s talk about your{" "}
            <span className="highlight-underline">inbox</span>
          </>
        }
        subtitle="Book a demo, ask about compliance, or request an integration. We reply within one business day — a human, not an AI."
      />

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="font-semibold text-forest">Email us</h3>
                <p className="mt-1.5 text-sm text-muted">hello@ruben.eu</p>
              </div>
              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="font-semibold text-forest">Compliance desk</h3>
                <p className="mt-1.5 text-sm text-muted">
                  DPA requests, sub-processor list, retention questions:
                  privacy@ruben.eu
                </p>
              </div>
              <div className="rounded-2xl bg-forest p-6 text-paper">
                <h3 className="font-semibold">Based in the EU</h3>
                <p className="mt-1.5 text-sm text-paper/70">
                  Built and hosted in the European Union, for European
                  companies.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
