// Grey shapes in the place of the profile
export default function ProfileLoading() {
  return (
    <div role="status" aria-label="Loading your profile" className="animate-pulse">
      <div className="mb-8 h-12 w-48 rounded-3xl bg-muted" />
      <div className="grid gap-4 lg:grid-cols-[20rem_1fr] xl:grid-cols-[26rem_1fr]">
        <div className="h-144 rounded-[2rem] bg-muted" />
        <div className="space-y-4">
          <div className="h-100 rounded-[2rem] bg-muted" />
          <div className="h-72 rounded-[2rem] bg-muted" />
        </div>
      </div>
    </div>
  );
}
