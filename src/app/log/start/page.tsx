"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogStepShell } from "@/components/LogStepShell";
import { BookCover } from "@/components/BookCover";
import { ProgressSlider } from "@/components/ProgressSlider";
import { useAppData } from "@/lib/store";
import { useLogFlow } from "@/lib/log-flow";

export default function StartingPagePage() {
  const router = useRouter();
  const { book, mode } = useLogFlow();
  const { addUserBook, setStartingProgress, currentUserId } = useAppData();
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (!book) router.replace("/log");
  }, [book, router]);

  if (!book) return null;

  function start() {
    addUserBook(currentUserId, book!.id, "reading");
    setStartingProgress(currentUserId, book!.id, page);
    router.push(`/books/${book!.id}`);
  }

  return (
    <LogStepShell
      back={
        mode === "solo"
          ? "/log/party"
          : mode === "new"
            ? "/log/party/new"
            : "/log/party/join"
      }
      eyebrow="almost there"
      title="where are you starting?"
    >
      <div className="flex flex-col items-center">
        <BookCover
          title={book.title}
          author={book.author}
          coverUrl={book.coverUrl}
          className="h-52 w-36"
        />
        <p className="mt-4 text-center font-sans text-xs text-muted">
          {book.title}
        </p>

        <p className="mt-8 font-serif text-4xl text-foreground">
          {page === 0 ? "the beginning" : `page ${page}`}
        </p>
        <p className="mt-1 font-sans text-xs text-muted">
          of {book.totalPages} pages
        </p>

        <div className="mt-6 w-full">
          <ProgressSlider
            currentPage={page}
            totalPages={book.totalPages}
            onChange={setPage}
            onCommit={() => {}}
          />
        </div>
      </div>

      <button
        onClick={start}
        className="mt-10 w-full rounded-full bg-coral py-3.5 font-sans text-sm font-semibold text-paper transition hover:opacity-90"
      >
        start reading
      </button>
    </LogStepShell>
  );
}
