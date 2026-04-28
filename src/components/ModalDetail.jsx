const ModalDetail = ({ gedung, onClose }) => {
  if (!gedung) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay Gelap */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Konten Modal */}
      <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-red-50 hover:text-red-500 transition-colors z-10"
        >
          ✕
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Sisi Gambar */}
          <div className="md:w-1/2 bg-sky-50 flex items-center justify-center p-10 border-r border-slate-100">
            <span className="text-6xl text-sky-200">🏫</span>
          </div>

          {/* Sisi Info */}
          <div className="md:w-1/2 p-8 md:p-10">
            <span className="text-[#00569c] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Detail Gedung</span>
            <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">{gedung.nama_gedung}</h2>
            
            <div className="space-y-4 mb-8 text-slate-600">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center">👥</span>
                <span className="text-sm">Kapasitas Maksimal <strong>{gedung.kapasitas} orang</strong></span>
              </div>
              <p className="text-sm leading-relaxed border-l-4 border-sky-100 pl-4 italic">
                {gedung.deskripsi || "Gedung ini merupakan fasilitas resmi Universitas Pendidikan Ganesha yang dapat digunakan untuk kegiatan akademik maupun non-akademik sesuai prosedur."}
              </p>
            </div>

            <button className="w-full bg-[#00569c] text-white py-4 rounded-2xl font-bold shadow-lg shadow-sky-100 hover:bg-[#003f75] transition-all transform active:scale-95">
              Booking Gedung Ini
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetail;