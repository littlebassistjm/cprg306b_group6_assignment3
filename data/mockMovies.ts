/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Temporary sample data for the IMR movies portal. It takes no
 * inputs. It exports an array of three Movie objects so the interface can be
 * built and tested before the database is connected. The output is the
 * mockMovies array used by the movies page. It is removed once Supabase
 * provides the real data.
 */
import { Movie } from "@/types/movie";

export const mockMovies: Movie[] = [
  { id: 1, title: "Inception", actors: ["Leonardo DiCaprio", "Elliot Page"], release_year: 2010 },
  { id: 2, title: "The Matrix", actors: ["Keanu Reeves", "Carrie-Anne Moss"], release_year: 1999 },
  { id: 3, title: "Spirited Away", actors: ["Rumi Hiiragi", "Miyu Irino"], release_year: 2001 },
];