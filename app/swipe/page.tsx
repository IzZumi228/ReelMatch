"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { useAppState } from "@/components/AppStateProvider";
import SwipeDeck from "@/components/SwipeDeck";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { movies } from "@/data/movies";

export default function SwipePage() {
  const { likedMovies, skippedMovies, likeMovie, skipMovie, resetAll } = useAppState();

  // the deck is whatever hasn't been liked or skipped yet, so progress survives page changes
  const unseenMovies = movies.filter(
    (movie) =>
      !skippedMovies.includes(movie.id) && !likedMovies.some((liked) => liked.id === movie.id)
  );
  const isSwiping = unseenMovies.length > 0;
  const hasStarted = unseenMovies.length < movies.length;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Swipe</h1>
          <p className="text-muted-foreground">Like what you&apos;d watch tonight, skip the rest.</p>
        </div>
        {isSwiping && hasStarted && (
          <Button variant="ghost" size="sm" onClick={resetAll}>
            <RotateCcw />
            Start over
          </Button>
        )}
      </div>

      {isSwiping ? (
        <SwipeDeck
          movies={unseenMovies}
          total={movies.length}
          onLike={likeMovie}
          onSkip={skipMovie}
        />
      ) : (
        <Card className="mx-auto w-full max-w-sm text-center">
          <CardHeader>
            <CardTitle className="text-lg">You&apos;ve seen everything</CardTitle>
            <CardDescription>
              You liked {likedMovies.length} of {movies.length} movies.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href="/matches">View matches</Link>
            </Button>
            <Button variant="outline" onClick={resetAll}>
              <RotateCcw />
              Start over
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
