import { Link } from "react-router";

const NotFound = () => {
  return (
    <main className="flex flex-col items-center justify-center px-4 py-28 text-center">
      <h1 className="text-7xl font-extrabold text-accent">404</h1>
      <p className="mt-3 text-lg font-semibold">This page doesn’t exist</p>
      <p className="mt-1 text-sm text-muted">
        The link may be broken, or the page may have been moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
      >
        Back to home
      </Link>
    </main>
  );
};

export default NotFound;