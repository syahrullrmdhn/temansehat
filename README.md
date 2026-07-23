# TemanSehat

**Pengingat & pemantau konsumsi obat untuk lansia dan keluarga.**

TemanSehat membantu keluarga menjaga kepatuhan minum obat lansia — dengan antarmuka sederhana untuk lansia, dan dashboard pemantauan lengkap untuk pendamping.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com)
[![Prisma](https://img.shields.io/badge/Prisma-SQLite-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

---

## Kenapa TemanSehat?

Banyak lansia lupa minum obat, sementara keluarga sulit memantau dari jarak jauh. TemanSehat menjembatani keduanya:

| Untuk lansia | Untuk keluarga / caregiver |
|--------------|----------------------------|
| Tombol besar, teks jelas | Dashboard kepatuhan real-time |
| Konfirmasi 1 ketuk | Grafik tren 7 hari |
| Feedback suara | Notifikasi obat terlewat |
| Jadwal & kontrol dokter | Kelola obat, profil, catatan medis |

---

## Preview

### Login & Dashboard Caregiver

<p align="center">
  <img src="docs/ui-paper/Login.png" alt="Login TemanSehat" width="48%" />
  <img src="docs/ui-paper/Dashboard Caregiver.png" alt="Dashboard Caregiver" width="48%" />
</p>

### Mode Lansia (Mobile)

<p align="center">
  <img src="docs/ui-paper/Mobile · Home Lansia@2x.png" alt="Home Lansia" width="28%" />
  <img src="docs/ui-paper/Mobile · Jadwal Lansia@2x.png" alt="Jadwal Lansia" width="28%" />
  <img src="docs/ui-paper/Mobile · Kontrol Lansia@2x.png" alt="Kontrol Lansia" width="28%" />
</p>

### Kelola data & modal

<p align="center">
  <img src="docs/ui-paper/Kelola Jadwal Obat.png" alt="Kelola Jadwal Obat" width="48%" />
  <img src="docs/ui-paper/Modal · Tambah Obat.png" alt="Modal Tambah Obat" width="48%" />
</p>

Galeri lengkap (semua screen + PDF): [`docs/ui-paper/`](docs/ui-paper/) · [`Combined.pdf`](docs/ui-paper/Combined.pdf)

---

## Fitur

### Mode Lansia
- Jadwal obat hari ini dengan tipografi besar & kontras tinggi
- Konfirmasi **SUDAH MINUM** / lewati dengan target sentuh besar
- Feedback suara setelah konfirmasi
- Ringkasan harian (sudah, sisa, total)
- Jadwal kontrol dokter
- Navigasi bawah: Beranda · Jadwal · Kontrol

### Mode Caregiver
- Dashboard statistik kepatuhan + sparkline & tren 7 hari
- Kelola obat (tambah / edit / hapus + jam minum)
- Kelola kontrol dokter
- Catatan medis (gejala & tingkat keparahan)
- Multi-profil lansia per caregiver
- Notifikasi obat terlewat di topbar
- Riwayat kepatuhan dengan filter tanggal & status
- Ekspor-siap data kepatuhan di UI

### Platform
- Auth JWT (role `caregiver` & `elderly`)
- Responsive mobile / tablet / desktop
- PWA (installable, offline terbatas)
- Aksesibilitas: keyboard, focus ring, skip link, label ARIA

---

## Mulai dalam 5 menit

### Prasyarat
- Node.js 18+
- npm

### 1. Clone

```bash
git clone https://github.com/syahrullrmdhn/temansehat.git
cd temansehat
```

### 2. Backend

```bash
cd backend
npm install
npm run db:setup    # generate + migrate + seed
npm start           # http://localhost:3000
```

API docs (Swagger): http://localhost:3000/api/docs

### 3. Frontend

```bash
cd frontend
npm install
npm run dev         # http://localhost:5173
```

### 4. Login demo

| Peran | Email | Password |
|-------|-------|----------|
| Caregiver | `caregiver@temansehat.com` | `password123` |
| Lansia | `lansia@temansehat.com` | `password123` |

Di halaman login, gunakan tombol **Pak Budi (Caregiver)** atau **Bu Siti (Lansia)** untuk isi otomatis.

---

## Stack

| Layer | Pilihan |
|-------|---------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS 4 |
| Backend | NestJS 10, TypeScript |
| Database | SQLite + Prisma |
| Auth | JWT, bcrypt, cookie |
| Chart | ApexCharts |
| Icons | Tabler Icons |
| PWA | Service Worker + Web App Manifest |

---

## Struktur

```
temansehat/
├── backend/                 # NestJS API
│   ├── prisma/              # schema, seed, migrations
│   └── src/
│       ├── auth/
│       ├── elderly/
│       ├── medication/
│       ├── schedule/
│       ├── adherence/
│       ├── appointment/
│       ├── medical-record/
│       └── notification/
├── frontend/                # React SPA
│   └── src/
│       ├── pages/           # auth, caregiver, elderly
│       ├── components/      # layout, common, charts
│       ├── context/
│       ├── hooks/
│       └── services/
└── docs/
    └── ui-paper/            # UI mockups (PNG + PDF)
```

---

## Build produksi

```bash
# API
cd backend && npm run build && npm run start:prod

# Web
cd frontend && npm run build
# output: frontend/dist/
```

---

## API singkat

| Method | Endpoint | Fungsi |
|--------|----------|--------|
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/register` | Registrasi |
| GET | `/api/auth/me` | User aktif |
| GET/POST | `/api/elderly/profiles` | Profil lansia |
| GET/POST | `/api/medications` | Obat |
| GET | `/api/schedule/today` | Jadwal hari ini |
| POST/GET | `/api/adherence` | Konfirmasi & riwayat |
| GET | `/api/adherence/stats` | Statistik kepatuhan |
| GET/POST | `/api/appointments` | Kontrol dokter |
| GET/POST | `/api/medical-records` | Catatan medis |
| GET | `/api/notifications/missed` | Obat terlewat |

Dokumentasi interaktif: **Swagger** di `/api/docs`.

---

## Desain UI

Mockup interaktif di [Paper](https://app.paper.design/file/01KY7MWJ6908JGT161VCZB1QHK) · export siap laporan di [`docs/ui-paper/`](docs/ui-paper/).

Palet utama: hijau dalam `#083C25`, aksen lime `#52D641`, permukaan peach `#F5F0EB`.

---

## Kontribusi

Issue & pull request dipersilakan. Untuk perubahan besar, buka issue dulu agar ruang lingkupnya jelas.

---

## Lisensi

Proyek open untuk keperluan edukasi dan portofolio.  
Dibangun sebagai studi kasus produk kesehatan keluarga (IMK).
