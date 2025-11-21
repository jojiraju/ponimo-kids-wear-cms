import React, { useState, useEffect } from 'react';
import { User, Order, UserRole, Product } from './types';
import { storageService } from './services/storageService';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import OrderList from './components/OrderList';
import ProductList from './components/ProductList';
import OrderForm from './components/OrderForm';
import UserManagement from './components/UserManagement';
import Toast, { ToastType } from './components/Toast';
import { Menu, RotateCcw, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  // Global State
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // UI State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  
  // Login Form State
  const [loginUser, setLoginUser] = useState('admin');
  const [loginPass, setLoginPass] = useState('admin');
  const [loginError, setLoginError] = useState('');

  // Load Data on Mount
  useEffect(() => {
    const currentUser = storageService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      loadData();
    }
  }, []);

  const loadData = () => {
    setOrders(storageService.getOrders());
    setUsers(storageService.getUsers());
    setProducts(storageService.getProducts());
  };

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const loggedUser = storageService.login(loginUser, loginPass);
    if (loggedUser) {
      setUser(loggedUser);
      loadData();
      setLoginError('');
      showToast(`Welcome back, ${loggedUser.fullName}!`, 'success');
    } else {
      setLoginError('Invalid credentials. Try admin/admin or arun/123');
    }
  };

  const handleLogout = () => {
    storageService.logout();
    setUser(null);
    setToast(null);
  };

  const handleResetData = () => {
    if(window.confirm("This will reset all data to the initial demo state. Continue?")) {
      storageService.resetData();
      setLoginUser('admin');
      setLoginPass('admin');
      setLoginError('');
      alert("Data reset successfully. Please sign in.");
    }
  };

  // Order Actions
  const handleSaveOrder = (order: Order) => {
    const isEdit = !!editingOrder;
    storageService.saveOrder(order);
    loadData();
    setShowOrderForm(false);
    setEditingOrder(null);
    showToast(isEdit ? 'Order updated successfully' : 'Order created successfully', 'success');
  };

  const handleDeleteOrder = (id: string) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      storageService.deleteOrder(id);
      loadData();
      showToast('Order deleted successfully', 'delete');
    }
  };

  const openEditOrder = (order: Order) => {
    setEditingOrder(order);
    setShowOrderForm(true);
  };

  // Product Actions
  const handleSaveProduct = (product: Product) => {
    storageService.saveProduct(product);
    loadData();
    showToast(`${product.name} saved successfully`, 'success');
  };

  const handleDeleteProduct = (id: string) => {
     if (window.confirm('Are you sure you want to delete this product?')) {
        storageService.deleteProduct(id);
        loadData();
        showToast('Product removed from inventory', 'delete');
     }
  };

  // User Actions
  const handleAddUser = (newUser: User) => {
    storageService.saveUser(newUser);
    loadData();
    showToast(`${newUser.fullName} added to the team`, 'success');
  };

  const handleDeleteUser = (id: string) => {
    if (window.confirm('Remove this user access?')) {
      storageService.deleteUser(id);
      loadData();
      showToast('User removed successfully', 'info');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-blue-50/50 flex items-center justify-center p-4">
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl max-w-md w-full border border-white/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#009ee1] to-cyan-400"></div>
          
          <div className="text-center mb-8">
            <img 
              src="https://www.ponimokidswear.com/assets/img/logo.png" 
              alt="Ponimo" 
              className="h-24 mx-auto mb-6 object-contain hover:scale-105 transition-transform duration-300" 
            />
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back!</h1>
            <p className="text-gray-500 mt-2 text-sm">Sign in to access your order dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="relative group">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#009ee1] transition-colors" size={18} />
              <input 
                type="text" 
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none transition-all bg-gray-50 focus:bg-white"
                value={loginUser}
                onChange={e => setLoginUser(e.target.value)}
                placeholder="Username"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#009ee1] transition-colors" size={18} />
              <input 
                type="password" 
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none transition-all bg-gray-50 focus:bg-white"
                value={loginPass}
                onChange={e => setLoginPass(e.target.value)}
                placeholder="Password"
              />
            </div>
            
            {loginError && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                {loginError}
              </div>
            )}
            
            <button type="submit" className="w-full bg-gradient-to-r from-[#009ee1] to-cyan-600 text-white py-3 rounded-xl font-semibold hover:from-[#008ac4] hover:to-cyan-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group">
              Sign In
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          
          <div className="mt-8 border-t border-gray-100 pt-6">
            <button 
              onClick={handleResetData}
              className="w-full flex items-center justify-center gap-2 text-xs text-gray-400 hover:text-[#009ee1] transition-colors"
            >
              <RotateCcw size={12} />
              Reset Demo Data
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-center relative z-10 shadow-sm">
          <button onClick={() => setSidebarOpen(true)} className="absolute left-4 text-gray-600 p-2 hover:bg-gray-100 rounded-full">
            <Menu size={24} />
          </button>
          <img 
            src="https://www.ponimokidswear.com/assets/img/logo.png" 
            alt="Ponimo" 
            className="h-12 w-auto object-contain" 
          />
        </header>

        <main className="flex-1 overflow-y-auto bg-gray-50 scrollbar-hide">
          {activeTab === 'dashboard' && <Dashboard orders={orders} />}
          
          {activeTab === 'orders' && (
            <OrderList 
              orders={orders} 
              onEdit={openEditOrder} 
              onDelete={handleDeleteOrder}
              onAdd={() => { setEditingOrder(null); setShowOrderForm(true); }}
            />
          )}

          {activeTab === 'inventory' && (
            <ProductList 
              products={products}
              onSave={handleSaveProduct}
              onDelete={handleDeleteProduct}
            />
          )}
          
          {activeTab === 'users' && user.role === UserRole.SUPER_ADMIN && (
            <UserManagement 
              users={users} 
              onAddUser={handleAddUser}
              onDeleteUser={handleDeleteUser}
            />
          )}
        </main>
      </div>

      {showOrderForm && (
        <OrderForm 
          initialOrder={editingOrder}
          currentUserId={user.id}
          onSave={handleSaveOrder}
          onCancel={() => setShowOrderForm(false)}
        />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
};

export default App;