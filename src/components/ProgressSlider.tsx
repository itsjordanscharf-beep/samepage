"use client";

import { pagePercent } from "@/lib/format";

type ProgressSliderProps = {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
  onCommit: (page: number) => void;
};

export function ProgressSlider({
  currentPage,
  totalPages,
  onChange,
  onCommit,
}: ProgressSliderProps) {
  const pct = pagePercent(currentPage, totalPages);
  return (
    <input
      type="range"
      min={0}
      max={totalPages}
      value={currentPage}
      onChange={(e) => onChange(Number(e.target.value))}
      onMouseUp={() => onCommit(currentPage)}
      onTouchEnd={() => onCommit(currentPage)}
      className="samepage-progress-slider w-full"
      style={{
        background: `linear-gradient(to right, var(--color-coral) ${pct}%, color-mix(in srgb, var(--color-muted) 30%, transparent) ${pct}%)`,
      }}
      aria-label="update your current page"
    />
  );
}
