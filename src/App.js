import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import moviesData from "./moviesData";

import MovieList from "./components/MovieList";
import MovieDescription from "./components/MovieDescription";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

function App() {
  const [movies, setMovies] =
    useState(moviesData);

  const [searchTitle, setSearchTitle] =
    useState("");

  const [searchRating, setSearchRating] =
    useState("");

  // Ajouter un film
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  // Filtrage
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title
        .toLowerCase()
        .includes(searchTitle.toLowerCase()) &&
      movie.rating >= searchRating
  );

  return (
    <BrowserRouter>
      <Routes>

        {/* Page Home */}
        <Route
          path="/"
          element={
            <div>
              <h1
                style={{ textAlign: "center" }}
              >
                🎬 Movie App
              </h1>

              <Filter
                searchTitle={searchTitle}
                setSearchTitle={
                  setSearchTitle
                }
                searchRating={searchRating}
                setSearchRating={
                  setSearchRating
                }
              />

              <AddMovie
                addMovie={addMovie}
              />

              <MovieList
                movies={filteredMovies}
              />
            </div>
          }
        />

        {/* Page Description */}
        <Route
          path="/movie/:id"
          element={<MovieDescription />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;