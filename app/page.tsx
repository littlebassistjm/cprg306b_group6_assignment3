import MovieManager from "@/components/MovieManager";
import { mockMovies } from "@/data/mockMovies";

export default function MoviesPage() {
  const movies = mockMovies; // Person 2: replace with the Supabase query (make this function async)
  return <MovieManager movies={movies} />;
}