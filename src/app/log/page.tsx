"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogStepShell } from "@/components/LogStepShell";
import { SearchIcon } from "@/components/icons";
import { useAppData } from "@/lib/store";
import { useLogFlow } from "@/lib/log-flow";
import type { Book } from "@/lib/types";

type SearchResult = {
  key: string;
  title: string;
  author: string;
  year: number | null;
  pages: number | null;
  coverUrl: string | null;
};

export default function SearchBookPage() {
  const router = useRouter();
  const { addBook } = useAppData();
  const { setBook } = useLogFlow();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const q = query.trim();
    if (q.length < 2) {
      debounceRef.current = setTimeout(() => {
        setResults([]);
        setStatus("idle");
      }, 0);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setStatus("loading");
      try {
        const res = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(
            q
          )}&limit=8&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median`
        );
        if (!res.ok) throw new Error("search failed");
        const data = await res.json();
        const docs = Array.isArray(data.docs) ? data.docs : [];
        setResults(
          docs.map(
            (d: {
              key: string;
              title: string;
              author_name?: string[];
              first_publish_year?: number;
              cover_i?: number;
              number_of_pages_median?: number;
            }): SearchResult => ({
              key: d.key,
              title: d.title,
              author: d.author_name?.[0] ?? "unknown author",
              year: d.first_publish_year ?? null,
              pages: d.number_of_pages_median ?? null,
              coverUrl: d.cover_i
                ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`
                : null,
            })
          )
        );
        setStatus("idle");
      } catch {
        setStatus("error");
      }
    }, 350);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  function pick(result: SearchResult) {
    const book: Book = {
      id: `ol-${result.key.replace(/\W+/g, "-")}`,
      title: result.title,
      author: result.author,
      coverUrl: result.coverUrl,
      totalPages: result.pages ?? 320,
      externalId: result.key,
    };
    addBook(book);
    setBook(book);
    router.push("/log/party");
  }

  return (
    <LogStepShell
      eyebrow="new book"
      title="what are you reading?"
      subtitle="search for a title, or add one we don't have yet"
    >
      <div className="relative">
        <SearchIcon
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="title or author"
          className="w-full rounded-full border border-border bg-surface py-3 pl-10 pr-4 font-sans text-sm text-foreground placeholder:text-muted focus:border-coral focus:outline-none"
        />
      </div>

      <div className="mt-5 space-y-2">
        {status === "loading" && (
          <p className="font-sans text-sm text-muted">searching…</p>
        )}
        {status === "error" && (
          <p className="font-sans text-sm text-muted">
            couldn&rsquo;t reach the book search right now.
          </p>
        )}
        {results.map((r) => (
          <button
            key={r.key}
            onClick={() => pick(r)}
            className="flex w-full items-center gap-3 rounded-xl border border-transparent bg-surface p-2.5 text-left transition hover:border-coral/40"
          >
            {r.coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={r.coverUrl}
                alt=""
                className="h-16 w-11 shrink-0 rounded object-cover shadow-sm"
              />
            ) : (
              <div className="flex h-16 w-11 shrink-0 items-center justify-center rounded bg-paper-dim font-serif text-xs text-muted">
                {r.title.slice(0, 1)}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate font-serif text-sm text-foreground">
                {r.title}
              </p>
              <p className="truncate font-sans text-xs text-muted">
                {r.author}
                {r.year ? ` · ${r.year}` : ""}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 border-t border-border pt-5 text-center">
        <p className="font-sans text-xs text-muted">can&rsquo;t find it?</p>
        <Link
          href="/log/manual"
          className="mt-1 inline-block font-sans text-sm font-semibold text-coral"
        >
          add it manually
        </Link>
      </div>
    </LogStepShell>
  );
}
