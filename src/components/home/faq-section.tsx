import { ChevronDown } from 'lucide-react';
import { Operator } from '@/components/home/street-art';
import { FadeIn } from '@/components/shared/fade-in';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/format';
import { minFee } from '@/lib/pickup';

const questions = [
  {
    question: 'Do I need to know the exact weight?',
    short: 'No, a good guess is enough.',
    answer:
      'The operator weighs everything at your door, and your final fee comes from that number.',
  },
  {
    question: 'Do I need to sort everything first?',
    short: 'A little.',
    answer:
      'Keep each type in its own bag, clean and dry. You can put several types in one pickup.',
  },
  {
    question: 'Can the price change after I book?',
    short: 'Not the price per kilo.',
    answer:
      'We save it when you send your request, even if our prices change later. Only the real weight can change your total.',
  },
  {
    question: 'When do I pay?',
    short: 'After the collection.',
    answer: `We send you the final fee once your waste is weighed, and you pay online by card. Every pickup costs at least ${formatPrice(minFee)}.`,
  },
  {
    question: 'Can I cancel a pickup?',
    short: 'Yes, for free.',
    answer: 'Open the request in your dashboard and cancel it any time before we collect.',
  },
  {
    question: 'How do I know it was really recycled?',
    short: 'You get a report for every pickup.',
    answer: 'It shows how many kilos we recycled and how many we could not.',
  },
];

function ContactCard() {
  return (
    <div className="flex items-end justify-between gap-4 overflow-hidden rounded-[2rem] bg-primary pl-6 text-white sm:pl-8">
      <div className="py-6 sm:py-8">
        <h3 className="text-2xl">Still not sure?</h3>
        <p className="mt-2 max-w-56 leading-7 text-white/80">
          Tell us what you have and we will help you out.
        </p>
        <Button
          size="lg"
          variant="signal"
          render={<a href="mailto:hello@kerb.example" />}
          nativeButton={false}
          className="mt-6"
        >
          Email us
        </Button>
      </div>
      <svg viewBox="596 114 112 106" className="mr-4 w-34 shrink-0 sm:mr-6 sm:w-48 lg:w-44" aria-hidden>
        <Operator />
      </svg>
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.35fr] lg:grid-rows-[auto_1fr]">
        <FadeIn>
          <SectionHeading
            title="Good to know before you book"
            text="Short answers to what people ask us most."
          />
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="space-y-2.5">
            {questions.map((item, index) => (
              // The same name lets only one question stay open
              <details
                key={item.question}
                name="faq"
                open={index === 0}
                className="fold group rounded-3xl bg-secondary/70 transition-colors duration-500 open:bg-card hover:bg-secondary open:hover:bg-card"
              >
                <summary className="flex list-none items-center justify-between gap-5 rounded-3xl px-5 py-5 text-lg leading-snug font-medium tracking-[-0.02em] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-7 sm:text-xl [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card transition-[rotate,background-color] duration-500 group-open:rotate-180 group-open:bg-signal">
                    <ChevronDown className="size-4.5" aria-hidden />
                  </span>
                </summary>
                <p className="max-w-xl px-5 pb-6 text-lg leading-8 text-muted-foreground sm:px-7 sm:pb-7">
                  <strong className="font-medium text-foreground">{item.short}</strong>{' '}
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="lg:self-end">
          <ContactCard />
        </FadeIn>
      </div>
    </section>
  );
}
