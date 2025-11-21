import React, { useState, useEffect } from 'react';
import { Order, OrderItem, OrderStatus, OrderSource, Product } from '../types';
import { storageService } from '../services/storageService';
import { X, Plus, Trash, Check, Search } from 'lucide-react';

interface OrderFormProps {
  initialOrder?: Order | null;
  currentUserId: string;
  onSave: (order: Order) => void;
  onCancel: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ initialOrder, currentUserId, onSave, onCancel }) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState<OrderStatus>(OrderStatus.PENDING);
  const [orderSource, setOrderSource] = useState<OrderSource>(OrderSource.VISIT);
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<OrderItem[]>([]);
  
  // Inventory State
  const [availableProducts, setAvailableProducts] = useState<Product[]>([]);

  useEffect(() => {
    setAvailableProducts(storageService.getProducts());

    if (initialOrder) {
      setCustomerName(initialOrder.customerName);
      setCustomerPhone(initialOrder.customerPhone);
      setLocation(initialOrder.location);
      setStatus(initialOrder.status);
      setOrderSource(initialOrder.orderSource || OrderSource.VISIT);
      setNotes(initialOrder.notes);
      setItems(initialOrder.items);
    } else {
      // Reset for new order
      setCustomerName('');
      setCustomerPhone('');
      setLocation('');
      setStatus(OrderStatus.PENDING);
      setOrderSource(OrderSource.VISIT);
      setNotes('');
      setItems([{ productId: '', productName: '', quantity: 1, price: 0, size: '' }]);
    }
  }, [initialOrder]);

  const handleProductSelect = (index: number, productId: string) => {
    const product = availableProducts.find(p => p.id === productId);
    if (!product) return;

    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      productId: product.id,
      productName: product.name,
      price: product.price,
      size: product.size,
      quantity: 1 // Reset quantity on product change
    };
    setItems(newItems);
  };

  const handleItemChange = (index: number, field: keyof OrderItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { productId: '', productName: '', quantity: 1, price: 0, size: '' }]);
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !location || items.length === 0) return;
    
    // Filter out empty rows
    const validItems = items.filter(i => i.productName !== '');
    if (validItems.length === 0) {
        alert("Please add at least one valid product");
        return;
    }

    const order: Order = {
      id: initialOrder ? initialOrder.id : `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerPhone,
      location,
      orderSource,
      items: validItems,
      totalAmount: calculateTotal(),
      status,
      notes,
      createdBy: initialOrder ? initialOrder.createdBy : currentUserId,
      createdAt: initialOrder ? initialOrder.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSave(order);
  };

  return (
    <div className="fixed inset-0 bg-gray-900/50 flex justify-center items-center z-50 p-4 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col animate-fade-in-up">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {initialOrder ? 'Edit Order' : 'New Order'}
            </h2>
            <p className="text-sm text-gray-500">Enter complete order details below</p>
          </div>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-400 hover:text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto">
          {/* Customer Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wide">Customer Name *</label>
                <input 
                    required
                    type="text"
                    className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] transition-all outline-none"
                    placeholder="Shop or Person Name"
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                />
                </div>
                <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wide">Phone Number</label>
                <input 
                    type="tel"
                    className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] transition-all outline-none"
                    placeholder="Mobile Number"
                    value={customerPhone}
                    onChange={e => setCustomerPhone(e.target.value)}
                />
                </div>
                <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wide">Location *</label>
                <input 
                    required
                    type="text"
                    className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] transition-all outline-none"
                    placeholder="City or Area"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                />
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wide">Source</label>
                    <select 
                    className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] transition-all outline-none appearance-none"
                    value={orderSource}
                    onChange={e => setOrderSource(e.target.value as OrderSource)}
                    >
                    {Object.values(OrderSource).map(s => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                    </select>
                </div>
            </div>
            <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wide">Status</label>
                 <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 h-full">
                    <div className="space-y-2">
                        {Object.values(OrderStatus).map(s => (
                             <label key={s} className="flex items-center space-x-3 cursor-pointer p-2 hover:bg-white rounded-lg transition-colors">
                                <input 
                                    type="radio" 
                                    name="status"
                                    value={s}
                                    checked={status === s}
                                    onChange={(e) => setStatus(e.target.value as OrderStatus)}
                                    className="form-radio text-[#009ee1] focus:ring-[#009ee1]"
                                />
                                <span className="text-sm text-gray-700 font-medium">{s}</span>
                             </label>
                        ))}
                    </div>
                 </div>
            </div>
          </div>

          {/* Items Section */}
          <div className="bg-gray-50/50 rounded-2xl border border-gray-100 p-5">
            <div className="flex justify-between items-center mb-4">
              <label className="block text-sm font-bold text-gray-800">Order Items</label>
              <button type="button" onClick={addItem} className="text-xs bg-blue-50 text-[#009ee1] px-3 py-1.5 rounded-lg font-bold hover:bg-blue-100 transition-colors flex items-center gap-1">
                <Plus size={14} strokeWidth={3} /> ADD ITEM
              </button>
            </div>
            
            {/* Table Header for Desktop */}
            <div className="hidden md:grid grid-cols-12 gap-3 mb-2 px-3 text-xs font-bold text-gray-400 uppercase">
                <div className="col-span-5">Product</div>
                <div className="col-span-2">Size</div>
                <div className="col-span-2">Qty</div>
                <div className="col-span-2">Price</div>
                <div className="col-span-1"></div>
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm relative group hover:border-[#009ee1]/30 transition-colors">
                  <div className="grid grid-cols-12 gap-3 items-start">
                    {/* Product Select */}
                    <div className="col-span-12 md:col-span-5">
                        <label className="md:hidden text-xs font-bold text-gray-400 mb-1 block">Product</label>
                        <select
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                            value={item.productId}
                            onChange={e => handleProductSelect(idx, e.target.value)}
                        >
                            <option value="">-- Select Product --</option>
                            {availableProducts.map(p => (
                                <option key={p.id} value={p.id}>
                                    {p.name} ({p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'})
                                </option>
                            ))}
                            {item.productId && !availableProducts.find(p => p.id === item.productId) && (
                                <option value={item.productId}>{item.productName} (Legacy)</option>
                            )}
                        </select>
                        {item.productId === '' && (
                            <input 
                                type="text"
                                placeholder="Or type custom name..."
                                className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                                value={item.productName}
                                onChange={e => handleItemChange(idx, 'productName', e.target.value)}
                            />
                        )}
                    </div>
                    
                    {/* Size */}
                    <div className="col-span-4 md:col-span-2">
                       <label className="md:hidden text-xs font-bold text-gray-400 mb-1 block">Size</label>
                      <input 
                        type="text"
                        placeholder="Size"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={item.size}
                        onChange={e => handleItemChange(idx, 'size', e.target.value)}
                      />
                    </div>

                    {/* Qty */}
                    <div className="col-span-4 md:col-span-2">
                      <label className="md:hidden text-xs font-bold text-gray-400 mb-1 block">Qty</label>
                      <input 
                        type="number"
                        placeholder="Qty"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={item.quantity}
                        min="1"
                        onChange={e => handleItemChange(idx, 'quantity', parseInt(e.target.value) || 0)}
                      />
                    </div>

                    {/* Price */}
                    <div className="col-span-4 md:col-span-2">
                      <label className="md:hidden text-xs font-bold text-gray-400 mb-1 block">Price</label>
                      <input 
                        type="number"
                        placeholder="Price"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={item.price}
                        min="0"
                        onChange={e => handleItemChange(idx, 'price', parseFloat(e.target.value) || 0)}
                      />
                    </div>

                    {/* Remove */}
                     <div className="col-span-12 md:col-span-1 flex justify-end pt-1 md:pt-2">
                      <button type="button" onClick={() => removeItem(idx)} className="text-gray-300 hover:text-red-500 transition-colors">
                        <Trash size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-6">
               <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm min-w-[200px]">
                <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Total Amount</p>
                <p className="text-2xl font-bold text-[#009ee1]">₹{calculateTotal().toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wide">Notes</label>
            <textarea 
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] transition-all outline-none"
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Delivery instructions, special requests..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button 
              type="button" 
              onClick={onCancel}
              className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-8 py-3 bg-[#009ee1] rounded-xl text-white font-bold hover:bg-[#008ac4] shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
            >
              <Check size={20} />
              {initialOrder ? 'Update Order' : 'Confirm Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;