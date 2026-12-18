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

// 14 Dec 2026, 1:43 PM
export const formatDateTime = (date: string) => {
  const day = new Date(date).toLocaleDateString('en-GB', {
    dateStyle: 'medium',
    timeZone: 'Asia/Dhaka',
  });
  const time = new Date(date).toLocaleTimeString('en-US', {
    timeStyle: 'short',
    timeZone: 'Asia/Dhaka',
  });
  return `${day}, ${time}`;
};

// 8:00 AM to 11:00 AM, always together on one line
export const formatSlot = (slot: string) => slot.replace('-', 'to').replaceAll(' ', '\u00a0');

// December 2026
export const formatMonth = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  });

// Dec
export const formatShortMonth = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', timeZone: 'Asia/Dhaka' });

// Sunday 20 December
export const formatDay = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Asia/Dhaka',
  });

// isSameDay(date, 0) is today, isSameDay(date, 1) is tomorrow. The date looks like 2026-12-20
export const isSameDay = (date: string, daysAhead: number) => {
  const day = new Date(Date.now() + daysAhead * 24 * 60 * 60 * 1000);
  return date === day.toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
};

// Today, Tomorrow or 24 Dec
export const formatDayName = (date: string) => {
  if (isSameDay(date, 0)) return 'Today';
  if (isSameDay(date, 1)) return 'Tomorrow';
  return formatShortDate(date);
};

// Just now, 5 min ago, 3 hours ago, then the date
export const formatTimeAgo = (date: string) => {
  const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
  return formatShortDate(date);
};

// AWAITING_PAYMENT becomes Awaiting payment
export const formatStatus = (status: string) =>
  status.charAt(0) + status.slice(1).replace('_', ' ').toLowerCase();
