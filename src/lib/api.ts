import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { auth } from './auth';
import type {
  Area,
  Category,
  CollectionRequest,
  CustomerStats,
  RequestPage,
  User,
} from './types';

const API_URI = process.env.NEXT_PUBLIC_API_URI;

// Public data, no login needed
const fetchPublic = async (path: string) => {
  const response = await fetch(`${API_URI}${path}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('Could not load the data.');
  }
  return response.json();
};

export const getCategories = (): Promise<Category[]> => fetchPublic('/categories');

export const getAreas = (): Promise<Area[]> => fetchPublic('/areas');

// Private data, sent with the user's token
const fetchWithToken = async (path: string) => {
  const { token } = await auth.api.getToken({ headers: await headers() });
  const response = await fetch(`${API_URI}${path}`, {
    cache: 'no-store',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 404) {
    notFound();
  }
  if (!response.ok) {
    throw new Error('Could not load your data.');
  }
  return response.json();
};

export const getMe = (): Promise<User> => fetchWithToken('/users/me');

export const getCustomerStats = (): Promise<CustomerStats> => fetchWithToken('/requests/stats');

export const getMyRequests = (query: string): Promise<RequestPage> =>
  fetchWithToken(`/requests?${query}`);

export const getMyRequest = (id: string): Promise<CollectionRequest> =>
  fetchWithToken(`/requests/${id}`);
