const ErrorMessage = ({ message }) => {
  return (
    <div className="mx-auto my-16 max-w-md rounded-lg border border-line bg-surface p-6 text-center">
      <h2 className="font-display text-xl font-bold">Couldn't load movies</h2>
      <p className="mt-2 text-sm text-muted">
        {message}. Check your connection and API key, then try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-4 rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-fg hover:brightness-110"
      >
        Reload page
      </button>
    </div>
  );
};

export default ErrorMessage;