'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

type PaginationProps = { page: number; totalPages: number };

export function Pagination({ page, totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getHref = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    return `${pathname}?${params}`;
  };

  if (totalPages === 1) return null;
  return (
    <nav aria-label="Pages" className="mt-6 flex items-center justify-between gap-4">
      <Button
        variant="outline"
        size="icon-lg"
        aria-label="Previous page"
        disabled={page === 1}
        render={page > 1 ? <Link href={getHref(page - 1)} /> : undefined}
        nativeButton={page === 1}
      >
        <ArrowLeft aria-hidden />
      </Button>
      <p className="text-[0.95rem] text-muted-foreground tabular-nums">
        Page {page} of {totalPages}
      </p>
      <Button
        variant="outline"
        size="icon-lg"
        aria-label="Next page"
        disabled={page === totalPages}
        render={page < totalPages ? <Link href={getHref(page + 1)} /> : undefined}
        nativeButton={page === totalPages}
      >
        <ArrowRight aria-hidden />
      </Button>
    </nav>
  );
}
