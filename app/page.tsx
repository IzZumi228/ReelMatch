"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Heart, Layers, Popcorn } from "lucide-react";
import MovieCard from "@/components/MovieCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { genres, movies } from "@/data/movies";

const steps = [
  {
    title: "Swipe",
    description: "Go through movie cards one at a time and like or skip each one.",
    icon: Layers,
  },
  {
    title: "Match",
    description: "Every movie you like is saved to your matches list.",
    icon: Heart,
  },
  {
    title: "Watch",
    description: "Pick a winner from your matches, grab snacks and press play.",
    icon: Popcorn,
  },
];

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const popularPicks =
    selectedGenre === "All"
      ? [...movies].sort((a, b) => b.rating - a.rating).slice(0, 6)
      : movies.filter((movie) => movie.genre === selectedGenre);

  return (
    <div className="flex flex-col gap-16">
      <section className="flex flex-col items-center gap-5 py-6 text-center sm:py-12">
        <Badge variant="outline">Movie night, decided</Badge>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">ReelMatch</h1>
        <p className="max-w-md text-muted-foreground sm:text-lg">
          Swipe through movies, keep the ones you like, and stop arguing about what to watch.
        </p>
        <Button asChild size="lg" className="h-10 px-4">
          <Link href="/swipe">
            Start Swiping
            <ArrowRight />
          </Link>
        </Button>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.title}>
              <CardHeader>
                <step.icon className="mb-2 size-5 text-muted-foreground" />
                <CardTitle>{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Popular picks</h2>
          <Tabs value={selectedGenre} onValueChange={setSelectedGenre}>
            <div className="overflow-x-auto">
              <TabsList>
                {["All", ...genres].map((genre) => (
                  <TabsTrigger key={genre} value={genre}>
                    {genre}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </Tabs>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularPicks.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
