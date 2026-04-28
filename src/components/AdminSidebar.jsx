import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', path: '/superadmin/dashboard', icon: '📊' },
    { name: 'Kelola Gedung', path: '/superadmin/gedung', icon: '🏢' },
    { name: 'Akun PIC Gedung', path: '/superadmin/pic', icon: '🔑' },,
  ];

  return (
    <div className="w-64 bg-slate-900 min-h-screen text-white flex flex-col fixed left-0 top-0 shadow-2xl">
      <div className="p-8 border-b border-slate-800">
        <h1 className="text-xl font-black tracking-tighter">
          GANESHA<span className="text-blue-500">ADMIN</span>
        </h1>
        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Super Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              location.pathname === item.path 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-bold text-sm">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <Link to="/login" className="flex items-center gap-2 text-xs text-rose-400 font-bold hover:text-rose-300">
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
};

export default AdminSidebar;