# Protokol Usability Testing — TemanSehat Web
**Pengujian Kegunaan dengan Pengguna Riil**

---

## 1. Tujuan Pengujian

Mengukur efektivitas, efisiensi, dan kepuasan pengguna terhadap aplikasi TemanSehat Web melalui pengujian tugas terstruktur dengan minimal 5 partisipan.

---

## 2. Profil Partisipan

| Kode | Usia | Peran | Literasi Digital | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| P01 | | □ Lansia □ Caregiver | □ Rendah □ Sedang □ Tinggi | |
| P02 | | □ Lansia □ Caregiver | □ Rendah □ Sedang □ Tinggi | |
| P03 | | □ Lansia □ Caregiver | □ Rendah □ Sedang □ Tinggi | |
| P04 | | □ Lansia □ Caregiver | □ Rendah □ Sedang □ Tinggi | |
| P05 | | □ Lansia □ Caregiver | □ Rendah □ Sedang □ Tinggi | |

**Kriteria inklusi:**
- Lansia: usia ≥60 tahun, bisa menggunakan smartphone/HP
- Caregiver: keluarga yang bertanggung jawab atas jadwal obat lansia
- Bersedia menandatangani informed consent

---

## 3. Informed Consent (Ringkas)

> Saya memahami bahwa:
> - Pengujian ini bertujuan menilai aplikasi, bukan kemampuan saya
> - Tidak ada jawaban benar atau salah
> - Sesi akan direkam (layar + suara) untuk analisis
> - Data saya akan dianonimkan dalam laporan
> - Saya bisa berhenti kapan saja tanpa konsekuensi
>
> Tanda tangan: _________________ Tanggal: ___________

---

## 4. Perangkat & Lingkungan

| Komponen | Detail |
| :--- | :--- |
| Perangkat | □ Desktop □ Tablet □ Mobile |
| Browser | |
| Resolusi | |
| Koneksi | □ WiFi □ Data Seluler |
| Ruangan | |
| Fasilitator | |
| Pencatat | |

---

## 5. Daftar Tugas

### Tugas 1: Melihat Jadwal Obat Hari Ini (Mode Lansia)
**Skenario:** "Anda adalah lansia yang baru membuka aplikasi. Silakan lihat obat apa saja yang harus diminum hari ini."

| Metrik | Target | Hasil |
| :--- | :--- | :--- |
| Berhasil (Ya/Tidak) | Ya | |
| Waktu (detik) | ≤ 10 detik | |
| Jumlah error | 0 | |
| Bantuan diperlukan | □ Ya □ Tidak | |
| Observasi | | |

---

### Tugas 2: Mengonfirmasi Obat Sudah Diminum (Mode Lansia)
**Skenario:** "Anda sudah minum obat Amlodipine. Silakan catat bahwa obat tersebut sudah diminum."

| Metrik | Target | Hasil |
| :--- | :--- | :--- |
| Berhasil (Ya/Tidak) | Ya | |
| Waktu (detik) | ≤ 10 detik | |
| Jumlah error | 0 | |
| Bantuan diperlukan | □ Ya □ Tidak | |
| Feedback terlihat | □ Visual □ Suara □ Keduanya | |
| Observasi | | |

---

### Tugas 3: Melihat Jadwal Kontrol Dokter (Mode Lansia)
**Skenario:** "Anda ingin tahu kapan jadwal kontrol dokter berikutnya. Silakan cari informasinya."

| Metrik | Target | Hasil |
| :--- | :--- | :--- |
| Berhasil (Ya/Tidak) | Ya | |
| Waktu (detik) | ≤ 15 detik | |
| Jumlah error | 0 | |
| Bantuan diperlukan | □ Ya □ Tidak | |
| Observasi | | |

---

### Tugas 4: Caregiver Mengecek Obat Terlewat
**Skenario:** "Anda adalah caregiver. Silakan cek apakah ada obat lansia yang terlewat hari ini."

| Metrik | Target | Hasil |
| :--- | :--- | :--- |
| Berhasil (Ya/Tidak) | Ya | |
| Waktu (detik) | ≤ 15 detik | |
| Jumlah error | 0 | |
| Bantuan diperlukan | □ Ya □ Tidak | |
| Jalur navigasi | □ Notifikasi □ Dashboard □ History | |
| Observasi | | |

---

### Tugas 5: Caregiver Menambah Jadwal Obat Baru
**Skenario:** "Dokter meresepkan obat baru 'Metformin 500mg, 2x sehari' untuk lansia. Silakan tambahkan jadwal obat ini."

| Metrik | Target | Hasil |
| :--- | :--- | :--- |
| Berhasil (Ya/Tidak) | Ya | |
| Waktu (detik) | ≤ 60 detik | |
| Jumlah error | 0 | |
| Bantuan diperlukan | □ Ya □ Tidak | |
| Field terisi lengkap | □ Nama □ Dosis □ Frekuensi □ Jam | |
| Observasi | | |

---

## 6. Metrik Kinerja

| Metrik | Formula | Target PRD |
| :--- | :--- | :--- |
| **Task Success Rate** | (Jumlah sukses / Total tugas) × 100% | ≥ 80% |
| **Time on Task** | Waktu rata-rata per tugas | ≤ 10 detik (konfirmasi) |
| **Error Rate** | Jumlah error per tugas | ≤ 1 |
| **Assistance Rate** | % tugas yang butuh bantuan | ≤ 20% |

---

## 7. Template Ringkasan Hasil

### Per Partisipan

| Partisipan | T1 | T2 | T3 | T4 | T5 | Total Sukses | Rata-rata Waktu |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| P01 | | | | | | /5 | detik |
| P02 | | | | | | /5 | detik |
| P03 | | | | | | /5 | detik |
| P04 | | | | | | /5 | detik |
| P05 | | | | | | /5 | detik |
| **Rata-rata** | | | | | | **/5** | **detik** |

### Keseluruhan

| Metrik | Hasil | Target | Status |
| :--- | :--- | :--- | :--- |
| Task Success Rate | % | ≥ 80% | □ Tercapai □ Belum |
| Rata-rata Waktu Konfirmasi | detik | ≤ 10 detik | □ Tercapai □ Belum |
| Error Rate (total) | | ≤ 1/tugas | □ Tercapai □ Belum |
| Skor SUS (rata-rata) | /100 | ≥ 68 | □ Tercapai □ Belum |

---

## 8. Catatan Observasi

**Kesulitan yang diamati:**
1. ____
2. ____
3. ____

**Kutipan partisipan (verbatim):**
- P01: "____"
- P02: "____"
- P03: "____"
- P04: "____"
- P05: "____"

**Rekomendasi perbaikan:**
1. ____
2. ____
3. ____
