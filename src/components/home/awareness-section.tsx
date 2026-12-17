import { AwarenessFacts } from '@/components/home/awareness-facts';
import { RecyclingQuiz } from '@/components/home/recycling-quiz';
import { FadeIn } from '@/components/shared/fade-in';
import { SectionHeading } from '@/components/shared/section-heading';

export function AwarenessSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <FadeIn>
        <SectionHeading
          title="Good recycling starts at home"
          text="What you keep clean and dry gets a second life. Test yourself, then see why it matters."
        />
      </FadeIn>
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <FadeIn>
          <RecyclingQuiz />
        </FadeIn>
        <FadeIn delay={0.1}>
          <AwarenessFacts />
        </FadeIn>
      </div>
    </section>
  );
}
