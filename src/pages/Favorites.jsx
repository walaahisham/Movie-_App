import { Link } from "react-router";
import MovieCard from "../components/shared/MovieCard";
import { useFavoritesStore } from "../store/favoritesStore";

const Favorites = () => {
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold sm:text-4xl">Favorites</h1>

      {favorites.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-lg font-semibold">Nothing saved yet</p>
          <p className="mt-1 text-sm text-muted">
            Tap the heart on any movie to keep it here.
          </p>
          <Link
            to="/movies"
            className="mt-6 inline-flex rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Browse movies
          </Link>
        </div>
      ) : (
        <section className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </section>
      )}
    </main>
  );
};

export default Favorites;