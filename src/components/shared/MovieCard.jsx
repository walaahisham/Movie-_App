import { Link } from "react-router";
import { IMG_URL } from "../../utils/api";
import { useFavoritesStore } from "../../store/favoritesStore";
import { HeartIcon, StarIcon } from "./Icons";

const MovieCard = ({ movie }) => {
  const isFav = useFavoritesStore((state) =>
    state.favorites.some((m) => m.id === movie.id),
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <article className="group relative">
      <Link to={`/movies/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-surface">
          {movie.poster_path ? (
            <img
              src={`${IMG_URL}/w500${movie.poster_path}`}
              alt={movie.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-3 text-center text-sm text-muted">
              {movie.title}
            </div>
          )}

          {movie.vote_average > 0 && (
            <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-xs font-semibold text-white">
              <StarIcon className="h-3 w-3 text-amber-400" />
              {movie.vote_average.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="mt-2 truncate font-sans text-sm font-semibold tracking-normal">
          {movie.title}
        </h3>
        <p className="text-xs text-muted">
          {movie.release_date?.slice(0, 4) || "Unknown year"}
        </p>
      </Link>

      <button
        onClick={() => toggleFavorite(movie)}
        aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        aria-pressed={isFav}
        className={`absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80 ${
          isFav
            ? "opacity-100"
            : "md:opacity-0 md:focus-visible:opacity-100 md:group-hover:opacity-100"
        }`}
      >
        <HeartIcon filled={isFav} className={`h-[18px] w-[18px] ${isFav ? "text-accent" : ""}`} />
      </button>
    </article>
  );
};

export default MovieCard;