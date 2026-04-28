import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import AdminNavbar from '../../components/AdminNavbar';

const DashboardSuper = () => {
  const navigate = useNavigate();
  
  // Ambil nama admin dari localStorage
  const adminName = localStorage.getItem('user_name') || 'Super Admin';

  const [stats, setStats] = useState({
    totalGedung: 0,
    totalPIC: 0,
    totalBooking: 0,
  });

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { 
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json' 
      };

      // 1. Ambil data gedung
      const resGedung = await fetch('http://127.0.0.1:8000/api/buildings', { headers });
      const dataGedung = await resGedung.json();
      
      // 2. Ambil data booking
      const resBooking = await fetch('http://127.0.0.1:8000/api/bookings', { headers });
      const dataBooking = await resBooking.json();

      // 3. Ambil data PIC (Menggunakan rute yang sudah kita buat sebelumnya)
      const resPIC = await fetch('http://127.0.0.1:8000/api/users-pic', { headers });
      const dataPIC = await resPIC.json();

      setStats({
        totalGedung: Array.isArray(dataGedung) ? dataGedung.length : 0,
        totalPIC: Array.isArray(dataPIC) ? dataPIC.length : 0,
        totalBooking: Array.isArray(dataBooking) ? dataBooking.length : 0
      });
    } catch (error) {
      console.error("Gagal sinkronisasi data dashboard:", error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    { title: 'Total Fasilitas', value: stats.totalGedung, icon: '🏢', color: 'bg-blue-600', shadow: 'shadow-blue-100' },
    { title: 'Akun PIC Aktif', value: stats.totalPIC, icon: '🔑', color: 'bg-indigo-600', shadow: 'shadow-indigo-100' },
    { title: 'Aktivitas Booking', value: stats.totalBooking, icon: '📊', color: 'bg-slate-800', shadow: 'shadow-slate-200' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <AdminSidebar />
      
      <div className="flex-1 ml-64">
        <AdminNavbar title="Dashboard Control Panel" />
        
        {/* Konten Utama - Menggunakan margin-left agar tidak tertutup Sidebar */}
        <main className="p-10">
          {/* WELCOME SECTION */}
          <div className="mb-10">
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">
              Selamat Datang, {adminName}!
            </h3>
            <p className="text-slate-500 text-sm font-medium">
              Kendali penuh infrastruktur GaneshaSpace berada di tangan Anda hari ini.
            </p>
          </div>

          {/* STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {cards.map((card, index) => (
              <div key={index} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center gap-6 transition-all hover:scale-[1.02] group">
                <div className={`${card.color} w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl shadow-lg ${card.shadow} group-hover:rotate-6 transition-transform text-white`}>
                  {card.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{card.title}</p>
                  <h4 className="text-3xl font-black text-slate-800">{card.value}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* TUGAS UTAMA SUPER ADMIN */}
            <div className="lg:col-span-3 bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100">
               <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                 <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                 Manajemen Master Data
               </h3>
               <div className="space-y-6">
                  <div className="flex gap-5 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">01</div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Pemeliharaan Gedung</p>
                      <p className="text-xs text-slate-500 mt-1">Menambah, mengubah, atau menonaktifkan gedung/ruangan yang tersedia di Undiksha.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">02</div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Otoritas Akun PIC</p>
                      <p className="text-xs text-slate-500 mt-1">Mengelola hak akses petugas Sarpras yang bertanggung jawab di setiap lokasi gedung.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">03</div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Audit Sistem</p>
                      <p className="text-xs text-slate-500 mt-1">Memastikan seluruh data transaksi booking ormawa tercatat dengan benar di database.</p>
                    </div>
                  </div>
               </div>
            </div>

            {/* AKSI CEPAT (MASTER CONTROL) */}
            <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col justify-center">
               <div className="relative z-10">
                 <h3 className="text-lg font-bold mb-4">Master Control</h3>
                 <p className="text-xs text-slate-400 mb-10 leading-relaxed">Pilih tindakan cepat untuk mengelola aset kampus.</p>
                 
                 <div className="space-y-4">
                    <button 
                      onClick={() => navigate('/superadmin/gedung')}
                      className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-black text-xs transition-all flex items-center justify-between px-8 group shadow-lg shadow-blue-900/20"
                    >
                        <span>KELOLA GEDUNG</span>
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </button>
                    
                    <button 
                      onClick={() => navigate('/superadmin/pic')}
                      className="w-full bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-black text-xs transition-all flex items-center justify-between px-8 group border border-white/5"
                    >
                        <span>KELOLA AKUN PIC</span>
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </button>
                 </div>
               </div>
               
               {/* Decorative Gradients */}
               <div className="absolute -top-20 -right-20 w-48 h-48 bg-blue-900/30 rounded-full blur-3xl"></div>
               <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-slate-800/50 rounded-full blur-3xl"></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardSuper;