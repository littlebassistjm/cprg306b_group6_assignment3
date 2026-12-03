"use client";
import { FormEvent, useState } from "react";
import { Movie, MovieInput } from "@/types/movie";

type MovieFormProps = {
  movie?: Movie;                          // present = edit mode, absent = add mode
  onSubmit: (values: MovieInput) => void;
  onCancel: () => void;
};

export default function MovieForm({ movie, onSubmit, onCancel }: MovieFormProps) {
  const [title, setTitle] = useState(movie?.title ?? "");
  const [actors, setActors] = useState(movie?.actors.join(", ") ?? "");
  const [year, setYear] = useState(movie ? String(movie.release_year) : "");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit({
      title: title.trim(),
      actors: actors.split(",").map((a) => a.trim()).filter(Boolean),
      release_year: Number(year),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold">{movie ? "Edit Movie" : "Add Movie"}</h2>

      <label className="block">
        <span className="text-sm font-medium">Title</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required
          className="mt-1 w-full rounded border p-2" />
      </label>

      <label className="block">
        <span className="text-sm font-medium">Actors (comma separated)</span>
        <input value={actors} onChange={(e) => setActors(e.target.value)}
          placeholder="Keanu Reeves, Carrie-Anne Moss"
          className="mt-1 w-full rounded border p-2" />
      </label>

      <label className="block">
        <span className="text-sm font-medium">Release year</span>
        <input type="number" value={year} onChange={(e) => setYear(e.target.value)}
          required min={1888} max={new Date().getFullYear() + 5}
          className="mt-1 w-full rounded border p-2" />
      </label>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded border px-4 py-2">Cancel</button>
        <button type="submit" className="rounded bg-amber-500 px-4 py-2 font-medium">
          {movie ? "Save changes" : "Add movie"}
        </button>
      </div>
    </form>
  );
}