import Image from 'next/image';
import { ArrowRight, ImageIcon } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import type { Category } from '@/lib/types';

type CategoryCardProps = {
  category: Pick<Category, 'name' | 'description' | 'image' | 'pricePerKg'>;
};

// The inside of a category card, on the home page and in the admin preview
export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <>
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-muted">
        {category.image ? (
          <Image
            src={category.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        ) : (
          <ImageIcon className="size-8 text-muted-foreground" strokeWidth={1.4} aria-hidden />
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="min-w-0 text-2xl break-words">{category.name}</h3>
          <p className="shrink-0 text-sm text-muted-foreground">
            {formatPrice(category.pricePerKg)} per kg
          </p>
        </div>
        <p className="mt-2 line-clamp-4 sm:line-clamp-3 leading-7 text-muted-foreground">
          {category.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-primary">
          Learn More
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </div>
    </>
  );
}
