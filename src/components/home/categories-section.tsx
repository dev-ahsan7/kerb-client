import { Suspense } from 'react';
import Link from 'next/link';
import { CategoryCard } from '@/components/categories/category-card';
import { FadeIn } from '@/components/shared/fade-in';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { getCategories } from '@/lib/api';

async function CategoryCards() {
  const categories = await getCategories().catch(() => []);

  if (categories.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">
        Waste categories are not available right now. Please check again soon.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.slice(0, 6).map((category, index) => (
        <li key={category._id}>
          <FadeIn delay={(index % 3) * 0.08} className="h-full">
            <Link
              href={`/waste-categories?category=${category._id}`}
              className="group flex h-full flex-col rounded-3xl bg-card p-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <CategoryCard category={category} />
            </Link>
          </FadeIn>
        </li>
      ))}
    </ul>
  );
}

// Grey cards while the categories load
function CardsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="h-125 animate-pulse rounded-3xl bg-muted" />
      ))}
    </div>
  );
}

export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <FadeIn>
        <SectionHeading
          title="What we collect"
          text="Mix as many as you like in one pickup. We keep them apart in the truck."
        >
          <Button
            variant="outline"
            size="lg"
            render={<Link href="/waste-categories" />}
            nativeButton={false}
            className="self-start md:self-auto"
          >
            All categories
          </Button>
        </SectionHeading>
      </FadeIn>

      <div className="mt-12">
        <Suspense fallback={<CardsSkeleton />}>
          <CategoryCards />
        </Suspense>
      </div>
    </section>
  );
}
