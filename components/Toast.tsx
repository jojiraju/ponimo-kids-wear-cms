import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X, Info, Trash2 } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'delete';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200',
    delete: 'bg-gray-800 text-white border-gray-700'
  };

  const icons = {
    success: <CheckCircle size={18} className="text-green-600" />,
    error: <AlertCircle size={18} className="text-red-600" />,
    info: <Info size={18} className="text-blue-600" />,
    delete: <Trash2 size={18} className="text-red-400" />
  };

  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-xl border ${styles[type]} animate-fade-in-up transition-all max-w-sm w-full md:w-auto`}>
      <div className="flex-shrink-0">
        {icons[type]}
      </div>
      <p className="font-medium text-sm flex-1">{message}</p>
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100 transition-opacity">
        <X size={16} />
      </button>
    </div>
  );
};

export default Toast;