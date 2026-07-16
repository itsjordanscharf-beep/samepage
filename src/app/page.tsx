"use client";

import Link from "next/link";
import { Header } from "@/components/Header";
import { BookCover } from "@/components/BookCover";
import { ProgressBar } from "@/components/ProgressBar";
import { DogEar } from "@/components/DogEar";
import { useAppData } from "@/lib/store";

export default function Home() {
  const { books, userBooks, progress, currentUserId } = useAppData();

  const myBooks = userBooks
    .filter((ub) => ub.userId === currentUserId)
    .map((ub) => ({
      userBook: ub,
      book: books.find((b) => b.id === ub.bookId),
    }))
    .filter((x): x is { userBook: typeof x.userBook; book: NonNullable<typeof x.book> } =>
      Boolean(x.book)
    );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 pt-8">
        <h1 className="font-serif text-3xl text-foreground">
          your reading
        </h1>
        <p className="mt-1 font-sans text-sm text-muted">
          get on the same page
        </p>

        {myBooks.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border py-16 text-center">
            <DogEar size={40} progress={0.15} />
            <p className="font-serif text-lg text-foreground">
              nothing on your shelf yet
            </p>
            <Link
              href="/log"
              className="rounded-full bg-coral px-5 py-2.5 font-sans text-sm font-semibold text-paper"
            >
              log your first book
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {myBooks.map(({ userBook, book }) => {
              const p = progress.find(
                (pr) => pr.userId === currentUserId && pr.bookId === book.id
              );
              const page = p?.currentPage ?? 0;
              return (
                <Link
                  key={userBook.id}
                  href={`/books/${book.id}`}
                  className="flex gap-4 rounded-2xl border border-border bg-surface p-3 transition hover:border-coral/40"
                >
                  <BookCover
                    title={book.title}
                    author={book.author}
                    coverUrl={book.coverUrl}
                    compact
                    className="h-20 w-14 shrink-0"
                  />
                  <div className="min-w-0 flex-1 self-center">
                    <p className="truncate font-serif text-base text-foreground">
                      {book.title}
                    </p>
                    <p className="truncate font-sans text-xs text-muted">
                      {book.author}
                    </p>
                    <div className="mt-2">
                      <ProgressBar
                        currentPage={page}
                        totalPages={book.totalPages}
                        color="coral"
                      />
                    </div>
                    <p className="mt-1 font-sans text-[11px] text-muted">
                      page {page} of {book.totalPages}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
