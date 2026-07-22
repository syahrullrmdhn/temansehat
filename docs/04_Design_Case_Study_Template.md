# Laporan Design Case Study — TemanSehat Web
**Format: Empathize → Define → Ideate → Prototype → Evaluate**

---

## Halaman Sampul

| Field | Isi |
| :--- | :--- |
| **Judul** | TemanSehat Web: Rancangan Aplikasi Pengingat Obat untuk Lansia Berbasis PWA |
| **Mata Kuliah** | Interaksi Manusia dan Komputer |
| **Dosen** | |
| **Anggota Tim** | |
| **NIM** | |
| **Semester** | Ganjil 2026 |
| **Tanggal** | |

---

## Abstrak

TemanSehat Web adalah Progressive Web App (PWA) yang dirancang untuk membantu keluarga mengingat dan memantau jadwal obat serta kontrol dokter bagi lansia. Laporan ini menyajikan proses desain dari tahap riset pengguna hingga evaluasi akhir, menggunakan metode Design Thinking. Hasil evaluasi menunjukkan skor SUS rata-rata ___, task success rate __%, dan tingkat kepatuhan WCAG 2.1 AA ___%.

---

## Daftar Isi

1. Pendahuluan
2. Empathize — Riset Pengguna
3. Define — Persona dan Journey
4. Ideate — Dekomposisi Tugas dan Sketsa
5. Prototype — Desain High-Fidelity
6. Evaluate — Hasil Pengujian
7. Kesimpulan dan Rekomendasi
8. Daftar Pustaka

---

## 1. Pendahuluan

### 1.1 Latar Belakang
Masalah inti: lansia dapat lupa jadwal obat dan kontrol, sementara anak/cucu yang tinggal terpisah tidak mempunyai visibilitas terstruktur tentang status obat. Banyak aplikasi obat tidak dirancang untuk kebutuhan lansia: navigasi sulit, visibilitas/kontras buruk, tombol kecil (Stuck et al., 2017).

### 1.2 Tujuan
Merancang aplikasi web yang:
- Mudah digunakan oleh lansia (usia 60+)
- Memungkinkan caregiver memantau dari jarak jauh
- Memenuhi standar aksesibilitas WCAG 2.1 AA

### 1.3 Ruang Lingkup
- Dual mode: Lansia dan Caregiver
- Jadwal obat dan kontrol dokter
- Konfirmasi konsumsi dengan feedback visual dan suara
- Dashboard dan riwayat kepatuhan
- Multi-profil lansia

---

## 2. Empathize — Riset Pengguna

### 2.1 Metode Riset
| Metode | Detail |
| :--- | :--- |
| Wawancara semi-terstruktur | ____ partisipan, durasi ____ menit/partisipan |
| Observasi | Pengamatan penggunaan HP/browser oleh lansia |
| Kuesioner | Skala Likert tentang kebiasaan minum obat |

### 2.2 Profil Partisipan
| Kode | Usia | Peran | Keterangan |
| :--- | :--- | :--- | :--- |
| P01 | | | |
| P02 | | | |
| P03 | | | |
| P04 | | | |
| P05 | | | |

### 2.3 Temuan Utama (Affinity Map)
**Tema 1: Kesulitan Mengingat Jadwal**
- ____
- ____

**Tema 2: Kecemasan Teknologi**
- ____
- ____

**Tema 3: Kebutuhan Dukungan Keluarga**
- ____
- ____

**Tema 4: Preferensi Antarmuka**
- ____
- ____

### 2.4 Kutipan Kunci
> "____" — P01

> "____" — P02

---

## 3. Define — Persona dan Journey

### 3.1 User Persona 1: Lansia

| Dimensi | Detail |
| :--- | :--- |
| **Nama** | Bu Siti |
| **Usia** | 68 tahun |
| **Konteks** | Pensiunan guru, hipertensi/diabetes, tinggal sendiri |
| **Tujuan** | Tidak lupa dan tidak salah mengonfirmasi obat |
| **Hambatan** | Teks kecil, takut salah tekan, menu terlalu banyak |
| **Kebutuhan** | Satu tindakan utama, font besar, suara |

