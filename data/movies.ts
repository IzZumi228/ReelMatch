export const genres = ["Action", "Comedy", "Drama", "Sci-Fi", "Horror", "Animation"] as const;

export type Genre = (typeof genres)[number];

export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: Genre;
  rating: number;
  runtime: number;
  overview: string;
};

export const movies: Movie[] = [
  {
    id: 1,
    title: "Mad Max: Fury Road",
    year: 2015,
    genre: "Action",
    rating: 8.1,
    runtime: 120,
    overview:
      "In a post-apocalyptic wasteland, Max teams up with Furiosa to flee a tyrant across the desert in a nonstop chase.",
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 9.0,
    runtime: 152,
    overview:
      "Batman faces the Joker, a criminal mastermind who wants to push Gotham City into chaos.",
  },
  {
    id: 3,
    title: "Superbad",
    year: 2007,
    genre: "Comedy",
    rating: 7.6,
    runtime: 113,
    overview:
      "Two inseparable high school friends try to make the most of their last weeks before graduation.",
  },
  {
    id: 4,
    title: "The Grand Budapest Hotel",
    year: 2014,
    genre: "Comedy",
    rating: 8.1,
    runtime: 99,
    overview:
      "A legendary hotel concierge and his lobby boy get caught up in the theft of a priceless painting.",
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    rating: 9.3,
    runtime: 142,
    overview:
      "A banker sentenced to life in prison forms an unlikely friendship and holds on to hope over two decades.",
  },
  {
    id: 6,
    title: "Whiplash",
    year: 2014,
    genre: "Drama",
    rating: 8.5,
    runtime: 106,
    overview:
      "A young jazz drummer is pushed to his limits by a ruthless music instructor.",
  },
  {
    id: 7,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: 8.8,
    runtime: 148,
    overview:
      "A thief who steals secrets from dreams is given one last job: planting an idea in someone's mind.",
  },
  {
    id: 8,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.7,
    runtime: 169,
    overview:
      "A team of explorers travels through a wormhole in search of a new home for humanity.",
  },
  {
    id: 9,
    title: "Get Out",
    year: 2017,
    genre: "Horror",
    rating: 7.8,
    runtime: 104,
    overview:
      "A young man visits his girlfriend's family for the weekend and uncovers a disturbing secret.",
  },
  {
    id: 10,
    title: "A Quiet Place",
    year: 2018,
    genre: "Horror",
    rating: 7.5,
    runtime: 90,
    overview:
      "A family must live in complete silence to hide from creatures that hunt by sound.",
  },
  {
    id: 11,
    title: "Spider-Man: Into the Spider-Verse",
    year: 2018,
    genre: "Animation",
    rating: 8.4,
    runtime: 117,
    overview:
      "Teenager Miles Morales becomes Spider-Man and meets other Spider-People from across the multiverse.",
  },
  {
    id: 12,
    title: "Spirited Away",
    year: 2001,
    genre: "Animation",
    rating: 8.6,
    runtime: 125,
    overview:
      "A young girl wanders into a world of spirits and must work in a bathhouse to save her parents.",
  },
];
