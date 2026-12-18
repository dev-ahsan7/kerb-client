import { DashboardShell } from '@/components/dashboard/dashboard-shell';

export default function OperatorLayout({ children }: LayoutProps<'/operator'>) {
  return <DashboardShell role="operator">{children}</DashboardShell>;
}
