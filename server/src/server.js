const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require('node:dns');
require('dotenv').config();

// Mengatasi masalah DNS / jaringan lokal pada MongoDB Atlas
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Koneksi ke MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Berhasil terhubung ke Database MongoDB Atlas!'))
    .catch((err) => console.error('❌ Gagal koneksi database:', err));

// Membuat Skema & Model Pesan untuk Database
const pesanSchema = new mongoose.Schema({
    teks: { type: String, required: true },
    waktu: { type: String, required: true }
});

const Pesan = mongoose.model('Pesan', pesanSchema);

// Route uji coba
app.get('/', (req, res) => {
    res.json({ message: 'Halo! Backend Fullstack JS & MongoDB berhasil terhubung! 🚀' });
});

// Route POST: Simpan ke MongoDB Atlas
app.post('/api/pesan', async (req, res) => {
    try {
        const pesanBaru = req.body.pesan;
        if (!pesanBaru) return res.status(400).json({ success: false, message: 'Pesan kosong!' });

        const waktuKirim = new Date().toLocaleTimeString();
        const pesanBaruObj = new Pesan({ teks: pesanBaru, waktu: waktuKirim });
        await pesanBaruObj.save();

        const semuaPesan = await Pesan.find();
        res.json({ success: true, message: 'Data tersimpan di Database!', data: semuaPesan });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Route GET: Ambil data dari MongoDB Atlas
app.get('/api/pesan', async (req, res) => {
    try {
        const semuaPesan = await Pesan.find();
        res.json(semuaPesan);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Route PUT: Update pesan di MongoDB Atlas
app.put('/api/pesan/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { pesan } = req.body;

        await Pesan.findByIdAndUpdate(id, { teks: pesan });
        const semuaPesan = await Pesan.find();
        res.json({ success: true, message: 'Pesan diupdate!', data: semuaPesan });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Route DELETE Satuan: Hapus pesan berdasarkan ID MongoDB
app.delete('/api/pesan/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Pesan.findByIdAndDelete(id);
        const semuaPesan = await Pesan.find();
        res.json({ success: true, message: 'Pesan berhasil dihapus!', data: semuaPesan });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Route DELETE All: Hapus semua data di MongoDB Atlas
app.delete('/api/pesan', async (req, res) => {
    try {
        await Pesan.deleteMany({});
        res.json({ success: true, message: 'Semua pesan dihapus!', data: [] });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});