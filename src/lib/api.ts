import type { Area, Category } from './types';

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
