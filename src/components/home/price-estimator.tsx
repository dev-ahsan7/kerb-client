'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import type { Category } from '@/lib/types';

// A small scale: pick a waste type, set the weight, see the price.
// Prices come from the same categories the admin manages.
export function PriceEstimator({ categories }: { categories: Category[] }) {
  const [selected, setSelected] = useState(categories[0]);
  const [weight, setWeight] = useState(12);

  return (
    <div className="rounded-3xl bg-card p-5 text-foreground shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:p-6">
      <div className="flex items-center justify-between text-sm">
        <h2 className="text-base tracking-normal">What would it cost?</h2>
        <span className="text-muted-foreground">{formatPrice(selected.pricePerKg)} per kg</span>
      </div>

      <fieldset className="mt-4">
        <legend className="sr-only">Waste type</legend>
        <div className="flex flex-wrap gap-1.5">
          {categories.slice(0, 6).map((category) => (
            <label
              key={category._id}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors duration-300 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 ${
                selected._id === category._id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'hover:border-primary'
              }`}
            >
              <input
                type="radio"
                name="estimate-category"
                checked={selected._id === category._id}
                onChange={() => setSelected(category)}
                className="sr-only"
              />
              {category.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex items-end justify-between gap-4">
        <p className="text-5xl tracking-[-0.05em] tabular-nums">
          {formatPrice(selected.pricePerKg * weight)}
        </p>
        <p className="pb-1 text-lg tabular-nums">{weight} kg</p>
      </div>

      <input
        type="range"
        min={1}
        max={100}
        value={weight}
        onChange={(e) => setWeight(Number(e.target.value))}
        aria-label="Weight in kilograms"
        className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-primary [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-md"
        style={{
          background: `linear-gradient(to right, var(--primary) ${weight}%, var(--secondary) ${weight}%)`,
        }}
      />

      <Link
        href={`/dashboard/request-pickup?category=${selected._id}`}
        className="mt-6 flex items-center justify-between border-t pt-4 text-sm font-medium transition-colors hover:text-primary"
      >
        Request this pickup
        <ArrowUpRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}
