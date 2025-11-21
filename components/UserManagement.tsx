import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Plus, Trash2, Shield, User as UserIcon } from 'lucide-react';

interface UserManagementProps {
  users: User[];
  onAddUser: (user: User) => void;
  onDeleteUser: (id: string) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, onAddUser, onDeleteUser }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    password: '',
    role: UserRole.EMPLOYEE
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: `u${Date.now()}`,
      active: true,
      ...formData
    };
    onAddUser(newUser);
    setIsAdding(false);
    setFormData({ fullName: '', username: '', password: '', role: UserRole.EMPLOYEE });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Team Management</h1>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-fade-in">
          <h3 className="text-lg font-semibold mb-4">Create New Login</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Full Name</label>
              <input 
                type="text" required
                className="w-full border rounded px-3 py-2"
                value={formData.fullName}
                onChange={e => setFormData({...formData, fullName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Username</label>
              <input 
                type="text" required
                className="w-full border rounded px-3 py-2"
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Password</label>
              <input 
                type="text" required
                className="w-full border rounded px-3 py-2"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Role</label>
              <select 
                className="w-full border rounded px-3 py-2 bg-white"
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
              >
                <option value={UserRole.EMPLOYEE}>Employee</option>
                <option value={UserRole.SUPER_ADMIN}>Super Admin</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex-1">Save</button>
              <button type="button" onClick={() => setIsAdding(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map(user => (
          <div key={user.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${user.role === UserRole.SUPER_ADMIN ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                {user.role === UserRole.SUPER_ADMIN ? <Shield size={24} /> : <UserIcon size={24} />}
              </div>
              <div>
                <h3 className="font-bold text-gray-800">{user.fullName}</h3>
                <p className="text-sm text-gray-500">@{user.username}</p>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded mt-1 inline-block text-gray-600">{user.role.replace('_', ' ')}</span>
              </div>
            </div>
            {user.username !== 'admin' && ( // Prevent deleting the main admin for demo safety
              <button 
                onClick={() => onDeleteUser(user.id)}
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;