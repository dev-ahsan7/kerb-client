// Grey shapes in the place of the details
export default function RequestLoading() {
  return (
    <div role="status" aria-label="Loading your request" className="animate-pulse">
      <div className="mb-6 h-16 w-64 rounded-3xl bg-muted" />
      <div className="grid gap-4 xl:grid-cols-[1fr_22rem]">
        <div className="h-72 rounded-[2rem] bg-muted" />
        <div className="h-140 rounded-[2rem] bg-muted" />
      </div>
    </div>
  );
}
