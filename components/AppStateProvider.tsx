"use client";

import { createContext, useContext, useState } from "react";
import type { Movie } from "@/data/movies";

type AppState = {
  likedMovies: Movie[];
  skippedMovies: number[];
  likeMovie: (movie: Movie) => void;
  skipMovie: (movie: Movie) => void;
  removeLike: (id: number) => void;
  resetAll: () => void;
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [likedMovies, setLikedMovies] = useState<Movie[]>([]);
  const [skippedMovies, setSkippedMovies] = useState<number[]>([]);

  function likeMovie(movie: Movie) {
    setLikedMovies((current) =>
      current.some((liked) => liked.id === movie.id) ? current : [...current, movie]
    );
  }

  function skipMovie(movie: Movie) {
    setSkippedMovies((current) => (current.includes(movie.id) ? current : [...current, movie.id]));
  }

  function removeLike(id: number) {
    setLikedMovies((current) => current.filter((movie) => movie.id !== id));
  }

  function resetAll() {
    setLikedMovies([]);
    setSkippedMovies([]);
  }

  return (
    <AppStateContext value={{ likedMovies, skippedMovies, likeMovie, skipMovie, removeLike, resetAll }}>
      {children}
    </AppStateContext>
  );
}

export function useAppState() {
  const state = useContext(AppStateContext);
  if (!state) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }
  return state;
}
