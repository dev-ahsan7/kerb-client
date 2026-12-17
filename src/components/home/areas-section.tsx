import { Suspense } from 'react';
import { AreaFinder } from '@/components/home/area-finder';
import { FadeIn } from '@/components/shared/fade-in';
import { getAreas } from '@/lib/api';

async function Areas() {
  const areas = await getAreas().catch(() => []);

  if (areas.length === 0) {
    return (
      <div>
        <h2 className="text-4xl leading-[1.05] sm:text-5xl">Do we collect near you?</h2>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Our service areas are not available right now. Please check again soon.
        </p>
      </div>
    );
  }

  return <AreaFinder areas={areas} />;
}

export function AreasSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <FadeIn>
        <div className="rounded-[2rem] bg-card p-6 sm:p-10 lg:p-12">
          <Suspense fallback={<div className="h-200 animate-pulse rounded-3xl bg-muted" />}>
            <Areas />
          </Suspense>
        </div>
      </FadeIn>
    </section>
  );
}
