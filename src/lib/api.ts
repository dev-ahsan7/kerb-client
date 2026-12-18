import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { auth } from './auth';
import type {
  AdminCategory,
  AdminRequest,
  AdminStats,
  Area,
  AreaDetails,
  AreaPage,
  Category,
  CategoryPage,
  CenterChoice,
  CenterPage,
  CollectionRequest,
  CustomerStats,
  OperatorChoice,
  OperatorDetails,
  OperatorPage,
  OperatorStats,
  Payment,
  PaymentPage,
  RecyclingCenter,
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
const fetchWithToken = async (path: string, body?: object) => {
  const { token } = await auth.api.getToken({ headers: await headers() });
  const response = await fetch(`${API_URI}${path}`, {
    method: body ? 'POST' : 'GET',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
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

export const getMyPayments = (query: string): Promise<PaymentPage> =>
  fetchWithToken(`/payments?${query}`);

export const getOperatorStats = (): Promise<OperatorStats> => fetchWithToken('/operator/stats');

export const getOperatorRequests = (query: string): Promise<RequestPage> =>
  fetchWithToken(`/operator/requests?${query}`);

export const getOperatorRequest = (id: string): Promise<CollectionRequest> =>
  fetchWithToken(`/operator/requests/${id}`);

export const getRecyclingJobs = (query: string): Promise<RequestPage> =>
  fetchWithToken(`/operator/recycling?${query}`);

export const getActiveCenters = (): Promise<CenterChoice[]> =>
  fetchWithToken('/operator/recycling-centers');

export const getAdminStats = (): Promise<AdminStats> => fetchWithToken('/admin/stats');

export const getAdminRequests = (query: string): Promise<RequestPage> =>
  fetchWithToken(`/admin/requests?${query}`);

export const getAdminRequest = (id: string): Promise<AdminRequest> =>
  fetchWithToken(`/admin/requests/${id}`);

export const getOperatorChoices = (id: string): Promise<OperatorChoice[]> =>
  fetchWithToken(`/admin/requests/${id}/operators`);

export const getAdminCategories = (query: string): Promise<CategoryPage> =>
  fetchWithToken(`/admin/categories?${query}`);

export const getAdminCategory = (id: string): Promise<AdminCategory> =>
  fetchWithToken(`/admin/categories/${id}`);

export const getAdminAreas = (query: string): Promise<AreaPage> =>
  fetchWithToken(`/admin/areas?${query}`);

export const getAdminArea = (id: string): Promise<AreaDetails> =>
  fetchWithToken(`/admin/areas/${id}`);

export const getCities = (): Promise<string[]> => fetchWithToken('/admin/areas/cities');

export const getCenters = (query: string): Promise<CenterPage> =>
  fetchWithToken(`/admin/recycling-centers?${query}`);

export const getCenter = (id: string): Promise<RecyclingCenter & { requests: number }> =>
  fetchWithToken(`/admin/recycling-centers/${id}`);

export const getOperators = (query: string): Promise<OperatorPage> =>
  fetchWithToken(`/admin/operators?${query}`);

export const getOperator = (id: string): Promise<OperatorDetails> =>
  fetchWithToken(`/admin/operators/${id}`);

// The server asks Stripe what happened, so the address in the browser proves nothing
export const getPaymentResult = (body: {
  sessionId?: string;
  requestId?: string;
}): Promise<Payment> => fetchWithToken('/payments/result', body);
