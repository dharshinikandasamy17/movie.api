import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard.jsx";
import Search from "./components/Search.jsx";
import "./App.css";

const apiKey = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  const [query, setQuery] = useState("avengers");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!apiKey) {
      setError("Add your OMDb API key to movie-app/.env.local to search movies.");
      return undefined;
    }

    const controller = new AbortController();

    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          apikey: apiKey,
          s: query,
        });
        const response = await fetch(`https://www.omdbapi.com/?${params}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Could not reach the movie service. Try again.");
        }

        const result = await response.json();

        if (result.Response === "False") {
          setMovies([]);
          setError(result.Error || "No movies found. Try another title.");
          return;
        }

        setMovies(Array.isArray(result.Search) ? result.Search : []);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setMovies([]);
          setError(fetchError.message || "Something went wrong. Try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovies();

    return () => controller.abort();
  }, [query]);

  function handleSearch(searchTerm) {
    const trimmedSearch = searchTerm.trim();
    if (trimmedSearch) {
      setQuery(trimmedSearch);
    }
  }

  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Movie Finder home">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>Movie Finder</span>
        </a>
        <span className="header-note">Find your next favorite</span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">YOUR NEXT MOVIE NIGHT</p>
        <h1 id="page-title">Discover a story worth watching.</h1>
        <p className="hero-copy">
          Search movies by title and find something new to watch.
        </p>
        <Search initialValue={query} onSearch={handleSearch} />
      </section>

      <section className="results" aria-labelledby="results-title">
        <div className="results-heading">
          <div>
            <p className="eyebrow">SEARCH RESULTS</p>
            <h2 id="results-title">Movies for “{query}”</h2>
          </div>
          {!loading && movies.length > 0 && (
            <span className="result-count">
              {movies.length} {movies.length === 1 ? "movie" : "movies"}
            </span>
          )}
        </div>

        {loading && <p className="status-message" role="status">Finding movies...</p>}
        {!loading && error && <p className="status-message error-message" role="alert">{error}</p>}
        {!loading && !error && movies.length > 0 && (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
