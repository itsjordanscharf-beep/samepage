import Link from "next/link";
import { DogEar } from "@/components/DogEar";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <DogEar size={26} progress={0.24} />
          <span className="font-serif text-lg font-medium text-foreground">
            same page
          </span>
        </Link>
        <Link
          href="/log"
          className="rounded-full bg-coral px-4 py-2 font-sans text-sm font-semibold text-paper transition hover:opacity-90"
        >
          log a book
        </Link>
      </div>
    </header>
  );
}
