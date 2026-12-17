import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardNotFound() {
  return (
    <div className="rounded-[2rem] border border-dashed px-6 py-20 text-center">
      <h1 className="text-3xl sm:text-4xl">We could not find this</h1>
      <p className="mt-4 text-muted-foreground">
        The link may be wrong, or it belongs to another account.
      </p>
      <Button size="lg" className="mt-8" render={<Link href="/dashboard" />} nativeButton={false}>
        Go to my dashboard
      </Button>
    </div>
  );
}
