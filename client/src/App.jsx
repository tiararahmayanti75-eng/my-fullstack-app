import { useState, useEffect } from 'react'
import './App.css'

// Menggunakan link Vercel backend kamu yang sudah online
const API_URL = 'https://my-fullstack-app-liard-phi.vercel.app';

function App() {
  const [message, setMessage] = useState('');
  const [inputData, setInputData] = useState('');
  const [cariData, setCariData] = useState('');
  const [riwayatPesan, setRiwayatPesan] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/`).then(res => res.json()).then(data => setMessage(data.message));
    ambilRiwayat();
  }, []);

  const ambilRiwayat = () => {
    fetch(`${API_URL}/api/pesan`).then(res => res.json()).then(data => setRiwayatPesan(data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputData.trim()) return;
    fetch(`${API_URL}/api/pesan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pesan: inputData })
    }).then(res => res.json()).then(data => { setRiwayatPesan(data.data); setInputData(''); });
  };

  const handleEdit = (id, teksLama) => {
    const pesanBaru = prompt("Edit pesan Anda:", teksLama);
    if (pesanBaru) {
      fetch(`${API_URL}/api/pesan/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pesan: pesanBaru })
      }).then(res => res.json()).then(data => setRiwayatPesan(data.data));
    }
  };

  const handleDeleteOne = (id) => {
    fetch(`${API_URL}/api/pesan/${id}`, {
      method: 'DELETE'
    }).then(res => res.json()).then(data => setRiwayatPesan(data.data));
  };

  const handleClear = () => {
    fetch(`${API_URL}/api/pesan`, { method: 'DELETE' })
      .then(res => res.json()).then(data => setRiwayatPesan(data.data));
  };

  // Filter pesan berdasarkan pencarian
  const pesanTampil = riwayatPesan.filter(item => 
    item.teks.toLowerCase().includes(cariData.toLowerCase())
  );

  return (
    <div className="text-center mt-10 font-sans text-white px-4">
      <h1 className="text-3xl font-extrabold mb-2">Aplikasi Fullstack JS & MongoDB 🚀</h1>
      <p className="text-gray-400 text-sm mb-6">Dilengkapi Card UI Modern & Fitur Lengkap</p>
      
      <div className="p-4 m-4 max-w-md mx-auto bg-gray-900 rounded-xl border border-gray-700 shadow-xl">
        <h3 className="font-semibold text-gray-300 text-sm">Status Backend:</h3>
        <p className="text-green-400 font-bold text-sm mt-1">{message}</p>
      </div>

      <div className="p-6 m-4 max-w-md mx-auto bg-gray-900 rounded-xl border border-gray-700 shadow-2xl">
        {/* Form Input */}
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input 
            className="p-2.5 flex-1 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 text-sm" 
            value={inputData} 
            onChange={(e) => setInputData(e.target.value)} 
            placeholder="Tulis pesan baru..." 
          />
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 font-semibold rounded-lg text-sm transition">Kirim</button>
        </form>

        {/* Input Pencarian */}
        {riwayatPesan.length > 0 && (
          <div className="mb-5">
            <input 
              className="p-2.5 w-full bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 text-sm" 
              value={cariData} 
              onChange={(e) => setCariData(e.target.value)} 
              placeholder="🔍 Cari pesan di database..." 
            />
          </div>
        )}

        <h4 className="font-semibold text-left mb-3 text-gray-300 text-sm">Riwayat Pesan ({pesanTampil.length}):</h4>
        
        {/* Container Kartu Pesan */}
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
          {pesanTampil.length === 0 ? (
            <p className="text-gray-500 text-sm py-4">Tidak ada pesan ditemukan.</p>
          ) : null}

          {pesanTampil.map((item) => (
            <div 
              key={item._id} 
              className="flex justify-between items-center bg-gray-800 hover:bg-gray-700/80 border border-gray-700 p-3 rounded-xl transition text-left group"
            >
              <div 
                className="cursor-pointer flex-1 pr-2" 
                onClick={() => handleEdit(item._id, item.teks)}
                title="Klik untuk edit"
              >
                <p className="font-medium text-sm text-white group-hover:text-yellow-400 transition">{item.teks}</p>
                <span className="text-gray-400 text-xs">🕒 {item.waktu}</span>
              </div>
              
              <button 
                onClick={() => handleDeleteOne(item._id)} 
                className="bg-red-500/20 hover:bg-red-600 text-red-400 hover:text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold transition"
                title="Hapus pesan ini"
              >
                🗑️ Hapus
              </button>
            </div>
          ))}
        </div>

        {riwayatPesan.length > 0 && (
          <button 
            onClick={handleClear} 
            className="mt-5 py-2.5 bg-red-600 hover:bg-red-500 rounded-lg text-sm font-semibold w-full transition shadow-lg"
          >
            Hapus Semua Riwayat 🗑️🔥
          </button>
        )}
      </div>
    </div>
  );
}

export default App;