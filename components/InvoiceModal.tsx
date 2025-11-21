import React from 'react';
import { Order } from '../types';
import { X, Printer } from 'lucide-react';

interface InvoiceModalProps {
  order: Order;
  onClose: () => void;
}

const InvoiceModal: React.FC<InvoiceModalProps> = ({ order, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 flex justify-center items-center z-50 p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl flex flex-col">
        {/* Header - No Print */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200 print:hidden bg-gray-50 rounded-t-2xl">
          <h2 className="text-lg font-bold text-gray-800">Order Invoice</h2>
          <div className="flex gap-2">
            <button 
              onClick={handlePrint} 
              className="flex items-center gap-2 bg-[#009ee1] text-white px-4 py-2 rounded-lg hover:bg-[#008ac4] transition-colors text-sm font-medium shadow-md shadow-blue-200"
            >
              <Printer size={16} /> Print Invoice
            </button>
            <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Content */}
        <div className="p-8 bg-white print:p-0" id="printable-invoice">
          <div className="text-center border-b-2 border-gray-100 pb-8 mb-8">
            <img 
              src="https://www.ponimokidswear.com/assets/img/logo.png" 
              alt="Ponimo Kids Wear" 
              className="h-20 mx-auto mb-4 object-contain"
            />
            <p className="text-sm text-gray-500 tracking-widest uppercase font-semibold">Premium Kids Wear</p>
            <p className="text-xs text-gray-400 mt-2">Kerala, India • +91 9876543210</p>
          </div>

          <div className="flex justify-between mb-8">
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold mb-2">Billed To</p>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{order.customerName}</h3>
              <p className="text-gray-600 text-sm">{order.location}</p>
              <p className="text-gray-600 text-sm">{order.customerPhone}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 uppercase font-bold mb-2">Invoice Details</p>
              <p className="text-gray-800 text-sm"><span className="font-medium">Order #:</span> {order.id}</p>
              <p className="text-gray-800 text-sm"><span className="font-medium">Date:</span> {new Date(order.createdAt).toLocaleDateString()}</p>
              <p className="text-gray-800 text-sm"><span className="font-medium">Source:</span> {order.orderSource}</p>
            </div>
          </div>

          <table className="w-full mb-8">
            <thead>
              <tr className="bg-gray-50 border-y border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-bold text-gray-600 uppercase tracking-wide">Item</th>
                <th className="text-center py-3 px-4 text-xs font-bold text-gray-600 uppercase tracking-wide">Size</th>
                <th className="text-center py-3 px-4 text-xs font-bold text-gray-600 uppercase tracking-wide">Qty</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-600 uppercase tracking-wide">Price</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-600 uppercase tracking-wide">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {order.items.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-4 px-4 text-gray-900 font-medium">{item.productName}</td>
                  <td className="py-4 px-4 text-center text-gray-600">{item.size}</td>
                  <td className="py-4 px-4 text-center text-gray-600">{item.quantity}</td>
                  <td className="py-4 px-4 text-right text-gray-600">₹{item.price}</td>
                  <td className="py-4 px-4 text-right font-bold text-gray-900">₹{item.quantity * item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end mb-8">
            <div className="w-64 bg-blue-50/50 p-5 rounded-xl border border-blue-100">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Subtotal</span>
                <span className="font-medium text-gray-900">₹{order.totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-blue-200 pt-3 mt-2">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-lg font-bold text-[#009ee1]">₹{order.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {order.notes && (
            <div className="border-t border-gray-100 pt-6">
              <p className="text-xs text-gray-400 font-bold uppercase mb-2">Additional Notes</p>
              <p className="text-sm text-gray-600 italic bg-gray-50 p-3 rounded-lg border border-gray-100">{order.notes}</p>
            </div>
          )}

          <div className="mt-12 text-center text-xs text-gray-400 print:mt-24">
            <p className="font-medium text-[#009ee1] mb-1">Thank you for shopping with Ponimo Kids Wear!</p>
            <p>For any inquiries, please contact support.</p>
          </div>
        </div>
      </div>
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-invoice, #printable-invoice * {
            visibility: visible;
          }
          #printable-invoice {
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            padding: 20px;
            margin: 0;
            background: white;
            z-index: 9999;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default InvoiceModal;