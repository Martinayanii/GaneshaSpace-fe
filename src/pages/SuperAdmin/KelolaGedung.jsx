import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminNavbar from '../../components/AdminNavbar';
import Swal from 'sweetalert2';

const KelolaGedung = () => {
  const [buildings, setBuildings] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    nama_gedung: '',
    kapasitas: '',
    deskripsi: '',
    foto: null
  });

  // 1. Ambil Token dari localStorage
  const token = localStorage.getItem('token');

  const fetchBuildings = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/api/buildings');
      const data = await response.json();
      setBuildings(data);
    } catch (error) {
      console.error("Gagal mengambil data gedung:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBuildings(); }, []);

  // 2. Fungsi Hapus dengan Token
  const handleDelete = (id) => {
    Swal.fire({
      title: 'Hapus Gedung?',
      text: "Data yang dihapus tidak bisa dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#f43f5e',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://127.0.0.1:8000/api/buildings/${id}`, { 
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`, // Wajib kirim token
            'Accept': 'application/json'
          }
        })
        .then(res => {
          if (res.ok) {
            Swal.fire('Dihapus!', 'Gedung berhasil dihapus.', 'success');
            fetchBuildings();
          } else {
            throw new Error("Gagal menghapus");
          }
        })
        .catch(() => Swal.fire('Error', 'Gagal menghapus data', 'error'));
      }
    });
  };

  const openModal = (gedung = null) => {
    if (gedung) {
      setEditId(gedung.id);
      setFormData({
        nama_gedung: gedung.nama_gedung,
        kapasitas: gedung.kapasitas,
        deskripsi: gedung.deskripsi,
        foto: null 
      });
    } else {
      setEditId(null);
      setFormData({ nama_gedung: '', kapasitas: '', deskripsi: '', foto: null });
    }
    setIsModalOpen(true);
  };

  // 3. Fungsi Submit (Tambah & Edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('nama_gedung', formData.nama_gedung);
    data.append('kapasitas', formData.kapasitas);
    data.append('deskripsi', formData.deskripsi);
    
    if (formData.foto) {
      data.append('foto', formData.foto);
    }

    // TRIK KHUSUS LARAVEL: Gunakan _method PUT jika sedang Edit
    if (editId) {
      data.append('_method', 'POST');
    }

    const url = editId 
      ? `http://127.0.0.1:8000/api/buildings/${editId}` 
      : 'http://127.0.0.1:8000/api/buildings';

    try {
      const response = await fetch(url, {
        method: 'POST', // Gunakan POST baik untuk Add maupun Update (karena FormData)
        headers: {
          'Authorization': `Bearer ${token}`, // Wajib kirim token
          'Accept': 'application/json'
        },
        body: data,
      });

      if (response.ok) {
        Swal.fire('Berhasil!', editId ? 'Data diperbarui' : 'Gedung ditambah', 'success');
        setIsModalOpen(false);
        fetchBuildings();
      } else {
        const errorData = await response.json();
        Swal.fire('Gagal', errorData.message || 'Terjadi kesalahan', 'error');
      }
    } catch (error) {
      Swal.fire('Error', 'Gagal memproses data', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <AdminSidebar />
      <div className="flex-1 ml-64">
        <AdminNavbar title="Manajemen Fasilitas" />
        <main className="p-10">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center text-left">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Daftar Gedung</h3>
                <p className="text-xs text-slate-400">Kelola informasi infrastruktur kampus</p>
              </div>
              <button onClick={() => openModal()} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">
                + Tambah Gedung
              </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                      <th className="p-6">Thumbnail</th>
                      <th className="p-6">Nama Gedung</th>
                      <th className="p-6">Kapasitas</th>
                      <th className="p-6 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                       <tr><td colSpan="4" className="p-10 text-center font-bold text-slate-300 italic">Sinkronisasi data...</td></tr>
                    ) : buildings.map(g => (
                      <tr key={g.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-all group">
                        <td className="p-6">
                          <img src={`http://127.0.0.1:8000/storage/${g.foto}`} className="w-20 h-14 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" alt="" 
                               onError={(e) => e.target.src = "https://via.placeholder.com/150?text=No+Image"} />
                        </td>
                        <td className="p-6">
                            <p className="font-bold text-slate-800">{g.nama_gedung}</p>
                            <p className="text-[10px] text-slate-400 line-clamp-1">{g.deskripsi}</p>
                        </td>
                        <td className="p-6 text-slate-500 font-bold text-xs">{g.kapasitas} Kursi</td>
                        <td className="p-6">
                          <div className="flex justify-center gap-3">
                            <button onClick={() => openModal(g)} className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                                ✎
                            </button>
                            <button onClick={() => handleDelete(g.id)} className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                                🗑
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </div>
          </div>
        </main>
      </div>

      {/* --- MODAL FORM --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="font-bold text-xl">{editId ? 'Perbarui Data' : 'Tambah Fasilitas'}</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mt-1">GaneshaSpace Database</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 transition-all text-xl">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="text-left">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Nama Fasilitas</label>
                  <input 
                    type="text" placeholder="Contoh: Ruang Seminar FTK" required 
                    className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 bg-slate-50 transition-all font-bold text-slate-700"
                    value={formData.nama_gedung} onChange={(e) => setFormData({...formData, nama_gedung: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-4 gap-4 text-left">
                   <div className="col-span-1">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1 text-center">Cap</label>
                      <input 
                        type="number" placeholder="50" required 
                        className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 bg-slate-50 transition-all text-center font-bold text-slate-700"
                        value={formData.kapasitas} onChange={(e) => setFormData({...formData, kapasitas: e.target.value})}
                      />
                   </div>
                   <div className="col-span-3">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Deskripsi Singkat</label>
                      <textarea 
                        placeholder="Detail fasilitas gedung..." required rows="1"
                        className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 bg-slate-50 transition-all resize-none font-medium text-slate-600"
                        value={formData.deskripsi} onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
                      />
                   </div>
                </div>
              </div>

              <div className="space-y-2 text-left">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Foto Unggulan</label>
                <div className="relative group">
                  <div className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50 group-hover:bg-slate-100 group-hover:border-blue-300 transition-all cursor-pointer overflow-hidden p-6">
                    {formData.foto ? (
                      <div className="text-center">
                        <span className="text-3xl mb-2 block">📸</span>
                        <p className="text-xs font-bold text-blue-600">{formData.foto.name}</p>
                        <p className="text-[10px] text-slate-400 mt-1 uppercase font-black">Klik untuk mengganti</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mx-auto mb-3">
                           <span className="text-2xl">➕</span>
                        </div>
                        <p className="text-xs font-black text-slate-600 uppercase tracking-tighter">Pilih Gambar Gedung</p>
                        <p className="text-[9px] text-slate-400 mt-1 uppercase font-bold">Max 2MB • JPG/PNG</p>
                      </div>
                    )}
                    <input 
                      type="file" accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => setFormData({...formData, foto: e.target.files[0]})}
                    />
                  </div>
                </div>
                {editId && <p className="text-[9px] text-blue-400 font-bold italic text-center italic mt-2">*Kosongkan jika foto tidak ingin diganti</p>}
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 font-black text-slate-400 hover:bg-slate-50 rounded-2xl transition-all text-xs uppercase tracking-widest">
                  Batal
                </button>
                <button type="submit" className="flex-2 bg-[#00569c] text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-[#003f75] transition-all text-xs uppercase tracking-widest active:scale-95">
                  {editId ? 'Simpan Perubahan' : 'Publish Fasilitas'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default KelolaGedung;