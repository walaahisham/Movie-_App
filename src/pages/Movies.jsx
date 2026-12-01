import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import MovieCard from "../components/shared/MovieCard";
import { PosterSkeleton } from "../components/shared/Skeleton";
import ErrorMessage from "../components/shared/ErrorMessage";
import { API_URL, options } from "../utils/api";

const CATEGORIES = [
  { key: "popular", label: "Popular" },
  { key: "top_rated", label: "Top rated" },
  { key: "now_playing", label: "Now playing" },
  { key: "upcoming", label: "Upcoming" },
];

const gridClass =
  "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

const Movies = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "popular";
  const query = searchParams.get("q") || "";
  const page = Number(searchParams.get("page")) || 1;

  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    window.scrollTo({ top: 0 });

    async function fetchMovies() {
      setLoading(true);
      setError(null);
      try {
        const url = query
          ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}`
          : `${API_URL}/movie/${category}?page=${page}`;

        const res = await fetch(url, options);
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
        const data = await res.json();

        if (!ignore) {
          setMovies(data.results);
          setTotalPages(Math.min(data.total_pages, 500)); // TMDB max = 500
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchMovies();
    return () => {
      ignore = true;
    };
  }, [category, query, page]);

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) =>
      value ? next.set(key, value) : next.delete(key),
    );
    setSearchParams(next);
  };

  const pageButton =
    "rounded-md border border-line px-4 py-2 text-sm font-medium transition hover:bg-surface disabled:pointer-events-none disabled:opacity-40";

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold sm:text-4xl">
        {query ? `Results for “${query}”` : "Movies"}
      </h1>

      {query ? (
        <Link to="/movies" className="mt-2 inline-block text-sm text-muted hover:text-fg">
          Clear search
        </Link>
      ) : (
        <div className="no-scrollbar mt-5 flex gap-6 overflow-x-auto border-b border-line">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => updateParams({ category: c.key, page: "" })}
              aria-current={category === c.key ? "true" : undefined}
              className={`-mb-px whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition-colors ${
                category === c.key
                  ? "border-accent text-fg"
                  : "border-transparent text-muted hover:text-fg"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8">
        {loading ? (
          <div className={gridClass}>
            {Array.from({ length: 12 }).map((_, i) => (
              <PosterSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <ErrorMessage message={error} />
        ) : movies.length === 0 ? (
          <p className="py-16 text-center text-muted">
            No movies match “{query}”. Try a different title.
          </p>
        ) : (
          <>
            <section className={gridClass}>
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </section>

            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                disabled={page <= 1}
                onClick={() => updateParams({ page: String(page - 1) })}
                className={pageButton}
              >
                Previous
              </button>
              <span className="text-sm text-muted">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => updateParams({ page: String(page + 1) })}
                className={pageButton}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default Movies;