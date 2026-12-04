import { Clock, Film, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Genre, Movie } from "@/data/movies";

// soft placeholder colours until we have real posters
const posterColors: Record<Genre, string> = {
  Action: "from-orange-100 to-red-200",
  Comedy: "from-yellow-100 to-amber-200",
  Drama: "from-stone-100 to-stone-300",
  "Sci-Fi": "from-sky-100 to-indigo-200",
  Horror: "from-zinc-200 to-zinc-400",
  Animation: "from-pink-100 to-violet-200",
};

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Card className="h-full pt-0">
      <div
        className={`relative flex aspect-video items-center justify-center bg-linear-to-br ${posterColors[movie.genre]}`}
      >
        <Film className="size-10 text-foreground/20" />
        <Badge variant="secondary" className="absolute top-3 left-3 bg-background/80">
          {movie.genre}
        </Badge>
      </div>

      <CardHeader>
        <CardTitle className="text-lg">{movie.title}</CardTitle>
        <CardDescription className="flex flex-wrap items-center gap-3">
          <span>{movie.year}</span>
          <span className="flex items-center gap-1">
            <Star className="size-3.5 fill-current" />
            {movie.rating}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {movie.runtime} min
          </span>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground">{movie.overview}</p>
      </CardContent>
    </Card>
  );
}
