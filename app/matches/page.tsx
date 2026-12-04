"use client";

import Link from "next/link";
import { useState } from "react";
import { HeartOff, Search } from "lucide-react";
import { useAppState } from "@/components/AppStateProvider";
import MatchList from "@/components/MatchList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function MatchesPage() {
  const { likedMovies, removeLike } = useAppState();
  const [search, setSearch] = useState("");

  const filteredMovies = likedMovies.filter((movie) =>
    movie.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (likedMovies.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <HeartOff className="size-8 text-muted-foreground" />
        <h1 className="text-2xl font-semibold tracking-tight">No matches yet</h1>
        <p className="text-muted-foreground">Like a few movies and they will show up here.</p>
        <Button asChild>
          <Link href="/swipe">Start swiping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Matches</h1>
          <p className="text-muted-foreground">
            {likedMovies.length} {likedMovies.length === 1 ? "movie" : "movies"} liked
          </p>
        </div>
        <div className="relative sm:w-64">
          <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Filter by title"
            aria-label="Filter liked movies by title"
            className="pl-8"
          />
        </div>
      </div>

      {filteredMovies.length > 0 ? (
        <MatchList movies={filteredMovies} onRemove={removeLike} />
      ) : (
        <p className="py-8 text-center text-muted-foreground">
          No liked movies match &quot;{search}&quot;.
        </p>
      )}
    </div>
  );
}
