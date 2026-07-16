"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/components/Avatar";
import { DogEar } from "@/components/DogEar";
import { relativeTime } from "@/lib/format";
import type { Note, User } from "@/lib/types";

type NoteCardProps = {
  note: Note;
  author: User;
  visible: boolean;
};

const TYPE_VERB: Record<Note["type"], string> = {
  note: "note",
  reaction: "reaction",
  highlight: "highlight",
};

// deterministic "redacted line" widths so locked notes don't shift on re-render
function redactedWidths(seed: string): number[] {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) % 997;
  const a = 55 + (h % 30);
  const b = 35 + ((h >> 2) % 45);
  return [a, b];
}

export function NoteCard({ note, author, visible }: NoteCardProps) {
  if (!visible) {
    const [w1, w2] = redactedWidths(note.id);
    return (
      <div className="relative overflow-hidden rounded-2xl border border-muted/40 bg-[var(--color-surface)]/60 p-4">
        <div className="pointer-events-none absolute right-0 top-0">
          <DogEar
            size={22}
            progress={0.12}
            cardColor="var(--color-muted)"
            foldColor="var(--background)"
          />
        </div>
        <div className="flex items-center gap-2">
          <Avatar
            name={author.name}
            initials={author.initials}
            color={author.color}
            size="sm"
          />
          <p className="font-sans text-sm text-ink-dim/80">
            <span className="font-semibold">{author.name}</span>&rsquo;s{" "}
            {TYPE_VERB[note.type]} is waiting on page {note.pageNumber}
          </p>
        </div>
        <div className="mt-3 space-y-2" aria-hidden>
          <div
            className="h-3 rounded-full bg-muted/35"
            style={{ width: `${w1}%` }}
          />
          <div
            className="h-3 rounded-full bg-muted/35"
            style={{ width: `${w2}%` }}
          />
        </div>
        <p className="mt-3 font-sans text-xs text-muted">
          unlocks when you get there
        </p>
      </div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-highlight/70 bg-highlight/25 p-4"
    >
      <motion.div
        className="pointer-events-none absolute right-0 top-0"
        initial={{ rotate: -8, x: 4, y: -4, opacity: 0 }}
        animate={{ rotate: 0, x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <DogEar size={26} progress={0.55} />
      </motion.div>
      <div className="flex items-center gap-2">
        <Avatar
          name={author.name}
          initials={author.initials}
          color={author.color}
          size="sm"
        />
        <p className="font-sans text-sm font-semibold text-[var(--color-coral-dark)]">
          {author.name}
        </p>
        <span className="font-sans text-xs text-[var(--color-coral-dark)]/70">
          · page {note.pageNumber}
        </span>
        <span className="ml-auto font-sans text-xs text-[var(--color-coral-dark)]/60">
          {relativeTime(note.createdAt)}
        </span>
      </div>
      <p
        className={`mt-3 text-[var(--color-coral-dark)] ${
          note.type === "reaction"
            ? "text-3xl"
            : "font-serif text-[17px] leading-relaxed"
        }`}
      >
        {note.body}
      </p>
    </motion.div>
  );
}
