export type Movie = {
  id: number;
  title: string;
  actors: string[];
  release_year: number;
};

export type MovieInput = Omit<Movie, "id">; // what the form produces