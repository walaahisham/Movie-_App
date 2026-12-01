import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { DetailsSkeleton } from "../components/shared/Skeleton";
import ErrorMessage from "../components/shared/ErrorMessage";
import { HeartIcon, StarIcon } from "../components/shared/Icons";
import { useFavoritesStore } from "../store/favoritesStore";
import { API_URL, IMG_URL, options } from "../utils/api";

const formatRuntime = (minutes) => `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isFav = useFavoritesStore((state) =>
    state.favorites.some((m) => m.id === Number(id)),
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  useEffect(() => {
    let ignore = false;
    window.scrollTo({ top: 0 });

    async function fetchMovie() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `${API_URL}/movie/${id}?append_to_response=credits`,
          options,
        );
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
        const data = await res.json();
        if (!ignore) setMovie(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchMovie();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <DetailsSkeleton />;
  if (error) return <ErrorMessage message={error} />;

  const cast = movie.credits?.cast?.slice(0, 12) ?? [];

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        {movie.backdrop_path && (
          <img
            src={`${IMG_URL}/w1280${movie.backdrop_path}`}
            alt=""
            className="fade-in absolute inset-0 -z-10 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-bg/80" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-bg to-transparent" />

        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-12 pt-10 md:flex-row md:pt-16">
          {movie.poster_path && (
            <img
              src={`${IMG_URL}/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-52 shrink-0 self-center rounded-md shadow-2xl md:w-64 md:self-start"
            />
          )}

          <div className="flex-1">
            <Link to="/movies" className="text-sm text-muted hover:text-fg">
              Back to movies
            </Link>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="mt-2 italic text-muted">{movie.tagline}</p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-1 font-semibold text-fg">
                <StarIcon className="h-4 w-4 text-amber-500" />
                {movie.vote_average?.toFixed(1)}
              </span>
              {movie.release_date && <span>{movie.release_date.slice(0, 4)}</span>}
              {movie.runtime > 0 && <span>{formatRuntime(movie.runtime)}</span>}
            </div>

            {movie.genres?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {movie.genres.map((g) => (
                  <span
                    key={g.id}
                    className="rounded-full border border-line px-3 py-1 text-xs font-medium"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <h2 className="mt-8 text-xl font-bold">Overview</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-fg/80">
              {movie.overview || "No overview available for this movie."}
            </p>

            <button
              onClick={() => toggleFavorite(movie)}
              className={`mt-6 inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition ${
                isFav
                  ? "border border-line hover:bg-surface"
                  : "bg-accent text-white hover:brightness-110"
              }`}
            >
              <HeartIcon filled={isFav} className={`h-4 w-4 ${isFav ? "text-accent" : ""}`} />
              {isFav ? "Remove from favorites" : "Add to favorites"}
            </button>
          </div>
        </div>
      </section>

      {cast.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="mb-4 text-xl font-bold sm:text-2xl">Cast</h2>
          <ul className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {cast.map((person) => (
              <li key={person.id} className="w-28 shrink-0">
                {person.profile_path ? (
                  <img
                    src={`${IMG_URL}/w185${person.profile_path}`}
                    alt={person.name}
                    loading="lazy"
                    className="aspect-[2/3] w-full rounded-md object-cover"
                  />
                ) : (
                  <div className="flex aspect-[2/3] w-full items-center justify-center rounded-md bg-surface text-xs text-muted">
                    No photo
                  </div>
                )}
                <p className="mt-2 text-sm font-semibold leading-tight">{person.name}</p>
                <p className="text-xs text-muted">{person.character}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default MovieDetails;