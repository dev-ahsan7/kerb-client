import { ChatWidget } from '@/components/assistant/chat-widget';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';

export default function CustomerLayout({ children }: LayoutProps<'/dashboard'>) {
  return (
    <DashboardShell role="customer">
      {children}
      <ChatWidget />
    </DashboardShell>
  );
}
