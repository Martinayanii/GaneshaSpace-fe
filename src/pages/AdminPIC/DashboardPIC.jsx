import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PICSidebar from '../../components/PICSidebar';
import PICNavbar from '../../components/PICNavbar';

const DashboardPIC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    total: 0
  });
  const [loading, setLoading] = useState(true);

  // 1. SINKRONISASI API: Gunakan endpoint khusus PIC
  const fetchStats = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      // Wajib panggil /api/pic/bookings agar filter gedung otomatis jalan di backend
      const res = await fetch('http://127.0.0.1:8000/api/pic/bookings', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      
      if (!res.ok) throw new Error("Gagal mengambil data");
      
      const data = await res.json();
      
      // Filter status berdasarkan bahasa yang kita gunakan di DB (disetujui & pending)
      const pendingCount = data.filter(b => b.status === 'pending').length;
      const approvedCount = data.filter(b => b.status === 'disetujui').length;
      
      setStats({
        pending: pendingCount,
        approved: approvedCount,
        total: data.length
      });
    } catch (error) {
      console.error("Gagal memuat statistik PIC:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    { title: 'Perlu Verifikasi', value: stats.pending, icon: '⏳', color: 'bg-amber-500' },
    { title: 'Booking Disetujui', value: stats.approved, icon: '✅', color: 'bg-emerald-500' },
    { title: 'Total Pengajuan', value: stats.total, icon: '📊', color: 'bg-blue-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <PICSidebar />
      <div className="flex-1">
        <PICNavbar title="Dashboard PIC Gedung" />
        
        <main className="p-10 ml-64">
          <div className="mb-10 text-left">
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">
              Selamat Datang, {localStorage.getItem('user_name') || 'Petugas'}!
            </h3>
            <p className="text-slate-500 text-sm font-medium">
              Berikut ringkasan aktivitas verifikasi untuk area tugas Anda.
            </p>
          </div>

          {/* STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {cards.map((card, index) => (
              <div key={index} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center gap-6 transition-all hover:shadow-xl group">
                <div className={`${card.color} w-16 h-16 rounded-[1.5rem] flex-shrink-0 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform text-white`}>
                  {card.icon}
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{card.title}</p>
                  <h4 className="text-3xl font-black text-slate-800">
                    {loading ? '...' : card.value}
                  </h4>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* INSTRUKSI KERJA */}
            <div className="lg:col-span-3 bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100 text-left">
               <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                 <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
                 Panduan Verifikasi PIC
               </h3>
               <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex-shrink-0 flex items-center justify-center font-bold text-xs">1</div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">Cek menu <b>Verifikasi</b> untuk melihat permohonan baru dari Ormawa.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex-shrink-0 flex items-center justify-center font-bold text-xs">2</div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">Pastikan dokumen surat izin sudah sesuai dengan agenda kegiatan.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex-shrink-0 flex items-center justify-center font-bold text-xs">3</div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">Data yang Anda setujui akan langsung tampil di kalender publik.</p>
                  </div>
               </div>
            </div>

            {/* AKSI CEPAT */}
            <div className="lg:col-span-2 bg-emerald-950 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between text-left">
               <div className="relative z-10">
                 <h3 className="text-lg font-bold mb-4 tracking-tight">Mulai Bekerja</h3>
                 <p className="text-xs text-emerald-400/80 mb-8 leading-relaxed font-medium">
                   Saat ini terdapat <b className="text-white text-sm">{stats.pending} permohonan</b> yang menunggu keputusan Anda.
                 </p>
               </div>
               
               <button 
                 onClick={() => navigate('/pic/verifikasi')}
                 className="relative z-10 w-full bg-emerald-500 hover:bg-emerald-600 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-between px-8 group shadow-lg shadow-emerald-900/40 active:scale-95"
               >
                 <span>Proses Antrean</span>
                 <span className="group-hover:translate-x-2 transition-transform font-normal text-lg">→</span>
               </button>
               
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-800 rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPIC;