import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminNavbar from '../../components/AdminNavbar';
import Swal from 'sweetalert2';

const KelolaPIC = () => {
  const [picList, setPicList] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null); // Tambahkan ini untuk mode Edit
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({ 
    name: '', email: '', password: '', id: '' 
  });

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    try {
      const resPic = await fetch('http://127.0.0.1:8000/api/users-pic', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setPicList(await resPic.json());

      const resGedung = await fetch('http://127.0.0.1:8000/api/buildings');
      setBuildings(await resGedung.json());
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchData(); }, []);

  // FUNGSI BUKA MODAL (Sama seperti KelolaGedung)
  const openModal = (pic = null) => {
    if (pic) {
      setEditId(pic.id);
      setFormData({
        name: pic.name,
        email: pic.email,
        password: '', // Password dikosongkan saat edit (keamanan)
        id: pic.id_gedung || ''
      });
    } else {
      setEditId(null);
      setFormData({ name: '', email: '', password: '', id: '' });
    }
    setShowModal(true);
  };

  // FUNGSI HAPUS PIC
  const handleDelete = (id) => {
  Swal.fire({
    title: 'Hapus Akun PIC?',
    text: "Petugas ini tidak akan bisa login lagi!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#f43f5e',
    confirmButtonText: 'Ya, Hapus!'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://127.0.0.1:8000/api/admin/users/${id}`, { 
          method: 'DELETE', // WAJIB DELETE 
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json' 
          }
        });

        if (response.ok) {
          Swal.fire('Terhapus!', 'Akun berhasil dihapus.', 'success');
          fetchData(); // Refresh data agar otomatis hilang dari tabel [cite: 25]
        } else {
          Swal.fire('Gagal', 'Terjadi kesalahan saat menghapus.', 'error');
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  });
};

  const handleSavePIC = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');

    // Jika editId ada, gunakan method PUT, jika tidak gunakan POST (Register)
    const url = editId 
      ? `http://127.0.0.1:8000/api/admin/users/${editId}` 
      : 'http://127.0.0.1:8000/api/admin/register-pic';
    
    const method = editId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        Swal.fire('Berhasil!', editId ? 'Data PIC diperbarui' : 'PIC Baru ditambahkan', 'success');
        setShowModal(false);
        fetchData();
      }
    } catch (error) {
      Swal.fire('Error', 'Gagal memproses data', 'error');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <AdminSidebar />
      <div className="flex-1 ml-64">
        <AdminNavbar title="Manajemen Akun PIC Gedung" />
        <main className="p-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black text-slate-800">Daftar Petugas PIC</h2>
            <button onClick={() => openModal()} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-lg hover:bg-blue-700 transition-all">+ Tambah Akun PIC</button>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/50 border-b text-slate-400 uppercase text-[10px] font-black tracking-widest">
                <tr>
                  <th className="p-6">Nama Petugas</th>
                  <th className="p-6">Gedung Tugas</th>
                  <th className="p-6 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {picList.map((pic) => (
                  <tr key={pic.id} className="hover:bg-slate-50/30 transition-all">
                    <td className="p-6 font-black text-slate-800">{pic.name} <br/><span className="text-xs font-normal text-slate-400">{pic.email}</span></td>
                    <td className="p-6 font-bold text-blue-600 uppercase text-xs">
                       {pic.building?.nama_gedung || `Gedung ID: ${pic.id_gedung}`}
                    </td>
                    <td className="p-6 text-center flex justify-center gap-4">
                       <button onClick={() => openModal(pic)} className="text-blue-600 font-bold text-xs hover:underline">Edit</button>
                       <button onClick={() => handleDelete(pic.id)} className="text-rose-500 font-bold text-xs hover:underline">Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-md p-10 animate-in fade-in zoom-in duration-200">
             <h3 className="text-2xl font-black mb-6">{editId ? 'Edit Akun PIC' : 'Tambah PIC Baru'}</h3>
             <form onSubmit={handleSavePIC} className="space-y-4">
                <input type="text" placeholder="Nama" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none text-sm font-bold"
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                
                <input type="email" placeholder="Email" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none text-sm font-bold"
                  value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                
                <select className="w-full p-4 bg-slate-50 border rounded-2xl outline-none text-sm font-bold"
                  value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})}>
                  <option value="">-- Pilih Gedung --</option>
                  {buildings.map(b => <option key={b.id} value={b.id}>{b.nama_gedung}</option>)}
                </select>

                <input type="password" placeholder={editId ? "Kosongkan jika tak ganti password" : "Password"} className="w-full p-4 bg-slate-50 border rounded-2xl outline-none text-sm font-bold"
                  value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 font-bold text-slate-400">Batal</button>
                  <button type="submit" className="flex-[2] bg-[#00569c] text-white py-4 rounded-2xl font-black shadow-lg uppercase text-xs">
                    {loading ? 'Proses...' : (editId ? 'Simpan Perubahan' : 'Daftarkan PIC')}
                  </button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default KelolaPIC;