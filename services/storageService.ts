import { Order, User, UserRole, Product } from "../types";
import { MOCK_ORDERS, MOCK_USERS, MOCK_PRODUCTS } from "../constants";

const ORDERS_KEY = 'ponimo_orders';
const USERS_KEY = 'ponimo_users';
const PRODUCTS_KEY = 'ponimo_products';
const SESSION_KEY = 'ponimo_session';

// Initialize storage with mock data if empty
const initStorage = () => {
  if (!localStorage.getItem(ORDERS_KEY)) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(MOCK_ORDERS));
  }
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(MOCK_USERS));
  }
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(MOCK_PRODUCTS));
  }
};

initStorage();

export const storageService = {
  // --- Orders ---
  getOrders: (): Order[] => {
    const data = localStorage.getItem(ORDERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveOrder: (order: Order): void => {
    const orders = storageService.getOrders();
    const index = orders.findIndex(o => o.id === order.id);
    if (index >= 0) {
      orders[index] = order;
    } else {
      orders.unshift(order);
    }
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  },

  deleteOrder: (id: string): void => {
    const orders = storageService.getOrders();
    const newOrders = orders.filter(o => o.id !== id);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(newOrders));
  },

  // --- Products ---
  getProducts: (): Product[] => {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveProduct: (product: Product): void => {
    const products = storageService.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  deleteProduct: (id: string): void => {
    const products = storageService.getProducts();
    const newProducts = products.filter(p => p.id !== id);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(newProducts));
  },

  // --- Users ---
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: User): void => {
    const users = storageService.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index >= 0) {
      users[index] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  deleteUser: (id: string): void => {
    const users = storageService.getUsers();
    const newUsers = users.filter(u => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(newUsers));
  },

  // --- Auth ---
  login: (username: string, password: string): User | null => {
    const users = storageService.getUsers();
    const user = users.find(u => u.username === username && u.password === password && u.active);
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },

  logout: (): void => {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  },

  // --- System ---
  resetData: (): void => {
    localStorage.removeItem(ORDERS_KEY);
    localStorage.removeItem(USERS_KEY);
    localStorage.removeItem(PRODUCTS_KEY);
    localStorage.removeItem(SESSION_KEY);
    initStorage();
  }
};