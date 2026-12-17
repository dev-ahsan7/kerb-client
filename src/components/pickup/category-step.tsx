import Image from 'next/image';
import { Check } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import type { Category, PickupItem } from '@/lib/types';

type CategoryStepProps = {
  categories: Category[];
  items: PickupItem[];
  error?: string;
  onToggle: (id: string) => void;
};

export function CategoryStep({ categories, items, error, onToggle }: CategoryStepProps) {
  return (
    <>
      <div className="grid gap-2 sm:grid-cols-2">
        {categories.map((category) => {
          const isSelected = items.some((item) => item.categoryId === category._id);
          return (
            <label
              key={category._id}
              className={`flex cursor-pointer items-center gap-4 rounded-3xl border p-2.5 transition-colors duration-300 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 ${
                isSelected ? 'border-primary bg-secondary' : 'hover:border-primary/50'
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggle(category._id)}
                aria-invalid={Boolean(error)}
                className="sr-only"
              />
              <Image
                src={category.image}
                alt=""
                width={72}
                height={72}
                className="size-18 rounded-2xl object-cover"
              />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{category.name}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {formatPrice(category.pricePerKg)} per kg
                </span>
              </span>
              <span
                className={`mr-2 grid size-6 place-items-center rounded-full border-2 transition-colors duration-300 ${
                  isSelected ? 'border-primary bg-primary text-signal' : ''
                }`}
              >
                {isSelected && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      )}
    </>
  );
}
