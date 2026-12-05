/*
 * Name: Group 6 (Sophia, Christian, Hajira)
 * Date: 2026-12-03
 * Description: Displays the /movies page. Gets all movies from the Supabase database,
 * sorts them by title, and passes them to the MovieManager component.
 * If something goes wrong, it throws an error instead of showing an
 * empty list. The output is a movies page where users can add, edit, and delete movies.
 */

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import MovieManager from "@/components/MovieManager";

export default async function MoviesPage() {
  const supabase = await createClient();

  // Check whether the user is logged in
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect users who are not logged in
  if (!user) {
    redirect("/login");
  }

  // Get the user's role from their profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  // Get all movies
  const { data: movies, error } = await supabase
    .from("movies")
    .select("*")
    .order("title");

  if (error) {
    throw new Error(`Could not load movies: ${error.message}`);
  }

  // Check whether the current user is an administrator
  const isAdmin = profile?.role === "admin";

  return (
    <MovieManager
      movies={movies ?? []}
      isAdmin={isAdmin}
    />
  );
}
