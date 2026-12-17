import { FadeIn } from '@/components/shared/fade-in';
import { SectionHeading } from '@/components/shared/section-heading';

const promises = [
  {
    title: 'Weighed, not guessed',
    text: 'Every type goes on the scale in front of you, and that number decides your bill.',
  },
  {
    title: 'No surprise prices',
    text: 'The price per kilo is saved when you book. It stays the same even if our prices change.',
  },
  {
    title: 'Honest about limits',
    text: 'Not everything can be recycled. Your report shows what we could not save, not only the good part.',
  },
  {
    title: 'Free to change your mind',
    text: 'Plans change. Cancel for free any time before we collect.',
  },
];

export function PromisesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <FadeIn>
        <SectionHeading title="What you can count on" />
      </FadeIn>
      <ul className="mt-12 border-b">
        {promises.map((promise) => (
          <li key={promise.title} className="border-t">
            <FadeIn className="grid gap-3 py-8 md:grid-cols-2 md:gap-10 lg:py-10">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl">{promise.title}</h3>
              <p className="max-w-lg text-lg leading-8 text-muted-foreground">{promise.text}</p>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
