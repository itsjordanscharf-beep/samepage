type DogEarProps = {
  /** 0 to 1 — how far the fold has "grown". used to represent reading progress. */
  progress?: number;
  size?: number;
  cardColor?: string;
  foldColor?: string;
  className?: string;
  animate?: boolean;
};

/**
 * the "same page" logo mark: a folded page corner (dog-ear).
 * doubles as a static logo (progress=0.22ish), a progress indicator
 * (progress = reader's fraction through the book), and an unlock
 * animation target (animate=true transitions the fold size).
 */
export function DogEar({
  progress = 0.24,
  size = 40,
  cardColor = "var(--color-coral)",
  foldColor = "var(--color-paper)",
  className = "",
  animate = false,
}: DogEarProps) {
  const p = Math.min(1, Math.max(0, progress));
  // fold triangle grows from the top-right corner inward as progress increases
  const foldExtent = 14 + p * 78;
  const fx = 100 - foldExtent;
  const fy = foldExtent;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="same page logo"
    >
      <rect x="4" y="4" width="92" height="92" rx="18" fill={cardColor} />
      <path
        d={`M ${fx} 4 H 82 A 14 14 0 0 1 96 18 V ${fy} Z`}
        fill={foldColor}
        opacity="0.92"
        style={
          animate
            ? { transition: "d 480ms cubic-bezier(0.22, 1, 0.36, 1)" }
            : undefined
        }
      />
      <path
        d={`M ${fx} 4 L 96 ${fy}`}
        stroke="black"
        strokeOpacity="0.08"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
