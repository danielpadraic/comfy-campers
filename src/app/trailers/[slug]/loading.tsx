export default function TrailerDetailLoading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-4 py-10 sm:px-6">
      <div className="h-4 w-40 rounded-full bg-cream-dark" />
      <div className="mt-4 aspect-[16/10] rounded-[1.75rem] bg-forest/15" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
        <div>
          <div className="h-12 w-3/4 rounded-2xl bg-cream-dark" />
          <div className="mt-4 h-24 rounded-2xl bg-white" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="h-20 rounded-2xl bg-white" />
            <div className="h-20 rounded-2xl bg-white" />
            <div className="h-20 rounded-2xl bg-white" />
            <div className="h-20 rounded-2xl bg-white" />
          </div>
        </div>
        <div className="h-[32rem] rounded-3xl bg-white" />
      </div>
      <p className="sr-only" role="status">
        Loading trailer
      </p>
    </div>
  );
}
