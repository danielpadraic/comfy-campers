export default function TrailersLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-52 bg-forest/80 sm:h-60" />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="h-36 rounded-3xl bg-white" />
        <div className="mt-6 h-4 w-28 rounded-full bg-cream-dark" />
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="h-[26rem] rounded-3xl bg-white" />
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        Loading trailers
      </p>
    </div>
  );
}
