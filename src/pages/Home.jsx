import { useEffect, useState } from "react";
import Hero from "../components/shared/Hero";
import MovieRow, { CategoryRow } from "../components/shared/MovieRow";
import ErrorMessage from "../components/shared/ErrorMessage";
import { API_URL, options } from "../utils/api";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchMovies() {
      try {
        const res = await fetch(`${API_URL}/movie/popular`, options);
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
  }, []);

  if (error) return <ErrorMessage message={error} />;

  return (
    <main>
      {loading ? (
        <div className="h-[72vh] min-h-[460px] animate-pulse bg-line motion-reduce:animate-none" />
      ) : (
        <Hero movie={movies[0]} />
      )}

      <MovieRow
        title="Popular"
        movies={movies.slice(1)}
        loading={loading}
        seeAll="/movies?category=popular"
      />
      <CategoryRow title="Top rated" category="top_rated" />
      <CategoryRow title="Now playing" category="now_playing" />
      <CategoryRow title="Upcoming" category="upcoming" />
    </main>
  );
};

export default Home;