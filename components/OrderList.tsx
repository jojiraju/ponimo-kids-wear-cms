import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { Search, Filter, Plus, MessageCircle, Trash2, Edit, FileText } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import InvoiceModal from './InvoiceModal';

interface OrderListProps {
  orders: Order[];
  onEdit: (order: Order) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

const OrderList: React.FC<OrderListProps> = ({ orders, onEdit, onDelete, onAdd }) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [generatingMsgId, setGeneratingMsgId] = useState<string | null>(null);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'ALL' || order.status === filterStatus;
    const matchesSearch = 
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleWhatsApp = async (order: Order) => {
    setGeneratingMsgId(order.id);
    const message = await geminiService.generateWhatsAppMessage(order);
    setGeneratingMsgId(null);
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${order.customerPhone}?text=${encodedMessage}`, '_blank');
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'bg-amber-100 text-amber-800';
      case OrderStatus.PROCESSING: return 'bg-blue-100 text-blue-800';
      case OrderStatus.DELIVERED: return 'bg-emerald-100 text-emerald-800';
      case OrderStatus.CANCELLED: return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Orders Management</h1>
          <p className="text-gray-500 text-sm">Manage and track all customer orders</p>
        </div>
        <button 
          onClick={onAdd}
          className="w-full sm:w-auto bg-[#009ee1] text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-[#008ac4] transition-colors shadow-lg shadow-blue-200 font-medium"
        >
          <Plus size={18} />
          New Order
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by Customer, Location, or ID..." 
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009ee1]/50 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative min-w-[180px]">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <select 
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009ee1]/50 appearance-none bg-white"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            {Object.values(OrderStatus).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase font-semibold tracking-wider">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-[#e0f6ff]/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-800">{order.customerName}</div>
                    <div className="text-xs text-gray-500">{order.customerPhone}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.location}</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{order.totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-1">
                    <button onClick={() => setSelectedInvoiceOrder(order)} className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-colors" title="View Invoice">
                      <FileText size={18} />
                    </button>
                    <button onClick={() => handleWhatsApp(order)} className="text-emerald-500 hover:text-emerald-700 hover:bg-emerald-50 p-2 rounded-full transition-colors" disabled={generatingMsgId === order.id}>
                      <MessageCircle size={18} className={generatingMsgId === order.id ? "animate-pulse" : ""} />
                    </button>
                    <button onClick={() => onEdit(order)} className="text-[#009ee1] hover:text-[#008ac4] hover:bg-blue-50 p-2 rounded-full transition-colors">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => onDelete(order.id)} className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-full transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {filteredOrders.map(order => (
          <div key={order.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-gray-800 text-lg">{order.customerName}</h3>
                <p className="text-xs text-gray-500 font-medium">{order.id} • {order.location}</p>
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            
            <div className="flex justify-between items-end border-t border-gray-100 pt-4 mt-2">
              <div>
                <p className="text-xs text-gray-400 uppercase font-semibold">Total Amount</p>
                <p className="text-xl font-bold text-[#009ee1]">₹{order.totalAmount.toLocaleString()}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setSelectedInvoiceOrder(order)} className="p-2 bg-gray-50 text-gray-600 rounded-xl">
                   <FileText size={20} />
                </button>
                <button onClick={() => handleWhatsApp(order)} className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                  <MessageCircle size={20} className={generatingMsgId === order.id ? "animate-pulse" : ""} />
                </button>
                <button onClick={() => onEdit(order)} className="p-2 bg-blue-50 text-[#009ee1] rounded-xl">
                  <Edit size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400 bg-white rounded-2xl border border-gray-100 border-dashed">
          <Search size={48} className="mb-4 opacity-20" />
          <p className="text-lg font-medium text-gray-500">No orders found</p>
          <p className="text-sm">Try changing your search or filter criteria</p>
        </div>
      )}

      {selectedInvoiceOrder && (
        <InvoiceModal order={selectedInvoiceOrder} onClose={() => setSelectedInvoiceOrder(null)} />
      )}
    </div>
  );
};

export default OrderList;