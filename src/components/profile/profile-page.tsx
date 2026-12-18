import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/page-header';
import { PasswordForm } from '@/components/profile/password-form';
import { ProfileForm } from '@/components/profile/profile-form';
import { auth } from '@/lib/auth';
import { formatMonth, formatStatus } from '@/lib/format';
import { getRole } from '@/lib/roles';

const detailsText = {
  customer: 'The operator uses your name and phone number to find you on pickup day.',
  operator: 'Customers see your name and phone number before a pickup.',
  admin: 'Keep your name and phone number up to date.',
};

// The same page for all three roles
export async function ProfilePage() {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session) redirect('/login');

  const { name, email, phone, image, role, createdAt } = session.user;
  const accounts = await auth.api.listUserAccounts({ headers: requestHeaders });
  const hasPassword = accounts.some((account) => account.providerId === 'credential');

  return (
    <>
      <PageHeader title="Profile" />
      <ProfileForm
        user={{ name, email, phone: phone ?? '', image }}
        detailsText={detailsText[getRole(role)]}
        since={`${formatStatus((role ?? 'customer').toUpperCase())} since ${formatMonth(createdAt.toISOString())}`}
      >
        <section className="rounded-[2rem] bg-card p-5 sm:p-8">
          <h2 className="text-2xl">Password</h2>
          <p className="mt-2 text-muted-foreground">
            {hasPassword
              ? 'After a change, you are logged out on your other devices.'
              : 'You log in with Google, so you do not need a password here.'}
          </p>
          {hasPassword && <PasswordForm />}
        </section>
      </ProfileForm>
    </>
  );
}
