/** "caught up to" / "X pages behind" copy comparing another reader to the viewer. */
export function progressLabel(
  viewerPage: number,
  otherPage: number
): string {
  if (otherPage >= viewerPage) return "caught up to you";
  const behind = viewerPage - otherPage;
  return `${behind} page${behind === 1 ? "" : "s"} behind`;
}

export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diffMs = now - then;
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < hour) {
    const mins = Math.max(1, Math.round(diffMs / minute));
    return `${mins} min${mins === 1 ? "" : "s"} ago`;
  }
  if (diffMs < day) {
    const hrs = Math.round(diffMs / hour);
    return `${hrs} hr${hrs === 1 ? "" : "s"} ago`;
  }
  const days = Math.round(diffMs / day);
  if (days < 14) return `${days} day${days === 1 ? "" : "s"} ago`;
  const weeks = Math.round(days / 7);
  return `${weeks} week${weeks === 1 ? "" : "s"} ago`;
}

export function pagePercent(currentPage: number, totalPages: number): number {
  if (totalPages <= 0) return 0;
  return Math.min(100, Math.max(0, (currentPage / totalPages) * 100));
}
