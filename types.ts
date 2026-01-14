export type UserRole = 'buyer' | 'seller' | 'admin';
export type UserStatus = 'active' | 'suspended' | 'pending';

export interface Address {
  id: string;
  fullName: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus; // New field
  addresses: Address[];
  storeName?: string; // For sellers
}

export interface StoreProfile {
  id: string;
  name: string;
  description: string;
  bannerUrl?: string;
  logoUrl?: string;
  policies?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  sellerId: string;
  active: boolean;
  status: 'draft' | 'published' | 'archived';
}

export interface CartItem extends Product {
  quantity: number;
  selectedVariant?: {
    name: string;
    value: string;
  };
}

export type PaymentMethod = 'credit_card' | 'pix';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shippingCost: number;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  userId?: string;
}

// Navigation Item Type
export interface NavItem {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  active?: boolean;
}
