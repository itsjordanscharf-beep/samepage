"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogStepShell } from "@/components/LogStepShell";
import { useAppData } from "@/lib/store";
import { useLogFlow } from "@/lib/log-flow";

export default function JoinPartyPage() {
  const router = useRouter();
  const { book, setParty } = useLogFlow();
  const { joinPartyByInviteCode, partiesForBook, currentUserId } =
    useAppData();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!book) router.replace("/log");
  }, [book, router]);

  if (!book) return null;

  const existingParties = partiesForBook(book.id);

  function attemptJoin(inviteCode: string) {
    const match = joinPartyByInviteCode(inviteCode, currentUserId);
    if (!match) {
      setError("couldn't find a party with that code");
      return;
    }
    setParty(match);
    router.push("/log/start");
  }

  return (
    <LogStepShell
      back="/log/party"
      eyebrow="reading party"
      title="join with a code"
      subtitle="paste the invite link or code someone sent you"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (code.trim()) attemptJoin(code);
        }}
      >
        <input
          autoFocus
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError("");
          }}
          placeholder="e.g. SUNDAY24"
          className="w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm uppercase tracking-wide text-foreground placeholder:normal-case placeholder:text-muted focus:border-coral focus:outline-none"
        />
        {error && (
          <p className="mt-2 font-sans text-xs text-coral">{error}</p>
        )}
        <button
          type="submit"
          disabled={!code.trim()}
          className="mt-6 w-full rounded-full bg-foreground py-3 font-sans text-sm font-semibold text-background transition disabled:opacity-40"
        >
          join party
        </button>
      </form>

      {existingParties.length > 0 && (
        <div className="mt-8 border-t border-border pt-5">
          <p className="font-sans text-xs text-muted">
            or pick a party you&rsquo;re already in
          </p>
          <div className="mt-3 space-y-2">
            {existingParties.map((p) => (
              <button
                key={p.id}
                onClick={() => attemptJoin(p.inviteCode)}
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-left font-sans text-sm text-foreground transition hover:border-coral/40"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </LogStepShell>
  );
}
