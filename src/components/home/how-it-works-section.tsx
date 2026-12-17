import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HowItWorksSteps } from '@/components/home/how-it-works-steps';
import { FadeIn } from '@/components/shared/fade-in';
import { Button } from '@/components/ui/button';

export function HowItWorksSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <FadeIn>
        <div className="overflow-hidden rounded-[2rem] bg-forest text-white">
          <div className="flex flex-col gap-7 px-6 pt-10 sm:px-10 sm:pt-12 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pt-16">
            <div>
              <h2 className="text-4xl leading-[1.05] sm:text-5xl">How it works</h2>
              <p className="mt-4 max-w-lg text-lg leading-8 text-white/75">
                Five stops from your door to the recycling center. You can follow every one of them
                in your dashboard.
              </p>
            </div>
            <Button
              size="lg"
              variant="signal"
              render={<Link href="/dashboard/request-pickup" />}
              nativeButton={false}
              className="self-start lg:self-auto"
            >
              Request a pickup
              <ArrowRight
                className="transition-transform duration-300 group-hover/button:translate-x-1"
                aria-hidden
              />
            </Button>
          </div>
          <HowItWorksSteps />
        </div>
      </FadeIn>
    </section>
  );
}
