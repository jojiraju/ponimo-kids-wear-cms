import { Order, OrderStatus, OrderSource, User, UserRole, Product } from "./types";

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    username: 'admin',
    fullName: 'Ponimo Admin',
    role: UserRole.SUPER_ADMIN,
    active: true,
    password: 'admin' 
  },
  {
    id: 'u2',
    username: 'arun',
    fullName: 'Arun Kumar',
    role: UserRole.EMPLOYEE,
    active: true,
    password: '123'
  },
  {
    id: 'u3',
    username: 'deepa',
    fullName: 'Deepa Menon',
    role: UserRole.EMPLOYEE,
    active: true,
    password: '123'
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Cotton Frock (Flower Pattern)',
    sku: 'FRK-001',
    price: 450,
    stock: 150,
    category: 'Frocks',
    size: '2-3Y'
  },
  {
    id: 'p2',
    name: 'Denim Shorts',
    sku: 'DNM-005',
    price: 350,
    stock: 80,
    category: 'Bottoms',
    size: '4-5Y'
  },
  {
    id: 'p3',
    name: 'Party Wear Suit',
    sku: 'SUIT-102',
    price: 1200,
    stock: 25,
    category: 'Sets',
    size: '6-7Y'
  },
  {
    id: 'p4',
    name: 'Printed T-Shirt (Blue)',
    sku: 'TSH-009',
    price: 250,
    stock: 200,
    category: 'Tops',
    size: '3-4Y'
  },
  {
    id: 'p5',
    name: 'Cotton Pajama Set',
    sku: 'PJ-003',
    price: 550,
    stock: 60,
    category: 'Sleepwear',
    size: '2-3Y'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    customerName: 'Lakshmi Textiles',
    customerPhone: '9876543210',
    location: 'Kochi',
    orderSource: OrderSource.VISIT,
    items: [
      { productId: 'p1', productName: 'Cotton Frock (Flower)', quantity: 50, price: 450, size: 'M' },
      { productId: 'p2', productName: 'Denim Shorts', quantity: 30, price: 350, size: 'L' }
    ],
    totalAmount: 33000,
    status: OrderStatus.PENDING,
    notes: 'Urgent delivery required before Onam.',
    createdBy: 'u2',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'ORD-1002',
    customerName: 'Baby World',
    customerPhone: '9876512345',
    location: 'Trivandrum',
    orderSource: OrderSource.WHATSAPP,
    items: [
      { productId: 'p3', productName: 'Party Wear Suit', quantity: 20, price: 1200, size: 'S' }
    ],
    totalAmount: 24000,
    status: OrderStatus.DELIVERED,
    notes: '',
    createdBy: 'u3',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString()
  },
  {
    id: 'ORD-1003',
    customerName: 'Kids Corner',
    customerPhone: '9844512345',
    location: 'Kozhikode',
    orderSource: OrderSource.CALL,
    items: [
      { productId: 'p1', productName: 'Cotton Frock (Flower)', quantity: 100, price: 400, size: 'All' }
    ],
    totalAmount: 40000,
    status: OrderStatus.PROCESSING,
    notes: 'Bulk discount applied.',
    createdBy: 'u2',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString()
  }
];