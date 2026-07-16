export type AvatarColor = "teal" | "highlight" | "muted" | "coral";

export type User = {
  id: string;
  name: string;
  initials: string;
  color: AvatarColor;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  coverUrl: string | null;
  totalPages: number;
  externalId: string | null;
};

export type ReadingParty = {
  id: string;
  name: string;
  bookId: string;
  memberUserIds: string[];
  inviteCode: string;
};

export type ReadingProgress = {
  userId: string;
  bookId: string;
  currentPage: number;
  updatedAt: string; // ISO date
};

export type NoteType = "note" | "reaction" | "highlight";

export type Note = {
  id: string;
  bookId: string;
  authorId: string;
  pageNumber: number;
  body: string;
  type: NoteType;
  createdAt: string; // ISO date
};

export type UserBookStatus = "reading" | "finished" | "want_to_read";

export type UserBook = {
  id: string;
  userId: string;
  bookId: string;
  status: UserBookStatus;
  startedAt: string; // ISO date
};
