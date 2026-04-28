import React from 'react';

const CardGedung = ({ gedung, onSelect }) => {
  return (
    <div className="group bg-white rounded-[2rem] p-4 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-500 flex flex-col h-full">
      
      {/* Area Foto */}
      <div className="aspect-[16/10] bg-slate-50 rounded-[1.5rem] mb-5 overflow-hidden relative border border-slate-50">
        <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-medium italic text-xs">
          {gedung.foto ? (
            <img 
              src={`http://127.0.0.1:8000/storage/${gedung.foto}`} 
              alt={gedung.nama_gedung} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          ) : (
            <span>Foto {gedung.nama_gedung}</span>
          )}
        </div>
      </div>

      {/* Area Informasi */}
      <div className="px-2 flex flex-col flex-grow">
        <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#00569c] transition-colors">
          {gedung.nama_gedung}
        </h4>
        
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 leading-relaxed italic">
          "{gedung.deskripsi || 'Fasilitas terbaik untuk menunjang kegiatan akademik dan organisasi.'}"
        </p>

        {/* Info Kapasitas & Status */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5 bg-sky-50 text-[#00569c] px-3 py-1.5 rounded-full text-xs font-bold">
            <span>👥</span>
            <span>{gedung.kapasitas} Kursi</span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full text-xs font-bold">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span>Siap Dipinjam</span>
          </div>
        </div>

        {/* Tombol yang memicu fungsi pengecekan login di Katalog.jsx */}
        <button 
          onClick={() => onSelect(gedung)} // Fungsi ini akan lari ke handleSelectGedung di Katalog
          className="w-full bg-slate-900 text-white py-3.5 rounded-2xl font-bold text-sm hover:bg-[#00569c] transition-all transform active:scale-95 flex items-center justify-center gap-2 group/btn shadow-sm mt-auto"
        >
          Lihat Detail Gedung
          <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};

export default CardGedung;