const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000; // Menggunakan port dinamis dari Vercel jika tersedia

const DATA_FILE = path.join(__dirname, "data", "mahasiswa.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Route Halaman Utama
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.get("/index.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// CRUD API Mahasiswa
app.get("/api/mahasiswa", (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    res.json(data);
});

app.post("/api/mahasiswa", (req, res) => {
    const mahasiswaBaru = req.body;
    const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    data.push(mahasiswaBaru);
    
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (e) {
        console.log("Catatan Vercel: Penyimpanan lokal bersifat sementara di platform Serverless.");
    }
    
    res.json({ message: "Data berhasil ditambahkan" });
});

app.put("/api/mahasiswa/:index", (req, res) => {
    const index = parseInt(req.params.index);
    const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    data[index] = req.body;
    
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (e) {
        console.log("Catatan Vercel: Gagal menulis data.");
    }
    
    res.json({ message: "Data berhasil diupdate" });
});

app.delete("/api/mahasiswa/:index", (req, res) => {
    const index = parseInt(req.params.index);
    const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    data.splice(index, 1);
    
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (e) {
        console.log("Catatan Vercel: Gagal menghapus data.");
    }
    
    res.json({ message: "Data berhasil dihapus" });
});

// Jalankan server secara lokal (Vercel tidak membutuhkan app.listen, tapi ini agar tetap bisa ditest di laptop)
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
    });
}

module.exports = app;
