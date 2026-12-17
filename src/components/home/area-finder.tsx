'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import type { Area } from '@/lib/types';

export function AreaFinder({ areas }: { areas: Area[] }) {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState('');

  const text = search.trim().toLowerCase();
  const cities = [...new Set(areas.map((area) => area.city))];

  // People can also type a road or a city, so look in every field
  const matches = areas.filter((area) =>
    `${area.name} ${area.city} ${area.description}`.toLowerCase().includes(text),
  );
  const matchIds = matches.map((area) => area._id);

  // While searching, the first match is picked for them
  const selected =
    matches.find((area) => area._id === selectedId) ?? (text ? matches[0] : undefined);

  const hasNoMatch = matches.length === 0;
  const pickupLink = selected
    ? `/dashboard/request-pickup?area=${selected._id}`
    : '/dashboard/request-pickup';

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (!matchIds.includes(id)) setSearch('');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">Do we collect near you?</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Type your area, your road or your city.
          </p>
        </div>
        <div className="relative w-full lg:w-96">
          <Search
            className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="search"
            aria-label="Search service areas"
            placeholder="Try Satmasjid Road"
            autoComplete="off"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-14 w-full rounded-full border border-input bg-background pr-5 pl-13 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-search-cancel-button]:grayscale"
          />
        </div>
      </div>

      {/* The answer sits next to the search box, so phone users see it above the keyboard */}
      <div className="mt-8 flex flex-col gap-5 rounded-3xl bg-muted p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div aria-live="polite" className="min-h-22 min-w-0 lg:min-h-15">
          <p className="text-lg font-medium break-words sm:text-xl">
            {selected && `Yes, we cover ${selected.name}`}
            {hasNoMatch && `Not in “${search.trim()}” yet`}
            {!selected && !hasNoMatch && `${areas.length} areas in ${cities.length} cities`}
          </p>
          <p className="mt-1 leading-7 text-muted-foreground">
            {selected && selected.description}
            {hasNoMatch && 'Check the spelling, or try a bigger area near you.'}
            {!selected && !hasNoMatch && 'Choose yours to see which roads we cover.'}
          </p>
        </div>
        <Button
          size="lg"
          render={<Link href={pickupLink} />}
          nativeButton={false}
          className={`self-start sm:self-auto ${hasNoMatch ? 'invisible' : ''}`}
        >
          Request a pickup
          <ArrowRight
            className="transition-transform duration-300 group-hover/button:translate-x-1"
            aria-hidden
          />
        </Button>
      </div>

      <div className="mt-4 -mb-6 lg:mt-6 lg:-mb-7">
        {cities.map((city) => (
          <div
            key={city}
            className="grid gap-3 border-b py-6 last:border-b-0 lg:grid-cols-[12rem_1fr] lg:gap-8 lg:py-7"
          >
            <h3 className="text-base tracking-normal text-muted-foreground lg:pt-4">{city}</h3>
            <ul className="-mx-3 flex flex-wrap gap-y-1 sm:-mx-4">
              {areas
                .filter((area) => area.city === city)
                .map((area) => {
                  const isSelected = area._id === selected?._id;

                  return (
                    <li key={area._id}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelect(area._id)}
                        className={`relative isolate rounded-full px-3 py-1.5 text-[1.75rem] leading-tight tracking-[-0.04em] transition-colors duration-500 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-4 sm:text-5xl lg:text-[3.5rem] ${
                          matchIds.includes(area._id)
                            ? 'text-foreground hover:text-primary'
                            : 'text-muted-foreground/35 hover:text-muted-foreground'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="selected-area"
                            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-full bg-signal"
                          />
                        )}
                        {area.name}
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
    </MotionConfig>
  );
}
