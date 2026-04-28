import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CardGedung from '../../components/CardGedung';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // Pastikan sudah install sweetalert2

const Katalog = () => {
  const [buildings, setBuildings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/buildings')
      .then(res => res.json())
      .then(data => setBuildings(data))
      .catch(err => console.error("Gagal ambil data:", err));
  }, []);

  // LOGIKA PENGECEKAN LOGIN
  const handleSelectGedung = (gedung) => {
    const token = localStorage.getItem('token');

    if (!token) {
      // Jika belum login, tampilkan peringatan dan arahkan ke login
      Swal.fire({
        title: 'Akses Dibatasi',
        text: 'Anda harus login sebagai mahasiswa terlebih dahulu untuk melakukan booking gedung.',
        icon: 'info',
        confirmButtonColor: '#00569c',
        confirmButtonText: 'Login Sekarang'
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });
    } else {
      // Jika sudah login, arahkan ke detail/booking gedung
      navigate(`/gedung/${gedung.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <header className="max-w-7xl mx-auto px-6 pt-16 pb-8">
          <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Katalog Gedung</h2>
          <p className="text-slate-500 font-medium italic border-l-4 border-blue-500 pl-4">
            Pilih gedung yang tersedia untuk kegiatan organisasi Anda.
          </p>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 pb-20">
        {buildings.length === 0 ? (
           <div className="text-center py-20">
             <div className="animate-pulse text-slate-400 font-bold">Sedang memuat data gedung...</div>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {buildings.map(g => (
              <CardGedung 
                key={g.id} 
                gedung={g} 
                onSelect={() => handleSelectGedung(g)} 
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Katalog;