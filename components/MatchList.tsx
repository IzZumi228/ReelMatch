import { Star, Trash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Movie } from "@/data/movies";

type MatchListProps = {
  movies: Movie[];
  onRemove: (id: number) => void;
};

export default function MatchList({ movies, onRemove }: MatchListProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {movies.map((movie) => (
        <li key={movie.id}>
          <Card size="sm">
            <CardContent className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1.5">
                <p className="truncate font-medium">{movie.title}</p>
                <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
                  <Badge variant="secondary">{movie.genre}</Badge>
                  <span>{movie.year}</span>
                  <span className="flex items-center gap-1">
                    <Star className="size-3.5 fill-current" />
                    {movie.rating}
                  </span>
                  <span>{movie.runtime} min</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Remove ${movie.title}`}
                onClick={() => onRemove(movie.id)}
              >
                <Trash />
              </Button>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