### 3.2 User Persona 2: Caregiver

| Dimensi | Detail |
| :--- | :--- |
| **Nama** | Andi |
| **Usia** | 32 tahun |
| **Konteks** | Bekerja di Jakarta, anak Bu Siti |
| **Tujuan** | Memantau tanpa perlu telepon setiap hari |
| **Hambatan** | Informasi tersebar, tidak ada rekam histori |
| **Kebutuhan** | Ringkasan status, alert, kelola jadwal, histori |

### 3.3 User Journey Map

| Tahap | Aksi | Pain Point | Emosi | Peluang Desain |
| :--- | :--- | :--- | :--- | :--- |
| Sebelum jadwal | Mengingat obat | Lupa jam | Cemas | Reminder |
| Saat jadwal | Membuka app | Teks kecil | Bingung | 1 tombol besar |
| Konfirmasi | Tekan "Sudah Minum" | Takut salah | Ragu | Feedback jelas |
| Sesudahnya | Lanjut aktivitas | Tidak tahu data tersimpan | Khawatir | Status tercatat |
| Jika terlewat | Menyadari | Malu | Bersalah | Bahasa netral |

### 3.4 Problem Statement
> "Lansia membutuhkan cara yang sederhana dan tidak mengintimidasi untuk mengingat dan mengonfirmasi jadwal obat mereka, sambil memungkinkan keluarga yang tinggal terpisah untuk memantau kepatuhan secara real-time."

### 3.5 How Might We
- HMW membuat proses konfirmasi obat sesederhana satu sentuhan?
- HMW memberikan rasa aman kepada caregiver tanpa mengganggu keseharian lansia?
- HMW mendesain UI yang bisa dipahami oleh pengguna dengan literasi digital rendah?

---

## 4. Ideate — Dekomposisi Tugas dan Sketsa

### 4.1 Dekomposisi Tugas (HTA)

**Tugas Utama: Mengonfirmasi Obat**
```
1. Membuka aplikasi/PWA
   1.1 Ketuk ikon di layar utama
   1.2 Tunggu halaman dimuat
2. Melihat obat yang harus diminum
   2.1 Lihat kartu "Obat Sekarang"
   2.2 Baca nama, dosis, dan jam
3. Mengonfirmasi konsumsi
   3.1 Ketuk tombol "Sudah Minum"
   3.2 Dengarkan feedback suara
   3.3 Lihat status "Tercatat"
```

### 4.2 Sketsa Kertas
*(Sisipkan foto sketsa kertas di sini)*

### 4.3 Keputusan Desain

| Keputusan | Alasan | Landasan Literatur |
| :--- | :--- | :--- |
| Mode terpisah Lansia/Caregiver | Kebutuhan sangat berbeda | Stuck et al. (2017) |
| Tombol besar (56px tinggi) | Target sentuh ≥ 48px untuk lansia | WCAG 2.1 |
| Feedback suara bahasa Indonesia | Konfirmasi aksesibel | PRD FR-08 |
| Font minimum 16px | Keterbacaan lansia | Santo et al. (2014) |
| Navigasi maksimal 1 level | Hindari kebingungan | Stuck et al. (2017) |

---

## 5. Prototype — Desain High-Fidelity

### 5.1 Design System

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| Primary | #083C25 | CTA, heading, icon aktif |
| Lime Accent | #52D641 | Badge, highlight |
| Dark Text | #0A0F0C | Teks utama |
| Background | #FAF8F5 | Latar halaman |
| Success | #16803C | Status diminum |
| Warning | #B77900 | Segera diminum |
| Error | #C62828 | Terlewat |
| Font Sans | Inter | Body text |
| Font Display | Outfit | Heading |

### 5.2 Responsif
| Breakpoint | Target | Layout |
| :--- | :--- | :--- |
| 375px | Mobile | 1 kolom, bottom nav (lansia) |
| 768px | Tablet | 1-2 kolom, sidebar ringkas |
| 1440px | Desktop | Sidebar + konten utama |

### 5.3 Checklist WCAG 2.1 AA

