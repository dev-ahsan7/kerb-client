import type { CollectionRequest } from './types';

// The order a request goes through
export const requestStatuses = [
  'REQUESTED',
  'APPROVED',
  'SCHEDULED',
  'COLLECTED',
  'AWAITING_PAYMENT',
  'PAID',
  'COMPLETED',
  'REJECTED',
  'CANCELLED',
];

// The customer can still cancel
export const beforeCollection = ['REQUESTED', 'APPROVED', 'SCHEDULED'];

// Nobody collects these
export const isStopped = (request: CollectionRequest) =>
  ['REJECTED', 'CANCELLED'].includes(request.status);

// The operator can move a pickup, then the new date counts
export const getPickupDate = (request: CollectionRequest) =>
  request.scheduledDate ?? request.preferredDate;

// The real weight when we have it, the estimate before that
export const getWeight = (request: CollectionRequest) =>
  request.items.reduce((sum, item) => sum + (item.actualWeight ?? item.estimatedWeight), 0);
