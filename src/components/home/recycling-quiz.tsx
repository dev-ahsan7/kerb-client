'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { Bin, BottleArt, PhoneArt, TinArt, WetBoxArt } from '@/components/home/quiz-art';
import { Button } from '@/components/ui/button';

const items = [
  {
    name: 'An empty shampoo bottle',
    recyclable: true,
    tip: 'Yes, it goes in. Rinse it first. The cap and the label can stay on.',
    art: <BottleArt />,
  },
  {
    name: 'An old phone',
    recyclable: false,
    tip: 'Not with your bottles and cans. The battery can start a fire, so book it as e-waste.',
    art: <PhoneArt />,
  },
  {
    name: 'A wet cardboard box',
    recyclable: false,
    tip: 'Not while it is wet. Water can ruin the clean paper around it, so let it dry first.',
    art: <WetBoxArt />,
  },
  {
    name: 'A used food tin',
    recyclable: true,
    tip: 'Yes, it goes in. Scrape out the food and give it a quick rinse. It does not have to shine.',
    art: <TinArt />,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function RecyclingQuiz() {
  const panel = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const item = items[index];
  const isLast = index === items.length - 1;
  const isAnswered = answer !== null;

  // The buttons change after every click, so keep the keyboard focus inside the card
  const keepFocus = () => panel.current?.focus({ preventScroll: true });

  const handleAnswer = (value: boolean) => {
    setAnswer(value);
    if (value === item.recyclable) setScore(score + 1);
    keepFocus();
  };

  const handleNext = () => {
    setAnswer(null);
    if (isLast) {
      setIsFinished(true);
    } else {
      setIndex(index + 1);
    }
    keepFocus();
  };

  const handleRestart = () => {
    setAnswer(null);
    setIndex(0);
    setScore(0);
    setIsFinished(false);
    keepFocus();
  };

  // Recyclable things drop into the bin, the rest land next to it
  const restPosition = { x: 0, y: 0, opacity: 1 };
  const landedPosition = item.recyclable
    ? { x: 0, y: [0, -14, 84], opacity: 1 }
    : { x: 145, y: [0, -34, 143], opacity: 1 };

  return (
    <div
      ref={panel}
      tabIndex={-1}
      className="flex h-full flex-col rounded-[2rem] bg-signal p-6 text-forest outline-none sm:p-8"
    >
      <div className="flex items-start justify-between gap-6">
        <h3 className="text-2xl leading-tight sm:text-3xl">Does it go in the recycling bin?</h3>
        <p className="shrink-0 pt-1 text-sm sm:pt-2">
          {index + 1} of {items.length}
        </p>
      </div>

      <MotionConfig reducedMotion="user">
        <svg viewBox="40 24 400 264" className="my-4 w-full flex-1" aria-hidden>
          {isFinished && (
            <g transform="translate(160 126)" className="animate-in duration-700 fade-in-0">
              <BottleArt />
              <g transform="translate(58 0)">
                <TinArt />
              </g>
            </g>
          )}
          {!isFinished && (
            <g transform="translate(190 42)">
              <motion.g
                key={index}
                initial={{ x: 0, y: -24, opacity: 0 }}
                animate={isAnswered ? landedPosition : restPosition}
                transition={{ duration: isAnswered ? 0.8 : 0.6, ease }}
              >
                {item.art}
              </motion.g>
            </g>
          )}
          <Bin />
          <path d="M42 284h396" stroke="#0b2619" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </MotionConfig>

      <div aria-live="polite" className="min-h-33 sm:min-h-25">
        <p className="flex items-center gap-2.5 text-xl font-medium">
          {isAnswered && (
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-signal">
              {answer === item.recyclable ? (
                <Check className="size-4" aria-hidden />
              ) : (
                <X className="size-4" aria-hidden />
              )}
            </span>
          )}
          {isFinished && `You got ${score} of ${items.length} right`}
          {isAnswered && (answer === item.recyclable ? 'That is right' : 'Not quite')}
          {!isFinished && !isAnswered && item.name}
        </p>
        <p className="mt-2 max-w-md leading-7 text-forest/80">
          {isFinished && 'Clean, dry and sorted is all it takes. See the full list of what we collect.'}
          {isAnswered && item.tip}
          {!isFinished && !isAnswered && 'Take a guess and watch where it lands.'}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {isFinished && (
          <>
            <Button size="lg" render={<Link href="/waste-categories" />} nativeButton={false}>
              What we collect
            </Button>
            <Button size="lg" variant="ghost" onClick={handleRestart}>
              Play again
            </Button>
          </>
        )}
        {isAnswered && (
          <Button size="lg" onClick={handleNext}>
            {isLast ? 'See my score' : 'Next one'}
            <ArrowRight aria-hidden />
          </Button>
        )}
        {!isFinished && !isAnswered && (
          <>
            <Button size="lg" onClick={() => handleAnswer(true)}>
              Yes, it does
            </Button>
            <Button
              size="lg"
              className="bg-white text-forest hover:bg-white/70"
              onClick={() => handleAnswer(false)}
            >
              No, keep it out
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
