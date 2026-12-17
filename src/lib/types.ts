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
