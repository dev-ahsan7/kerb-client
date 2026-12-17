'use client';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Truck } from '@/components/home/street-art';
import { isWeight } from '@/lib/pickup';
import type { Category, PickupItem } from '@/lib/types';

const colors = ['#d8f24b', '#ffffff', '#a9c9b4', '#3f9a66', '#e9b95c', '#7fb8c9'];

// Each waste type keeps its own colour
export const getBagColor = (categories: Category[], id: string) =>
  colors[categories.findIndex((category) => category._id === id) % colors.length];

type KerbBagsProps = { categories: Category[]; items: PickupItem[]; truckIsHere: boolean };

// One bag for every waste type, a heavier one is bigger. The truck comes at the end.
export function KerbBags({ categories, items, truckIsHere }: KerbBagsProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative flex h-28 items-end justify-end overflow-hidden border-b-4 border-[#a9c9b4] pr-1 pl-24"
        aria-hidden
      >
        <motion.div
          initial={false}
          animate={{ x: truckIsHere ? 0 : '-140%' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0"
        >
          <svg viewBox="-2 174 132 73" className="h-12">
            <Truck />
          </svg>
        </motion.div>
        <AnimatePresence>
          {items.map((item) => {
            const weight = isWeight(item.weight) ? Math.min(Number(item.weight), 40) : 0;
            return (
              <motion.div
                key={item.categoryId}
                layout
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 24, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="-ml-4 min-w-0 shrink origin-bottom"
              >
                <svg
                  viewBox="102 6 116 127"
                  className="block w-auto transition-[height] duration-500"
                  style={{ height: `${2.75 + weight * 0.075}rem` }}
                >
                  <path
                    d="M112 130c-20-62 12-88 40-94l-11-24h38l-11 24c28 6 60 32 40 94z"
                    fill={getBagColor(categories, item.categoryId)}
                    stroke="#0b2619"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
