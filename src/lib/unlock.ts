import type { Note, ReadingProgress } from "./types";

/**
 * a note is visible to a viewer if they wrote it, or if they've read
 * far enough to reach its page. purely computed from progress at read
 * time — never stored, so there's nothing to keep in sync.
 */
export function isNoteVisible(
  note: Note,
  viewerId: string,
  viewerProgress: ReadingProgress | undefined
): boolean {
  if (note.authorId === viewerId) return true;
  if (!viewerProgress) return false;
  return note.pageNumber <= viewerProgress.currentPage;
}
