"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard, Menu } from "lucide-react";
import { useAppState } from "@/components/AppStateProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/", label: "Home" },
  { href: "/swipe", label: "Swipe" },
  { href: "/matches", label: "Matches" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { likedMovies } = useAppState();
  const matchCount = likedMovies.length;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Clapperboard className="size-5" />
          ReelMatch
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <Button
              key={link.href}
              asChild
              variant={pathname === link.href ? "secondary" : "ghost"}
              size="sm"
            >
              <Link href={link.href}>
                {link.label}
                {link.href === "/matches" && matchCount > 0 && <Badge>{matchCount}</Badge>}
              </Link>
            </Button>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="sm:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>ReelMatch</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {links.map((link) => (
                <SheetClose key={link.href} asChild>
                  <Button
                    asChild
                    variant={pathname === link.href ? "secondary" : "ghost"}
                    className="h-10 justify-start"
                  >
                    <Link href={link.href}>
                      {link.label}
                      {link.href === "/matches" && matchCount > 0 && <Badge>{matchCount}</Badge>}
                    </Link>
                  </Button>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
