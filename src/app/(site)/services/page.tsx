import { Suspense } from 'react';
import type { Metadata } from 'next';
import { IncludedSection } from '@/components/services/included-section';
import { ServicePanels } from '@/components/services/service-panels';
import { CtaSection } from '@/components/shared/cta-section';
import { FadeIn } from '@/components/shared/fade-in';
import { PageIntro } from '@/components/shared/page-intro';
import { getCategories } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Waste collection for homes and businesses, with one price per kilo for each type.',
};

// Every waste category the admin adds is a collection service
async function Services() {
  const categories = await getCategories().catch(() => []);

  if (categories.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">
        Our services are not available right now. Please check again soon.
      </p>
    );
  }

  return (
    <FadeIn>
      <ServicePanels categories={categories} />
    </FadeIn>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="One pickup for all your waste"
        text="We collect from homes and businesses. Book one service or all of them together, and pay by the kilo."
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
        <Suspense fallback={<div className="h-152 animate-pulse rounded-[2rem] bg-muted" />}>
          <Services />
        </Suspense>
      </section>
      <IncludedSection />
      <CtaSection
        title="Ready when you are"
        text="Tell us what you have and pick a time. There is no monthly plan to sign up for."
      />
    </>
  );
}
