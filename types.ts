export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  EMPLOYEE = 'EMPLOYEE'
}

export enum OrderStatus {
  PENDING = 'Pending',
  PROCESSING = 'Processing',
  SHIPPED = 'Shipped',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export enum OrderSource {
  WHATSAPP = 'WhatsApp',
  CALL = 'Phone Call',
  VISIT = 'Direct Visit',
  OTHER = 'Other'
}

export interface User {
  id: string;
  username: string;
  password?: string; // In a real app, this would be hashed
  fullName: string;
  role: UserRole;
  active: boolean;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  size: string; // e.g., "2-3Y", "S", "M"
  image?: string; // Optional URL
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  size: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  location: string; // Area in Kerala
  orderSource: OrderSource;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  notes: string;
  createdBy: string; // User ID
  createdAt: string; // ISO Date
  updatedAt: string; // ISO Date
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  topLocation: string;
}