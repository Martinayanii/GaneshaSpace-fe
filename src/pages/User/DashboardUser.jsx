import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar'; 
import Footer from '../../components/Footer';

const DashboardUser = () => {
  const navigate = useNavigate();
  
  // 1. Ambil Nama User dari LocalStorage yang disimpan saat Login
  const userName = localStorage.getItem('user_name') || 'Martinayani';

  const [userStats, setUserStats] = useState({
    totalBooking: 0,
    pending: 0,
    approved: 0
  });

  useEffect(() => {
    const fetchDashboardStats = async () => {
      const token = localStorage.getItem('token');
      
      // Jika tidak ada token, jangan lakukan fetch
      if (!token) return;

      try {
        const response = await fetch('http://127.0.0.1:8000/api/bookings', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          
          // Sinkronkan statistik berdasarkan data yang diterima
          setUserStats({
            totalBooking: data.length,
            // Filter status berdasarkan nilai yang ada di database (pending & approved)
            pending: data.filter(b => b.status === 'pending').length,
            approved: data.filter(b => b.status === 'approved' || b.status === 'disetujui').length,
          });
        }
      } catch (err) {
        console.error("Gagal sinkronisasi data dashboard:", err);
      }
    };

    fetchDashboardStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* WELCOME SECTION */}
        <div className="bg-[#00569c] rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden mb-10 shadow-2xl shadow-blue-200">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">
              Halo, {userName}! 👋
            </h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Selamat datang di GaneshaSpace. Siap untuk menyelenggarakan kegiatan luar biasa di kampus hari ini?
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => navigate('/katalog')}
                className="bg-white text-[#00569c] px-8 py-4 rounded-2xl font-black text-sm hover:bg-blue-50 transition-all shadow-lg active:scale-95"
              >
                Cari Gedung Sekarang
              </button>
              <button 
                onClick={() => navigate('/riwayat')}
                className="bg-blue-700/50 text-white border border-blue-400/30 px-8 py-4 rounded-2xl font-black text-sm hover:bg-blue-700 transition-all active:scale-95"
              >
                Lihat Riwayat Saya
              </button>
            </div>
          </div>
          
          {/* Dekorasi Abstrak */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-400 rounded-full blur-[120px] opacity-40"></div>
          <div className="absolute right-20 bottom-0 w-40 h-40 bg-white rounded-full blur-[80px] opacity-20"></div>
        </div>

        {/* STATS USER */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold">📂</div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Pengajuan</p>
              <h4 className="text-2xl font-black text-slate-800">{userStats.totalBooking}</h4>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center text-2xl font-bold">⏳</div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Menunggu Verifikasi</p>
              <h4 className="text-2xl font-black text-slate-800">{userStats.pending}</h4>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl font-bold">✅</div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Disetujui PIC</p>
              <h4 className="text-2xl font-black text-slate-800">{userStats.approved}</h4>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* INFO PENTING */}
          <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
              Alur Peminjaman Gedung
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="group">
                <div className="w-12 h-12 bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center font-black transition-all mb-4">1</div>
                <h5 className="font-bold text-slate-800 mb-2">Pilih & Cek Jadwal</h5>
                <p className="text-xs text-slate-500 leading-relaxed">Cari gedung di katalog dan pastikan tanggal yang kamu mau masih tersedia.</p>
              </div>
              <div className="group">
                <div className="w-12 h-12 bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center font-black transition-all mb-4">2</div>
                <h5 className="font-bold text-slate-800 mb-2">Isi Form & Unggah Surat</h5>
                <p className="text-xs text-slate-500 leading-relaxed">Lengkapi data kegiatan dan jangan lupa unggah surat izin dari ormawa/pimpinan.</p>
              </div>
              <div className="group">
                <div className="w-12 h-12 bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center font-black transition-all mb-4">3</div>
                <h5 className="font-bold text-slate-800 mb-2">Tunggu Verifikasi PIC</h5>
                <p className="text-xs text-slate-500 leading-relaxed">Petugas Sarpras akan mengecek pengajuanmu. Pantau statusnya di menu Riwayat.</p>
              </div>
              <div className="group">
                <div className="w-12 h-12 bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center font-black transition-all mb-4">4</div>
                <h5 className="font-bold text-slate-800 mb-2">Selesai & Gunakan</h5>
                <p className="text-xs text-slate-500 leading-relaxed">Jika sudah hijau (Disetujui), kamu siap menggunakan gedung sesuai jadwal!</p>
              </div>
            </div>
          </div>

          {/* KONTAK SARPRAS */}
          <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-xl relative overflow-hidden">
            <h3 className="text-xl font-bold mb-6">Bantuan PIC</h3>
            <p className="text-xs text-slate-400 mb-10 leading-relaxed">
              Mengalami kendala saat proses peminjaman atau butuh info teknis gedung?
            </p>
            <div className="space-y-4 relative z-10">
              <a href="https://wa.me/xxx" className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
                <span className="text-xl">💬</span>
                <div>
                  <p className="text-xs font-bold text-white">Hubungi via WhatsApp</p>
                  <p className="text-[10px] text-slate-500 font-medium">Respon cepat jam kerja</p>
                </div>
              </a>
              <div className="p-6 bg-blue-600/20 border border-blue-500/20 rounded-2xl">
                 <p className="text-[10px] font-black uppercase text-blue-400 mb-2 tracking-widest">Tips Sukses</p>
                 <p className="text-xs text-blue-100 leading-relaxed">
                   Pastikan surat izin sudah bertanda tangan pimpinan dalam format PDF/JPG.
                 </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DashboardUser;