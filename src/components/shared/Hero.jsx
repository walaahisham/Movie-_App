import { Link } from "react-router";
import { IMG_URL } from "../../utils/api";
import { useFavoritesStore } from "../../store/favoritesStore";
import { HeartIcon, StarIcon } from "./Icons";

const Hero = ({ movie }) => {
  const isFav = useFavoritesStore((state) =>
    state.favorites.some((m) => m.id === movie.id),
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <section className="relative isolate overflow-hidden">
      {movie.backdrop_path && (
        <img
          src={`${IMG_URL}/w1280${movie.backdrop_path}`}
          alt=""
          className="fade-in absolute inset-0 -z-10 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/60 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/40 to-transparent" />

      <div className="mx-auto flex h-[72vh] min-h-[460px] max-w-7xl items-end px-4 pb-14 pt-24">
        <div className="max-w-xl">
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            {movie.title}
          </h1>

          <div className="mt-3 flex items-center gap-4 text-sm text-muted">
            <span className="flex items-center gap-1 font-semibold text-fg">
              <StarIcon className="h-4 w-4 text-amber-500" />
              {movie.vote_average?.toFixed(1)}
            </span>
            <span>{movie.release_date?.slice(0, 4)}</span>
          </div>

          <p className="mt-4 line-clamp-3 leading-relaxed text-fg/80">
            {movie.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/movies/${movie.id}`}
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              View details
            </Link>
            <button
              onClick={() => toggleFavorite(movie)}
              className="inline-flex items-center gap-2 rounded-md border border-line bg-bg/60 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-surface"
            >
              <HeartIcon filled={isFav} className={`h-4 w-4 ${isFav ? "text-accent" : ""}`} />
              {isFav ? "Remove from favorites" : "Add to favorites"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;