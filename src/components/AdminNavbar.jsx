import React from 'react';

const AdminNavbar = ({ title }) => {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-40 w-full">
      <h2 className="text-xl font-bold text-slate-800 leading-none mb-1">{title}</h2>
      
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-sm font-black text-slate-900">Martinayani</span>
          <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-md font-bold uppercase">Super Admin</span>
        </div>
        <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
           <img src="https://ui-avatars.com/api/?name=Martinayani&background=00569c&color=fff" alt="Profile" />
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;