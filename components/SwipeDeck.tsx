import { Heart, X } from "lucide-react";
import MovieCard from "@/components/MovieCard";
import { Button } from "@/components/ui/button";
import type { Movie } from "@/data/movies";

type SwipeDeckProps = {
  movies: Movie[];
  total: number;
  onLike: (movie: Movie) => void;
  onSkip: (movie: Movie) => void;
};

export default function SwipeDeck({ movies, total, onLike, onSkip }: SwipeDeckProps) {
  const currentMovie = movies[0];
  const position = total - movies.length + 1;

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <p className="text-center text-sm text-muted-foreground">
        {position} of {total}
      </p>

      <MovieCard movie={currentMovie} />

      <div className="flex gap-3">
        <Button
          variant="outline"
          size="lg"
          className="h-11 flex-1 rounded-full"
          onClick={() => onSkip(currentMovie)}
        >
          <X />
          Skip
        </Button>
        <Button size="lg" className="h-11 flex-1 rounded-full" onClick={() => onLike(currentMovie)}>
          <Heart />
          Like
        </Button>
      </div>
    </div>
  );
}
