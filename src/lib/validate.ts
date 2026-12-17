export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isName = (value: unknown) =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= 60;

export const isPhone = (value: unknown) =>
  typeof value === 'string' && /^\+?[0-9][0-9\s-]{6,16}$/.test(value);

export const imageTypes = ['image/jpeg', 'image/png', 'image/webp'];

// The upload form and the server both check the photo with this
export const getImageError = (file: File) => {
  if (!imageTypes.includes(file.type)) return 'Please choose a JPG, PNG or WebP photo.';
  if (file.size > 4 * 1024 * 1024) return 'Please choose a photo smaller than 4 MB.';
  return '';
};
