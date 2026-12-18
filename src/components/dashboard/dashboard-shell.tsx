import { Suspense } from 'react';
import { DashboardNav } from '@/components/dashboard/dashboard-nav';
import type { Role } from '@/lib/roles';

type DashboardShellProps = { role: Role; children: React.ReactNode };

// Keeps the space of the sidebar and the header
function NavPlaceholder() {
  return (
    <>
      <div className="fixed inset-y-3 left-3 hidden w-66 rounded-[2rem] bg-forest lg:block" />
      <div className="h-18" />
    </>
  );
}

// The menu around every dashboard page
export function DashboardShell({ role, children }: DashboardShellProps) {
  return (
    <div className="flex-1 lg:pl-72">
      <Suspense fallback={<NavPlaceholder />}>
        <DashboardNav role={role} />
      </Suspense>
      <main className="mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
