import { Suspense } from 'react';
import { DashboardNav } from '@/components/dashboard/dashboard-nav';

// Keeps the space of the sidebar and the header
function NavPlaceholder() {
  return (
    <>
      <div className="fixed inset-y-3 left-3 hidden w-66 rounded-[2rem] bg-forest lg:block" />
      <div className="h-18" />
    </>
  );
}

export default function CustomerLayout({ children }: LayoutProps<'/dashboard'>) {
  return (
    <div className="flex-1 lg:pl-72">
      <Suspense fallback={<NavPlaceholder />}>
        <DashboardNav role="customer" />
      </Suspense>
      <main className="mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
