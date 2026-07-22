# Audit Heuristik — TemanSehat Web
**Evaluasi berdasarkan 10 Prinsip Usability Nielsen (2024)**

| **Evaluator** | |
| :--- | :--- |
| **Tanggal** | |
| **Versi Prototipe** | |
| **Perangkat/Browser** | |

---

## Skala Severity

| Skor | Makna |
| :--- | :--- |
| 0 | Bukan masalah usability |
| 1 | Masalah kosmetik; perbaikan minor |
| 2 | Masalah minor; prioritas rendah |
| 3 | Masalah major; prioritas tinggi |
| 4 | Masalah kritis; harus diperbaiki sebelum rilis |

---

## 1. Visibility of System Status
*Sistem harus selalu memberi tahu pengguna apa yang sedang terjadi melalui feedback yang sesuai dalam waktu yang wajar.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 1.1 | Apakah status obat (taken/skipped/missed/due) terlihat jelas dengan teks + ikon, bukan hanya warna? | | |
| 1.2 | Apakah ada indikator loading saat data diambil dari server? | | |
| 1.3 | Apakah konfirmasi "Sudah Minum" memberikan feedback visual dan suara yang jelas? | | |
| 1.4 | Apakah badge notifikasi (obat terlewat) diperbarui secara real-time? | | |
| 1.5 | Apakah status koneksi (online/offline) ditampilkan? | | |

---

## 2. Match Between System and the Real World
*Sistem harus menggunakan bahasa, frasa, dan konsep yang familiar bagi pengguna, bukan istilah teknis.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 2.1 | Apakah istilah "Sudah Minum", "Lewati", "Terlewat" mudah dipahami lansia? | | |
| 2.2 | Apakah nama obat, dosis, dan jadwal ditampilkan dengan bahasa sederhana? | | |
| 2.3 | Apakah ikon yang digunakan universally recognizable (obat, kalender, lonceng)? | | |
| 2.4 | Apakah pesan error menggunakan bahasa yang bisa dipahami, bukan kode teknis? | | |

---

## 3. User Control and Freedom
*Pengguna sering melakukan kesalahan dan membutuhkan "jalan keluar" yang jelas untuk meninggalkan kondisi yang tidak diinginkan.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 3.1 | Apakah ada tombol "Batal" di setiap modal/form? | | |
| 3.2 | Apakah tombol "Batal" bisa diakses via keyboard (Escape)? | | |
| 3.3 | Apakah ada konfirmasi sebelum menghapus data (obat, profil, janji temu)? | | |
| 3.4 | Apakah pengguna bisa mengedit/mengubah data yang sudah disimpan? | | |

---

## 4. Consistency and Standards
*Pengguna tidak harus bertanya-tanya apakah kata, situasi, atau tindakan yang berbeda memiliki arti yang sama.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 4.1 | Apakah tombol utama (CTA) memiliki warna dan style yang konsisten di semua halaman? | | |
| 4.2 | Apakah istilah konsisten: "Obat" bukan "Medikasi", "Jadwal" bukan "Schedule"? | | |
| 4.3 | Apakah posisi tombol aksi (Simpan, Batal, Hapus) konsisten di semua modal? | | |
| 4.4 | Apakah navigasi sidebar konsisten antara desktop dan mobile? | | |

---

## 5. Error Prevention
*Lebih baik mendesain sistem yang mencegah terjadinya error daripada menampilkan pesan error yang baik.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 5.1 | Apakah form wajib divalidasi sebelum submit (nama obat, dosis, email, password)? | | |
| 5.2 | Apakah ada konfirmasi sebelum aksi berisiko tinggi (hapus profil lansia = hapus semua data)? | | |
| 5.3 | Apakah field email divalidasi formatnya sebelum dikirim? | | |
| 5.4 | Apakah tombol "Sudah Minum" tidak bisa ditekan dua kali (disable setelah klik)? | | |

---

## 6. Recognition Rather Than Recall
*Meminimalkan beban memori pengguna dengan membuat elemen, aksi, dan opsi terlihat.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 6.1 | Apakah profil lansia yang aktif selalu terlihat di Topbar? | | |
| 6.2 | Apakah jadwal obat hari ini ditampilkan tanpa perlu navigasi? | | |
| 6.3 | Apakah status obat (taken/missed) langsung terlihat di kartu, bukan tersembunyi? | | |
| 6.4 | Apakah ada placeholder/hint di setiap input field? | | |

---

## 7. Flexibility and Efficiency of Use
*Shortcut — yang tidak terlihat oleh pengguna pemula — dapat mempercepat interaksi bagi pengguna ahli.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 7.1 | Apakah caregiver bisa memilih profil lansia dari dropdown tanpa navigasi tambahan? | | |
| 7.2 | Apakah ada filter cepat di halaman riwayat (tanggal, status)? | | |
| 7.3 | Apakah tombol "Tambah Obat" mudah diakses dari halaman utama? | | |

---

## 8. Aesthetic and Minimalist Design
*Antarmuka tidak boleh mengandung informasi yang jarang atau tidak diperlukan.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 8.1 | Apakah halaman dashboard hanya menampilkan informasi penting? | | |
| 8.2 | Apakah card obat menampilkan data esensial (nama, dosis, jam, status) tanpa kelebihan? | | |
| 8.3 | Apakah mode lansia memiliki satu aksi utama per layar? | | |
| 8.4 | Apakah whitespace/spasi antar elemen cukup untuk keterbacaan? | | |

---

## 9. Help Users Recognize, Diagnose, and Recover from Errors
*Pesan error harus secara jelas menyatakan masalah dan menyarankan solusi.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 9.1 | Apakah pesan error login menjelaskan masalah (email/password salah)? | | |
| 9.2 | Apakah form yang gagal validasi menunjukkan field mana yang bermasalah? | | |
| 9.3 | Apakah ada pesan error global (ErrorBoundary) jika komponen crash? | | |
| 9.4 | Apakah feedback suara "Gagal mencatat obat" memberikan instruksi jelas? | | |

---

## 10. Help and Documentation
*Meskipun lebih baik jika sistem bisa digunakan tanpa dokumentasi, bantuan harus tersedia jika diperlukan.*

| # | Temuan | Severity | Rekomendasi |
| :--- | :--- | :--- | :--- |
| 10.1 | Apakah ada teks penjelasan di halaman kosong (empty state)? | | |
| 10.2 | Apakah helper text tersedia di field form yang kompleks (email, password)? | | |
| 10.3 | Apakah ada panduan singkat untuk caregiver saat pertama kali menggunakan? | | |

---

## Ringkasan Temuan

| Severity | Jumlah |
| :--- | :--- |
| 0 - Bukan masalah | |
| 1 - Kosmetik | |
| 2 - Minor | |
| 3 - Major | |
| 4 - Kritis | |
| **Total** | |

---

## Rekomendasi Prioritas

| Prioritas | Temuan # | Deskripsi | Estimasi Perbaikan |
| :--- | :--- | :--- | :--- |
| P0 (Kritis) | | | |
| P1 (Tinggi) | | | |
| P2 (Sedang) | | | |
| P3 (Rendah) | | | |
