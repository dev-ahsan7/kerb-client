import { FadeIn } from '@/components/shared/fade-in';
import { SectionHeading } from '@/components/shared/section-heading';
import { WhyChooseList } from '@/components/home/why-choose-list';

export function WhyChooseSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <FadeIn>
        <SectionHeading
          title="Why choose Kerb?"
          text="Most people never find out what happens after the bin. We show you, from the first booking to the last kilo."
        />
      </FadeIn>
      <FadeIn className="mt-12">
        <WhyChooseList />
      </FadeIn>
    </section>
  );
}
