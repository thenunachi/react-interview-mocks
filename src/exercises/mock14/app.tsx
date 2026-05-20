// Mock 14 — Movies Dashboard
// Time: 40 minutes

import { useState } from "react";

// You are given a hardcoded list of movies below.
// Each movie has: id, title, genre, rating, year, watched.

// Tasks:
// ❌ Display all movies. Each movie card shows: title, genre, rating, year. - done
//
// ❌ Add a search bar — filters movies by title as you type. - done
//
// ❌ Add a "Watched only" checkbox — when checked, show only movies
//    where watched === true.
//
// ❌ Add a "Sort by rating" toggle button — alternates between
//    high→low and low→high rating. - done
//
// ❌ When you click a movie card, expand it to show: year and watched status.
//    Clicking again collapses it. Multiple cards can be open at once.
//
// ❌ Show the average rating of the currently visible (filtered) movies
//    below the search bar. Update it as filters change.
//    Hint: use reduce.
//
// ❌ Extract a MovieCard component with typed props:
//    MovieCard receives: movie, isExpanded, onToggle

// Requirements:
// - No `any` types
// - Search, checkbox, and sort all work together
// - key prop on all mapped elements
// - Average rating updates with filters
export interface Movie {
  id: number;
  title: string;
  genre: string;
  rating: number;
  year: number;
  watched: boolean;
}

export interface MovieCardProps {
  movie: Movie
  isExpanded: boolean
  onToggle: () => void
}

const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8, year: 2010, watched: true },
  { id: 2, title: "The Dark Knight", genre: "Action", rating: 9.0, year: 2008, watched: true },
  { id: 3, title: "Interstellar", genre: "Sci-Fi", rating: 8.6, year: 2014, watched: false },
  { id: 4, title: "Parasite", genre: "Thriller", rating: 8.5, year: 2019, watched: true },
  { id: 5, title: "The Godfather", genre: "Drama", rating: 9.2, year: 1972, watched: false },
  { id: 6, title: "Pulp Fiction", genre: "Thriller", rating: 8.9, year: 1994, watched: true },
  { id: 7, title: "The Matrix", genre: "Sci-Fi", rating: 8.7, year: 1999, watched: false },
  { id: 8, title: "Forrest Gump", genre: "Drama", rating: 8.8, year: 1994, watched: true },
  { id: 9, title: "Avengers: Endgame", genre: "Action", rating: 8.4, year: 2019, watched: false },
  { id: 10, title: "Joker", genre: "Thriller", rating: 8.4, year: 2019, watched: true },
];

// Start here 👇

export default function App() {
  const [search, setSearch] = useState("")
  const [movieList, setMovieList] = useState<Movie[]>([]);
  const [toggle, setToggle] = useState(false);
  const [checked, setChecked] = useState(false)
  const [expandedIds, setExpandedIds] = useState<number[]>([])




  const filtered = movies.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => toggle ? a.rating - b.rating : b.rating - a.rating)
    .filter((m) => !checked || m.watched)

  const handleRating = () => {
    setToggle(prev => !prev)
  }
  const handleOpen = (id: number) => {
    if (!expandedIds.includes(id)) {
      setExpandedIds((prev) => ([...prev, id]))
      return
    }
    setExpandedIds(prev => prev.filter(e => e != id))
  }
  // const avgRat = filtered.reduce((sum,e)=>sum+e.rating,0)/filtered.length
  const avgRat = filtered.reduce((sum,e)=>sum+e.rating,0)/filtered.length
  return (
    <>
      <div>
        <input type="text" placeholder="search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div>
        <label>Watched Only</label><input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
      </div>
      <div>average Rating = {avgRat}</div>
      <div>
        <button onClick={() => { handleRating() }}>Sort by {toggle ? "high to low" : "low to high"} </button>
      </div>
      {filtered.map((m) => (
        <MovieCard
          movie={m}
          isExpanded={expandedIds.includes(m.id)}
          onToggle={() => { handleOpen(m.id) }}

        />
        //  <p>{m.title}-------{m.genre}------{m.rating}-----{m.year} </p>
      ))}
    </>
  )
}

export function MovieCard({ movie, isExpanded, onToggle }: MovieCardProps) {
  return (
    <>
      <p onClick={() => { onToggle() }}>{movie.title}-------{movie.genre}------{movie.rating}----- </p>
      {isExpanded && (
        <p>{movie.watched ? "Watched" : "Not Watched"} ---- {movie.year}</p>
      )}
    </>
  )
}