"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  BOOKS,
  CURRENT_USER_ID,
  NOTES,
  READING_PARTIES,
  READING_PROGRESS,
  USER_BOOKS,
  USERS,
} from "@/data/mock-data";
import type {
  Book,
  Note,
  ReadingParty,
  ReadingProgress,
  User,
  UserBook,
  UserBookStatus,
} from "@/lib/types";

type AppData = {
  currentUserId: string;
  users: User[];
  books: Book[];
  parties: ReadingParty[];
  progress: ReadingProgress[];
  notes: Note[];
  userBooks: UserBook[];

  addBook: (book: Book) => void;
  findBookByExternalId: (externalId: string) => Book | undefined;
  createParty: (name: string, bookId: string) => ReadingParty;
  joinPartyByInviteCode: (
    inviteCode: string,
    userId: string
  ) => ReadingParty | undefined;
  setStartingProgress: (
    userId: string,
    bookId: string,
    page: number
  ) => void;
  addUserBook: (
    userId: string,
    bookId: string,
    status: UserBookStatus
  ) => void;
  partiesForBook: (bookId: string) => ReadingParty[];
};

const AppDataContext = createContext<AppData | null>(null);

function randomInviteCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [users] = useState<User[]>(USERS);
  const [books, setBooks] = useState<Book[]>(BOOKS);
  const [parties, setParties] = useState<ReadingParty[]>(READING_PARTIES);
  const [progress, setProgress] = useState<ReadingProgress[]>(READING_PROGRESS);
  const [notes] = useState<Note[]>(NOTES);
  const [userBooks, setUserBooks] = useState<UserBook[]>(USER_BOOKS);

  const addBook = useCallback((book: Book) => {
    setBooks((prev) =>
      prev.some((b) => b.id === book.id) ? prev : [...prev, book]
    );
  }, []);

  const findBookByExternalId = useCallback(
    (externalId: string) => books.find((b) => b.externalId === externalId),
    [books]
  );

  const createParty = useCallback((name: string, bookId: string) => {
    const party: ReadingParty = {
      id: `p-${Date.now()}`,
      name,
      bookId,
      memberUserIds: [CURRENT_USER_ID],
      inviteCode: randomInviteCode(),
    };
    setParties((prev) => [...prev, party]);
    return party;
  }, []);

  const joinPartyByInviteCode = useCallback(
    (inviteCode: string, userId: string) => {
      const match = parties.find(
        (p) => p.inviteCode.toLowerCase() === inviteCode.trim().toLowerCase()
      );
      if (!match) return undefined;
      setParties((prev) =>
        prev.map((p) =>
          p.id === match.id && !p.memberUserIds.includes(userId)
            ? { ...p, memberUserIds: [...p.memberUserIds, userId] }
            : p
        )
      );
      return match;
    },
    [parties]
  );

  const setStartingProgress = useCallback(
    (userId: string, bookId: string, page: number) => {
      setProgress((prev) => {
        const existing = prev.find(
          (p) => p.userId === userId && p.bookId === bookId
        );
        const updated: ReadingProgress = {
          userId,
          bookId,
          currentPage: page,
          updatedAt: new Date().toISOString(),
        };
        if (existing) {
          return prev.map((p) =>
            p.userId === userId && p.bookId === bookId ? updated : p
          );
        }
        return [...prev, updated];
      });
    },
    []
  );

  const addUserBook = useCallback(
    (userId: string, bookId: string, status: UserBookStatus) => {
      setUserBooks((prev) => {
        if (prev.some((ub) => ub.userId === userId && ub.bookId === bookId)) {
          return prev;
        }
        return [
          ...prev,
          {
            id: `ub-${Date.now()}`,
            userId,
            bookId,
            status,
            startedAt: new Date().toISOString(),
          },
        ];
      });
    },
    []
  );

  const partiesForBook = useCallback(
    (bookId: string) => parties.filter((p) => p.bookId === bookId),
    [parties]
  );

  const value = useMemo<AppData>(
    () => ({
      currentUserId: CURRENT_USER_ID,
      users,
      books,
      parties,
      progress,
      notes,
      userBooks,
      addBook,
      findBookByExternalId,
      createParty,
      joinPartyByInviteCode,
      setStartingProgress,
      addUserBook,
      partiesForBook,
    }),
    [
      users,
      books,
      parties,
      progress,
      notes,
      userBooks,
      addBook,
      findBookByExternalId,
      createParty,
      joinPartyByInviteCode,
      setStartingProgress,
      addUserBook,
      partiesForBook,
    ]
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData(): AppData {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}
