import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/shared/fade-in';
import { Button } from '@/components/ui/button';

export function CtaSection({ title, text }: { title: string; text: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <FadeIn>
        <div className="flex flex-col items-start gap-8 rounded-[2rem] bg-signal p-6 text-forest sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-12">
          <div>
            <h2 className="max-w-2xl text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-forest/80">{text}</p>
          </div>
          <Button
            size="lg"
            render={<Link href="/dashboard/request-pickup" />}
            nativeButton={false}
          >
            Request Pickup
            <ArrowRight
              className="transition-transform duration-300 group-hover/button:translate-x-1"
              aria-hidden
            />
          </Button>
        </div>
      </FadeIn>
    </section>
  );
}
