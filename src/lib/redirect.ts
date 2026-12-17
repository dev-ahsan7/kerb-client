// Only allows pages of this website, so a link can't send users somewhere else after login
export const getRedirect = (value: unknown) =>
  typeof value === 'string' && /^\/(?!\/)[^\s\\]*$/.test(value) ? value : undefined;

// Keeps the page the user wanted when they switch between Login and Register
export const withRedirect = (href: string, redirectTo?: string) =>
  redirectTo ? `${href}?redirect=${encodeURIComponent(redirectTo)}` : href;
