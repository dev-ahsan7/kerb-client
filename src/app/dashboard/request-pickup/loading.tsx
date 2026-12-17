// Grey shapes in the place of the form
export default function RequestPickupLoading() {
  return (
    <div role="status" aria-label="Loading the form" className="animate-pulse">
      <div className="mb-8 h-12 w-72 rounded-3xl bg-muted" />
      <div className="grid gap-4 xl:grid-cols-[1fr_20rem]">
        <div className="h-160 rounded-[2rem] bg-muted" />
        <div className="h-96 rounded-[2rem] bg-muted" />
      </div>
    </div>
  );
}
