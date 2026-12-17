import Link from 'next/link';
import { getCategories } from '@/lib/api';

export async function FooterCategories() {
  // The footer should still show if the server is down
  const categories = await getCategories().catch(() => []);

  if (categories.length === 0) {
    return (
      <Link href="/waste-categories" className="transition-colors hover:text-signal">
        See all categories
      </Link>
    );
  }

  return (
    <ul className="space-y-3">
      {categories.slice(0, 6).map((category) => (
        <li key={category._id}>
          <Link
            href={`/waste-categories?category=${category._id}`}
            className="transition-colors hover:text-signal"
          >
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
