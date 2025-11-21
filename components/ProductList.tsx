import React, { useState } from 'react';
import { Product } from '../types';
import { Search, Plus, Trash2, Edit, Package, Tag, Ruler } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onSave: (product: Product) => void;
  onDelete: (id: string) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onSave, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '', sku: '', price: 0, stock: 0, category: '', size: ''
  });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({ name: '', sku: '', price: 0, stock: 0, category: '', size: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const productToSave: Product = {
      id: editingProduct ? editingProduct.id : `p${Date.now()}`,
      name: formData.name!,
      sku: formData.sku || `SKU-${Date.now()}`,
      price: Number(formData.price),
      stock: Number(formData.stock),
      category: formData.category || 'General',
      size: formData.size || 'Free Size',
      image: formData.image
    };

    onSave(productToSave);
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Inventory Management</h1>
          <p className="text-gray-500 text-sm">Manage products, stock levels, and pricing</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="w-full sm:w-auto bg-[#009ee1] text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-[#008ac4] transition-colors shadow-lg shadow-blue-200 font-medium"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 relative">
        <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search by Name, SKU, or Category..." 
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009ee1]/50 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow relative group">
            <div className="flex justify-between items-start mb-3">
               <div className="bg-blue-50 p-2 rounded-lg text-[#009ee1]">
                  <Package size={24} />
               </div>
               <div className="text-right">
                  <p className="text-lg font-bold text-gray-800">₹{product.price.toLocaleString()}</p>
                  <p className="text-xs text-gray-400 font-medium">Stock: {product.stock}</p>
               </div>
            </div>
            <h3 className="font-bold text-gray-800 mb-1 line-clamp-1" title={product.name}>{product.name}</h3>
            <div className="flex gap-2 text-xs text-gray-500 mb-4">
               <span className="bg-gray-100 px-2 py-1 rounded flex items-center gap-1"><Tag size={10} /> {product.sku}</span>
               <span className="bg-gray-100 px-2 py-1 rounded flex items-center gap-1"><Ruler size={10} /> {product.size}</span>
            </div>
            
            <div className="mt-auto flex gap-2 border-t border-gray-100 pt-3">
               <button onClick={() => handleOpenModal(product)} className="flex-1 bg-gray-50 text-gray-600 py-2 rounded-lg text-sm font-medium hover:bg-[#e0f6ff] hover:text-[#009ee1] transition-colors flex justify-center items-center gap-2">
                  <Edit size={14} /> Edit
               </button>
               <button onClick={() => onDelete(product.id)} className="bg-red-50 text-red-500 p-2 rounded-lg hover:bg-red-100 transition-colors">
                  <Trash2 size={18} />
               </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 border-dashed">
           <Package size={48} className="mx-auto text-gray-200 mb-3" />
           <p className="text-gray-500">No products found matching your search.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900/50 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
             <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><Trash2 size={0} /><span className="text-2xl">×</span></button>
             </div>
             <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Product Name *</label>
                   <input 
                     required type="text" 
                     className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                     value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                   />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">SKU / Code</label>
                      <input 
                        type="text" 
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})}
                      />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Category</label>
                      <input 
                        type="text" 
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
                        list="categories"
                      />
                      <datalist id="categories">
                        <option value="Frocks" />
                        <option value="Tops" />
                        <option value="Bottoms" />
                        <option value="Sets" />
                        <option value="Sleepwear" />
                      </datalist>
                   </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price (₹) *</label>
                      <input 
                        required type="number" 
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                      />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Stock</label>
                      <input 
                        type="number" 
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})}
                      />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Size</label>
                      <input 
                        type="text" 
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#009ee1]/20 focus:border-[#009ee1] outline-none"
                        value={formData.size} onChange={e => setFormData({...formData, size: e.target.value})}
                      />
                   </div>
                </div>

                <div className="pt-4 flex gap-3">
                   <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50">Cancel</button>
                   <button type="submit" className="flex-1 py-3 rounded-xl bg-[#009ee1] text-white font-bold hover:bg-[#008ac4] shadow-lg shadow-blue-200">Save Product</button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;