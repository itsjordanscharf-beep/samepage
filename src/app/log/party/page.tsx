"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogStepShell } from "@/components/LogStepShell";
import { BookCover } from "@/components/BookCover";
import { UserIcon, UsersPlusIcon, LinkIcon } from "@/components/icons";
import { useLogFlow, type PartyMode } from "@/lib/log-flow";

export default function PartyChoicePage() {
  const router = useRouter();
  const { book, setMode } = useLogFlow();

  useEffect(() => {
    if (!book) router.replace("/log");
  }, [book, router]);

  if (!book) return null;

  function choose(mode: PartyMode) {
    setMode(mode);
    if (mode === "solo") router.push("/log/start");
    if (mode === "new") router.push("/log/party/new");
    if (mode === "join") router.push("/log/party/join");
  }

  return (
    <LogStepShell
      back="/log"
      eyebrow="who's reading"
      title="reading solo or together?"
    >
      <div className="mb-6 flex items-center gap-3">
        <BookCover
          title={book.title}
          author={book.author}
          coverUrl={book.coverUrl}
          className="h-16 w-11 shrink-0"
          compact
        />
        <div className="min-w-0">
          <p className="truncate font-serif text-sm text-foreground">
            {book.title}
          </p>
          <p className="truncate font-sans text-xs text-muted">
            {book.author}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <PartyOption
          icon={<UserIcon size={22} />}
          title="just me"
          description="track it privately, share it later if you want"
          onClick={() => choose("solo")}
        />
        <PartyOption
          icon={<UsersPlusIcon size={22} />}
          title="start a reading party"
          description="name it and invite people to read along"
          onClick={() => choose("new")}
        />
        <PartyOption
          icon={<LinkIcon size={22} />}
          title="join a reading party"
          description="use an invite link or code someone sent you"
          onClick={() => choose("join")}
        />
      </div>
    </LogStepShell>
  );
}

function PartyOption({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-start gap-3.5 rounded-2xl border border-border bg-surface p-4 text-left transition hover:border-coral/50"
    >
      <span className="mt-0.5 text-ink-dim">{icon}</span>
      <span>
        <span className="block font-sans text-sm font-semibold text-foreground">
          {title}
        </span>
        <span className="mt-0.5 block font-sans text-xs text-muted">
          {description}
        </span>
      </span>
    </button>
  );
}
