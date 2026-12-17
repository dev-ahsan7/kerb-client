'use client';
import { MotionConfig, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;
const dots = Array.from({ length: 100 }, (_, index) => index);

type SourceProps = {
  name: string;
  href: string;
};

function Source({ name, href }: SourceProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      Source: {name}
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );
}

// One dot is one kilo out of 100
function PlasticFact() {
  return (
    <div className="flex flex-col gap-8 rounded-[2rem] bg-card p-6 sm:col-span-2 sm:p-8">
      <svg viewBox="0 0 400 100" className="w-full" aria-hidden>
        {dots.map((dot) => {
          const isRecycled = dot < 37;

          return (
            <motion.circle
              key={dot}
              cx={Math.floor(dot / 5) * 20 + 10}
              cy={(dot % 5) * 20 + 10}
              r="7.5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + dot * 0.009 }}
              className={isRecycled ? 'fill-primary' : 'fill-secondary'}
            />
          );
        })}
      </svg>
      <div>
        <h3 className="text-2xl leading-tight sm:text-[1.75rem]">
          Dhaka recycles only 37 of every 100 kilos of plastic waste
        </h3>
        <p className="mt-3 max-w-lg leading-7 text-muted-foreground">
          A lot of the rest ends up in landfills and rivers. Sorting it at home gives it a
          better chance.
        </p>
        <div className="mt-4">
          <Source
            name="World Bank, 2021"
            href="https://www.worldbank.org/en/news/feature/2021/12/23/meeting-bangladesh-s-plastic-challenge-through-a-multisectoral-approach"
          />
        </div>
      </div>
    </div>
  );
}

const energy = [
  { label: 'New aluminium', width: '100%', color: 'bg-primary' },
  { label: 'Recycled aluminium', width: '5%', color: 'bg-signal' },
];

function MetalFact() {
  return (
    <div className="flex flex-col justify-between gap-8 rounded-[2rem] bg-card p-6 sm:p-7">
      <div className="space-y-4">
        {energy.map((bar, index) => (
          <div key={bar.label}>
            <p className="text-sm">{bar.label}</p>
            <div className="mt-2 h-7 rounded-lg bg-muted">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.2 + index * 0.2, ease }}
                style={{ width: bar.width }}
                className={`h-full origin-left rounded-lg ${bar.color}`}
              />
            </div>
          </div>
        ))}
      </div>
      <div>
        <h3 className="text-xl leading-snug">Recycled aluminium takes about 95% less energy</h3>
        <div className="mt-3">
          <Source
            name="Aluminium Institute"
            href="https://international-aluminium.org/landing/aluminium-recycling-saves-95-of-the-energy-needed-for-primary-aluminium-production/"
          />
        </div>
      </div>
    </div>
  );
}

function GlassFact() {
  return (
    <div className="flex flex-col justify-between gap-8 rounded-[2rem] bg-card p-6 sm:p-7">
      <svg viewBox="0 -10 160 150" className="h-36 w-full" aria-hidden>
        <g className="origin-center animate-[spin_14s_linear_infinite] fill-none stroke-signal transform-fill">
          <path d="M25 65a55 55 0 0 1 94-39M135 65a55 55 0 0 1-94 39" strokeWidth="9" strokeLinecap="round" />
          <path d="M121 8v20h-20M39 122v-20h20" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x="64" y="30" width="32" height="10" rx="4" className="fill-forest" />
        <path d="M66 43h28c0 6 8 8 8 17v30a9 9 0 0 1-9 9H67a9 9 0 0 1-9-9V60c0-9 8-11 8-17z" className="fill-primary" />
        <rect x="58" y="66" width="44" height="18" className="fill-signal" />
      </svg>
      <div>
        <h3 className="text-xl leading-snug">Glass can be recycled over and over again</h3>
        <div className="mt-3">
          <Source
            name="US EPA"
            href="https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables"
          />
        </div>
      </div>
    </div>
  );
}

export function AwarenessFacts() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid h-full gap-4 sm:grid-cols-2">
        <PlasticFact />
        <MetalFact />
        <GlassFact />
      </div>
    </MotionConfig>
  );
}
