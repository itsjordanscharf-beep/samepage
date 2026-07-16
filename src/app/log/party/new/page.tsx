"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogStepShell } from "@/components/LogStepShell";
import { CopyIcon } from "@/components/icons";
import { useAppData } from "@/lib/store";
import { useLogFlow } from "@/lib/log-flow";

export default function NewPartyPage() {
  const router = useRouter();
  const { book, party, setParty } = useLogFlow();
  const { createParty } = useAppData();
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!book) router.replace("/log");
  }, [book, router]);

  if (!book) return null;

  function create(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setParty(createParty(name.trim(), book!.id));
  }

  const inviteLink = party
    ? `samepage.app/join/${party.inviteCode}`
    : "";

  if (party) {
    return (
      <LogStepShell
        back="/log/party"
        eyebrow="reading party"
        title={`${party.name} is ready`}
        subtitle="share this so people can hop in whenever"
      >
        <button
          onClick={() => {
            navigator.clipboard?.writeText(inviteLink).catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3.5 text-left"
        >
          <span className="truncate font-sans text-sm text-foreground">
            {inviteLink}
          </span>
          <span className="flex shrink-0 items-center gap-1.5 font-sans text-xs font-semibold text-coral">
            <CopyIcon size={16} />
            {copied ? "copied" : "copy"}
          </span>
        </button>

        <button
          onClick={() => router.push("/log/start")}
          className="mt-6 w-full rounded-full bg-foreground py-3 font-sans text-sm font-semibold text-background transition hover:opacity-90"
        >
          continue
        </button>
      </LogStepShell>
    );
  }

  return (
    <LogStepShell
      back="/log/party"
      eyebrow="reading party"
      title="name your party"
      subtitle="something the group will recognize"
    >
      <form onSubmit={create}>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. sunday night book club"
          className="w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted focus:border-coral focus:outline-none"
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="mt-6 w-full rounded-full bg-foreground py-3 font-sans text-sm font-semibold text-background transition disabled:opacity-40"
        >
          create party
        </button>
      </form>
    </LogStepShell>
  );
}
