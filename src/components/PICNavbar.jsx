import React from 'react';

const PICNavbar = ({ title }) => {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-40 ml-64">
      <div className="flex flex-col">
        <h2 className="text-xl font-bold text-slate-800 leading-none mb-1">{title}</h2>
        
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-sm font-black text-slate-900">Petugas Sarpras</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-md font-bold uppercase">Aktor PIC</span>
        </div>
        <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-100">
           P
        </div>
      </div>
    </header>
  );
};

export default PICNavbar;