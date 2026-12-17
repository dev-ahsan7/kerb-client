// Grey shapes in the place of the payments
export default function PaymentsLoading() {
  return (
    <div role="status" aria-label="Loading your payments" className="animate-pulse">
      <div className="mb-8 h-20 w-64 rounded-3xl bg-muted" />
      <div className="h-11 rounded-xl bg-muted" />
      <div className="mt-4 h-10 w-80 max-w-full rounded-full bg-muted" />
      <div className="mt-6 h-160 rounded-[2rem] bg-muted" />
    </div>
  );
}
