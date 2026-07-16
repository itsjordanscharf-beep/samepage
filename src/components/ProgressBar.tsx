import { pagePercent } from "@/lib/format";

type ProgressBarColor = "coral" | "teal" | "muted";

const FILL: Record<ProgressBarColor, string> = {
  coral: "bg-coral",
  teal: "bg-teal",
  muted: "bg-muted",
};

type ProgressBarProps = {
  currentPage: number;
  totalPages: number;
  color?: ProgressBarColor;
  showDogEar?: boolean;
};

export function ProgressBar({
  currentPage,
  totalPages,
  color = "coral",
  showDogEar = false,
}: ProgressBarProps) {
  const pct = pagePercent(currentPage, totalPages);
  return (
    <div className="relative h-2.5 w-full overflow-visible rounded-full bg-muted/25">
      <div
        className={`h-full rounded-full ${FILL[color]} transition-[width] duration-500 ease-out`}
        style={{ width: `${pct}%` }}
      />
      {showDogEar && pct > 2 && (
        <div
          className="absolute -top-[7px] -translate-x-1/2"
          style={{ left: `${pct}%` }}
        >
          <div className="h-4 w-4 rotate-45 rounded-[3px] bg-coral shadow-sm" />
        </div>
      )}
    </div>
  );
}
