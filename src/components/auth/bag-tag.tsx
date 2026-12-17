'use client';
import { motion } from 'motion/react';

type BagTagProps = {
  name: string;
  phone: string;
};

// A waste bag with a name tag that fills in while the customer types
export function BagTag({ name, phone }: BagTagProps) {
  return (
    <div aria-hidden className="grid h-full place-items-center bg-signal px-10">
      <div className="relative w-full max-w-110">
        <svg viewBox="0 0 440 480" className="block w-full">
          <ellipse cx="220" cy="462" rx="170" ry="12" fill="#b9d32f" />
          <path
            d="M170 106c-14-22-34-40-52-52 34 4 52-4 70-22 12 14 22 18 32 18s20-4 32-18c18 18 36 26 70 22-18 12-38 30-52 52z"
            fill="#fff"
          />
          <path
            d="M166 118c-62 34-112 120-112 206 0 84 46 138 166 138s166-54 166-138c0-86-50-172-112-206z"
            fill="#fff"
          />
          <path
            d="M118 214c-18 34-26 66-26 100M322 214c18 34 26 66 26 100M200 136c-6 18-10 34-12 50M240 136c6 18 10 34 12 50"
            fill="none"
            stroke="#e8eee2"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="160" y="98" width="120" height="26" rx="13" fill="#14532f" />
        </svg>

        <motion.div
          initial={{ rotate: -22 }}
          animate={{ rotate: -5 }}
          transition={{ type: 'spring', stiffness: 60, damping: 5, delay: 0.2 }}
          className="absolute top-[25%] left-1/2 w-[68%] origin-top -translate-x-1/2"
        >
          <span className="mx-auto block h-10 w-1 bg-primary" />
          <div className="rounded-3xl bg-forest px-6 pt-4 pb-6 text-white">
            <span className="mx-auto block size-4 rounded-full bg-signal" />
            <p className="mt-4 text-white/70">Pickup for</p>
            <p className="mt-1 line-clamp-2 text-3xl leading-[1.1] tracking-[-0.03em] break-words">
              {name || 'Your name'}
            </p>
            <p className="mt-5 truncate border-t border-white/20 pt-4 text-white/80">
              {phone || 'Your phone number'}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
