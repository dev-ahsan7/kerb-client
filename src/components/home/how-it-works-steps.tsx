'use client';
import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { Street, Truck } from '@/components/home/street-art';

const steps = [
  {
    title: 'Submit a request',
    text: 'Choose your waste types, guess the weight and pick a time.',
  },
  {
    title: 'We approve it',
    text: 'Our admin checks the details and assigns an operator.',
  },
  {
    title: 'We collect it',
    text: 'The operator comes to your door and weighs everything.',
  },
  {
    title: 'You pay the fee',
    text: 'The fee uses the real weight. Pay safely online by card.',
  },
  {
    title: 'We recycle it',
    text: 'Every type is sorted, and you see what was recycled.',
  },
];

// The truck is drawn at the third stop, so it starts 560 to the left of it
const TRUCK_X = 560;

type StepProps = {
  index: number;
  progress: MotionValue<number>;
};

function Step({ index, progress }: StepProps) {
  // The text lights up when the truck reaches this stop
  const opacity = useTransform(progress, [index / 5 - 0.08, index / 5 + 0.04], [0.65, 1]);
  const { title, text } = steps[index];

  return (
    <li className="flex items-center gap-5 sm:gap-8 lg:block lg:px-5">
      <svg
        viewBox={`${index * 240} 40 240 220`}
        className="w-28 shrink-0 rounded-2xl bg-white/6 sm:w-48 lg:hidden"
        aria-hidden
      >
        <Street />
      </svg>
      <motion.div style={{ opacity }} className="max-lg:opacity-100! motion-reduce:opacity-100!">
        <h3 className="text-xl">
          <span className="text-signal">{index + 1}.</span> {title}
        </h3>
        <p className="mt-2 leading-7 text-white/80">{text}</p>
      </motion.div>
    </li>
  );
}

export function HowItWorksSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 80%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 22 });
  const x = useTransform(progress, [0, 1], [-TRUCK_X + 20, 1200 - TRUCK_X - 150]);

  return (
    <div ref={ref} className="mt-10 pb-10 sm:pb-12 lg:mt-6 lg:pb-14">
      <svg viewBox="-30 40 1260 220" className="hidden w-full lg:block" aria-hidden>
        <Street />
        <motion.g style={{ x }} className="motion-reduce:transform-none!">
          <g transform={`translate(${TRUCK_X} 0)`}>
            <Truck />
          </g>
        </motion.g>
      </svg>

      <ol className="grid gap-7 px-6 sm:px-10 lg:mt-9 lg:grid-cols-5 lg:gap-0 lg:px-7">
        {steps.map((step, index) => (
          <Step key={step.title} index={index} progress={progress} />
        ))}
      </ol>
    </div>
  );
}
