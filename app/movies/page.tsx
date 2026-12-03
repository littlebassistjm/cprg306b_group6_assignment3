/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Server page for the /movies route. It takes no inputs from the
 * user. It loads the list of movies (currently mock data, later a Supabase
 * query written by Person 2) and passes it to the MovieManager component. The
 * output is the movies list page with add, edit and delete controls.
 */
import MovieManager from "@/components/MovieManager";
import { mockMovies } from "@/data/mockMovies";

export default function MoviesPage() {
  const movies = mockMovies; // Person 2: replace with the Supabase query (make this function async)
  return <MovieManager movies={movies} />;
}