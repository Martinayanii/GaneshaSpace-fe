import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Simpan Data ke LocalStorage
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('role', data.user.role);
        localStorage.setItem('user_name', data.user.name);

        Swal.fire({
          icon: 'success',
          title: 'Akses Diterima',
          text: `Selamat datang kembali, ${data.user.name}`,
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: 'rounded-[2rem]'
          }
        });

        // Logika Pengalihan sesuai Role
        if (data.user.role === 'super_admin') {
          navigate('/superadmin/dashboard');
        } else if (data.user.role === 'pic_gedung') {
          navigate('/pic/verifikasi');
        } else if (data.user.role === 'mahasiswa') {
          navigate('/dashboard'); 
        } else {
          navigate('/');
        }
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Masuk',
          text: data.message || 'Kredensial yang Anda masukkan salah.',
          confirmButtonColor: '#00569c'
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      Swal.fire('Error', 'Gagal menghubungi server. Pastikan API Laravel sudah berjalan!', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-white rounded-[3.5rem] shadow-2xl shadow-blue-900/10 overflow-hidden border border-slate-100 flex flex-col">
        
        {/* Banner Identitas Visual */}
        <div className="bg-[#00569c] p-14 text-white text-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-20 h-20 bg-white/10 rounded-3xl mx-auto mb-6 flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-xl">
               <span className="text-4xl text-white">🏛️</span>
            </div>
            <h2 className="text-3xl font-black tracking-tighter uppercase italic">
              GANESHA<span className="text-blue-300">SPACE</span>
            </h2>
            <p className="text-[9px] text-blue-100 mt-3 font-black tracking-[0.4em] uppercase opacity-80">
              Sistem Informasi Peminjaman Gedung
            </p>
          </div>
          
          {/* Aksen Dekoratif (Blur Circles) */}
          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-blue-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-48 h-48 bg-blue-800/20 rounded-full blur-3xl"></div>
        </div>
        
        {/* Konten Form */}
        <div className="p-12 space-y-8">
          <div className="text-center space-y-2">
             <h3 className="text-xl font-black text-slate-800 tracking-tight">Otentikasi Pengguna</h3>
             <p className="text-xs text-slate-400 font-medium italic">Silakan masuk untuk melanjutkan akses ke sistem</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 ml-1">E-Mail Address</label>
              <div className="relative group">
                <span className="absolute left-4 top-4 text-slate-300 transition-colors group-focus-within:text-blue-500">📧</span>
                <input 
                  type="email" required placeholder="name@undiksha.ac.id"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-blue-500/5 focus:bg-white focus:border-blue-500 transition-all text-sm font-bold text-slate-700 placeholder:text-slate-300"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 ml-1">Secure Password</label>
              <div className="relative group">
                <span className="absolute left-4 top-4 text-slate-300 transition-colors group-focus-within:text-blue-500">🔑</span>
                <input 
                  type="password" required placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-blue-500/5 focus:bg-white focus:border-blue-500 transition-all text-sm font-bold text-slate-700 placeholder:text-slate-300"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#00569c] hover:bg-[#003f75] text-white py-5 rounded-2xl font-black shadow-xl shadow-blue-900/20 transition-all transform hover:-translate-y-1 active:scale-95 text-xs uppercase tracking-widest mt-6"
            >
              Masuk Ke Dashboard
            </button>
          </form>

          <div className="pt-6 text-center border-t border-slate-50">
            <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest leading-relaxed">
              &copy; 2026 Universitas Pendidikan Ganesha <br/> 
              <span className="text-slate-200">Teknologi Informasi</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;