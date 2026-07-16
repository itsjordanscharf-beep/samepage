# same page

get on the same page.

a reading app for book clubs and reading buddies. the core mechanic: notes,
reactions, and highlights on a passage stay hidden from a friend until they
reach that same page in their own reading.

## stack

Next.js (App Router) + TypeScript + Tailwind v4. Data is local mock state
(`src/data/mock-data.ts` seeds an in-memory store in `src/lib/store.tsx`) —
no backend yet, so state resets on reload.

## running it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## what's here

- `src/app/page.tsx` — your reading list
- `src/app/log/**` — the "log a book" flow: search (Open Library API) or add
  manually, choose solo / start a party / join a party, set a starting page
- `src/app/books/[id]/page.tsx` — the book detail screen: your progress,
  your reading party's progress, and the notes feed (unlocked first, locked
  waiting below)
- `src/lib/unlock.ts` — the unlock rule: a note is visible if you wrote it,
  or if your current page has reached its page number. computed at read
  time, never stored.
- `src/components/NoteCard.tsx` — the locked/unlocked note treatment
- `src/components/DogEar.tsx` — the folded-page-corner logo mark, reused as
  a static logo, a progress indicator, and the unlock reveal