| Kriteria | Status | Bukti |
| :--- | :--- | :--- |
| Kontras teks ≥ 4,5:1 | □ Tercapai □ Belum | |
| Target sentuh ≥ 44×44px | □ Tercapai □ Belum | |
| Keyboard navigable | □ Tercapai □ Belum | |
| Focus visible | □ Tercapai □ Belum | |
| Label form permanen | □ Tercapai □ Belum | |
| Status tidak hanya warna | □ Tercapai □ Belum | |
| Heading hierarchy | □ Tercapai □ Belum | |
| ARIA attributes | □ Tercapai □ Belum | |

### 5.4 Link Prototipe
- **Figma**: [tautkan di sini]
- **Deployed App**: [tautkan di sini]

---

## 6. Evaluate — Hasil Pengujian

### 6.1 Heuristic Evaluation

| Prinsip Nielsen | Temuan Major (Severity 3-4) | Status |
| :--- | :--- | :--- |
| 1. Visibility of System Status | | □ Fixed |
| 2. Match Real World | | □ Fixed |
| 3. User Control & Freedom | | □ Fixed |
| 4. Consistency & Standards | | □ Fixed |
| 5. Error Prevention | | □ Fixed |
| 6. Recognition > Recall | | □ Fixed |
| 7. Flexibility & Efficiency | | □ Fixed |
| 8. Minimalist Design | | □ Fixed |
| 9. Error Recovery | | □ Fixed |
| 10. Help & Documentation | | □ Fixed |

### 6.2 Usability Testing

| Metrik | Hasil | Target |
| :--- | :--- | :--- |
| Jumlah partisipan | 5 | ≥ 5 |
| Task Success Rate | % | ≥ 80% |
| Waktu konfirmasi obat (rata-rata) | detik | ≤ 10 detik |
| Skor SUS (rata-rata) | /100 | ≥ 68 |

### 6.3 Skor SUS per Partisipan

| Responden | Peran | Skor SUS | Interpretasi |
| :--- | :--- | :--- | :--- |
| P01 | | | |
| P02 | | | |
| P03 | | | |
| P04 | | | |
| P05 | | | |
| **Rata-rata** | | **=** | |

### 6.4 Temuan Utama dan Perbaikan

| # | Temuan | Sumber | Severity | Solusi | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | | | | | □ Selesai |
| 2 | | | | | □ Selesai |
| 3 | | | | | □ Selesai |

---

## 7. Kesimpulan dan Rekomendasi

### 7.1 Kesimpulan
1. ____
2. ____
3. ____

### 7.2 Rekomendasi untuk Pengembangan Selanjutnya
1. ____
2. ____
3. ____

### 7.3 Limitasi
1. ____
2. ____

---

## 8. Daftar Pustaka (APA 7th)

Brooke, J. (2013). SUS: A retrospective. *Journal of Usability Studies*, *8*(2), 29–40.

Nielsen, J. (2024, January 29). 10 usability heuristics for user interface design. *Nielsen Norman Group*. https://www.nngroup.com/articles/ten-usability-heuristics/

Peng, Y., Wang, H., Fang, Q., Xie, L., Shu, L., Sun, W., & Liu, Q. (2020). Effectiveness of mobile applications on medication adherence in adults with chronic diseases. *Journal of Managed Care & Specialty Pharmacy*, *26*(4), 550–561. https://doi.org/10.18553/jmcp.2020.26.4.550

Stuck, R. E., Chong, A. W., Mitzner, T. L., & Rogers, W. A. (2017). Medication management apps: Usable by older adults? *Proceedings of the Human Factors and Ergonomics Society Annual Meeting*, *61*(1), 1141–1144. https://doi.org/10.1177/1541931213601769

World Wide Web Consortium. (2018). *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/TR/WCAG21/

---

## Lampiran

- **Lampiran A**: Skrip Wawancara Empathize
- **Lampiran B**: Affinity Map (foto)
- **Lampiran C**: Sketsa Kertas (foto)
- **Lampiran D**: Informed Consent
- **Lampiran E**: Kuesioner SUS Lengkap
- **Lampiran F**: Hasil Heuristic Evaluation Detail
- **Lampiran G**: Screenshot Aplikasi
