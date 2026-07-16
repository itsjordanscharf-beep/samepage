"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogStepShell } from "@/components/LogStepShell";
import { useAppData } from "@/lib/store";
import { useLogFlow } from "@/lib/log-flow";
import type { Book } from "@/lib/types";

export default function ManualBookPage() {
  const router = useRouter();
  const { addBook } = useAppData();
  const { setBook } = useLogFlow();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");

  const canSubmit = title.trim().length > 0 && author.trim().length > 0;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    const book: Book = {
      id: `manual-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      coverUrl: null,
      totalPages: Number(pages) > 0 ? Number(pages) : 320,
      externalId: null,
    };
    addBook(book);
    setBook(book);
    router.push("/log/party");
  }

  return (
    <LogStepShell
      back="/log"
      eyebrow="new book"
      title="add it yourself"
      subtitle="just the basics — you can always fill in more later"
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="font-sans text-xs font-semibold text-muted">
            title
          </label>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm text-foreground focus:border-coral focus:outline-none"
            placeholder="the book's title"
          />
        </div>
        <div>
          <label className="font-sans text-xs font-semibold text-muted">
            author
          </label>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm text-foreground focus:border-coral focus:outline-none"
            placeholder="who wrote it"
          />
        </div>
        <div>
          <label className="font-sans text-xs font-semibold text-muted">
            page count (optional)
          </label>
          <input
            value={pages}
            onChange={(e) => setPages(e.target.value.replace(/\D/g, ""))}
            inputMode="numeric"
            className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm text-foreground focus:border-coral focus:outline-none"
            placeholder="320"
          />
        </div>
        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-4 w-full rounded-full bg-foreground py-3 font-sans text-sm font-semibold text-background transition disabled:opacity-40"
        >
          continue
        </button>
      </form>
    </LogStepShell>
  );
}
