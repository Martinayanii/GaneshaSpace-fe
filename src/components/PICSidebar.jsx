import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const PICSidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', path: '/pic/dashboard', icon: '🏠' },
    { name: 'Verifikasi Booking', path: '/pic/verifikasi', icon: '📝' },
    { name: 'Riwayat Selesai', path: '/pic/riwayat', icon: '📁' },
  ];

  return (
    <div className="w-64 bg-emerald-950 min-h-screen text-white flex flex-col fixed left-0 top-0 shadow-2xl z-50">
      <div className="p-8 border-b border-emerald-900">
        <h1 className="text-xl font-black tracking-tighter">
          GANESHA<span className="text-emerald-400">PIC</span>
        </h1>
        <p className="text-[10px] text-emerald-500 font-bold uppercase mt-1">Fasilitas & Sarpras</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              location.pathname === item.path 
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' 
              : 'text-emerald-400/60 hover:bg-emerald-900 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-bold text-sm">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-emerald-900">
        <Link to="/login" className="flex items-center gap-2 text-xs text-rose-400 font-bold hover:text-rose-300">
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
};

export default PICSidebar;