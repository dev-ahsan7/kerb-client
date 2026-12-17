'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

const story =
  'A clean bottle, a dry box and an old phone all have value. Throw them in one bag with food waste, and most of it is gone before the truck arrives. So we keep them apart, from your door to the recycling center.';
const words = story.split(' ');

type WordProps = {
  word: string;
  index: number;
  progress: MotionValue<number>;
};

function Word({ word, index, progress }: WordProps) {
  // The last word starts at 0.9, so it is fully lit at the end
  const start = (index / words.length) * 0.9;
  const opacity = useTransform(progress, [start, start + 0.1], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="motion-reduce:opacity-100!">
      {word}{' '}
    </motion.span>
  );
}

// The words light up one by one while the text scrolls up
export function StorySection() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <p
        ref={ref}
        className="max-w-6xl text-3xl leading-[1.2] font-medium tracking-[-0.035em] sm:text-5xl sm:leading-[1.15] lg:text-6xl lg:leading-[1.12]"
      >
        {words.map((word, index) => (
          <Word key={index} word={word} index={index} progress={scrollYProgress} />
        ))}
      </p>
    </section>
  );
}
