/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Client component that manages the interactive part of the
 * movies page. Its input is the list of movies passed down from the page.
 * It tracks which modal is open (add, edit or delete) and which movie it
 * applies to, and calls the add, edit and delete handlers when the user
 * confirms. The output is the movie list plus the add, edit and delete modals.
 * The handlers currently only log to the console until Person 2 connects them
 * to Supabase.
 */
"use client";
import { useState } from "react";
import { Movie, MovieInput } from "@/types/movie";
import MovieCard from "./MovieCard";
import MovieForm from "./MovieForm";
import Modal from "./Modal";

export default function MovieManager({ movies }: { movies: Movie[] }) {
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Movie | null>(null);
  const [deleting, setDeleting] = useState<Movie | null>(null);

  // TODO (Person 2): replace these three with real Supabase calls
  function handleAdd(values: MovieInput) {
    console.log("add", values);
    setAdding(false);
  }
  function handleEdit(id: number, values: MovieInput) {
    console.log("edit", id, values);
    setEditing(null);
  }
  function handleDelete(id: number) {
    console.log("delete", id);
    setDeleting(null);
  }

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Movies</h1>
        <button
          onClick={() => setAdding(true)}
          className="rounded bg-amber-500 px-4 py-2 font-medium"
          type="button"
        >
          + Add Movie
        </button>
      </div>

      {movies.length === 0 ? (
        <p>No movies yet.</p>
      ) : (
        <ul className="grid gap-4">
          {movies.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              onEdit={() => setEditing(m)}
              onDelete={() => setDeleting(m)}
            />
          ))}
        </ul>
      )}

      {adding && (
        <Modal>
          <MovieForm onSubmit={handleAdd} onCancel={() => setAdding(false)} />
        </Modal>
      )}
      {editing && (
        <Modal>
          <MovieForm
            movie={editing}
            onSubmit={(v) => handleEdit(editing.id, v)}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}
      {deleting && (
        <Modal>
          <h2 className="text-xl font-bold">Delete movie?</h2>
          <p className="my-4">
            &quot;{deleting.title}&quot; will be permanently removed.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeleting(null)}
              className="rounded border px-4 py-2"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleDelete(deleting.id)}
              className="rounded bg-red-600 px-4 py-2 text-white"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
