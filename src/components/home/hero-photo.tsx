'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

// The photo moves a little slower than the page while scrolling
export function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted sm:aspect-[16/9] lg:aspect-auto lg:flex-1"
    >
      <motion.div style={{ y: reduceMotion ? 0 : y }} className="absolute -inset-y-[6%] inset-x-0">
        <Image
          src="/images/hero-crew.jpg"
          alt="Two collectors in yellow vests working beside their truck"
          fill
          preload
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="animate-in object-cover object-[22%_50%] duration-1500 ease-out zoom-in-115 lg:object-left-top"
        />
      </motion.div>
    </div>
  );
}
