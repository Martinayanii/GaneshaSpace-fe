import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Login
import Login from './pages/Auth/Login';


// Import Pages untuk USER (Mahasiswa)
import DashboardUser from './pages/User/DashboardUser';
import Katalog from './pages/User/Katalog';
import DetailGedung from './pages/User/DetailGedung';
import FormPeminjaman from './pages/User/FormPeminjaman';
import RiwayatBooking from './pages/User/RiwayatBooking';

// Import Pages untuk ADMIN PIC
import AdminVerifikasi from './pages/AdminPIC/AdminVerifikasi';
import DashboardPIC from './pages/AdminPIC/DashboardPIC';
import RiwayatVerifikasiPIC from './pages/AdminPIC/RiwayatVerifikasiPIC';


// Import Pages untuk SUPER ADMIN
import KelolaGedung from './pages/SuperAdmin/KelolaGedung';
import DashboardSuper from './pages/SuperAdmin/DashboardSuper';
import KelolaPIC from './pages/SuperAdmin/KelolaPIC';

function App() {
  return (
    <Routes>
      // Login
      <Route path="/login" element={<Login />} />

      {/* --- Jalur MAHASISWA (Public) --- */}
      <Route path="/dashboard" element={<DashboardUser />} />
      <Route path="/katalog" element={<Katalog />} />
      <Route path="/gedung/:id" element={<DetailGedung />} />
      <Route path="/booking/:id" element={<FormPeminjaman />} />
      <Route path="/riwayat" element={<RiwayatBooking />} />

      {/* --- Jalur ADMIN PIC (Verifikasi) --- */}
      <Route path="/pic/verifikasi" element={<AdminVerifikasi />} />
      <Route path="/pic/dashboard" element={<DashboardPIC />} />
      <Route path="/pic/riwayat" element={<RiwayatVerifikasiPIC />} />
      
  

      {/* --- Jalur SUPER ADMIN (Master Data) --- */}
      <Route path="/superadmin/gedung" element={<KelolaGedung />} />
      <Route path="/superadmin/dashboard" element={<DashboardSuper />} />
      <Route path="/superadmin/pic" element={<KelolaPIC />} />
    </Routes>
  );
}

export default App;