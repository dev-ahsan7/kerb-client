export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isPhone = (value: unknown) =>
  typeof value === 'string' && /^\+?[0-9][0-9\s-]{6,16}$/.test(value);
