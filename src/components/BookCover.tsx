"use client";

import { useState } from "react";
import { DogEar } from "@/components/DogEar";

type BookCoverProps = {
  title: string;
  author: string;
  coverUrl: string | null;
  className?: string;
  /** use for small thumbnails (roughly <100px tall) where a full label won't fit */
  compact?: boolean;
};

export function BookCover({
  title,
  author,
  coverUrl,
  className = "",
  compact = false,
}: BookCoverProps) {
  const [failed, setFailed] = useState(false);

  if (!coverUrl || failed) {
    if (compact) {
      return (
        <div
          className={`flex items-center justify-center rounded-lg bg-[var(--color-surface)] p-1.5 shadow-sm ring-1 ring-black/5 ${className}`}
        >
          <DogEar size={18} progress={0.2} />
        </div>
      );
    }
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 overflow-hidden rounded-lg bg-[var(--color-surface)] p-3 text-center shadow-sm ring-1 ring-black/5 ${className}`}
      >
        <DogEar size={28} progress={0.2} />
        <div className="min-h-0">
          <p className="line-clamp-2 font-serif text-sm font-medium text-ink">
            {title}
          </p>
          <p className="mt-1 line-clamp-1 font-sans text-xs text-ink-dim/70">
            {author}
          </p>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={coverUrl}
      alt={`cover of ${title}`}
      onError={() => setFailed(true)}
      className={`rounded-lg object-cover shadow-sm ring-1 ring-black/5 ${className}`}
    />
  );
}
