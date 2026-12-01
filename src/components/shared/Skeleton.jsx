export const PosterSkeleton = () => (
  <div className="animate-pulse motion-reduce:animate-none" aria-hidden="true">
    <div className="aspect-[2/3] rounded-md bg-line" />
    <div className="mt-2 h-3 w-3/4 rounded bg-line" />
    <div className="mt-1.5 h-3 w-1/3 rounded bg-line" />
  </div>
);

export const DetailsSkeleton = () => (
  <div
    className="mx-auto flex max-w-6xl animate-pulse flex-col gap-8 px-4 py-12 motion-reduce:animate-none md:flex-row"
    aria-hidden="true"
  >
    <div className="aspect-[2/3] w-52 self-center rounded-md bg-line md:w-64 md:self-start" />
    <div className="flex-1 space-y-4">
      <div className="h-10 w-3/4 rounded bg-line" />
      <div className="h-4 w-1/3 rounded bg-line" />
      <div className="h-4 w-full rounded bg-line" />
      <div className="h-4 w-full rounded bg-line" />
      <div className="h-4 w-2/3 rounded bg-line" />
    </div>
  </div>
);