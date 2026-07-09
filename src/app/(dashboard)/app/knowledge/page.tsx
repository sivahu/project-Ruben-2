"use client";

import { useState } from "react";
import { PageHeader, Card, DemoBanner } from "@/components/dashboard/ui";
import { Button } from "@/components/ui/Button";
import { demoKnowledge } from "@/lib/demo-data";
import { FileText, HelpCircle } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-forest";

export default function KnowledgePage() {
  const [items, setItems] = useState(demoKnowledge);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  function addItem() {
    setItems((prev) => [
      {
        id: `k${Date.now()}`,
        type: "faq",
        title,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        updated: "just now",
      },
      ...prev,
    ]);
    setTitle("");
    setContent("");
    setTags("");
    setShowForm(false);
  }

  return (
    <>
      <PageHeader
        title="Knowledge base"
        description="FAQ entries and documents that power every draft. Drafts cite these as sources."
        action={
          <Button variant="lime" size="sm" onClick={() => setShowForm((v) => !v)}>
            {showForm ? "Cancel" : "Add FAQ entry"}
          </Button>
        }
      />
      <DemoBanner />

      {showForm && (
        <Card className="mb-6 p-6">
          <h2 className="font-semibold text-forest">New FAQ entry</h2>
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-ink/70">
              Question / title
            </label>
            <input
              className={inputClass}
              placeholder="e.g. What is your cancellation policy?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-ink/70">
              Answer
            </label>
            <textarea
              rows={4}
              className={inputClass}
              placeholder="The answer Ruben should use when drafting replies."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-ink/70">
              Tags (comma separated)
            </label>
            <input
              className={inputClass}
              placeholder="billing, scheduling…"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>
          <Button
            variant="primary"
            size="sm"
            className="mt-4"
            disabled={!title.trim() || !content.trim()}
            onClick={addItem}
          >
            Save entry
          </Button>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.id} className="p-6">
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  item.type === "faq"
                    ? "bg-lime text-forest-deep"
                    : "bg-forest text-lime"
                }`}
              >
                {item.type === "faq" ? (
                  <HelpCircle size={16} />
                ) : (
                  <FileText size={16} />
                )}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted">
                {item.type === "faq" ? "FAQ entry" : "Document"}
              </span>
            </div>
            <h2 className="mt-3 text-sm font-semibold leading-snug text-ink">
              {item.title}
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-sage px-2.5 py-0.5 text-[10px] font-semibold text-forest"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-muted">
              Updated {item.updated}
            </p>
          </Card>
        ))}
      </div>
    </>
  );
}
