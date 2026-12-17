import { AreasSection } from '@/components/home/areas-section';
import { AwarenessSection } from '@/components/home/awareness-section';
import { CategoriesSection } from '@/components/home/categories-section';
import { FaqSection } from '@/components/home/faq-section';
import { HeroSection } from '@/components/home/hero-section';
import { HowItWorksSection } from '@/components/home/how-it-works-section';
import { WhyChooseSection } from '@/components/home/why-choose-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <AwarenessSection />
      <AreasSection />
      <FaqSection />
    </>
  );
}
