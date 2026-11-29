# SIMADU API — Sistem Layanan Informasi dan Pengaduan Mahasiswa

REST API berbasis **Node.js** dan **Express 5** untuk pengelolaan pengaduan mahasiswa (Fasilitas, Akademik, dan TI) dengan arsitektur berlapis, autentikasi JWT (Bearer Token), otorisasi berbasis role & kepemilikan data, serta dokumentasi OpenAPI/Swagger UI.

## Prasyarat
- Node.js v18 atau lebih baru
- npm

## Instalasi & Konfigurasi
1. Masuk ke folder proyek:
   ```bash
   cd simadu-api
   ```
2. Instal seluruh dependensi:
   ```bash
   npm install
   ```
3. Salin file `.env.example` menjadi `.env`, lalu sesuaikan nilainya:
   ```env
   PORT=3000
   JWT_SECRET=ganti_dengan_secret_key_yang_kuat
   JWT_EXPIRES_IN=1h
   ```

## Menjalankan Server
```bash
npm start
```
- Base URL: `http://localhost:3000`
- Dokumentasi Swagger UI: `http://localhost:3000/api-docs`

## Menjalankan Pengujian Otomatis (12 Skenario)
Pastikan server sedang berjalan di terminal pertama, lalu buka terminal kedua dan jalankan:
```bash
npm test
```

## Akun Uji Awal
| Username | Password | Role | ID |
| :--- | :--- | :--- | :--- |
| `mhs1` | `mhs123` | `mahasiswa` | `MHS001` |
| `mhs2` | `mhs123` | `mahasiswa` | `MHS002` |
| `admin` | `admin123` | `admin` | `ADM001` |

## Arsitektur Berlapis
- **Routes (`src/routes/`)**: Mendefinisikan endpoint, metode HTTP, serta urutan middleware autentikasi dan otorisasi role.
- **Middleware (`src/middleware/`)**: Memverifikasi Bearer Token (JWT), memeriksa role pengguna, dan menangani error secara terpusat.
- **Controllers (`src/controllers/`)**: Menerima request HTTP, meneruskan data ke service, dan mengembalikan respons JSON yang konsisten.
- **Services (`src/services/`)**: Menjalankan logika bisnis, validasi input ketat, pengecekan kepemilikan data, dan aturan status `diajukan`.
- **Repositories (`src/repositories/`)**: Mengelola penyimpanan dan pengambilan data pengguna serta pengaduan.