// ৳250 or ৳287.60
export const formatPrice = (amount: number) =>
  `৳${amount.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

export const formatWeight = (kg: number) =>
  `${kg.toLocaleString('en-US', { maximumFractionDigits: 2 })} kg`;

// 20 Dec
export const formatShortDate = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Dhaka',
  });

// Sunday 20 December
export const formatDay = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Asia/Dhaka',
  });

// AWAITING_PAYMENT becomes Awaiting payment
export const formatStatus = (status: string) =>
  status.charAt(0) + status.slice(1).replace('_', ' ').toLowerCase();
