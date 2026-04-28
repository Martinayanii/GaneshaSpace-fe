import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Swal from 'sweetalert2';

const RiwayatBooking = () => {
  const [riwayat, setRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk Modal Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState({
    id: '',
    nama_gedung: '',
    nama_ormawa: '',
    kegiatan: '',
    tanggal_booking: '',
    jam_mulai: '',
    jam_selesai: '',
    nomor_telepon: ''
  });
  const [fileSurat, setFileSurat] = useState(null);

  const fetchRiwayat = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://127.0.0.1:8000/api/bookings', {
        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
      });
      const data = await response.json();
      if (response.ok) setRiwayat(Array.isArray(data) ? data : []);
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRiwayat(); }, []);

  // Fungsi Buka Modal & Isi Data Lama
  const openEditModal = (item) => {
    setEditData({
      id: item.id,
      nama_gedung: item.nama_gedung,
      nama_ormawa: item.nama_ormawa,
      kegiatan: item.kegiatan,
      tanggal_booking: item.tanggal_booking,
      jam_mulai: item.jam_mulai,
      jam_selesai: item.jam_selesai,
      nomor_telepon: item.nomor_telepon
    });
    setIsModalOpen(true);
  };

  // Fungsi Simpan Perubahan (Update)
  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const data = new FormData();
    
    // Gunakan _method PUT karena Laravel butuh ini untuk update via FormData
    data.append('_method', 'POST');
    data.append('nama_ormawa', editData.nama_ormawa);
    data.append('kegiatan', editData.kegiatan);
    data.append('tanggal_booking', editData.tanggal_booking);
    data.append('jam_mulai', editData.jam_mulai);
    data.append('jam_selesai', editData.jam_selesai);
    data.append('nomor_telepon', editData.nomor_telepon);
    if (fileSurat) data.append('surat_izin', fileSurat);

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/bookings/${editData.id}`, {
        method: 'POST', // Tetap POST karena kita pakai FormData + _method PUT
        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
        body: data
      });

      if (response.ok) {
        Swal.fire('Berhasil!', 'Data peminjaman telah diperbarui.', 'success');
        setIsModalOpen(false);
        fetchRiwayat();
      } else {
        const err = await response.json();
        Swal.fire('Gagal', err.message || 'Cek kembali jadwal (bentrok)', 'error');
      }
    } catch (error) {
      Swal.fire('Error', 'Gagal menghubungi server.', 'error');
    }
  };

  const getStatusBadge = (status) => {
    const style = {
      pending: "bg-amber-100 text-amber-700 border border-amber-200",
      disetujui: "bg-emerald-100 text-emerald-700 border border-emerald-200",
      ditolak: "bg-rose-100 text-rose-700 border border-rose-200"
    };
    return `px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${style[status] || "bg-slate-100 text-slate-600"}`;
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <main className="max-w-6xl mx-auto py-12 px-6">
        <div className="flex justify-between items-end mb-10 text-left">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Riwayat Peminjaman</h2>
            <p className="text-slate-500 mt-2 font-medium">Pantau status pengajuan peminjaman gedung kamu.</p>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center font-bold text-slate-400 animate-pulse uppercase tracking-widest">Sinkronisasi Data...</div>
        ) : (
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Informasi Ormawa</th>
                  <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Gedung & Kegiatan</th>
                  <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Waktu</th>
                  <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {riwayat.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/30 transition-all">
                    <td className="p-8">
                      <p className="font-black text-slate-800">{item.nama_pengguna}</p>
                      <p className="text-[11px] font-bold text-[#00569c] uppercase mt-1">{item.nama_ormawa}</p>
                    </td>
                    <td className="p-8">
                      <p className="font-bold text-slate-700">{item.nama_gedung}</p>
                      <p className="text-sm text-slate-500 line-clamp-1">{item.kegiatan}</p>
                    </td>
                    <td className="p-8">
                      <p className="text-sm font-bold text-slate-700">{item.tanggal_booking}</p>
                      <p className="text-xs text-slate-400">{item.jam_mulai} - {item.jam_selesai}</p>
                    </td>
                    <td className="p-8">
                      <div className="flex flex-col items-center gap-3">
                        <span className={getStatusBadge(item.status)}>{item.status}</span>
                        {item.status === 'pending' && (
                          <button onClick={() => openEditModal(item)} className="text-[10px] font-black text-blue-600 hover:underline uppercase">Edit</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* --- MODAL POP UP EDIT --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-[#00569c] p-8 text-white flex justify-between items-center">
              <h3 className="font-black uppercase tracking-tight">Edit Pengajuan: {editData.nama_gedung}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-2xl font-bold">&times;</button>
            </div>
            <form onSubmit={handleUpdate} className="p-8 space-y-4 text-left">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Nama Ormawa" className="w-full p-4 bg-slate-50 border rounded-2xl text-sm font-bold"
                  value={editData.nama_ormawa} onChange={(e) => setEditData({...editData, nama_ormawa: e.target.value})} />
                <input type="number" placeholder="WhatsApp" className="w-full p-4 bg-slate-50 border rounded-2xl text-sm font-bold"
                  value={editData.nomor_telepon} onChange={(e) => setEditData({...editData, nomor_telepon: e.target.value})} />
              </div>
              <textarea placeholder="Agenda Kegiatan" className="w-full p-4 bg-slate-50 border rounded-2xl text-sm font-bold h-24"
                value={editData.kegiatan} onChange={(e) => setEditData({...editData, kegiatan: e.target.value})} />
              <div className="grid grid-cols-3 gap-2">
                <input type="date" className="p-3 bg-slate-50 border rounded-xl text-[11px] font-bold"
                  value={editData.tanggal_booking} onChange={(e) => setEditData({...editData, tanggal_booking: e.target.value})} />
                <input type="time" className="p-3 bg-slate-50 border rounded-xl text-[11px] font-bold"
                  value={editData.jam_mulai} onChange={(e) => setEditData({...editData, jam_mulai: e.target.value})} />
                <input type="time" className="p-3 bg-slate-50 border rounded-xl text-[11px] font-bold"
                  value={editData.jam_selesai} onChange={(e) => setEditData({...editData, jam_selesai: e.target.value})} />
              </div>
              <div className="border-2 border-dashed p-4 rounded-2xl text-center">
                <p className="text-[10px] font-black text-slate-400 mb-2 italic">Ganti Surat Izin? (Opsional)</p>
                <input type="file" className="text-[10px]" onChange={(e) => setFileSurat(e.target.files[0])} />
              </div>
              <div className="flex gap-4 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 font-bold text-slate-400 uppercase text-xs">Batal</button>
                <button type="submit" className="flex-2 bg-[#00569c] text-white py-4 rounded-2xl font-black shadow-lg uppercase text-xs tracking-widest">Simpan Perubahan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiwayatBooking;