import Link from "next/link";
import { ChevronLeftIcon } from "@/components/icons";

type LogStepShellProps = {
  back?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export function LogStepShell({
  back,
  eyebrow,
  title,
  subtitle,
  children,
}: LogStepShellProps) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-12 pt-6">
      <div className="mb-8 h-6">
        {back && (
          <Link
            href={back}
            className="inline-flex items-center gap-1 font-sans text-sm text-muted transition hover:text-foreground"
          >
            <ChevronLeftIcon size={16} />
            back
          </Link>
        )}
      </div>
      <div className="mb-8">
        {eyebrow && (
          <p className="font-sans text-xs font-semibold uppercase tracking-wide text-teal">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-1 font-serif text-2xl text-foreground">{title}</h1>
        {subtitle && (
          <p className="mt-1.5 font-sans text-sm text-muted">{subtitle}</p>
        )}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}
