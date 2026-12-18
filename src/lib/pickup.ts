import type { Category, PickupItem } from './types';

export const timeSlots = ['8:00 AM - 11:00 AM', '11:00 AM - 2:00 PM', '2:00 PM - 5:00 PM'];

// Kilos of one waste type in one pickup
export const maxWeight = 1000;

// Every pickup costs at least this much, the server uses the same number
export const minFee = 65;

// Today in Bangladesh, like 2026-12-20
export const getToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });

export const isWeight = (weight: string) => Number(weight) > 0 && Number(weight) <= maxWeight;

// The whole fee, never under the minimum
export const getTotal = (sum: number) => (sum > 0 ? Math.max(sum, minFee) : 0);

export const getFee = (item: PickupItem, category: Category) =>
  isWeight(item.weight) ? Number(item.weight) * category.pricePerKg : 0;
