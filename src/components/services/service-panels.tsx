'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/format';
import type { Category } from '@/lib/types';

// Side by side panels on big screens, where one is always open.
// Smaller screens show every service as a normal card.
export function ServicePanels({ categories }: { categories: Category[] }) {
  const [openId, setOpenId] = useState(categories[0]._id);

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:flex lg:h-152 lg:gap-3">
      {categories.map((category) => {
        const isOpen = category._id === openId;

        return (
          <li
            key={category._id}
            onMouseEnter={() => setOpenId(category._id)}
            className={`relative flex flex-col overflow-hidden rounded-[2rem] bg-card p-2.5 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-w-20 lg:transition-[flex-grow,flex-basis] lg:duration-700 ${
              isOpen ? 'lg:grow-0 lg:basis-104 xl:basis-128' : 'lg:grow lg:basis-0'
            }`}
          >
            {/* The photo keeps its size, the panel only shows more of it */}
            <div className="relative h-60 shrink-0 overflow-hidden rounded-3xl bg-muted lg:h-auto lg:flex-1">
              <div className="absolute inset-0 lg:right-auto lg:left-1/2 lg:w-140 lg:-translate-x-1/2">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(category._id)}
              className="absolute inset-0 hidden rounded-[2rem] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset lg:block"
            >
              <span
                className={`absolute bottom-8 left-1/2 -translate-x-1/2 rotate-180 text-2xl font-medium tracking-[-0.03em] whitespace-nowrap transition-opacity [writing-mode:vertical-rl] ${
                  isOpen ? 'opacity-0 duration-200' : 'delay-200 duration-500'
                }`}
              >
                {category.name}
              </span>
            </button>

            <div
              className={`flex flex-1 flex-col p-4 pt-6 transition-[opacity,visibility] lg:relative lg:h-72 lg:w-99 lg:flex-none lg:p-5 lg:pt-7 xl:w-123 ${
                isOpen ? 'lg:delay-200 lg:duration-500' : 'lg:invisible lg:opacity-0 lg:duration-200'
              }`}
            >
              <h2 className="text-[1.7rem] leading-tight xl:text-3xl">{category.name} collection</h2>
              <p className="mt-3 leading-7 text-muted-foreground">{category.description}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                <p>
                  <span className="text-3xl tracking-[-0.04em]">
                    {formatPrice(category.pricePerKg)}
                  </span>{' '}
                  <span className="text-muted-foreground">per kg</span>
                </p>
                <Button
                  render={<Link href={`/dashboard/request-pickup?category=${category._id}`} />}
                  nativeButton={false}
                >
                  Request Pickup
                  <ArrowRight
                    className="transition-transform duration-300 group-hover/button:translate-x-1"
                    aria-hidden
                  />
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
