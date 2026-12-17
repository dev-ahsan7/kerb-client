'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';

// The photo moves a little slower than the page while scrolling
export function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted sm:aspect-[16/9] lg:aspect-auto lg:flex-1"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -inset-y-[6%] motion-reduce:transform-none!"
      >
        <Image
          src="/images/crew.jpg"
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
