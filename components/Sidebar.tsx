import React from 'react';
import { User, UserRole } from '../types';
import { LayoutDashboard, ShoppingBag, Users, LogOut, X, PackageOpen } from 'lucide-react';

interface SidebarProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, activeTab, setActiveTab, onLogout, isOpen, toggleSidebar }) => {
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, allowed: [UserRole.SUPER_ADMIN, UserRole.EMPLOYEE] },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, allowed: [UserRole.SUPER_ADMIN, UserRole.EMPLOYEE] },
    { id: 'inventory', label: 'Inventory', icon: PackageOpen, allowed: [UserRole.SUPER_ADMIN, UserRole.EMPLOYEE] },
    { id: 'users', label: 'Team', icon: Users, allowed: [UserRole.SUPER_ADMIN] },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed lg:static inset-y-0 left-0 w-64 bg-white border-r border-gray-200 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200 z-30 flex flex-col shadow-xl lg:shadow-none`}>
        <div className="h-24 flex items-center justify-center relative px-4 border-b border-gray-50">
          <img 
            src="https://www.ponimokidswear.com/assets/img/logo.png" 
            alt="Ponimo Kids Wear" 
            className="h-16 w-auto object-contain"
          />
          <button className="lg:hidden absolute right-4 text-gray-400 hover:text-gray-600" onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 py-6 px-4 space-y-2">
          <p className="text-xs font-semibold text-gray-400 uppercase px-2 mb-2 tracking-wider">Menu</p>
          {menuItems.filter(item => item.allowed.includes(user.role)).map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); toggleSidebar(); }}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 font-medium ${
                activeTab === item.id 
                  ? 'bg-[#e0f6ff] text-[#009ee1] shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon size={20} className={activeTab === item.id ? "text-[#009ee1]" : "text-gray-400"} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#009ee1] font-bold shadow-sm">
              {user.fullName.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-gray-800 truncate">{user.fullName}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role.toLowerCase().replace('_', ' ')}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm text-gray-500 hover:text-[#009ee1] hover:bg-[#e0f6ff] rounded-xl transition-colors mt-2"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;