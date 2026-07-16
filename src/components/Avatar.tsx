import type { AvatarColor } from "@/lib/types";

const BG: Record<AvatarColor, string> = {
  coral: "var(--color-coral)",
  teal: "var(--color-teal)",
  highlight: "var(--color-highlight)",
  muted: "var(--color-muted)",
};

const TEXT: Record<AvatarColor, string> = {
  coral: "var(--color-paper)",
  teal: "var(--color-ink)",
  highlight: "var(--color-coral-dark)",
  muted: "var(--color-ink)",
};

type AvatarProps = {
  name: string;
  initials: string;
  color: AvatarColor;
  size?: "sm" | "md" | "lg";
};

const SIZES = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-11 w-11 text-sm",
};

export function Avatar({ name, initials, color, size = "md" }: AvatarProps) {
  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-sans font-semibold ${SIZES[size]}`}
      style={{ backgroundColor: BG[color], color: TEXT[color] }}
    >
      {initials.toUpperCase()}
    </span>
  );
}
