import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDay, formatDayName, formatSlot, formatWeight, isSameDay } from '@/lib/format';
import { getPickupDate, getWeight } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

const lineStyle = 'absolute left-[0.3125rem] w-0.5 bg-white/25';

const getAddress = (pickup: CollectionRequest) =>
  `${pickup.address}, ${pickup.areaName}, ${pickup.city}`;

// The stops on the operator's route, the first one with everything they need on the way
export function NextPickups({ pickups }: { pickups: CollectionRequest[] }) {
  const [next, ...later] = pickups;

  if (!next) {
    return (
      <section className="flex min-h-72 flex-col rounded-[2rem] bg-forest p-5 text-white sm:p-8">
        <h2 className="text-lg">Next pickup</h2>
        <p className="mt-auto pt-10 text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
          No pickups waiting
        </p>
        <p className="mt-4 max-w-sm text-white/75">
          You will see the next one here when the admin gives you a request.
        </p>
      </section>
    );
  }

  const isSoon = isSameDay(getPickupDate(next), 0) || isSameDay(getPickupDate(next), 1);

  return (
    <section className="rounded-[2rem] bg-forest p-5 text-white sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg">{later.length > 0 ? 'Next pickups' : 'Next pickup'}</h2>
        <Link
          href="/operator/requests"
          className="rounded-sm text-[0.95rem] font-medium text-signal underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-signal/60"
        >
          See all
        </Link>
      </div>

      {/* The line on the left connects the stops */}
      <ol className="mt-7">
        <li className={`relative pl-7 ${later.length > 0 ? 'pb-9' : ''}`}>
          <span
            className="absolute top-3.5 left-0 z-1 size-3 rounded-full bg-signal sm:top-5"
            aria-hidden
          />
          {later.length > 0 && <span className={`${lineStyle} top-4 -bottom-2 sm:top-6`} aria-hidden />}
          <p className="text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            {isSoon ? formatDayName(getPickupDate(next)) : formatDay(getPickupDate(next))}
          </p>
          <p className="mt-4 text-lg">
            {formatSlot(next.scheduledSlot ?? next.timeSlot)}
            <span className="text-white/75">
              {next.status === 'SCHEDULED' ? ', confirmed' : ', not confirmed yet'}
            </span>
          </p>
          <p className="mt-5 text-lg font-medium break-words">{next.customer.name}</p>
          <p className="mt-1 break-words text-white/75">{getAddress(next)}</p>
          <p className="mt-1 text-white/75">
            {next.items.map((item) => item.name).join(', ')}, about {formatWeight(getWeight(next))}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {next.customer.phone && (
              <Button
                size="lg"
                variant="signal"
                render={
                  <a
                    href={`tel:${next.customer.phone.replaceAll(' ', '')}`}
                    aria-label={`Call ${next.customer.name}`}
                  />
                }
                nativeButton={false}
              >
                <Phone aria-hidden />
                Call
              </Button>
            )}
            <Button
              size="lg"
              className="bg-white/10 text-white hover:bg-white/20"
              render={
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getAddress(next))}`}
                  target="_blank"
                  rel="noreferrer"
                />
              }
              nativeButton={false}
            >
              <MapPin aria-hidden />
              Open map
            </Button>
          </div>
        </li>

        {later.map((pickup, index) => (
          <li key={pickup._id} className="relative pb-6 pl-7 last:pb-0">
            <span
              className="absolute top-1.5 left-0 z-1 size-3 rounded-full border-2 border-white/60 bg-forest"
              aria-hidden
            />
            {index < later.length - 1 && (
              <span className={`${lineStyle} top-3 -bottom-2`} aria-hidden />
            )}
            <div className="grid gap-x-6 gap-y-1 text-[0.95rem] sm:grid-cols-[6.5rem_1fr_auto]">
              <p className="font-medium">{formatDayName(getPickupDate(pickup))}</p>
              <p className="min-w-0 break-words">
                {pickup.customer.name}
                <span className="text-white/75">, {pickup.areaName}</span>
              </p>
              <p className="text-white/75">{formatSlot(pickup.scheduledSlot ?? pickup.timeSlot)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
