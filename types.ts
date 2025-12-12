export interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  sizes: string[];
  rating: number;
  reviews: number;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface User {
  name: string;
  email: string;
}

export type PaymentMethod = 'bkash' | 'nagad' | 'cod';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethod;
  date: string;
  status: 'pending' | 'confirmed' | 'delivered';
}