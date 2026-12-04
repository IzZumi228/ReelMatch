import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>ReelMatch &middot; CPAN 144 group project</p>
        <nav className="flex gap-4">
          <Link href="/swipe" className="hover:text-foreground">
            Swipe
          </Link>
          <Link href="/matches" className="hover:text-foreground">
            Matches
          </Link>
        </nav>
      </div>
    </footer>
  );
}
