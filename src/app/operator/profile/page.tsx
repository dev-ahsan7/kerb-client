import type { Metadata } from 'next';
import { ProfilePage } from '@/components/profile/profile-page';

export const metadata: Metadata = { title: 'Profile' };

export default function OperatorProfilePage() {
  return <ProfilePage />;
}
