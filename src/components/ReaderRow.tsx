import { Avatar } from "@/components/Avatar";
import { ProgressBar } from "@/components/ProgressBar";
import { progressLabel, relativeTime } from "@/lib/format";
import type { ReadingProgress, User } from "@/lib/types";

type ReaderRowProps = {
  user: User;
  totalPages: number;
  viewerPage: number;
  progress: ReadingProgress | undefined;
};

export function ReaderRow({
  user,
  totalPages,
  viewerPage,
  progress,
}: ReaderRowProps) {
  const started = Boolean(progress && progress.currentPage > 0);
  const page = progress?.currentPage ?? 0;

  return (
    <div className="flex items-center gap-3 py-2">
      <Avatar name={user.name} initials={user.initials} color={user.color} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate font-sans text-sm font-semibold text-foreground">
            {user.name}
          </span>
          <span className="shrink-0 font-sans text-xs text-muted">
            {started
              ? progressLabel(viewerPage, page)
              : "hasn't started"}
          </span>
        </div>
        <div className="mt-1.5">
          <ProgressBar
            currentPage={page}
            totalPages={totalPages}
            color={started ? "teal" : "muted"}
          />
        </div>
        {progress && (
          <p className="mt-1 font-sans text-[11px] text-muted">
            updated {relativeTime(progress.updatedAt)}
          </p>
        )}
      </div>
    </div>
  );
}
