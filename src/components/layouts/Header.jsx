import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import ThemeToggle from "../shared/ThemeToggle";
import { useFavoritesStore } from "../../store/favoritesStore";

const linkClass = ({ isActive }) =>
  `border-b-2 pb-1 text-sm font-medium transition-colors ${
    isActive
      ? "border-accent text-fg"
      : "border-transparent text-muted hover:text-fg"
  }`;

const Header = () => {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const favCount = useFavoritesStore((state) => state.favorites.length);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = term.trim();
    if (query) navigate(`/movies?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-accent" fill="currentColor" aria-hidden="true">
            <path d="M4 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 4 3.5Z" />
          </svg>
          Movie App
        </Link>

        <nav className="flex items-center gap-5">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/movies" className={linkClass}>
            Movies
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Favorites{favCount > 0 && ` (${favCount})`}
          </NavLink>
        </nav>

        <form
          onSubmit={handleSearch}
          role="search"
          className="order-last w-full sm:order-none sm:ml-auto sm:w-64"
        >
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search movies"
            aria-label="Search movies"
            className="w-full rounded-full border border-line bg-surface px-4 py-2 text-sm placeholder:text-muted focus:border-accent"
          />
        </form>

        <div className="ml-auto sm:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;