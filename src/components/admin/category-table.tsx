import Image from 'next/image';
import Link from 'next/link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { formatPrice } from '@/lib/format';
import type { AdminCategory } from '@/lib/types';

const headStyle = 'px-2 pt-2 pb-4 font-normal xl:px-4';
const cellStyle = 'min-w-0 md:px-2 md:py-3 xl:px-4';

// A table, only on phones every row becomes a card
export function CategoryTable({ categories }: { categories: AdminCategory[] }) {
  return (
    <div className="rounded-[2rem] bg-card p-2 md:p-4">
      <table className="w-full text-[0.95rem] max-md:block">
        <thead className="max-md:sr-only">
          <tr className="text-left text-sm text-muted-foreground">
            <th className={headStyle}>Category</th>
            <th className={headStyle}>Price per kg</th>
            <th className={headStyle}>Requests</th>
            <th className={headStyle}>Status</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {categories.map((category) => (
            <tr
              key={category._id}
              className="group relative border-t transition-colors duration-300 hover:bg-muted max-md:grid max-md:grid-cols-[1fr_auto] max-md:gap-x-4 max-md:gap-y-3 max-md:items-center max-md:p-4 max-md:first:border-t-0"
            >
              <td className={`${cellStyle} max-md:col-span-2`}>
                <div className="flex items-center gap-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-muted">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="96px"
                      className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                        category.isActive ? '' : 'opacity-50 grayscale'
                      }`}
                    />
                  </div>
                  <div className="min-w-0">
                    {/* The link covers the whole row */}
                    <Link
                      href={`/admin/categories/${category._id}`}
                      className="font-medium break-words outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                    >
                      {category.name}
                    </Link>
                    <p className="mt-0.5 line-clamp-1 max-w-sm text-sm text-muted-foreground">
                      {category.examples.join(', ') || category.description}
                    </p>
                  </div>
                </div>
              </td>
              <td className={`${cellStyle} whitespace-nowrap tabular-nums max-md:text-sm`}>
                {formatPrice(category.pricePerKg)}
                <span className="text-muted-foreground md:hidden">
                  {' '}
                  per kg, {category.requests}{' '}
                  {category.requests === 1 ? 'request' : 'requests'}
                </span>
              </td>
              <td className={`${cellStyle} tabular-nums max-md:hidden`}>{category.requests}</td>
              <td className={`${cellStyle} max-md:text-right`}>
                <StatusBadge status={category.isActive ? 'ACTIVE' : 'INACTIVE'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
