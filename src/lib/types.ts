export type User = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  image?: string;
  role: string;
  isActive: boolean;
  createdAt: string;
};

export type Category = {
  _id: string;
  name: string;
  description: string;
  image: string;
  examples: string[];
  pricePerKg: number;
  isActive: boolean;
  createdAt: string;
};

export type Area = {
  _id: string;
  name: string;
  city: string;
  description: string;
  isActive: boolean;
  createdAt: string;
};

export type RequestItem = {
  _id: string;
  categoryId: string;
  name: string;
  pricePerKg: number;
  estimatedWeight: number;
  description?: string;
  image?: string;
  actualWeight?: number;
  recyclableWeight?: number;
  nonRecyclableWeight?: number;
  recyclingCenterName?: string;
  processingNotes?: string;
  processingStatus: string;
};

export type Person = { name: string; email: string; phone?: string };

export type CollectionRequest = {
  _id: string;
  requestNumber: string;
  customer: Person;
  items: RequestItem[];
  address: string;
  areaName: string;
  city: string;
  preferredDate: string;
  timeSlot: string;
  instructions?: string;
  estimatedFee: number;
  finalFee?: number;
  status: string;
  paymentStatus: string;
  operator?: Person;
  scheduledDate?: string;
  scheduledSlot?: string;
  collectionDate?: string;
  proofImage?: string;
  collectionNotes?: string;
  rejectionReason?: string;
  cancelledBy?: string;
  history: { status: string; at: string }[];
  createdAt: string;
};

export type StatusCount = { status: string; count: number };

// One page of a request list
export type RequestPage = {
  requests: CollectionRequest[];
  byStatus: StatusCount[];
  total: number;
  page: number;
  totalPages: number;
};

export type CustomerStats = {
  total: number;
  pending: number;
  scheduled: number;
  completed: number;
  wasteCollected: number;
  amountPaid: number;
  byStatus: StatusCount[];
  upcoming: CollectionRequest[];
  recent: CollectionRequest[];
  // Waiting for a payment
  due: CollectionRequest[];
};

export type Payment = {
  _id: string;
  requestId: string;
  requestNumber: string;
  items: RequestItem[];
  amount: number;
  status: string;
  transactionId?: string;
  method?: string;
  failReason?: string;
  paidAt?: string;
  createdAt: string;
};

export type PaymentPage = {
  payments: Payment[];
  byStatus: StatusCount[];
  amountPaid: number;
  due: CollectionRequest[];
  total: number;
  page: number;
  totalPages: number;
};

// What the customer fills in on the pickup form
export type PickupItem = {
  categoryId: string;
  weight: string;
  description: string;
  image: string;
};

export type PickupDetails = {
  phone: string;
  address: string;
  areaId: string;
  preferredDate: string;
  timeSlot: string;
  instructions: string;
};
