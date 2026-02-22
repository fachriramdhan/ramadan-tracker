# 🌙 MyLifeOS - Ramadan Edition

![Version](https://img.shields.io/badge/version-1.0.0-emerald)
![Status](https://img.shields.io/badge/status-production--ready-success)
![Tech](https://img.shields.io/badge/tech-React%20%7C%20TypeScript%20%7C%20Tailwind-blue)

## 📖 Pendahuluan

**MyLifeOS - Ramadan Edition** adalah sebuah ekosistem digital personal yang dirancang khusus untuk menemani pengguna menjalani bulan suci Ramadan dengan lebih bermakna, produktif, dan terorganisir.

Di era digital ini, distraksi sangat mudah terjadi. Aplikasi ini hadir sebagai "Second Brain" atau sistem operasi kehidupan yang memadukan aspek **Spiritual (Ibadah)**, **Produktivitas (Habits)**, dan **Finansial** dalam satu antarmuka yang kohesif.

### 🎯 Target Pengguna & Filosofi Desain
Aplikasi ini dibangun dengan pendekatan **"Gen Z Aesthetic"**:
*   **Visual:** Menggunakan gaya *Glassmorphism*, warna-warna neon (Lime, Emerald, Purple) yang kontras namun nyaman, serta tipografi modern (*Outfit* & *Inter*).
*   **Interaksi:** Animasi yang halus (*smooth transitions*), *micro-interactions* yang memuaskan (seperti efek *glow* saat checklist), dan responsivitas tinggi.
*   **Experience:** Fokus pada *Gamification* sederhana untuk memotivasi pengguna konsisten beribadah.

---

## 🏗️ Arsitektur Sistem

Sistem ini dibangun sebagai **Single Page Application (SPA)** yang modern dan responsif.

### 🎨 Frontend (Sisi Antarmuka)
*   **Core Framework:** [React 18](https://reactjs.org/) dengan [TypeScript](https://www.typescriptlang.org/) untuk keamanan tipe data yang ketat.
*   **Build Tool:** [Vite](https://vitejs.dev/) untuk performa pengembangan yang sangat cepat (*HMR*) dan build produksi yang optimal.
*   **Styling Engine:** [Tailwind CSS](https://tailwindcss.com/) untuk utility-first styling yang memungkinkan kustomisasi desain yang presisi dan responsif (Mobile-First).
*   **Animation Library:** [Framer Motion](https://www.framer.com/motion/) untuk menangani semua animasi kompleks, transisi halaman, dan *layout animations*.
*   **Icons:** [Lucide React](https://lucide.dev/) untuk ikonografi yang konsisten dan ringan.
*   **Data Visualization:** [Chart.js](https://www.chartjs.org/) & [React Chartjs 2](https://react-chartjs-2.js.org/) untuk menampilkan grafik statistik yang interaktif.
*   **Date Management:** [date-fns](https://date-fns.org/) untuk manipulasi tanggal dan waktu yang akurat.

### 💾 Backend & Data Persistence
Saat ini, aplikasi menggunakan pendekatan **Client-Side Persistence** untuk privasi maksimal dan kecepatan akses:
*   **Local Storage API:** Semua data (catatan ibadah, transaksi keuangan, kebiasaan) disimpan secara lokal di browser pengguna. Ini berarti data tidak akan hilang saat halaman di-refresh, namun tetap aman di perangkat pengguna.
*   **Mock API Layer:** Struktur kode telah disiapkan dengan pola *Service Layer* (`src/api.ts`) yang mensimulasikan panggilan API (GET, POST, DELETE). Hal ini memudahkan migrasi ke *Real Backend* (Node.js/Express/Database) di masa depan tanpa mengubah banyak kode di sisi Frontend.

---

## 📱 Dokumentasi Fitur Detail

### 1. 🏠 Dashboard (Pusat Komando)
Halaman pertama yang menyambut pengguna dengan ringkasan holistik.
*   **Ramadan Countdown & Progress:** Widget visual yang menampilkan hari ke berapa puasa berjalan (misal: Hari ke-5) dengan *progress bar* persentase perjalanan bulan Ramadan.
*   **Skor Ibadah Harian:** Kalkulasi otomatis persentase kelengkapan sholat 5 waktu hari ini.
*   **Statistik Kebiasaan:** Ringkasan berapa kebiasaan yang telah diselesaikan vs total target.
*   **Grafik Konsistensi (7 Hari):** Bar chart yang memvisualisasikan tren skor ibadah pengguna selama seminggu terakhir untuk evaluasi diri.
*   **Ringkasan Finansial:** Kartu mini yang menampilkan total pengeluaran bulan ini.

### 2. 🕌 Ibadah Tracker (Spiritual)
Fitur inti untuk menjaga kualitas ibadah.
*   **Tab Tracker:**
    *   **Sholat Fardhu:** 5 kartu interaktif (Subuh - Isya). Saat dicentang, kartu berubah warna menjadi Emerald dengan efek *check*.
    *   **Sunnah Special:** Tracker khusus Tarawih dan Tahajud. Memiliki efek visual *glow* ungu/emas saat diselesaikan untuk memberikan rasa pencapaian (*reward*).
    *   **Tilawah Counter:** Penghitung halaman Al-Qur'an. Pengguna bisa menambah/mengurang halaman. Terdapat *progress bar* visual menuju target harian (Default: 20 halaman/1 juz).
    *   **Sedekah Log:** Input sederhana untuk mencatat nominal sedekah harian.
*   **Tab Alat (Tools):**
    *   **Jadwal Sholat:** Menampilkan waktu sholat berdasarkan perhitungan astronomis (lokasi default/terdeteksi).
    *   **Qibla Finder:** Kompas digital untuk menentukan arah kiblat.
    *   **Target Khatam:** Visualisasi perjalanan menuju khatam 30 Juz.
*   **Fitur Unik - Mode Ramadan:** Toggle switch di bagian atas yang mengubah tema warna aplikasi menjadi nuansa Hijau Emerald yang menyejukkan, khusus untuk meningkatkan *mood* Ramadan.

### 3. ⚡ Productivity (Kebiasaan)
Membangun rutinitas positif (Habit Building).
*   **Sistem CRUD Kebiasaan:** Pengguna dapat menambah kebiasaan baru (misal: "Baca Buku", "Olahraga") dan menghapusnya.
*   **Daily Check-in:** Tombol checklist besar untuk menandai kebiasaan selesai hari ini.
*   **Visual Feedback:** Saat kebiasaan selesai, teks dicoret (*strikethrough*) dan kartu mendapatkan efek *highlight* biru, memberikan kepuasan visual instan.
*   **Empty State:** Tampilan ramah saat belum ada kebiasaan, mengajak pengguna untuk mulai dari hal kecil.

### 4. 💰 Finance (Keuangan)
Manajemen harta yang bijak selama bulan suci.
*   **Tab Pengeluaran:**
    *   **Form Input Cerdas:** Input nominal, kategori (Dropdown), dan catatan opsional.
    *   **Kategori Visual:** Setiap kategori (Makanan, Transportasi, Belanja, dll) memiliki ikon unik dan warna pembeda (misal: Makanan = Hijau, Transportasi = Biru).
    *   **Donut Chart Analisis:** Grafik lingkaran yang menunjukkan proporsi pengeluaran per kategori, membantu pengguna melihat pos pengeluaran terbesar.
    *   **Filter Kategori:** Fitur untuk menyaring riwayat transaksi berdasarkan kategori tertentu (misal: hanya melihat pengeluaran "Makanan").
    *   **Tren Bulanan:** Ringkasan teks yang menampilkan total pengeluaran 3 bulan terakhir untuk perbandingan.
*   **Tab Zakat:**
    *   **Kalkulator Zakat Maal:** Alat bantu hitung zakat otomatis. Pengguna memasukkan total nilai aset (Tabungan, Emas, Saham, dll), sistem menghitung 2.5% kewajiban zakat secara *real-time*.

### 5. 📊 Laporan (Reports)
*   **Unduh PDF:** Tombol aksi untuk mengunduh rekapitulasi seluruh aktivitas (Ibadah, Habits, Keuangan) dalam format dokumen PDF (Simulasi).
*   **Placeholder Analitik:** Area persiapan untuk fitur analitik lanjutan di masa depan.

### 6. ⚙️ Fitur Global & UX
*   **Theme Switcher (Dark/Light Mode):**
    *   **Light Mode:** Menggunakan palet warna *Sky Blue*, *White*, dan *Soft Gray* untuk kesan bersih dan terang (Siang hari).
    *   **Dark Mode:** Menggunakan palet *Deep Navy*, *Black*, dan *Dark Slate* untuk kenyamanan mata di malam hari.
*   **Dynamic Background:** Animasi latar belakang khusus "Ramadan Night" yang menampilkan:
    *   Bulan sabit besar yang mengambang perlahan.
    *   Bintang-bintang yang berkelap-kelip (*twinkling stars*) dengan posisi acak.
    *   Warna latar yang beradaptasi halus (*smooth transition*) saat pergantian mode gelap/terang.
*   **Responsive Layout:**
    *   **Mobile:** Navigasi utama pindah ke *Bottom Bar* (melayang) agar mudah dijangkau ibu jari.
    *   **Desktop:** Layout menyesuaikan lebar layar, memanfaatkan ruang kosong dengan proporsional.

---

## 🗺️ Panduan Penggunaan (User Flow)

1.  **Memulai Hari:**
    *   Buka aplikasi, cek **Dashboard** untuk melihat target hari ini.
    *   Masuk ke menu **Ibadah**, aktifkan **Mode Ramadan** untuk *mood booster*.
2.  **Sepanjang Hari:**
    *   Setiap selesai sholat fardhu, buka tab **Tracker** dan centang sholat yang bersangkutan.
    *   Saat membaca Al-Qur'an, update **Tilawah Counter** sesuai halaman terakhir.
    *   Jika melakukan transaksi (beli takjil/buka puasa), masuk menu **Finance** > **Tambah Transaksi**.
3.  **Malam Hari:**
    *   Setelah Tarawih, centang tracker **Sunnah**.
    *   Buka menu **Productivity**, centang kebiasaan yang berhasil dilakukan hari ini.
    *   Ganti ke **Dark Mode** melalui tombol di header untuk mengistirahatkan mata.
4.  **Akhir Bulan:**
    *   Buka menu **Finance** > **Zakat**, hitung total harta dan tunaikan zakat sesuai angka yang tertera.
    *   Masuk menu **Laporan**, unduh rekap aktivitas sebagai kenang-kenangan atau evaluasi diri.

---

## 💻 Cara Menjalankan (Development)

Untuk menjalankan proyek ini di lingkungan lokal Anda:

1.  **Instalasi Dependensi:**
    ```bash
    npm install
    ```

2.  **Menjalankan Server Development:**
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:3000`.

3.  **Build untuk Produksi:**
    ```bash
    npm run build
    ```
    Hasil build akan tersimpan di folder `dist/`.

## 📂 Struktur Proyek

Berikut adalah gambaran struktur direktori proyek untuk memudahkan navigasi pengembangan:

```
/
├── public/              # Aset statis (favicon, manifest, dll)
├── src/
│   ├── api.ts           # Mock API Service (Simulasi Backend)
│   ├── components/      # Komponen UI Reusable
│   │   ├── Layout.tsx   # Layout utama (Header, Nav, Background)
│   │   ├── PrayerTimes.tsx # Widget Jadwal Sholat
│   │   ├── ZakatCalculator.tsx # Logika Kalkulator Zakat
│   │   └── ...
│   ├── context/         # React Context (State Management Global)
│   │   ├── AuthContext.tsx # Manajemen User & Login
│   │   └── NotificationContext.tsx # Manajemen Notifikasi
│   ├── pages/           # Halaman Aplikasi (Views)
│   │   ├── Dashboard.tsx
│   │   ├── Ibadah.tsx
│   │   ├── Finance.tsx
│   │   └── ...
│   ├── App.tsx          # Root Component & Routing
│   └── main.tsx         # Entry Point
├── index.html           # HTML Template
├── package.json         # Dependensi & Skrip
├── tailwind.config.js   # Konfigurasi Tema & Warna
└── vite.config.ts       # Konfigurasi Build Tool
```

## 🚀 Panduan Deployment

Aplikasi ini siap dideploy ke berbagai platform hosting statis modern.

### Vercel / Netlify
1.  Hubungkan repositori GitHub Anda.
2.  Platform akan mendeteksi `Vite` secara otomatis.
3.  Pastikan *Build Command* adalah `npm run build`.
4.  Pastikan *Output Directory* adalah `dist`.
5.  Deploy!

### Docker (Opsional)
Jika ingin menjalankan dalam kontainer:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 📝 Catatan Pengembang

*   **Mock API:** Saat ini aplikasi menggunakan `src/api.ts` untuk mensimulasikan interaksi backend. Data disimpan di `localStorage` browser. Untuk produksi skala besar, disarankan mengganti file ini dengan panggilan API ke backend sungguhan (Node.js/Go/Python).
*   **Icons:** Kami menggunakan `lucide-react` karena ukurannya yang kecil dan desain yang konsisten.
*   **State Management:** Aplikasi menggunakan React Context untuk state global sederhana (Auth, Notifikasi). Untuk state yang lebih kompleks di masa depan, pertimbangkan menggunakan Redux atau Zustand.

---

*Dibuat dengan dedikasi untuk membantu umat Muslim menjalani Ramadan terbaik mereka.*
