
export type PropertyType = 'flat' | 'plot' | 'room';

export interface Property {
  _id: string;
  title: string;
  description: string;
  type: PropertyType;
  price: number;
  location: string;
  area: string;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  status: string;
  createdAt: string;
}

export interface Lead {
  _id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
