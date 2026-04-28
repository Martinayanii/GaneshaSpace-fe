import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import Navbar from '../../components/Navbar';

const FormPeminjaman = () => {
  const { id } = useParams(); // Ambil ID gedung dari URL
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [fileSurat, setFileSurat] = useState(null);
  const [formData, setFormData] = useState({
    nama_gedung: '', // Akan diisi otomatis dari API
    nama_ormawa: '',
    kegiatan: '',
    tanggal_booking: '',
    jam_mulai: '',
    jam_selesai: '',
    nomor_telepon: ''
  });

  // 1. Load data gedung saat halaman dibuka
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/buildings/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData(prev => ({ ...prev, nama_gedung: data.nama_gedung }));
        setLoading(false);
      })
      .catch(err => {
        console.error("Gagal memuat data gedung:", err);
        setLoading(false);
      });
  }, [id]);

  // 2. Fungsi Submit dengan Token (Stempel Resmi)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Ambil Token dari localStorage
    const token = localStorage.getItem('token');

    if (!token) {
      Swal.fire('Sesi Habis', 'Silakan login kembali.', 'warning');
      navigate('/login');
      return;
    }

    if (!fileSurat) {
      Swal.fire('Dokumen Kurang', 'Harap unggah surat izin peminjaman.', 'info');
      return;
    }

    // Gunakan FormData untuk mengirim file & teks sekaligus
    const data = new FormData();
    data.append('id', id); // ID gedung untuk relasi di DB
    data.append('nama_ormawa', formData.nama_ormawa);
    data.append('kegiatan', formData.kegiatan);
    data.append('tanggal_booking', formData.tanggal_booking);
    data.append('jam_mulai', formData.jam_mulai);
    data.append('jam_selesai', formData.jam_selesai);
    data.append('nomor_telepon', formData.nomor_telepon);
    data.append('surat_izin', fileSurat);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/bookings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
        body: data, 
      });

      const result = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Berhasil Terkirim!',
          text: 'Permohonan Anda sedang diproses oleh PIC Gedung.',
          confirmButtonColor: '#00569c',
        });
        navigate('/riwayat');
      } 
      
      else if (response.status === 422) {
        // Menangani respon bentrok jadwal dari Backend
        Swal.fire({
          icon: 'warning',
          title: 'Jadwal Bentrok!',
          text: result.message,
          confirmButtonColor: '#f59e0b',
        });
      }
      
      else {
        Swal.fire('Gagal', result.message || 'Cek kembali inputan Anda', 'error');
      }
    } catch (error) {
      Swal.fire('Error', 'Gagal menghubungi server. Pastikan Backend aktif.', 'error');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-[#00569c] font-black animate-pulse tracking-widest text-sm italic">
        MENYIAPKAN FORMULIR...
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-3xl mx-auto py-12 px-6">
        <div className="bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
          
          <div className="bg-[#00569c] p-10 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-black mb-2 uppercase tracking-tight">Formulir Peminjaman</h2>
              <p className="text-blue-100 text-sm">Gedung: <span className="font-bold underline">{formData.nama_gedung}</span></p>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Nama Ormawa / Instansi</label>
                <input 
                  type="text" required placeholder="Contoh: HMJ Sistem Informasi"
                  className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
                  value={formData.nama_ormawa} onChange={(e) => setFormData({...formData, nama_ormawa: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">WhatsApp (PIC Kegiatan)</label>
                <input 
                  type="number" required placeholder="0812..."
                  className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
                  value={formData.nomor_telepon} onChange={(e) => setFormData({...formData, nomor_telepon: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Detail Agenda Kegiatan</label>
              <textarea 
                required placeholder="Sebutkan tujuan singkat penggunaan gedung..."
                className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all h-28 resize-none text-sm font-medium"
                value={formData.kegiatan} onChange={(e) => setFormData({...formData, kegiatan: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Tanggal Pelaksanaan</label>
                <input 
                  type="date" required 
                  className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
                  value={formData.tanggal_booking} onChange={(e) => setFormData({...formData, tanggal_booking: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Jam Mulai</label>
                <input 
                  type="time" required 
                  className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
                  value={formData.jam_mulai} onChange={(e) => setFormData({...formData, jam_mulai: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Jam Selesai</label>
                <input 
                  type="time" required 
                  className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
                  value={formData.jam_selesai} onChange={(e) => setFormData({...formData, jam_selesai: e.target.value})}
                />
              </div>
            </div>

            <div className="p-8 bg-blue-50/50 border-2 border-dashed border-blue-200 rounded-[2.5rem] text-center">
              <label className="block text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4">
                Dokumen Surat Izin Peminjaman (PDF/JPG)
              </label>
              <div className="relative group mx-auto w-full max-w-xs">
                <div className="bg-white py-4 px-6 rounded-2xl shadow-sm border border-blue-100 group-hover:border-blue-400 transition-all cursor-pointer">
                  <p className="text-xs font-bold text-slate-600 truncate italic">
                    {fileSurat ? `📄 ${fileSurat.name}` : "Klik untuk Pilih File"}
                  </p>
                </div>
                <input 
                  type="file" required accept=".pdf,.jpg,.jpeg,.png"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => setFileSurat(e.target.files[0])}
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                type="button" onClick={() => navigate(-1)}
                className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition-all text-sm"
              >
                Kembali
              </button>
              <button 
                type="submit" 
                className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black shadow-lg shadow-blue-100 transition-all transform active:scale-95 text-sm uppercase tracking-wider"
              >
                Kirim Pengajuan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormPeminjaman;