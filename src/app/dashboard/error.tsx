'use client';
import { Button } from '@/components/ui/button';

export default function DashboardError({ retry }: { retry: () => void }) {
  return (
    <div className="rounded-[2rem] border border-dashed px-6 py-20 text-center">
      <h1 className="text-3xl sm:text-4xl">We could not load this page</h1>
      <p className="mt-4 text-muted-foreground">
        Our server did not answer. Please try again in a moment.
      </p>
      <Button size="lg" className="mt-8" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
