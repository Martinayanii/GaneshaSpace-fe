import React, { useState, useEffect } from 'react';
import PICSidebar from '../../components/PICSidebar';
import PICNavbar from '../../components/PICNavbar';

const RiwayatVerifikasiPIC = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchHistory = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      // GUNAKAN RUTE PIC agar terfilter otomatis berdasarkan gedung yang dia jaga
      const response = await fetch('http://127.0.0.1:8000/api/pic/bookings', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      const data = await response.json();

      // Hanya ambil data yang statusnya BUKAN pending (karena ini halaman riwayat)
      const processedData = Array.isArray(data) 
        ? data.filter(item => item.status !== 'pending') 
        : [];
        
      setHistory(processedData);
    } catch (error) {
      console.error("Gagal mengambil riwayat:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <PICSidebar />
      <div className="flex-1">
        <PICNavbar title="Riwayat Verifikasi" />
        
        <main className="p-10 ml-64 text-left">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div className="text-left">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Arsip Peminjaman</h3>
              <p className="text-slate-500 text-sm font-medium">Data peminjaman yang telah diputuskan oleh sistem.</p>
            </div>
            
            <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
              <button 
                onClick={() => setFilter('all')}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${filter === 'all' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Semua
              </button>
              <button 
                onClick={() => setFilter('disetujui')}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${filter === 'disetujui' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Disetujui
              </button>
              <button 
                onClick={() => setFilter('ditolak')}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${filter === 'ditolak' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Ditolak
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden text-left">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-50">
                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <th className="p-6">Informasi Ormawa</th>
                  <th className="p-6">Gedung & Jadwal</th>
                  <th className="p-6">Keputusan PIC</th>
                  <th className="p-6 text-center">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr><td colSpan="4" className="p-10 text-center text-slate-400 font-bold">Memuat arsip...</td></tr>
                ) : filteredHistory.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-20 text-center text-slate-400 italic">Belum ada riwayat permohonan yang diproses.</td>
                  </tr>
                ) : (
                  filteredHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-all">
                      <td className="p-6 text-left">
                        <p className="font-black text-slate-800">{item.nama_ormawa}</p>
                        <p className="text-[10px] text-slate-400 font-medium">Agenda: {item.kegiatan}</p>
                      </td>
                      <td className="p-6 text-left">
                        <p className="font-bold text-emerald-600 text-xs">{item.nama_gedung}</p>
                        <p className="text-[10px] text-slate-500">{item.tanggal_booking}</p>
                      </td>
                      <td className="p-6 text-left">
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                          item.status === 'disetujui' 
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                          : 'bg-rose-50 text-rose-600 border-rose-100'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-6 text-center">
                        <button 
                          onClick={() => window.open(`http://127.0.0.1:8000/storage/${item.surat_izin}`, '_blank')}
                          className="text-[10px] font-black text-slate-400 hover:text-emerald-600 uppercase tracking-tighter"
                        >
                          Lihat Bukti
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RiwayatVerifikasiPIC;