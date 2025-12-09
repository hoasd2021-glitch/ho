
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  brand?: string;
  description: string;
  detailedDescription?: string;
  images: string[];
  stock: number;
  colors?: string[];
  sizes?: string[];
  rating?: number;
  reviewsCount?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum ViewState {
  HOME = 'HOME',
  PRODUCT_DETAILS = 'PRODUCT_DETAILS',
  CART = 'CART',
  ADMIN = 'ADMIN',
  FAVORITES = 'FAVORITES'
}

export type Currency = 'SAR' | 'USD';
