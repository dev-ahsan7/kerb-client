import type { Person } from '@/lib/types';

const linkStyle =
  'rounded-sm break-all underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50';

export function CustomerInfo({ customer }: { customer: Person }) {
  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-sm text-muted-foreground">Customer</h2>
      <p className="mt-2 text-2xl tracking-[-0.03em] wrap-anywhere">{customer.name}</p>
      <p className="mt-4 text-[0.95rem]">
        <a href={`mailto:${customer.email}`} className={linkStyle}>
          {customer.email}
        </a>
      </p>
      {customer.phone && (
        <p className="mt-1.5 text-[0.95rem]">
          <a href={`tel:${customer.phone.replaceAll(' ', '')}`} className={linkStyle}>
            {customer.phone}
          </a>
        </p>
      )}
    </section>
  );
}
