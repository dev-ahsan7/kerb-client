// Grey shapes in the place of the list
export default function RequestsLoading() {
  return (
    <div role="status" aria-label="Loading your requests" className="animate-pulse">
      <div className="mb-8 h-12 w-64 rounded-3xl bg-muted" />
      <div className="h-11 rounded-xl bg-muted" />
      <div className="mt-4 h-10 w-80 max-w-full rounded-full bg-muted" />
      <div className="mt-14 h-160 rounded-[2rem] bg-muted" />
    </div>
  );
}
