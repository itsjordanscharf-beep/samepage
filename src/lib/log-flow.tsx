"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { Book, ReadingParty } from "@/lib/types";

export type PartyMode = "solo" | "new" | "join";

type LogFlowState = {
  book: Book | null;
  setBook: (book: Book) => void;
  mode: PartyMode | null;
  setMode: (mode: PartyMode) => void;
  party: ReadingParty | null;
  setParty: (party: ReadingParty | null) => void;
  reset: () => void;
};

const LogFlowContext = createContext<LogFlowState | null>(null);

export function LogFlowProvider({ children }: { children: React.ReactNode }) {
  const [book, setBookState] = useState<Book | null>(null);
  const [mode, setModeState] = useState<PartyMode | null>(null);
  const [party, setPartyState] = useState<ReadingParty | null>(null);

  const value = useMemo<LogFlowState>(
    () => ({
      book,
      setBook: setBookState,
      mode,
      setMode: setModeState,
      party,
      setParty: setPartyState,
      reset: () => {
        setBookState(null);
        setModeState(null);
        setPartyState(null);
      },
    }),
    [book, mode, party]
  );

  return (
    <LogFlowContext.Provider value={value}>{children}</LogFlowContext.Provider>
  );
}

export function useLogFlow(): LogFlowState {
  const ctx = useContext(LogFlowContext);
  if (!ctx) throw new Error("useLogFlow must be used within LogFlowProvider");
  return ctx;
}
