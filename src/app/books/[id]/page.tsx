"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { BookCover } from "@/components/BookCover";
import { ProgressSlider } from "@/components/ProgressSlider";
import { ReaderRow } from "@/components/ReaderRow";
import { NoteCard } from "@/components/NoteCard";
import { useAppData } from "@/lib/store";
import { isNoteVisible } from "@/lib/unlock";

export default function BookDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    books,
    users,
    parties,
    progress,
    notes,
    currentUserId,
    setStartingProgress,
  } = useAppData();

  const book = books.find((b) => b.id === params.id);
  const party = parties.find((p) => p.bookId === params.id);
  const myProgress = progress.find(
    (p) => p.bookId === params.id && p.userId === currentUserId
  );
  const [draftPage, setDraftPage] = useState<number | null>(null);
  const myPage = draftPage ?? myProgress?.currentPage ?? 0;

  const otherMembers = useMemo(() => {
    if (!party) return [];
    return party.memberUserIds
      .filter((id) => id !== currentUserId)
      .map((id) => users.find((u) => u.id === id))
      .filter((u): u is NonNullable<typeof u> => Boolean(u));
  }, [party, users, currentUserId]);

  const bookNotes = useMemo(
    () => notes.filter((n) => n.bookId === params.id),
    [notes, params.id]
  );

  const { unlocked, locked } = useMemo(() => {
    const withVisibility = bookNotes.map((note) => ({
      note,
      visible: isNoteVisible(note, currentUserId, {
        userId: currentUserId,
        bookId: params.id,
        currentPage: myPage,
        updatedAt: myProgress?.updatedAt ?? new Date().toISOString(),
      }),
    }));
    return {
      unlocked: withVisibility
        .filter((n) => n.visible)
        .sort((a, b) => b.note.pageNumber - a.note.pageNumber),
      locked: withVisibility
        .filter((n) => !n.visible)
        .sort((a, b) => a.note.pageNumber - b.note.pageNumber),
    };
  }, [bookNotes, currentUserId, myPage, myProgress, params.id]);

  if (!book) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
          <p className="font-serif text-xl">couldn&rsquo;t find that book</p>
          <Link href="/" className="font-sans text-sm text-coral underline">
            back to your books
          </Link>
        </main>
      </div>
    );
  }

  function commitPage(page: number) {
    setStartingProgress(currentUserId, book!.id, page);
    setDraftPage(null);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 pt-6">
        <div className="flex gap-4">
          <BookCover
            title={book.title}
            author={book.author}
            coverUrl={book.coverUrl}
            className="h-36 w-24 shrink-0"
          />
          <div className="min-w-0 flex-1">
            {party && (
              <p className="font-sans text-xs font-semibold uppercase tracking-wide text-teal">
                {party.name}
              </p>
            )}
            <h1 className="mt-1 font-serif text-2xl leading-tight text-foreground">
              {book.title}
            </h1>
            <p className="mt-1 font-sans text-sm text-muted">{book.author}</p>
            <p className="mt-3 font-sans text-xs text-muted">
              page {myPage} of {book.totalPages}
            </p>
          </div>
        </div>

        {/* viewer's own progress — the one accent (coral) reserved for "you" */}
        <section className="mt-6 rounded-2xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between">
            <span className="font-sans text-sm font-semibold text-foreground">
              your progress
            </span>
            <span className="font-sans text-sm text-coral">
              {Math.round((myPage / book.totalPages) * 100)}%
            </span>
          </div>
          <div className="mt-4">
            <ProgressSlider
              currentPage={myPage}
              totalPages={book.totalPages}
              onChange={setDraftPage}
              onCommit={commitPage}
            />
          </div>
          <p className="mt-2 text-center font-sans text-[11px] text-muted">
            drag to update your page — watch notes unlock as you go
          </p>
        </section>

        {/* reading party */}
        {otherMembers.length > 0 && (
          <section className="mt-6">
            <h2 className="font-sans text-sm font-semibold text-foreground">
              reading party
            </h2>
            <div className="mt-1 divide-y divide-border">
              {otherMembers.map((member) => (
                <ReaderRow
                  key={member.id}
                  user={member}
                  totalPages={book.totalPages}
                  viewerPage={myPage}
                  progress={progress.find(
                    (p) => p.userId === member.id && p.bookId === book.id
                  )}
                />
              ))}
            </div>
          </section>
        )}

        {/* notes feed — unlocked first, locked waiting below */}
        <section className="mt-8">
          <h2 className="font-sans text-sm font-semibold text-foreground">
            notes
          </h2>

          {unlocked.length > 0 && (
            <div className="mt-3 space-y-3">
              {unlocked.map(({ note }) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  author={users.find((u) => u.id === note.authorId)!}
                  visible
                />
              ))}
            </div>
          )}

          {locked.length > 0 && (
            <div className="mt-4">
              <p className="font-sans text-xs text-muted">
                waiting ahead of you
              </p>
              <div className="mt-2 space-y-3">
                {locked.map(({ note }) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    author={users.find((u) => u.id === note.authorId)!}
                    visible={false}
                  />
                ))}
              </div>
            </div>
          )}

          {unlocked.length === 0 && locked.length === 0 && (
            <p className="mt-3 font-sans text-sm text-muted">
              no notes yet — be the first to leave one.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
