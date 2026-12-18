'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { formatPrice } from '@/lib/format';
import { getTotal, minFee } from '@/lib/pickup';
import type { Category } from '@/lib/types';

// Pick a waste type, set the weight, see the price.
// Prices come from the same categories the admin manages.
export function PriceEstimator({ categories }: { categories: Category[] }) {
  const [selected, setSelected] = useState(categories[0]);
  const [weight, setWeight] = useState(12);
  const total = getTotal(selected.pricePerKg * weight);

  // The number counts up or down to the new price
  const reduceMotion = useReducedMotion();
  const price = useSpring(total, { stiffness: 220, damping: 32 });
  const priceText = useTransform(price, (value) => formatPrice(Math.round(value)));

  useEffect(() => {
    if (reduceMotion) price.jump(total);
    else price.set(total);
  }, [price, total, reduceMotion]);

  // The dark part of the slider ends in the middle of the handle
  const fill = `calc(${(weight - 1) / 99} * (100% - 24px) + 12px)`;

  return (
    <div className="flex flex-col rounded-[2rem] bg-signal p-6 text-forest sm:p-7 lg:w-100">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl">What would it cost?</h2>
        <span className="text-sm">{formatPrice(selected.pricePerKg)} per kg</span>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">Waste type</legend>
        <div className="flex flex-wrap gap-1.5">
          {categories.slice(0, 6).map((category) => (
            <label
              key={category._id}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-300 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-forest/40 ${
                selected._id === category._id
                  ? 'border-forest bg-forest text-signal'
                  : 'border-forest/25 hover:border-forest'
              }`}
            >
              <input
                type="radio"
                name="estimate-category"
                value={category.name}
                checked={selected._id === category._id}
                onChange={() => setSelected(category)}
                className="sr-only"
              />
              {category.name}
            </label>
          ))}
        </div>
      </fieldset>

      {selected.examples.length > 0 && (
        <p className="mt-4 min-h-10 text-sm text-forest/75 first-letter:uppercase sm:min-h-0">
          {selected.examples.slice(0, 3).join(', ').toLowerCase()}
        </p>
      )}

      <div className="mt-auto flex items-end justify-between gap-4 pt-8">
        <motion.p className="text-7xl leading-none tracking-[-0.06em] tabular-nums">
          {priceText}
        </motion.p>
        <p className="text-right text-xl tabular-nums">
          {total === minFee && <span className="block text-sm">Minimum fee</span>}
          {weight} kg
        </p>
      </div>

      <input
        type="range"
        min={1}
        max={100}
        value={weight}
        onChange={(e) => setWeight(Number(e.target.value))}
        aria-label="Weight"
        aria-valuetext={`${weight} kg, ${formatPrice(total)}`}
        className="mt-5 h-12 w-full shrink-0 cursor-grab appearance-none rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-forest/40 active:cursor-grabbing [&::-moz-range-thumb]:h-12 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-2xl [&::-moz-range-thumb]:border-x-10 [&::-moz-range-thumb]:border-y-14 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-forest [&::-moz-range-thumb]:bg-signal [&::-webkit-slider-thumb]:h-12 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-2xl [&::-webkit-slider-thumb]:border-x-10 [&::-webkit-slider-thumb]:border-y-14 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-forest [&::-webkit-slider-thumb]:bg-signal"
        style={{
          background: `linear-gradient(to right, var(--forest) ${fill}, rgba(11, 38, 25, 0.14) ${fill})`,
        }}
      />

      <Link
        href={`/dashboard/request-pickup?category=${selected._id}`}
        className="group mt-3 flex h-12 shrink-0 items-center justify-between rounded-2xl border border-forest/25 px-5 text-[0.95rem] font-medium transition-colors duration-300 outline-none hover:border-forest hover:bg-forest hover:text-signal focus-visible:ring-3 focus-visible:ring-forest/40"
      >
        Request this pickup
        <ArrowRight
          className="size-5 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      </Link>
    </div>
  );
}
