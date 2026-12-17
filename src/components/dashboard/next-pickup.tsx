'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { Truck } from '@/components/home/street-art';
import { Button } from '@/components/ui/button';
import { formatDay, formatShortDate } from '@/lib/format';
import type { CollectionRequest } from '@/lib/types';

const stops = ['Requested', 'Approved', 'Scheduled', 'Collected'];

const notes: Record<string, string> = {
  REQUESTED: 'We are checking your request.',
  APPROVED: 'Approved. Your operator will confirm the time next.',
  SCHEDULED: 'Confirmed. Have your bags ready at the door.',
};

// The truck drives to the step the pickup has reached
export function NextPickup({ pickups }: { pickups: CollectionRequest[] }) {
  const [selected, setSelected] = useState(0);
  const pickup = pickups[selected];
  const stop = pickup ? ['REQUESTED', 'APPROVED', 'SCHEDULED'].indexOf(pickup.status) : 0;

  return (
    <section className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-forest p-5 text-white sm:p-8">
      <div className="flex min-h-9 flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg">{pickups.length > 1 ? 'Coming up' : 'Next pickup'}</h2>
        {pickups.length > 1 && (
          <div className="flex gap-1.5">
            {pickups.map((item, index) => (
              <button
                key={item._id}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className={`h-9 rounded-full px-3.5 text-sm transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-signal/60 ${
                  index === selected ? 'bg-signal text-forest' : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {formatShortDate(item.scheduledDate ?? item.preferredDate)}
              </button>
            ))}
          </div>
        )}
      </div>

      {pickup ? (
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6" aria-live="polite">
          <div>
            <p className="text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              {formatDay(pickup.scheduledDate ?? pickup.preferredDate)}
            </p>
            <p className="mt-4 text-lg">{pickup.scheduledSlot ?? pickup.timeSlot}</p>
            <p className="mt-1 text-white/75">
              {pickup.address}, {pickup.areaName}
            </p>
          </div>
          {pickup.operator && (
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-white/10 text-lg">
                {pickup.operator.name.charAt(0)}
              </span>
              <p className="text-[0.95rem] leading-tight">
                {pickup.operator.name}
                <span className="mt-1 block text-sm text-white/75">Your operator</span>
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-8">
          <p className="text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            Nothing booked yet
          </p>
          <p className="mt-4 max-w-sm text-white/75">
            Pick a day that suits you and we will come to your door.
          </p>
        </div>
      )}

      <div className="mt-auto pt-10">
        <MotionConfig reducedMotion="user">
          <motion.div
            initial={{ x: '-20%' }}
            animate={{ x: `${stop * 25}%` }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden
          >
            <svg viewBox="-2 174 132 73" className="h-9 sm:h-12">
              <Truck />
            </svg>
          </motion.div>
        </MotionConfig>
        <ol className="grid grid-cols-4 border-t-2 border-white/25 text-xs sm:text-sm">
          {stops.map((label, index) => {
            const reached = pickup && index <= stop;
            return (
              <li
                key={label}
                aria-current={pickup && index === stop ? 'step' : undefined}
                className={`relative pt-4 transition-colors duration-500 before:absolute before:-top-1.5 before:left-0 before:size-2.5 before:rounded-full before:transition-colors before:duration-500 ${
                  reached ? 'text-white before:bg-signal' : 'text-white/65 before:bg-[#4b6357]'
                }`}
              >
                {label}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[0.95rem]">
        {pickup ? (
          <>
            <p className="text-white/75">{notes[pickup.status]}</p>
            <Link
              href={`/dashboard/requests/${pickup._id}`}
              className="group flex items-center gap-2 rounded-sm font-medium text-signal outline-none focus-visible:ring-3 focus-visible:ring-signal/60"
            >
              View details
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </>
        ) : (
          <Button
            size="lg"
            variant="signal"
            render={<Link href="/dashboard/request-pickup" />}
            nativeButton={false}
          >
            Request Pickup
          </Button>
        )}
      </div>
    </section>
  );
}
