import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Navbar = () => {
  const navigate = useNavigate();
  
  // Mengambil data autentikasi dari localStorage
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const userName = localStorage.getItem('user_name');

  const handleLogout = () => {
    Swal.fire({
      title: 'Keluar dari GaneshaSpace?',
      text: "Anda harus login kembali untuk melakukan peminjaman.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#00569c',
      cancelButtonColor: '#f43f5e',
      confirmButtonText: 'Ya, Keluar!',
      cancelButtonText: 'Batal',
      borderRadius: '20px'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.clear(); // Menghapus token, role, dan nama
        navigate('/login');
      }
    });
  };

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm backdrop-blur-md bg-white/90">
      
      {/* --- BAGIAN KIRI: LOGO --- */}
      <div className="flex items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#00569c] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200 transition-transform group-hover:scale-110">
            G
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-slate-900 hidden sm:block italic">
            GANESHA<span className="text-[#00569c]">SPACE</span>
          </h1>
        </Link>
      </div>

      {/* --- BAGIAN TENGAH: MENU DINAMIS --- */}
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="text-slate-500 hover:text-[#00569c] text-sm font-bold transition-colors">
          Beranda
        </Link>
        
        <Link to="/katalog" className="text-slate-500 hover:text-[#00569c] text-sm font-bold transition-colors">
          Katalog
        </Link>

        {/* Menu Riwayat: Hanya muncul jika user login sebagai MAHASISWA */}
        {token && role === 'mahasiswa' && (
          <Link 
            to="/riwayat" 
            className="text-slate-500 hover:text-[#00569c] text-sm font-bold transition-all"
          >
            Riwayat Saya
          </Link>
        )}
      </div>

      {/* --- BAGIAN KANAN: AUTH LOGIC --- */}
      <div className="flex items-center gap-5">
        {token ? (
          /* Tampilan Jika SUDAH LOGIN */
          <div className="flex items-center gap-6 border-l pl-6 border-slate-200">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.15em]">
                {role?.replace('_', ' ')}
              </span>
              <span className="text-sm font-bold text-slate-800">{userName}</span>
            </div>
            
            {/* Tombol Panel Khusus Admin / PIC */}
            {role !== 'mahasiswa' && (
              <button 
                onClick={() => navigate(role === 'super_admin' ? '/superadmin/dashboard' : '/admin-pic/verifikasi')}
                className="bg-[#00569c] text-white px-5 py-2 rounded-xl font-bold text-[11px] uppercase tracking-wider hover:bg-[#003f75] shadow-md shadow-blue-100 transition-all active:scale-95"
              >
                Panel Kontrol
              </button>
            )}

            <button 
              onClick={handleLogout}
              className="text-rose-500 font-black text-[11px] uppercase tracking-widest hover:text-rose-700 transition-colors"
            >
              Log Out
            </button>
          </div>
        ) : (
          /* Tampilan Jika BELUM LOGIN */
          <div className="flex items-center gap-3">
            <Link 
              to="/login" 
              className="text-slate-400 hover:text-slate-600 font-black text-xs tracking-widest px-4"
            >
              LOGIN
            </Link>
            <Link 
              to="/register" 
              className="bg-[#00569c] text-white px-7 py-3 rounded-2xl font-black text-xs tracking-widest hover:bg-[#003f75] transition-all shadow-xl shadow-blue-100 active:scale-95"
            >
              DAFTAR AKUN
            </Link>
          </div>
        )}
      </div>
      
    </nav>
  );
};

export default Navbar;