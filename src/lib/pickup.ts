import type { Category, PickupItem } from './types';

export const timeSlots = ['8:00 AM - 11:00 AM', '11:00 AM - 2:00 PM', '2:00 PM - 5:00 PM'];

// Kilos of one waste type in one pickup
export const maxWeight = 1000;

export const isWeight = (weight: string) => Number(weight) > 0 && Number(weight) <= maxWeight;

export const getFee = (item: PickupItem, category: Category) =>
  isWeight(item.weight) ? Number(item.weight) * category.pricePerKg : 0;
