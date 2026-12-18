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

// The admin also sees how many requests use it
export type AdminCategory = Category & { requests: number };

export type CategoryPage = {
  categories: AdminCategory[];
  byStatus: StatusCount[];
  total: number;
  page: number;
  totalPages: number;
};

// An operator in the admin list, with the number of requests
export type Operator = User & { assigned: number; open: number; completed: number };

export type OperatorPage = {
  operators: Operator[];
  byStatus: StatusCount[];
  total: number;
  page: number;
  totalPages: number;
};

// One operator with the kilos they collected
export type OperatorDetails = Operator & {
  collected: number;
  recycled: number;
  notRecycled: number;
  monthly: { month: string; value: number }[];
};

// The operator's own dashboard
export type OperatorStats = {
  assigned: number;
  new: number;
  scheduled: number;
  collected: number;
  completed: number;
  wasteCollected: number;
  wasteRecycled: number;
  monthly: { month: string; pickups: number; weight: number }[];
  byCategory: CategoryStats[];
  upcoming: CollectionRequest[];
};

export type Area = {
  _id: string;
  name: string;
  city: string;
  description: string;
  isActive: boolean;
  createdAt: string;
};

// An area in the admin list, with the number of requests
export type AdminArea = Area & { requests: number };

export type AreaPage = {
  areas: AdminArea[];
  byStatus: StatusCount[];
  total: number;
  page: number;
  totalPages: number;
};

// One area with the requests that are not finished
export type AreaDetails = AdminArea & { open: number };

// The kilos a recycling center got
export type CenterStats = {
  _id: string;
  name: string;
  received: number;
  recycled: number;
  notRecycled: number;
};

export type RecyclingCenter = CenterStats & {
  address: string;
  isActive: boolean;
  createdAt: string;
};

// A center the operator can choose
export type CenterChoice = { _id: string; name: string };

export type CenterPage = {
  centers: RecyclingCenter[];
  byStatus: StatusCount[];
  total: number;
  page: number;
  totalPages: number;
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
  recyclingCenterId?: string;
  recyclingCenterName?: string;
  processingNotes?: string;
  processingStatus: string;
};

export type Person = { name: string; email: string; phone?: string };

export type CollectionRequest = {
  _id: string;
  requestNumber: string;
  customer: Person;
  operatorId?: string;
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
  updatedAt: string;
};

// The details for the admin
export type AdminRequest = CollectionRequest & { canDelete: boolean };

// An operator the admin can choose, with their pickups on the same day
export type OperatorChoice = {
  _id: string;
  name: string;
  pickups: number;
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

// One month in the admin charts, for example 2026-12
export type MonthStats = { month: string; requests: number; revenue: number; weight: number };

export type CategoryStats = { _id: string; name: string; image?: string; weight: number };

export type AreaStats = {
  _id: string;
  name: string;
  city: string;
  requests: number;
  weight: number;
};

export type AdminStats = {
  customers: number;
  operators: number;
  requests: number;
  pending: number;
  scheduled: number;
  completed: number;
  wasteCollected: number;
  wasteRecycled: number;
  wasteNotRecycled: number;
  revenue: number;
  monthly: MonthStats[];
  byStatus: StatusCount[];
  byCategory: CategoryStats[];
  byArea: AreaStats[];
  byCenter: CenterStats[];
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

export type Notification = {
  _id: string;
  requestNumber: string;
  status: string;
  title: string;
  message: string;
  link: string;
  isRead: boolean;
  createdAt: string;
};

export type NotificationList = { notifications: Notification[]; unread: number; total: number };

export type ChatMessage = { role: 'user' | 'assistant'; text: string };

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
