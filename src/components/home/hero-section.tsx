import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HeroPhoto } from '@/components/home/hero-photo';
import { PriceEstimator } from '@/components/home/price-estimator';
import { Button } from '@/components/ui/button';
import { getCategories } from '@/lib/api';

async function HeroEstimator() {
  // Without the server there are no prices, so the photo takes the full width
  const categories = await getCategories().catch(() => []);
  if (categories.length === 0) return null;

  return <PriceEstimator categories={categories} />;
}

export function HeroSection() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:pt-7">
        <h1 className="text-[clamp(2.9rem,7.6vw,6.5rem)] leading-[0.96] tracking-[-0.045em]">
          {/* Each line slides up from behind its own edge */}
          <span className="block overflow-hidden pb-[0.14em]">
            <span className="block animate-in duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] slide-in-from-bottom-full">
              Your waste has
            </span>
          </span>{' '}
          <span className="-mt-[0.14em] block overflow-hidden pb-[0.14em]">
            <span className="block animate-in delay-100 duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] fill-mode-both slide-in-from-bottom-full">
              somewhere better to go.
            </span>
          </span>
        </h1>

        <div className="mt-4 flex animate-in flex-col gap-7 delay-200 duration-1000 fill-mode-both fade-in-0 lg:mt-3 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-lg text-lg leading-8 text-muted-foreground">
            Book a pickup from your door. We weigh it, sort it and recycle what we can, and you only
            pay for the real weight.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="lg"
              render={<Link href="/dashboard/request-pickup" />}
              nativeButton={false}
            >
              Request Waste Pickup
              <ArrowRight
                className="transition-transform duration-300 group-hover/button:translate-x-1"
                aria-hidden
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              Explore Services
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-9 flex flex-col gap-3 px-3 lg:h-[clamp(27rem,calc(100svh-27.5rem),36rem)] lg:flex-row">
        <HeroPhoto />
        <Suspense
          fallback={<div className="h-100 animate-pulse rounded-[2rem] bg-signal/50 lg:h-auto lg:w-104" />}
        >
          <HeroEstimator />
        </Suspense>
      </div>
    </section>
  );
}
