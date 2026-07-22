# TemanSehat

**Pengingat & Pemantau Konsumsi Obat untuk Lansia dan Keluarga**

TemanSehat adalah Progressive Web App (PWA) yang membantu keluarga mengingat dan memantau jadwal obat serta kontrol dokter bagi lansia. Aplikasi ini memiliki dua mode: **Mode Lansia** dengan antarmuka sederhana dan tombol besar, serta **Mode Pendamping** dengan dashboard pemantauan lengkap.

> Proyek ini dibuat sebagai tugas akhir mata kuliah Interaksi Manusia dan Komputer (IMK).

---

## Fitur Utama

### Mode Lansia
- Melihat jadwal obat hari ini dengan tulisan besar dan mudah dibaca
- Konfirmasi konsumsi obat dengan satu tombol besar ("SUDAH MINUM")
- Feedback suara setelah konfirmasi berhasil
- Melihat jadwal kontrol dokter berikutnya
- Ringkasan harian (sudah diminum, sisa, total)
- Navigasi bawah yang sederhana (Beranda, Jadwal, Kontrol)

### Mode Pendamping (Caregiver)
- Dashboard dengan statistik kepatuhan real-time
- Grafik tren kepatuhan 7 hari terakhir
- Kelola daftar obat (tambah, edit, hapus)
- Kelola jadwal kontrol dokter
- Catatan medis (gejala dan reaksi obat)
- Multi-profil lansia (satu caregiver bisa mengelola beberapa lansia)
- Notifikasi obat terlewat
- Riwayat kepatuhan dengan filter tanggal dan status

### Umum
- Autentikasi dengan role `caregiver` dan `elderly`
- Responsive untuk mobile, tablet, dan desktop
- PWA — dapat diinstal dan bekerja offline terbatas
- Aksesibilitas WCAG 2.1 (keyboard navigation, focus ring, screen reader)

---

## Teknologi

| Layer | Teknologi |
|-------|-----------|
| Frontend | React 18, TypeScript, Tailwind CSS 4, Vite |
| Backend | NestJS 10, TypeScript |
| Database | SQLite (via Prisma ORM) |
| Auth | JWT + bcrypt |
| Chart | ApexCharts (react-apexcharts) |
| Icons | Tabler Icons |
| PWA | Service Worker, Web App Manifest |

---

## Struktur Proyek

```
.
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Skema database SQLite
│   │   ├── seed.ts            # Data demo
│   │   └── migrations/
│   ├── src/
│   │   ├── auth/              # Autentikasi JWT
│   │   ├── elderly/           # CRUD profil lansia
│   │   ├── medication/        # CRUD obat
│   │   ├── schedule/          # Jadwal hari ini
│   │   ├── adherence/         # Catatan kepatuhan
│   │   ├── appointment/       # Kontrol dokter
│   │   ├── medical-record/    # Catatan medis
│   │   ├── notification/      # Notifikasi terlewat
│   │   └── prisma/            # PrismaService
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── auth/          # Login & Register
│   │   │   ├── caregiver/     # Dashboard, Medications, History, Appointments, Profiles, MedicalRecords
│   │   │   └── elderly/       # Home, Schedule, Appointments
│   │   ├── components/
│   │   │   ├── layout/        # Sidebar, Topbar, CaregiverLayout, ElderlyLayout
│   │   │   ├── common/        # MedicationCard, StatusBadge, ConfirmModal, LoadingSpinner, OfflineBanner
│   │   │   └── charts/        # AdherenceChart
│   │   ├── context/           # AuthContext, ModeContext
│   │   ├── hooks/             # useAuth, useModeContext, useVoice
│   │   ├── services/          # API client (Axios)
│   │   ├── styles/            # SCSS (variables, components, accessibility, elderly/caregiver mode)
│   │   └── router/            # React Router config
│   └── package.json
└── README.md
```

---

## Cara Menjalankan

### Prasyarat
- Node.js >= 18
- npm

### 1. Clone Repository

```bash
git clone https://github.com/syahrullrmdhn/temansehat.git
cd temansehat
```

### 2. Setup Backend

```bash
cd backend
npm install

# Generate Prisma Client
npx prisma generate

# Jalankan migrasi database SQLite
npx prisma migrate dev --name init

# Seed data demo (2 akun + obat + riwayat 7 hari)
npm run prisma:seed

# Atau jalankan semua sekaligus:
npm run db:setup

# Jalankan backend (port 3000)
npm start
```

Backend berjalan di `http://localhost:3000`
Swagger API docs di `http://localhost:3000/api/docs`

### 3. Setup Frontend

```bash
cd frontend
npm install

# Jalankan development server (port 5173)
npm run dev
```

Frontend berjalan di `http://localhost:5173`

### 4. Login dengan Akun Demo

| Role | Email | Password |
|------|-------|----------|
| Caregiver | caregiver@temansehat.com | password123 |
| Lansia | lansia@temansehat.com | password123 |

Tombol "Pak Budi (Caregiver)" dan "Bu Siti (Lansia)" di halaman login juga dapat digunakan untuk mengisi otomatis.

---

## Build untuk Produksi

```bash
# Backend
cd backend
npm run build
npm run start:prod

# Frontend
cd frontend
npm run build
# Output di frontend/dist/
```

---

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registrasi akun |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Profil pengguna saat ini |
| GET | `/api/elderly/profiles` | Daftar profil lansia |
| POST | `/api/elderly/profiles/create-account` | Buat akun lansia |
| GET | `/api/medications?elderlyProfileId=` | Daftar obat |
| POST | `/api/medications` | Tambah obat |
| PUT | `/api/medications/:id` | Edit obat |
| DELETE | `/api/medications/:id` | Hapus obat |
| GET | `/api/schedule/today?elderlyProfileId=` | Jadwal obat hari ini |
| POST | `/api/adherence` | Catat konfirmasi obat |
| GET | `/api/adherence?elderlyProfileId=` | Riwayat kepatuhan |
| GET | `/api/adherence/stats` | Statistik kepatuhan |
| GET | `/api/appointments?elderlyProfileId=` | Daftar kontrol dokter |
| POST | `/api/appointments` | Tambah kontrol dokter |
| GET | `/api/medical-records?elderlyProfileId=` | Catatan medis |
| POST | `/api/medical-records` | Tambah catatan medis |
| GET | `/api/notifications/missed` | Notifikasi obat terlewat |

Dokumentasi lengkap tersedia di Swagger: `http://localhost:3000/api/docs`

---

## Lisensi

Proyek akademik — dibuat untuk keperluan tugas akhir mata kuliah.
