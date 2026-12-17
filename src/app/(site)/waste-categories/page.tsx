import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CategoryList } from '@/components/categories/category-list';
import { CtaSection } from '@/components/shared/cta-section';
import { PageIntro } from '@/components/shared/page-intro';
import { getCategories } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Waste Categories',
  description: 'See which waste Kerb collects, with examples and the price per kilo.',
};

async function Categories() {
  const categories = await getCategories().catch(() => []);

  if (categories.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">
        Waste categories are not available right now. Please check again soon.
      </p>
    );
  }

  return <CategoryList categories={categories} />;
}

// Grey rows while the categories load
function ListSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div key={item} className="h-150 animate-pulse rounded-[2rem] bg-muted md:h-80" />
      ))}
    </div>
  );
}

export default function WasteCategoriesPage() {
  return (
    <>
      <PageIntro
        title="What can we take off your hands?"
        text="See what goes into each category and what a kilo costs. You only pay for what we weigh."
      />
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
        <Suspense fallback={<ListSkeleton />}>
          <Categories />
        </Suspense>
      </section>
      <CtaSection
        title="Got more than one type?"
        text="Put them all in one pickup. Just keep each type in its own bag."
      />
    </>
  );
}
