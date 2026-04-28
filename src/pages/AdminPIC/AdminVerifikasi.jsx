import React, { useState, useEffect } from 'react';
import PICSidebar from '../../components/PICSidebar';
import PICNavbar from '../../components/PICNavbar';
import Swal from 'sweetalert2';

const AdminVerifikasi = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. FUNGSI AMBIL DATA (SESUAI GEDUNG PIC)
  const fetchBookings = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://127.0.0.1:8000/api/pic/bookings', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error("Gagal mengambil data verifikasi:", error);
      Swal.fire('Error', 'Gagal memuat data dari server', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // 2. FUNGSI UPDATE STATUS (PUT KE BACKEND)
  const updateBookingStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/bookings/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify({ status: status })
      });

      if (response.ok) {
        Swal.fire('Berhasil!', `Permohonan telah ${status}`, 'success');
        fetchBookings(); // Refresh data otomatis
      } else {
        throw new Error("Gagal update");
      }
    } catch (error) {
      Swal.fire('Error', 'Gagal mengubah status permohonan', 'error');
    }
  };

  // 3. FUNGSI KONFIRMASI SWEETALERT
  const handleAction = (id, status) => {
    const themeColor = status === 'disetujui' ? '#10b981' : '#f43f5e';
    
    Swal.fire({
      title: `Konfirmasi ${status}?`,
      text: `Apakah Anda yakin ingin memberikan status ${status} pada permohonan ini?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: themeColor,
      cancelButtonColor: '#64748b',
      confirmButtonText: `Ya, ${status}!`,
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        updateBookingStatus(id, status);
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <PICSidebar />
      <div className="flex-1">
        <PICNavbar title="Verifikasi Peminjaman" />
        
        <main className="p-10 ml-64">
          <div className="mb-10">
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Antrean Permohonan</h3>
            <p className="text-slate-500 text-sm font-medium">
              Menampilkan data peminjaman khusus untuk area tugas Anda.
            </p>
          </div>

          {loading && (
            <div className="flex flex-col items-center justify-center p-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Memuat Data...</p>
            </div>
          )}

          {!loading && bookings.length === 0 && (
            <div className="bg-white p-20 rounded-[3rem] text-center border-2 border-dashed border-slate-100 shadow-sm">
              <span className="text-5xl block mb-4">🎉</span>
              <p className="text-slate-400 font-bold italic">Tidak ada pengajuan masuk untuk gedung Anda.</p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            {!loading && bookings.map((item) => (
              <div key={item.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col transition-all hover:shadow-xl hover:shadow-emerald-900/5">
                
                <div className="flex flex-col lg:flex-row justify-between items-center gap-8 group">
                  <div className="flex gap-6 items-start w-full">
                    {/* Status Icon */}
                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl shadow-inner transition-transform group-hover:scale-110 ${
                      item.status === 'pending' ? 'bg-amber-100 text-amber-600' : 
                      item.status === 'disetujui' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                    }`}>
                      {item.status === 'pending' ? '⏳' : item.status === 'disetujui' ? '✅' : '❌'}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-black text-slate-800">{item.nama_ormawa}</h4>
                        <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[9px] font-black rounded-full border border-slate-100">
                          ID: #{item.id}
                        </span>
                      </div>
                      
                      <p className="text-emerald-600 font-black text-sm mb-5 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                         {item.nama_gedung}
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
                        <div>
                          <p className="text-[9px] uppercase text-slate-400 font-black mb-1.5">Agenda Kegiatan</p>
                          <p className="text-slate-800 font-bold leading-relaxed">{item.kegiatan}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase text-slate-400 font-black mb-1.5">Jadwal</p>
                          <p className="text-slate-800 font-bold">{item.tanggal_booking}</p>
                          <p className="text-[10px] text-slate-500">{item.jam_mulai} - {item.jam_selesai}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase text-slate-400 font-black mb-1.5">Penanggung Jawab</p>
                          <p className="text-slate-800 font-bold">{item.nama_pengguna}</p>
                          <p className="text-[10px] text-emerald-600 font-medium">{item.nomor_telepon}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase text-slate-400 font-black mb-1.5">Status Verifikasi</p>
                          <span className={`font-black uppercase text-[10px] tracking-tighter ${
                            item.status === 'pending' ? 'text-amber-500' : 
                            item.status === 'disetujui' ? 'text-emerald-600' : 'text-rose-500'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AREA TOMBOL AKSI */}
                  <div className="flex lg:flex-col gap-3 w-full lg:w-48">
                    {item.status === 'pending' ? (
                      <>
                        <button 
                          onClick={() => handleAction(item.id, 'disetujui')}
                          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-black text-xs transition-all shadow-lg shadow-emerald-100 active:scale-95"
                        >
                          SETUJUI
                        </button>
                        <button 
                          onClick={() => handleAction(item.id, 'ditolak')}
                          className="flex-1 bg-white hover:bg-rose-50 text-rose-500 border border-rose-100 py-4 rounded-2xl font-black text-xs transition-all active:scale-95"
                        >
                          TOLAK
                        </button>
                      </>
                    ) : (
                      <div className="w-full text-center py-4 bg-slate-50 border border-slate-100 rounded-2xl">
                         <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Sudah Diproses</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* DOKUMEN PENDUKUNG */}
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-lg shadow-sm border border-slate-100">
                      📄
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Dokumen Pendukung</p>
                      <p className="text-xs font-bold text-slate-700">Surat Izin Peminjaman</p>
                    </div>
                  </div>

                  {item.surat_izin ? (
                    <button 
                      onClick={() => window.open(`http://127.0.0.1:8000/storage/${item.surat_izin}`, '_blank')}
                      className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-xl text-[10px] font-black hover:bg-emerald-600 hover:text-white transition-all uppercase tracking-wider border border-emerald-100 shadow-sm"
                    >
                      Buka Dokumen
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-300 italic tracking-tight">
                      Tidak ada file diunggah
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminVerifikasi;