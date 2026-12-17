export type Role = 'customer' | 'operator' | 'admin';

// Where each role goes after login
export const roleHome: Record<Role, string> = {
  customer: '/dashboard',
  operator: '/operator/dashboard',
  admin: '/admin/dashboard',
};

export const roleProfile: Record<Role, string> = {
  customer: '/dashboard/profile',
  operator: '/operator/profile',
  admin: '/admin/profile',
};

export const getRole = (role?: string | null): Role =>
  role === 'admin' || role === 'operator' ? role : 'customer';
