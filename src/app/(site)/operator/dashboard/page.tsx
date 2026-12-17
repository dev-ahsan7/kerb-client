import type { Metadata } from 'next';
import { Welcome } from '@/components/dashboard/welcome';

export const metadata: Metadata = { title: 'Operator dashboard' };

export default function OperatorDashboardPage() {
  return <Welcome text="Your assigned pickups will show here." />;
}
