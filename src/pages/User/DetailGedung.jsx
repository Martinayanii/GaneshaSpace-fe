import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const DetailGedung = () => {
  const { id } = useParams();
  const [gedung, setGedung] = useState(null);
  const [events, setEvents] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Ambil data detail gedung
    fetch(`http://127.0.0.1:8000/api/buildings/${id}`)
      .then(res => res.json())
      .then(dataGedung => {
        setGedung(dataGedung);

        // 2. Ambil jadwal booking untuk gedung tersebut
        return fetch(`http://127.0.0.1:8000/api/bookings/jadwal/${dataGedung.nama_gedung}`);
      })
      .then(res => res.json())
      .then(dataJadwal => {
        // --- PROSES MAPPING DATA UNTUK FULLCALENDAR ---
        const formattedEvents = dataJadwal.map(item => ({
        title: ` - ${item.jam_selesai} ${item.nama_ormawa}  | ${item.status === 'pending' ? 'WAITING' : 'FIX'}`,
        start: `${item.tanggal_booking}T${item.jam_mulai}`,
        end: `${item.tanggal_booking}T${item.jam_selesai}`,
        
        // SINKRONISASI WARNA:
        // Jika statusnya 'disetujui' pakai Hijau, jika 'pending' pakai Amber/Kuning
        backgroundColor: item.status === 'disetujui' ? '#10b981' : '#f59e0b',
        borderColor: item.status === 'disetujui' ? '#059669' : '#d97706',
        
        allDay: false,
        extendedProps: {
          status: item.status,
          kegiatan: item.kegiatan
        }
      }));

        setEvents(formattedEvents); 
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-[#00569c] font-black animate-pulse tracking-widest text-sm italic">
        SINKRONISASI JADWAL...
      </div>
    </div>
  );

  if (!gedung) return <div className="text-center py-20">Gedung tidak ditemukan.</div>;

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      <Navbar />
      <main className="max-w-7xl mx-auto py-12 px-6">
        
        {/* Detail Gedung Section */}
        <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row mb-12">
          <div className="md:w-1/2 h-[400px] md:h-auto bg-slate-100">
            <img 
              src={`http://127.0.0.1:8000/storage/${gedung.foto}`} 
              alt={gedung.nama_gedung}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/800x600?text=Foto+Gedung'; }}
            />
          </div>
          <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
            <div className="mb-6">
                <span className="bg-blue-50 text-[#00569c] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Detail Gedung</span>
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">{gedung.nama_gedung}</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">"{gedung.deskripsi}"</p>
            <Link to={`/booking/${gedung.id}`} className="bg-[#00569c] hover:bg-[#003f75] text-white px-8 py-5 rounded-2xl font-black shadow-lg shadow-blue-100 transition-all transform active:scale-95 block text-center uppercase tracking-wider text-sm">
                Booking Gedung Ini
            </Link>
          </div>
        </div>

        {/* Kalender Section */}
        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Jadwal Penggunaan</h3>
                <p className="text-slate-400 text-xs font-medium mt-1 uppercase tracking-wider">Data diperbarui secara real-time dari sistem</p>
            </div>
            <div className="flex gap-4 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
               <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></div> Disetujui</span>
               <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></div> Menunggu</span>
            </div>
          </div>
          
          <div className="calendar-container">
            <FullCalendar
              plugins={[ dayGridPlugin ]}
              initialView="dayGridMonth"
              events={events}
              dayMaxEvents={3}
              contentHeight="auto"
              aspectRatio={1.35}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: ''
              }}
              eventTimeFormat={{
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
              }}
            />
          </div>
        </div>
      </main>
      <Footer />

      {/* Tambahan CSS sedikit untuk merapikan tampilan kalender */}
      <style>{`
        .fc-toolbar-title { font-weight: 900 !important; font-size: 1.25rem !important; text-transform: uppercase; color: #0f172a; }
        .fc-button-primary { background-color: #00569c !important; border: none !important; border-radius: 12px !important; font-weight: bold !important; text-transform: uppercase !important; font-size: 10px !important; padding: 10px 15px !important; }
        .fc-daygrid-day-number { font-weight: bold; color: #64748b; font-size: 12px; padding: 10px !important; }
        .fc-event { border-radius: 6px !important; padding: 2px 5px !important; font-size: 10px !important; font-weight: bold !important; border: none !important; }
        .fc-theme-standard td, .fc-theme-standard th { border-color: #f1f5f9 !important; }
        .fc-col-header-cell-cushion { font-size: 10px !important; font-weight: 900 !important; color: #94a3b8 !important; text-transform: uppercase; padding: 15px 0 !important; }
      `}</style>
    </div>
  );
};

export default DetailGedung;