import { getImageError } from '@/lib/validate';

// Sends a photo to our upload route and gives back its link
export const uploadPhoto = async (file: File): Promise<string> => {
  const fileError = getImageError(file);
  if (fileError) throw new Error(fileError);

  const body = new FormData();
  body.append('image', file);
  const response = await fetch('/api/upload', { method: 'POST', body }).catch(() => null);
  const result = await response?.json().catch(() => null);
  if (!response?.ok) {
    throw new Error(result?.message ?? 'We could not upload this photo. Please try again.');
  }
  return result.url;
};
