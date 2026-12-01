import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import MovieCard from "./MovieCard";
import { PosterSkeleton } from "./Skeleton";
import { ChevronIcon } from "./Icons";
import { API_URL, options } from "../../utils/api";

const MovieRow = ({ title, movies, loading, error, seeAll }) => {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrowClass =
    "flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition hover:bg-surface hover:text-fg";

  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>

        <div className="flex items-center gap-3">
          {seeAll && (
            <Link to={seeAll} className="text-sm font-medium text-muted hover:text-fg">
              See all
            </Link>
          )}
          <div className="hidden gap-1.5 sm:flex">
            <button onClick={() => scroll(-1)} aria-label={`Scroll ${title} left`} className={arrowClass}>
              <ChevronIcon direction="left" className="h-4 w-4" />
            </button>
            <button onClick={() => scroll(1)} aria-label={`Scroll ${title} right`} className={arrowClass}>
              <ChevronIcon direction="right" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {error ? (
        <p className="py-8 text-sm text-muted">Couldn’t load {title.toLowerCase()}: {error}</p>
      ) : (
        <div
          ref={rowRef}
          className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto scroll-smooth px-4 pb-2"
        >
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="w-36 shrink-0 sm:w-44">
                  <PosterSkeleton />
                </div>
              ))
            : movies.map((movie) => (
                <div key={movie.id} className="w-36 shrink-0 snap-start sm:w-44">
                  <MovieCard movie={movie} />
                </div>
              ))}
        </div>
      )}
    </section>
  );
};

export const CategoryRow = ({ title, category }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchMovies() {
      try {
        const res = await fetch(`${API_URL}/movie/${category}`, options);
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
        const data = await res.json();
        if (!ignore) setMovies(data.results);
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
  }, [category]);

  return (
    <MovieRow
      title={title}
      movies={movies}
      loading={loading}
      error={error}
      seeAll={`/movies?category=${category}`}
    />
  );
};

export default MovieRow;