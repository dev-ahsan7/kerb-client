import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PriceEstimator } from '@/components/home/price-estimator';
import { Button } from '@/components/ui/button';
import { getCategories } from '@/lib/api';

async function HeroEstimator() {
  // Without the server there are no prices, so the card is hidden
  const categories = await getCategories().catch(() => []);
  if (categories.length === 0) return null;

  return (
    <div className="animate-in duration-1000 ease-out fade-in-0 slide-in-from-bottom-6">
      <PriceEstimator categories={categories} />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="px-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest text-white">
        <Image
          src="/images/hero.jpg"
          alt="Two collectors in safety vests loading a recycling truck"
          fill
          preload
          sizes="100vw"
          className="animate-in object-cover object-left duration-1500 ease-out fade-in-0 zoom-in-110"
        />
        {/* Darker on the left, where the text sits */}
        <div
          className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,38,25,0.94)_0%,rgba(11,38,25,0.78)_42%,rgba(11,38,25,0.25)_100%)]"
          aria-hidden
        />

        <div className="relative mx-auto grid min-h-[min(46rem,calc(100svh-5.5rem))] max-w-7xl items-end gap-10 px-5 pt-20 pb-8 sm:px-8 sm:pb-10 lg:grid-cols-[1fr_24rem] lg:pb-12">
          <div className="animate-in pb-2 duration-1000 ease-out fade-in-0 slide-in-from-bottom-6">
            <h1 className="max-w-3xl text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.98]">
              Your waste has somewhere better to go.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/80">
              Book a pickup from your door. We weigh it, sort it and recycle what we can, and you
              only pay for the real weight.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                size="lg"
                variant="signal"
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
                render={<Link href="/services" />}
                nativeButton={false}
                className="bg-white/15 text-white backdrop-blur hover:bg-white/25"
              >
                Explore Services
              </Button>
            </div>
          </div>

          <Suspense fallback={<div className="h-90 animate-pulse rounded-3xl bg-white/10" />}>
            <HeroEstimator />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
