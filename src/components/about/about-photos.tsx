import { Suspense } from 'react';
import Image from 'next/image';
import { getAreas, getCategories } from '@/lib/api';

async function Numbers() {
  const [areas, categories] = await Promise.all([getAreas(), getCategories()]).catch(() => [[], []]);

  // Without the server the photos fill the row
  if (areas.length === 0 || categories.length === 0) return null;

  const cities = new Set(areas.map((area) => area.city));
  const numbers = [
    { value: areas.length, label: 'service areas' },
    { value: cities.size, label: cities.size === 1 ? 'city' : 'cities' },
    { value: categories.length, label: 'types of waste' },
  ];

  return (
    <dl className="grid flex-1 grid-cols-3 gap-3 rounded-[2rem] bg-signal p-6 text-forest sm:flex sm:flex-col sm:justify-between sm:gap-5 sm:p-8 lg:flex-none lg:basis-64">
      {numbers.map((number) => (
        <div key={number.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm text-forest/80 sm:text-base">{number.label}</dt>
          <dd className="text-6xl leading-none tracking-[-0.05em] lg:text-7xl">{number.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function AboutPhotos() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <div className="flex animate-in flex-col gap-4 duration-1000 fill-mode-both fade-in-0 slide-in-from-bottom-7 sm:flex-row sm:flex-wrap lg:h-120 lg:flex-nowrap">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted sm:aspect-[16/9] sm:basis-full lg:aspect-auto lg:flex-[1.7]">
          <Image
            src="/images/bales.jpg"
            alt="Sorted cardboard pressed into bales in front of green trees"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted sm:aspect-auto sm:h-96 sm:flex-1 lg:h-auto">
          <Image
            src="/images/sorting.jpg"
            alt="A worker in a yellow vest at the sorting line of a recycling center"
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <Suspense
          fallback={
            <div className="h-32 animate-pulse rounded-[2rem] bg-signal/50 sm:h-auto sm:flex-1 lg:flex-none lg:basis-64" />
          }
        >
          <Numbers />
        </Suspense>
      </div>
    </section>
  );
}
