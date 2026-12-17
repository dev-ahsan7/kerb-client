import { DashboardNav } from '@/components/dashboard/dashboard-nav';

export default function CustomerLayout({ children }: LayoutProps<'/dashboard'>) {
  return (
    <div className="flex-1 lg:pl-72">
      <DashboardNav role="customer" />
      <main className="mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
