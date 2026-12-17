'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import {
  OperatorCard,
  RecyclingCard,
  TimeCard,
  WeightCard,
} from '@/components/home/why-choose-cards';

// The four cards follow the same 10 kg pickup from booking to recycling
const reasons = [
  {
    title: 'Pick your own time',
    text: 'Choose a day and a three-hour slot that suits you. Plans changed? Cancel for free until we collect.',
    image: '/images/recycling-bin.jpg',
    card: <TimeCard />,
  },
  {
    title: 'Know who is coming',
    text: 'One operator handles your pickup from the door to the recycling center, and you see their name before they arrive.',
    image: '/images/collector.jpg',
    card: <OperatorCard />,
  },
  {
    title: 'Pay for the real weight',
    text: 'Your estimate is only a guide. The fee comes from what the scale says, at the price you saw when you booked.',
    image: '/images/sorting.jpg',
    card: <WeightCard />,
  },
  {
    title: 'See what was recycled',
    text: 'After every pickup you get a report with the kilos we recycled, and the kilos we could not.',
    image: '/images/bales.jpg',
    card: <RecyclingCard />,
  },
];

export function WhyChooseList() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
      {/* The pictures only repeat the text, so screen readers skip them */}
      <div
        aria-hidden
        className="relative h-100 overflow-hidden rounded-[2rem] bg-muted sm:h-120 lg:order-2 lg:h-150"
      >
        {reasons.map((reason, index) => (
          <Image
            key={reason.title}
            src={reason.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`object-cover transition-[opacity,scale] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              index === active ? 'scale-100 opacity-100' : 'scale-108 opacity-0'
            }`}
          />
        ))}
        <div
          key={active}
          className="absolute inset-x-4 bottom-4 animate-in rounded-3xl bg-card p-5 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] fade-in-0 slide-in-from-bottom-10 sm:right-auto sm:bottom-6 sm:left-6 sm:w-92 sm:p-6"
        >
          {reasons[active].card}
        </div>
      </div>

      <ul className="flex flex-col border-b lg:justify-between">
        {reasons.map((reason, index) => {
          const isOpen = index === active;

          return (
            <li key={reason.title} className="border-t">
              <h3>
                <button
                  type="button"
                  id={`reason-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`reason-text-${index}`}
                  onClick={() => setActive(index)}
                  className={`flex w-full items-center justify-between gap-4 rounded-lg py-6 text-left text-2xl transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-[1.75rem] ${
                    isOpen ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {reason.title}
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                      isOpen ? 'bg-signal text-forest' : 'bg-secondary'
                    }`}
                  >
                    <ArrowRight className="size-4.5" aria-hidden />
                  </span>
                </button>
              </h3>
              <div
                id={`reason-text-${index}`}
                role="region"
                aria-labelledby={`reason-${index}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <p className="overflow-hidden text-lg leading-8 text-muted-foreground">
                  <span className="block max-w-md pb-7">{reason.text}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
