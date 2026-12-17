'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatPrice } from '@/lib/format';
import type { Category } from '@/lib/types';

const weights = [5, 10, 25];

type CategoryDetailsProps = {
  categories: Category[];
  selected?: Category;
  onSelect: (id: string) => void;
  onClose: () => void;
};

export function CategoryDetails({
  categories,
  selected,
  onSelect,
  onClose,
}: CategoryDetailsProps) {
  const activeTab = useRef<HTMLButtonElement>(null);

  // On phones the tabs scroll sideways, so bring the active one into view
  const showTab = (tab: HTMLButtonElement | null) => {
    activeTab.current = tab;
    tab?.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  const focusTab = () => {
    activeTab.current?.scrollIntoView({
      behavior: 'instant',
      block: 'nearest',
      inline: 'center',
    });
    return activeTab.current;
  };

  // Keeps the last category on screen while the popup fades out
  const [shown, setShown] = useState(selected);
  if (selected && selected !== shown) {
    setShown(selected);
  }

  return (
    <Dialog open={selected !== undefined} onOpenChange={(open) => !open && onClose()}>
      {shown && (
        <DialogContent
          initialFocus={focusTab}
          className="grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-2.5 overflow-hidden rounded-[2rem] p-2.5 text-base sm:max-w-xl lg:w-[calc(100%-4rem)] lg:max-w-5xl"
        >
          {/* Switch category without closing the popup */}
          <div className="mr-12 flex scrollbar-none gap-1 overflow-x-auto scroll-smooth p-1 motion-reduce:scroll-auto">
            {categories.map((category) => (
              <button
                key={category._id}
                type="button"
                ref={category._id === shown._id ? showTab : undefined}
                aria-pressed={category._id === shown._id}
                onClick={() => onSelect(category._id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
                  category._id === shown._id
                    ? 'bg-primary text-white'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div
            key={shown._id}
            className="scrollbar-none animate-in overflow-y-auto rounded-3xl duration-500 fade-in-0"
          >
            <div className="grid lg:min-h-139 lg:grid-cols-2">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-muted lg:aspect-auto">
                <Image
                  src={shown.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 500px, 576px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col p-3.5 pt-6 sm:p-5 lg:p-8 lg:pb-5">
                <DialogTitle className="text-3xl sm:text-4xl">{shown.name}</DialogTitle>
                <DialogDescription className="mt-3 text-base leading-7">
                  {shown.description}
                </DialogDescription>

                {shown.examples.length > 0 && (
                  <>
                    <h3 className="mt-6 text-lg">What we take</h3>
                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                      {shown.examples.map((example) => (
                        <li key={example} className="flex gap-2 leading-6">
                          <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <h3 className="mt-6 text-lg">What it costs</h3>
                <dl className="mt-3 grid grid-cols-3 gap-2">
                  {weights.map((weight) => (
                    <div key={weight} className="rounded-2xl bg-muted px-4 py-3">
                      <dt className="text-sm text-muted-foreground">{weight} kg</dt>
                      <dd className="text-lg font-medium">
                        {formatPrice(weight * shown.pricePerKg)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                  <p>
                    <span className="text-3xl tracking-[-0.04em]">
                      {formatPrice(shown.pricePerKg)}
                    </span>{' '}
                    <span className="text-muted-foreground">per kg</span>
                  </p>
                  <Button
                    size="lg"
                    className="grow sm:grow-0"
                    render={<Link href={`/dashboard/request-pickup?category=${shown._id}`} />}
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
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
