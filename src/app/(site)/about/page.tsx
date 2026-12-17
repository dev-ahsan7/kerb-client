import type { Metadata } from 'next';
import { AboutPhotos } from '@/components/about/about-photos';
import { PeopleSection } from '@/components/about/people-section';
import { PromisesSection } from '@/components/about/promises-section';
import { StorySection } from '@/components/about/story-section';
import { CtaSection } from '@/components/shared/cta-section';
import { PageIntro } from '@/components/shared/page-intro';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Why Kerb keeps every type of waste apart, and who looks after your pickup.',
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Waste is only waste when it is mixed up"
        text="Kerb is a waste collection and recycling service for homes, shops and offices in Bangladesh."
      />
      <AboutPhotos />
      <StorySection />
      <PeopleSection />
      <PromisesSection />
      <CtaSection
        title="Give your waste a better ending"
        text="Book your first pickup in a few minutes. You pay only after we weigh it."
      />
    </>
  );
}
