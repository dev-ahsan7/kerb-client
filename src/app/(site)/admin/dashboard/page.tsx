import type { Metadata } from 'next';
import { Welcome } from '@/components/dashboard/welcome';

export const metadata: Metadata = { title: 'Admin dashboard' };

export default function AdminDashboardPage() {
  return <Welcome text="New requests and reports will show here." />;
}
