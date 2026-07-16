import type {
  Book,
  Note,
  ReadingParty,
  ReadingProgress,
  User,
  UserBook,
} from "@/lib/types";

export const CURRENT_USER_ID = "u-you";

export const USERS: User[] = [
  { id: "u-you", name: "you", initials: "J", color: "coral" },
  { id: "u-sam", name: "sam", initials: "S", color: "teal" },
  { id: "u-priya", name: "priya", initials: "P", color: "highlight" },
  { id: "u-marcus", name: "marcus", initials: "M", color: "muted" },
];

export const BOOKS: Book[] = [
  {
    id: "b-tomorrow",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780593321201-L.jpg",
    totalPages: 416,
    externalId: "OL27536590M",
  },
  {
    id: "b-piranesi",
    title: "Piranesi",
    author: "Susanna Clarke",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9781635575637-L.jpg",
    totalPages: 245,
    externalId: "OL27732020M",
  },
];

export const READING_PARTIES: ReadingParty[] = [
  {
    id: "p-sunday",
    name: "sunday night book club",
    bookId: "b-tomorrow",
    memberUserIds: ["u-you", "u-sam", "u-priya", "u-marcus"],
    inviteCode: "SUNDAY24",
  },
];

export const READING_PROGRESS: ReadingProgress[] = [
  {
    userId: "u-you",
    bookId: "b-tomorrow",
    currentPage: 260,
    updatedAt: daysAgo(0),
  },
  {
    userId: "u-sam",
    bookId: "b-tomorrow",
    currentPage: 312,
    updatedAt: daysAgo(2),
  },
  {
    userId: "u-priya",
    bookId: "b-tomorrow",
    currentPage: 140,
    updatedAt: daysAgo(5),
  },
  // marcus hasn't logged any progress yet — no row, treated as page 0 / not started
];

export const NOTES: Note[] = [
  {
    id: "n-1",
    bookId: "b-tomorrow",
    authorId: "u-sam",
    pageNumber: 45,
    body: "the way she describes the pixelated sunsets in the game got me right in the chest",
    type: "note",
    createdAt: daysAgo(9),
  },
  {
    id: "n-2",
    bookId: "b-tomorrow",
    authorId: "u-priya",
    pageNumber: 118,
    body: "😭",
    type: "reaction",
    createdAt: daysAgo(7),
  },
  {
    id: "n-3",
    bookId: "b-tomorrow",
    authorId: "u-you",
    pageNumber: 205,
    body: "wait, sadie was right about him this whole time",
    type: "note",
    createdAt: daysAgo(1),
  },
  {
    id: "n-4",
    bookId: "b-tomorrow",
    authorId: "u-priya",
    pageNumber: 260,
    body: "this chapter title is doing a lot of work",
    type: "highlight",
    createdAt: daysAgo(3),
  },
  {
    id: "n-5",
    bookId: "b-tomorrow",
    authorId: "u-sam",
    pageNumber: 300,
    body: "okay i did NOT see that coming. need to talk about this the second you're here",
    type: "note",
    createdAt: daysAgo(2),
  },
  {
    id: "n-6",
    bookId: "b-tomorrow",
    authorId: "u-sam",
    pageNumber: 390,
    body: "the ending of part three destroyed me",
    type: "highlight",
    createdAt: daysAgo(1),
  },
  {
    id: "n-7",
    bookId: "b-tomorrow",
    authorId: "u-marcus",
    pageNumber: 12,
    body: "starting this tonight, already hooked by the prologue",
    type: "note",
    createdAt: daysAgo(20),
  },
];

export const USER_BOOKS: UserBook[] = [
  {
    id: "ub-1",
    userId: "u-you",
    bookId: "b-tomorrow",
    status: "reading",
    startedAt: daysAgo(20),
  },
  {
    id: "ub-2",
    userId: "u-sam",
    bookId: "b-tomorrow",
    status: "reading",
    startedAt: daysAgo(20),
  },
  {
    id: "ub-3",
    userId: "u-priya",
    bookId: "b-tomorrow",
    status: "reading",
    startedAt: daysAgo(19),
  },
  {
    id: "ub-4",
    userId: "u-marcus",
    bookId: "b-tomorrow",
    status: "reading",
    startedAt: daysAgo(18),
  },
];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}
