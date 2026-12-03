/*
 * Name: Group 6 (Sophia, Christian, Hajira)
 * Date: 2026-12-03
 * Description: Server actions used to add, edit, and delete movies in the Supabase
 * movies table. Each action sends the appropriate request to Supabase to insert, update,  * or delete a movie. If an error occurs, it throws an error. After a successful change, it refreshes the /movies page so the latest movie data is displayed.
 */
"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";
import { MovieInput } from "@/types/movie";

// Add a new movie row
export async function addMovie(values: MovieInput) {
  const { error } = await supabase.from("movies").insert(values);
  if (error) throw new Error(`Could not add movie: ${error.message}`);
  revalidatePath("/movies");
}

// Update an existing movie row by id
export async function editMovie(id: number, values: MovieInput) {
  const { error } = await supabase.from("movies").update(values).eq("id", id);
  if (error) throw new Error(`Could not edit movie: ${error.message}`);
  revalidatePath("/movies");
}

// Delete a movie row by id
export async function deleteMovie(id: number) {
  const { error } = await supabase.from("movies").delete().eq("id", id);
  if (error) throw new Error(`Could not delete movie: ${error.message}`);
  revalidatePath("/movies");
}