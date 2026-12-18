'use client';
import { useEffect, useOptimistic, useRef, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Spinner } from '@/components/ui/spinner';
import { formatStatus } from '@/lib/format';
import type { StatusCount } from '@/lib/types';

type ListFiltersProps = {
  statuses: string[];
  byStatus: StatusCount[];
  searchLabel: string;
  // What the list is sorted by, for example "pickup"
  sortBy: string;
  // Another order the list starts with, for example "To do first"
  firstSort?: string;
  // Adds a second filter for the payment
  paymentStatuses?: string[];
  children: React.ReactNode;
};

// The filters live in the URL, then the page loads the new list (children)
export function ListFilters({
  statuses,
  byStatus,
  searchLabel,
  sortBy,
  firstSort,
  paymentStatuses,
  children,
}: ListFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  // Shows the new choice at once, while the list is still loading
  const [filters, setFilters] = useOptimistic({
    status: searchParams.get('status') ?? '',
    payment: searchParams.get('payment') ?? '',
    sort: searchParams.get('sort') ?? '',
  });
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const search = searchParams.get('search') ?? '';
  const lastSearch = useRef(search);

  // The back button and links can change the search too, then the box follows
  useEffect(() => {
    if (input.current && search !== lastSearch.current) {
      input.current.value = search;
      lastSearch.current = search;
    }
  }, [search]);

  // Do not search any more when the user has left the page
  useEffect(() => () => clearTimeout(timer.current), []);

  const updateList = (changes: Partial<typeof filters> = {}) => {
    clearTimeout(timer.current);
    const newFilters = { ...filters, ...changes };
    const params = new URLSearchParams();
    const text = input.current?.value.trim() ?? '';
    lastSearch.current = text;
    if (text) params.set('search', text);
    if (newFilters.status) params.set('status', newFilters.status);
    if (newFilters.payment) params.set('payment', newFilters.payment);
    if (newFilters.sort) params.set('sort', newFilters.sort);

    startTransition(() => {
      setFilters(newFilters);
      router.replace(`${pathname}?${params}`, { scroll: false });
    });
  };

  // Wait until the user stops typing
  const handleSearch = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(updateList, 350);
  };

  // Do not wait any more when the user clicks something else
  const handleBlur = () => {
    if (input.current?.value.trim() !== search) updateList();
  };

  const getCount = (value: string) => byStatus.find((item) => item.status === value)?.count ?? 0;
  const pills = [
    { value: '', label: 'All', count: byStatus.reduce((sum, item) => sum + item.count, 0) },
    ...statuses
      .filter((value) => getCount(value) > 0 || value === filters.status)
      .map((value) => ({ value, label: formatStatus(value), count: getCount(value) })),
  ];

  return (
    <>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          {isPending ? (
            <Spinner className="absolute top-3.5 left-4 text-muted-foreground" />
          ) : (
            <Search
              className="pointer-events-none absolute top-3.5 left-4 size-4 text-muted-foreground"
              aria-hidden
            />
          )}
          <Input
            ref={input}
            type="search"
            defaultValue={search}
            onChange={handleSearch}
            onBlur={handleBlur}
            maxLength={50}
            placeholder={searchLabel}
            aria-label={`Search: ${searchLabel}`}
            className="pl-11"
          />
        </div>
        {paymentStatuses && (
          <NativeSelect
            aria-label="Filter by payment"
            value={filters.payment}
            onChange={(e) => updateList({ payment: e.target.value })}
            className="w-full sm:w-44"
          >
            <NativeSelectOption value="">Any payment</NativeSelectOption>
            {paymentStatuses.map((value) => (
              <NativeSelectOption key={value} value={value}>
                {formatStatus(value)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        )}
        <NativeSelect
          aria-label="Sort by date"
          value={filters.sort}
          onChange={(e) => updateList({ sort: e.target.value })}
          className="w-full sm:w-52"
        >
          {firstSort && <NativeSelectOption value="">{firstSort}</NativeSelectOption>}
          <NativeSelectOption value={firstSort ? 'newest' : ''}>
            Newest {sortBy} first
          </NativeSelectOption>
          <NativeSelectOption value="oldest">Oldest {sortBy} first</NativeSelectOption>
        </NativeSelect>
      </div>

      <div
        role="group"
        aria-label="Filter by status"
        className="-mx-4 mt-3 flex [scrollbar-width:none] gap-1.5 overflow-x-auto px-4 py-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0"
      >
        {pills.map((pill) => (
          <button
            key={pill.value}
            type="button"
            aria-pressed={filters.status === pill.value}
            onClick={() => updateList({ status: pill.value })}
            className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[0.95rem] transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
              filters.status === pill.value ? 'bg-primary text-white' : 'bg-card hover:bg-secondary'
            }`}
          >
            {pill.label}
            <span
              className={`text-sm tabular-nums ${
                filters.status === pill.value ? 'text-signal' : 'text-muted-foreground'
              }`}
            >
              {pill.count}
            </span>
          </button>
        ))}
      </div>

      <div
        aria-busy={isPending}
        className={`mt-6 transition-opacity duration-300 ${isPending ? 'opacity-50' : ''}`}
      >
        {children}
      </div>
    </>
  );
}
