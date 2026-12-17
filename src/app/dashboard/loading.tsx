// Grey shapes in the place of the overview
export default function DashboardLoading() {
  return (
    <div role="status" aria-label="Loading your dashboard" className="animate-pulse space-y-4">
      <div className="mb-8 h-20 w-64 rounded-3xl bg-muted" />
      <div className="grid gap-4 xl:grid-cols-[1fr_20rem]">
        <div className="h-112 rounded-[2rem] bg-muted" />
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-1">
          <div className="min-h-36 rounded-3xl bg-muted" />
          <div className="min-h-36 rounded-3xl bg-muted" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((card) => (
          <div key={card} className="h-36 rounded-3xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
