'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { CategoryDetails } from '@/components/categories/category-details';
import { FadeIn } from '@/components/shared/fade-in';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/format';
import type { Category } from '@/lib/types';

export function CategoryList({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // The open category lives in the URL, so other pages can link to it
  const selected = categories.find((category) => category._id === searchParams.get('category'));

  const showDetails = (id: string) => {
    window.history.replaceState(null, '', `${pathname}?category=${id}`);
  };
  const closeDetails = () => window.history.replaceState(null, '', pathname);

  return (
    <>
      <ul className="space-y-4">
        {categories.map((category, index) => {
          const moreExamples = category.examples.length - 3;

          return (
            <li key={category._id}>
              <FadeIn>
                <article className="group grid rounded-[2rem] bg-card p-2.5 md:grid-cols-[17rem_1fr] lg:grid-cols-[23rem_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted md:aspect-auto md:min-h-64">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      preload={index === 0}
                      sizes="(min-width: 1024px) 368px, (min-width: 768px) 272px, 100vw"
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col gap-7 p-4 pt-6 md:p-6 lg:flex-row lg:gap-12 lg:p-8">
                    <div className="lg:flex-1">
                      <h2 className="text-3xl sm:text-4xl">{category.name}</h2>
                      <p className="mt-3 max-w-lg leading-7 text-muted-foreground">
                        {category.description}
                      </p>
                      {category.examples.length > 0 && (
                        <p className="mt-4 max-w-xl leading-7">
                          <span className="font-medium">We take:</span>{' '}
                          {category.examples.slice(0, 3).join(', ')}
                          {moreExamples > 0 && ` and\u00a0${moreExamples}\u00a0more`}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto flex flex-wrap items-end justify-between gap-5 lg:mt-0 lg:w-44 lg:flex-col lg:items-stretch">
                      <p>
                        <span className="text-4xl tracking-[-0.04em]">
                          {formatPrice(category.pricePerKg)}
                        </span>{' '}
                        <span className="text-muted-foreground">per kg</span>
                      </p>
                      <div className="flex flex-wrap gap-2 lg:flex-col">
                        <Button
                          render={
                            <Link href={`/dashboard/request-pickup?category=${category._id}`} />
                          }
                          nativeButton={false}
                        >
                          Request Pickup
                        </Button>
                        <Button
                          variant="outline"
                          aria-label={`${category.name} details`}
                          aria-haspopup="dialog"
                          onClick={() => showDetails(category._id)}
                        >
                          See details
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            </li>
          );
        })}
      </ul>

      <CategoryDetails
        categories={categories}
        selected={selected}
        onSelect={showDetails}
        onClose={closeDetails}
      />
    </>
  );
}
