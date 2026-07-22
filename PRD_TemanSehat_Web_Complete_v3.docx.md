**TEMANSEHAT WEB**

PRODUCT REQUIREMENTS DOCUMENT (PRD) LENGKAP  
Design Case Study, Tinjauan Literatur, SRS, dan Rencana Evaluasi HCI

| Metadata | Detail |
| :---- | :---- |
| Versi | 3.0 — Complete Edition |
| Penulis | Syahrul Ramadhan |
| Tanggal | 21 Juli 2026 |
| Produk | TemanSehat Web |
| Platform | Progressive Web App (PWA): desktop, tablet, mobile-web |
| Teknologi MVP | React \+ TypeScript; NestJS; SQLite |
| Output semester ini | Figma high-fidelity \+ laporan Design Case Study |
| Gaya referensi | APA 7th Edition |
| Repository | https://github.com/syahrullrmdhn/temansehat |

Dokumen ini merupakan single source of truth untuk riset, desain, prototipe, evaluasi, dan implementasi MVP TemanSehat Web.

# **Daftar Isi**

1\. Kontrol Dokumen

2\. Daftar Istilah

3\. Ringkasan Eksekutif

4\. Latar Belakang dan Pernyataan Masalah

5\. Tinjauan Literatur Detail

6\. Sintesis Riset dan Keputusan Produk

7\. Visi, Sasaran, Ruang Lingkup

8\. Pengguna, Persona, dan Journey

9\. User Stories dan Prioritas Fitur

10\. Kebutuhan Fungsional (SRS)

11\. Kebutuhan Non-Fungsional

12\. UX, UI, Visual, dan Aksesibilitas

13\. Arsitektur dan Model Data SQLite

14\. Prototipe Figma dan User Flow

15\. Rencana Riset dan Evaluasi HCI

16\. Roadmap, Risiko, dan Open Questions

17\. Daftar Pustaka APA 7

18\. Persetujuan Dokumen

# **1\. Kontrol Dokumen**

| Field | Isi |
| :---- | :---- |
| Status | Draft final untuk studi kasus HCI |
| Pemilik dokumen | Syahrul Ramadhan |
| Audience | Dosen HCI, peneliti, desainer, calon pengembang MVP |
| Perubahan utama | Migrasi Flutter mobile offline-only menjadi PWA web-based dengan SQLite dan backend terpusat |
| Batas akademik | Tidak membuat klaim klinis, diagnosis, atau rekomendasi pengobatan |

# **2\. Daftar Istilah**

| Istilah | Definisi |
| :---- | :---- |
| Adherence | Kepatuhan pasien mengonsumsi obat sesuai dosis, frekuensi, dan jadwal. |
| Adherence record | Catatan satu jadwal obat: taken, skipped, atau missed beserta waktu. |
| Affinity map | Pengelompokan kutipan/temuan riset ke tema kebutuhan. |
| APA 7 | Gaya sitasi American Psychological Association edisi ketujuh. |
| ARIA | Atribut HTML agar elemen dapat dipahami screen reader. |
| Breakpoint | Lebar layar pemicu perubahan layout. |
| Caregiver/Pendamping | Keluarga yang memantau atau mengatur jadwal lansia. |
| Cognitive walkthrough | Evaluasi langkah demi langkah dari sudut pandang pengguna. |
| Cohen’s d | Ukuran efek; sekitar 0,2 kecil, 0,5 sedang, 0,8 besar. |
| CRUD | Create, Read, Update, Delete. |
| Dashboard | Halaman ringkasan status, peringatan, dan histori. |
| Design system | Aturan dan komponen desain reusable. |
| Design thinking | Empathize, Define, Ideate, Prototype, Evaluate. |
| FCP | First Contentful Paint; waktu konten pertama tampil. |
| Heuristic evaluation | Inspeksi antarmuka berdasarkan prinsip usability. |
| High-fidelity prototype | Prototipe visual/interaktif mendekati produk akhir. |
| IndexedDB | Penyimpanan terstruktur di browser untuk data offline. |
| Journey map | Peta alur, touchpoint, emosi, dan hambatan pengguna. |
| JWT | Token autentikasi untuk komunikasi API. |
| MVP | Produk minimum yang sudah bernilai dan dapat diuji. |
| NFR | Kebutuhan kualitas: keamanan, aksesibilitas, performa, dll. |
| PWA | Web yang dapat diinstal dan bekerja offline terbatas. |
| RBAC | Akses dibatasi menurut peran pengguna. |
| RCT | Randomized Controlled Trial; studi pembanding intervensi secara acak. |
| Service worker | Skrip browser untuk cache, offline, dan push. |
| SQLite | DB relasional embedded berbasis satu file. |
| SRS | Software Requirements Specification. |
| SUS | Kuesioner 10 item untuk persepsi usability, skor 0–100. |
| Tap target | Area yang dapat disentuh/diklik. |
| Usability testing | Pengujian tugas dengan pengguna nyata. |
| WCAG | Pedoman aksesibilitas web W3C. |
| Web Push | Notifikasi server ke browser via service worker. |

# **3\. Ringkasan Eksekutif**

TemanSehat Web adalah PWA untuk membantu keluarga mengingat dan memantau jadwal obat serta kontrol dokter bagi lansia. Mode Lansia mengutamakan keterbacaan, navigasi sederhana, tombol besar, dan feedback suara. Mode Pendamping mengutamakan dashboard status, kelola jadwal, multi-profil, notifikasi obat terlewat, serta histori kepatuhan.

Produk ini tidak menggantikan dokter, resep, atau keputusan klinis. TemanSehat hanya membantu pengingat, pencatatan tindakan yang dikonfirmasi pengguna, dan komunikasi pemantauan dalam keluarga.

# **4\. Latar Belakang dan Pernyataan Masalah**

Masalah inti: lansia dapat lupa jadwal obat dan kontrol, sementara anak/cucu yang tinggal terpisah tidak mempunyai visibilitas terstruktur tentang status obat. Banyak aplikasi obat tidak dirancang untuk kebutuhan lansia: navigasi sulit, visibilitas/kontras buruk, tombol kecil, serta alur caregiver yang membingungkan (Stuck et al., 2017).

| Problem | Dampak | Peluang TemanSehat |
| :---- | :---- | :---- |
| Lupa atau ragu jadwal obat | Kepatuhan menurun, keluarga harus mengingatkan manual | Jadwal hari ini, reminder, konfirmasi sederhana |
| Keluarga tinggal terpisah | Tidak tahu apakah obat sudah diminum | Dashboard dan alert terlewat |
| UI rumit untuk lansia | Takut salah tekan atau berhenti memakai produk | Mode Lansia: 1 level, font besar, feedback suara |
| Tidak ada rekam histori | Sulit melihat pola atau mendiskusikannya | Adherence record, tabel, dan grafik |
| Hambatan instalasi native app | Akses terbatas ke satu OS/app store | PWA web responsive dan installable |

# **5\. Tinjauan Literatur Detail**

## **5.1 Peng et al. (2020): systematic review dan meta-analisis**

Peng et al. menganalisis 14 RCT tentang aplikasi medication adherence pada penyakit kronis. Total sampel 1.785 orang: 940 kelompok aplikasi dan 845 usual care. Aplikasi dikaitkan dengan peningkatan adherence: Cohen’s d \= 0,40, 95% CI \[0,27, 0,52\], p \< .001. Heterogenitas rendah (I² \= 29%), dan uji Egger tidak menunjukkan publication bias (p \= .81). Penulis tetap menyebut kualitas bukti GRADE rendah karena keterbatasan desain serta variasi outcome.

| Data yang dilaporkan | Nilai/temuan | Makna untuk TemanSehat |
| :---- | :---- | :---- |
| Jumlah studi | 14 RCT | Bukti agregat, bukan satu studi tunggal |
| Total peserta | 1.785 | Dasar kuat untuk menganggap reminder digital layak diuji |
| Durasi | 1–12 bulan; median 3 bulan | MVP perlu evaluasi awal; jangan klaim dampak jangka panjang |
| Effect size | d \= 0,40 | Efek sedang, bukan jaminan per individu |
| Fitur 1 | Documentation, RW \= 0,254 | Log konsumsi adalah P0 |
| Fitur 2 | Medication reminder, RW \= 0,204 | Web push/in-app reminder adalah P0 |
| Fitur 3 | Data sharing, RW \= 0,148 | Dashboard caregiver menjadi P0 |
| Kepuasan | 144/156 atau 91,7% pada studi yang melaporkan | Usability tetap perlu diuji pada konteks lokal |

Yang dapat dibuat: medication schedule, tombol “sudah minum”, adherence record, reminder, dashboard keluarga, dan riwayat. Yang tidak boleh disimpulkan: bahwa TemanSehat pasti meningkatkan kesehatan klinis tanpa uji lapangan sendiri.

## **5.2 Lanke et al. (2025): pembaruan systematic review**

Tinjauan JMIR ini mencakup 14 RCT terbit 2014–2022 dengan sampel per studi 57–412 peserta serta durasi 30 hari–12 bulan. Semua studi melaporkan arah peningkatan adherence dan 10 studi signifikan secara statistik. Untuk MMAS-8, pooled mean difference adalah 0,57 (95% CI 0,33–0,80; p \< .001; I² \= 0%). Untuk persentase adherence, pooled mean difference 18,85 poin persentase (95% CI 2,17–35,53; p \= .03).

| Isi jurnal | Implikasi desain |
| :---- | :---- |
| 12 dari 14 aplikasi memiliki reminder eksplisit | Reminder merupakan baseline feature, bukan fitur tambahan |
| 3 aplikasi melibatkan caregiver | Alert keluarga adalah diferensiasi TemanSehat |
| Hipertensi adalah kondisi paling sering | Persona awal boleh mencerminkan obat kronis, tetapi produk tetap generik |
| Pengukuran memakai MMAS-4/MMAS-8/% adherence | SUS wajib untuk usability; MMAS hanya opsional jika izin dan metodologi memadai |

## **5.3 Nguyen et al. (2024): MedHerent**

MedHerent adalah studi perancangan berbasis design thinking untuk medication adherence lansia. Peneliti memakai persona, 10 pertanyaan wawancara semi-terstruktur kepada empat partisipan convenience sample, SWOT beberapa kompetitor, konsultasi subject-matter expert, serta prototipe Figma. Studi menekankan bahwa hasilnya adalah arah desain, bukan bukti efektivitas klinis.

| Temuan MedHerent | Detail | Adaptasi TemanSehat |
| :---- | :---- | :---- |
| Alert fatigue | Notifikasi berlebih bisa diabaikan | Reminder ringkas; aturan eskalasi 30 menit dapat diatur |
| Health literacy | Pengguna dapat tidak memahami obat/instruksi | Nama, dosis, waktu dengan bahasa sederhana; edukasi obat backlog |
| Social support | Dukungan orang dekat dapat membantu | Mode Pendamping dan relasi keluarga |
| Motivasi/perubahan perilaku | Pengingat saja tidak selalu cukup | Progress sederhana dan feedback positif; gamification bukan MVP |
| Fitur akhir | Context alerts, dashboard/calendar, dictionary, friends, rewards | Jadwal, dashboard, caregiver P0; dictionary/rewards v1.1+ |

Panduan pertanyaan yang dapat dipakai saat Empathize: kebiasaan harian; obat dan frekuensi; cara mengingat; pengalaman memakai HP/browser; alasan lupa; bentuk reminder yang nyaman; peran keluarga; kekhawatiran privasi; dan pendapat tentang prototipe.

## **5.4 Stuck et al. (2017): usability medication apps untuk lansia**

Stuck et al. melakukan cognitive walkthrough dan heuristic evaluation pada aplikasi populer serta menelaah ulasan lima aplikasi Android. Tiga masalah utama yang ditemukan adalah difficulty in navigation, poor visibility, dan lack of transparency. Contoh masalah: kontras abu-abu pada putih, tombol kecil, terminologi/aksi yang tidak konsisten, dan kebingungan fitur dependent/Medfriend.

| Masalah | Keputusan desain yang dapat diuji |
| :---- | :---- |
| Navigasi sulit | Maksimum satu level di Mode Lansia; selalu tersedia Beranda |
| Kontras rendah | Teks normal minimal 4,5:1; target 7:1 pada teks utama lansia |
| Tombol kecil | Target sentuh 48 x 48 px; tombol konfirmasi 56 px tinggi |
| Inkonistensi | Gunakan satu istilah: “Sudah minum”, “Lewati”, “Kembali” |
| Salah profil | Tampilkan nama/foto lansia tetap pada dashboard dan form |
| Transparansi data | Jelaskan siapa yang dapat melihat catatan dan status obat |

## **5.5 Brooke, Nielsen, dan WCAG**

| Sumber | Apa yang tersedia | Penggunaan TemanSehat |
| :---- | :---- | :---- |
| Brooke (2013) | SUS 10 item, skor 0–100, instrumen ringkas | SUS minimal 5 pengguna; target rata-rata \>= 68 |
| Nielsen (2024) | 10 heuristic usability | Audit tiap layar, severity 0–4, perbaiki severity 3–4 |
| W3C (2018) | WCAG 2.1: Perceivable, Operable, Understandable, Robust | Kontras, keyboard, fokus, label, error, struktur heading |

## **5.6 Studi pendukung untuk adopsi lansia**

Kajian pengguna aplikasi manajemen obat pada orang berusia 50+ menemukan peserta lebih menyukai antarmuka sederhana dan linear; skor SUS beberapa aplikasi berada di kisaran 42–57/100. Peserta menyebut pelatihan, wording yang jelas, dan alasan penggunaan yang konkret penting untuk adopsi. (Santo et al., 2014).

# **6\. Sintesis Riset dan Keputusan Produk**

| Keputusan PRD | Landasan | Keputusan implementasi |
| :---- | :---- | :---- |
| Jadwal dan pencatatan adalah inti | Peng et al. (2020): documentation bobot tertinggi | Medication \+ schedule\_times \+ adherence\_records |
| Reminder adalah inti | Peng et al. (2020); Lanke et al. (2025) | Web Push \+ reminder in-app |
| Keluarga dilibatkan | Peng et al.; MedHerent; Lanke et al. | Dashboard caregiver dan alert missed |
| Elderly-first UI | Stuck et al.; Santo et al. | Font besar, kontras tinggi, navigasi linear |
| Design case study | MedHerent; IxDF | Empathize sampai Evaluate |
| Aksesibilitas diuji | WCAG 2.1 | Checklist dan bukti desain |
| SUS \+ heuristic | Brooke; Nielsen | Kuantitatif \+ inspeksi kualitatif |

# **7\. Visi, Sasaran, dan Ruang Lingkup**

| Elemen | Pernyataan |
| :---- | :---- |
| Visi | Menjadi platform web ramah lansia untuk pemantauan jadwal obat keluarga. |
| Sasaran pengguna | Lansia 60+ dan pendamping keluarga, terutama anak/cucu. |
| Outcome pengguna | Lansia lebih mudah mengetahui jadwal dan mengonfirmasi obat; keluarga melihat status dan menindaklanjuti. |
| Outcome akademik | Prototipe web-based yang tervalidasi minimal lima pengguna, dengan artefak Design Case Study lengkap. |
| Non-goal klinis | Tidak menentukan diagnosis, dosis, interaksi obat, atau nasihat medis. |
| MVP scope | Dual mode, jadwal, konfirmasi, reminder, dashboard, multi-profil, riwayat, auth, PWA, a11y. |
| Out of scope | APK/IPA, BPJS/EMR, marketplace, chat real-time, AI medis, pembayaran. |

# **8\. Pengguna, Persona, dan Journey**

| Dimensi | Bu Siti — Lansia | Andi — Pendamping |
| :---- | :---- | :---- |
| Usia/konteks | 68 tahun, pensiunan, hipertensi/diabetes, tinggal di Pamanukan | 32 tahun, bekerja di Jakarta, anak Bu Siti |
| Literasi digital | Rendah–sedang; WhatsApp dan YouTube | Tinggi; terbiasa dashboard dan notifikasi |
| Tujuan | Tidak lupa dan tidak salah mengonfirmasi obat | Memantau tanpa perlu telepon setiap hari |
| Hambatan | Teks kecil, takut salah tekan, menu terlalu banyak | Informasi tersebar dan tidak ada rekam histori |
| Kebutuhan | Satu tindakan utama, font besar, suara | Ringkasan status, alert, kelola jadwal, histori |

| Tahap journey lansia | Aksi | Pain point | Peluang desain |
| :---- | :---- | :---- | :---- |
| Sebelum jadwal | Mengingat obat | Lupa atau tidak yakin jam | Reminder dan kartu “Obat Sekarang” |
| Saat jadwal | Membuka web/PWA | Teks/menu membingungkan | Deep link ke layar jadwal; 1 tombol |
| Konfirmasi | Tekan sudah minum | Takut tindakan gagal | Feedback warna, teks, suara |
| Sesudahnya | Melanjutkan aktivitas | Tidak tahu apakah data tersimpan | Status “Tercatat pukul…” |
| Jika terlewat | Menyadari keterlambatan | Malu/khawatir | Bahasa netral; opsi alasan; caregiver menerima alert |

# **9\. User Stories dan Prioritas Fitur**

* Sebagai lansia, saya ingin melihat jadwal obat hari ini dalam tulisan besar agar tidak salah baca.  
* Sebagai lansia, saya ingin menekan satu tombol besar saat sudah minum agar prosesnya mudah.  
* Sebagai lansia, saya ingin mendengar konfirmasi suara agar yakin aksi berhasil.  
* Sebagai lansia, saya ingin melihat kontrol dokter berikutnya agar dapat bersiap.  
* Sebagai pendamping, saya ingin melihat status obat secara real-time agar dapat segera membantu.  
* Sebagai pendamping, saya ingin menerima peringatan obat terlewat agar dapat follow-up.  
* Sebagai pendamping, saya ingin mengatur obat dan kontrol jarak jauh agar jadwal akurat.  
* Sebagai pendamping, saya ingin melihat histori/grafik agar mengenali pola kepatuhan.  
* Sebagai pengguna, saya ingin memakai keyboard/screen reader agar produk inklusif.

| ID | Fitur | Prioritas | Deskripsi |
| :---- | :---- | :---- | :---- |
| F-01 | Dual Mode UI | P0 | Mode Lansia dan Pendamping |
| F-02 | Jadwal obat harian | P0 | Obat, dosis, jam, status |
| F-03 | Konfirmasi konsumsi | P0 | Taken/skipped \+ feedback visual/suara |
| F-04 | Reminder | P0 | Web push dan in-app |
| F-05 | Dashboard | P0 | Status lansia yang dipantau |
| F-06 | Alert terlewat | P0 | Eskalasi ke caregiver |
| F-07 | CRUD jadwal | P0 | Obat dan appointment |
| F-08 | Riwayat/grafik | P0 | Filter harian/mingguan/bulanan |
| F-09 | Multi-profil | P0 | Satu caregiver mengelola beberapa lansia |
| F-10 | Auth/RBAC | P0 | Role elderly/caregiver |
| F-11 | PWA | P0 | Installable, offline terbatas |
| F-12 | Responsive | P0 | 375/768/1440 px |
| F-13 | WCAG 2.1 AA | P0 | Aksesibilitas kritis |
| F-14 | Foto obat | P1 | Pengingat visual |
| F-15 | Export PDF | P1 | Laporan kepatuhan |
| F-16 | Kalender, dark mode, bahasa | P1 | Pengayaan |
| F-17 | Voice command/wearable/AI/telemedicine | P2 | Backlog jangka panjang |

# **10\. Kebutuhan Fungsional (SRS)**

| ID | Requirement | Acceptance criteria |
| :---- | :---- | :---- |
| FR-01 | Sistem menampilkan jadwal obat dengan nama, dosis, jam, dan status. | Nama/jam dapat dibaca tanpa zoom; status tidak hanya warna. |
| FR-02 | Sistem mengirim reminder jadwal obat dan kontrol. | Notifikasi diberikan bila izin browser tersedia; fallback in-app ditampilkan. |
| FR-03 | Sistem menyimpan konfirmasi obat. | Record memiliki scheduled\_at, taken\_at, status, dan reason opsional. |
| FR-04 | Dashboard menunjukkan status lansia. | Status terbaru muncul tanpa refresh manual ketika daring. |
| FR-05 | Caregiver dapat mengelola multi-profil. | Pilih profil tanpa logout; identitas profil selalu tampak. |
| FR-06 | Caregiver dapat CRUD medication dan appointment. | Validasi field wajib; perubahan tampak di mode lansia. |
| FR-07 | Sistem menghasilkan riwayat dan grafik. | Filter periode menampilkan data yang sesuai. |
| FR-08 | Sistem memberi feedback suara. | SpeechSynthesis bahasa Indonesia setelah konfirmasi sukses. |
| FR-09 | Sistem dapat dipasang sebagai PWA. | Manifest, icons, service worker dan halaman offline tersedia. |
| FR-10 | Sistem mendukung keyboard. | Tab order logis; Escape menutup dialog; fokus tidak hilang. |
| FR-11 | Sistem menampilkan jadwal kontrol dokter. | Tanggal, jam, dokter/lokasi, dan reminder dapat ditampilkan. |
| FR-12 | Sistem memberi alert terlewat. | Setelah default 30 menit tanpa konfirmasi, status missed dan caregiver diberi alert. |

# **11\. Kebutuhan Non-Fungsional**

| ID | Kategori | Requirement/target |
| :---- | :---- | :---- |
| NFR-01 | Aksesibilitas | WCAG 2.1 AA untuk kriteria kritis; teks normal \>=4,5:1; UI component \>=3:1. |
| NFR-02 | Responsif | Desain/implementasi pada 375, 768, 1440 px. |
| NFR-03 | Usability | SUS rata-rata \>=68 dari minimal 5 responden. |
| NFR-04 | Kinerja | Target FCP \<2 detik pada kondisi jaringan representatif. |
| NFR-05 | Keamanan | HTTPS; hash password; JWT atau HttpOnly cookie; RBAC. |
| NFR-06 | Offline | Cache shell/jadwal terakhir; sync saat online; tampilkan status koneksi. |
| NFR-07 | Kompatibilitas | 2 versi terbaru Chrome, Edge, Firefox, Safari, Samsung Internet. |
| NFR-08 | Database | SQLite primer; backup file; migrasi terkelola. |
| NFR-09 | Privasi | Data minimum; caregiver hanya melihat profil yang diberi akses. |
| NFR-10 | Lokalisasi | Bahasa Indonesia default; istilah mudah dipahami. |
| NFR-11 | Maintainability | UI components dan Nest modules reusable; dokumentasi API. |

# **12\. UX, UI, Visual, dan Aksesibilitas**

## **12.1 Design principles**

* Elderly-first: satu aksi utama per layar Mode Lansia.  
* Recognition over recall: tampilkan informasi penting, jangan meminta pengguna mengingat.  
* Feedback jelas: keberhasilan memakai teks, ikon, dan suara.  
* Error prevention: konfirmasi tindakan risiko tinggi dan validasi input.  
* Privacy by design: jelaskan data yang dibagikan kepada pendamping.  
* Responsive by default: struktur konten sama, bukan sekadar mengecilkan layar desktop.

## **12.2 Palet dan tekstur**

| Token | Hex | Aturan penggunaan |
| :---- | :---- | :---- |
| Primary Blue | \#1E45FB | CTA, navbar, heading, icon aktif; teks putih. |
| Lime Accent | \#CDF22B | Banner, highlight, badge; teks dark \#151515. |
| Dark Text | \#151515 | Teks utama di putih/lime. |
| White | \#FFFFFF | Latar dominan; menjaga beban visual rendah. |
| Soft Blue | \#E9EDFF | Kartu atau info sekunder. |
| Success | \#16803C | Sudah diminum \+ teks/ikon. |
| Warning | \#B77900 | Segera diminum \+ teks/ikon. |
| Error | \#C62828 | Terlewat/error \+ teks/ikon. |

Identitas visual memakai tekstur garis abstrak royal blue di atas bidang lime seperti referensi desain pengguna. Tekstur hanya untuk hero, header, onboarding, atau empty state. Jangan letakkan di belakang teks panjang, tabel, chart, atau input. Gunakan opacity 10–20% jika dekat konten.

## **12.3 Checklist aksesibilitas**

| Kriteria | Implementasi di Figma/produk |
| :---- | :---- |
| Kontras teks | Normal \>=4,5:1; teks utama Mode Lansia diupayakan \>=7:1. |
| Target sentuh | WCAG best practice 44x44 px; Mode Lansia menetapkan 48x48 px, CTA 56 px tinggi. |
| Keyboard | Semua kontrol dapat Tab/Shift+Tab/Enter/Space; focus ring jelas. |
| Focus visible | Outline lime 3 px pada elemen biru atau outline biru pada elemen terang. |
| Warna | Status selalu punya teks dan ikon, bukan hanya hijau/merah. |
| Label | Input memiliki label permanen; error menjelaskan tindakan perbaikan. |
| Struktur | Heading hierarchy, landmarks, dan ARIA sesuai fungsi. |
| Motion/audio | Audio feedback opsional; tidak menjadi satu-satunya konfirmasi. |

## **12.4 Komponen Figma**

| Komponen | Varian/aturan |
| :---- | :---- |
| Button | Primary blue, secondary lime, tertiary outline; state default/hover/focus/disabled/loading |
| Medication card | Upcoming, taken, missed; nama/dosis/jam/status; tombol CTA besar |
| Status badge | Success/warning/error dengan icon \+ label |
| Notification card | Missed medication, appointment reminder, info |
| Profile switcher | Foto/inisial, nama lansia, status terakhir |
| Input dan select | Label, helper, error, required, focus |
| Modal konfirmasi | Teks besar; cancel dan confirm; keyboard accessible |
| Chart card | Label, legenda, tabel alternatif/summary |

# **13\. Arsitektur dan Model Data SQLite**

| Layer | Pilihan | Peran |
| :---- | :---- | :---- |
| Frontend | React \+ TypeScript; Next.js opsional | PWA, screens, component system |
| Backend | NestJS \+ TypeScript | API, auth, business rules, scheduler |
| Database | SQLite | temansehat.sqlite untuk MVP |
| ORM | Prisma/TypeORM | Schema, migration, query |
| Auth | JWT atau HttpOnly session cookie | Login dan RBAC |
| Push | Web Push \+ service worker | Reminder dan missed alert |
| Offline | Workbox \+ IndexedDB | Cache dan antrean tindakan terbatas |
| Chart | Recharts/Chart.js | Grafik adherence |

Alur: Browser PWA \-\> HTTPS REST/WebSocket atau polling \-\> NestJS modules (Auth, Elderly, Medication, Schedule, Adherence, Appointment, Notification) \-\> SQLite. Saat offline, shell aplikasi dan data terakhir di-cache; tindakan ditandai “menunggu sinkronisasi” hingga jaringan kembali.

| Tabel SQLite | Kolom inti | Fungsi |
| :---- | :---- | :---- |
| users | id, name, email, password\_hash, role, created\_at | Akun dan peran |
| elderly\_profiles | id, user\_id nullable, display\_name, birth\_date, notes | Profil lansia |
| caregiver\_elderly | caregiver\_user\_id, elderly\_profile\_id | Relasi akses |
| medications | id, elderly\_profile\_id, name, dosage, frequency, start\_date, end\_date, notes, image\_url | Daftar obat |
| schedule\_times | id, medication\_id, time\_of\_day | Jam berulang |
| adherence\_records | id, medication\_id, scheduled\_at, taken\_at, status, reason | Riwayat kepatuhan |
| appointments | id, elderly\_profile\_id, doctor\_name, location, scheduled\_at, notes, reminder\_sent | Kontrol dokter |
| push\_subscriptions | id, user\_id, endpoint, keys, created\_at | Subscription web push |

SQLite cocok untuk MVP satu server karena ringan dan sederhana untuk deployment akademik. Konkurensi tulis terbatas; bila kebutuhan meningkat, gunakan migrasi PostgreSQL sebagai roadmap, bukan perubahan scope MVP.

# **14\. Prototipe Figma dan User Flow**

| Frame | Tujuan |
| :---- | :---- |
| 375 px mobile-web | Mode Lansia; layar utama, jadwal, konfirmasi, kontrol, notifikasi |
| 768 px tablet | Mode Lansia alternatif dan dashboard ringkas |
| 1440 px desktop | Dashboard pendamping, kelola jadwal, histori, profile switcher |

| Flow | Langkah minimum |
| :---- | :---- |
| Onboarding | Landing \-\> login/registrasi \-\> pilih/diundang role \-\> permission notifikasi |
| Konfirmasi obat | Home Lansia \-\> card Obat Sekarang \-\> Sudah Minum \-\> feedback visual/suara \-\> timestamp |
| Kelola jadwal | Dashboard \-\> pilih lansia \-\> tambah/edit obat \-\> pilih jam \-\> simpan \-\> jadwal diperbarui |
| Terlewat | Jadwal lewat 30 menit \-\> status missed \-\> alert caregiver \-\> caregiver melihat detail |
| Riwayat | Dashboard \-\> profile \-\> filter periode \-\> chart/table \-\> detail record |
| Kontrol dokter | Tambah appointment \-\> tampil di beranda \-\> reminder sebelum jadwal |

# **15\. Rencana Riset dan Evaluasi HCI**

| Tahap | Output yang dikumpulkan | Standar minimum |
| :---- | :---- | :---- |
| Empathize | Skrip wawancara, consent, biodata ringkas, catatan/rekaman sesuai izin, affinity map | \>=5 partisipan nyata |
| Define | Persona berbasis data, user journey, problem statement, HMW | Pain point dan need diprioritaskan |
| Ideate | Task decomposition, sketsa kertas, alternatif solusi | Dokumentasi keputusan solusi |
| Prototype | Figma hi-fi, link prototype, design system, responsive frames | 375/768/1440 px \+ checklist WCAG |
| Evaluate | Heuristic audit, usability test, SUS, temuan/revisi | \>=5 pengguna, skor rata-rata dan bukti perbaikan |

## **15.1 Protokol wawancara dan usability testing**

* Rekrut: minimal lima orang; idealnya kombinasi lansia dan anggota keluarga. Jika lansia tidak nyaman, fasilitasi tanpa mengarahkan jawaban.  
* Wawancara: kebiasaan obat; cara mengingat; hambatan; penggunaan HP/browser; bentuk reminder nyaman; dukungan keluarga; privasi.  
* Task test: (1) lihat obat hari ini, (2) konfirmasi obat, (3) lihat jadwal kontrol, (4) caregiver cek missed, (5) caregiver tambah jadwal.  
* Data: task completion, waktu, error, observasi, kutipan, dan SUS. Gunakan kode P01–P05, bukan nama lengkap.  
* SUS: skor item ganjil \= respons-1; item genap \= 5-respons; jumlah x 2,5. Laporkan skor per peserta dan rata-rata.  
* Heuristic: evaluator memberi severity 0–4. Severity 3–4 wajib mendapat rekomendasi perbaikan prioritas.

| Metrik | Target | Pelaporan |
| :---- | :---- | :---- |
| SUS | \>=68 | Tabel responden anonim, skor individu, rata-rata, interpretasi |
| Task success rate | \>=80% | Jumlah sukses/total per tugas |
| Time-on-task konfirmasi | \<=10 detik | Median/rata-rata dan observasi |
| Heuristic major issue | \<=3 sebelum submit akhir | Temuan, severity, solusi, screenshot sebelum-sesudah |
| WCAG kritis | 100% | Checklist dengan bukti desain |

# **16\. Roadmap, Risiko, dan Open Questions**

| Versi | Fokus | Deliverable |
| :---- | :---- | :---- |
| v0.5 | Studi kasus HCI | Riset, Figma, WCAG, heuristic, SUS, laporan |
| v1.0 | MVP web | React, NestJS, SQLite, dual mode, schedule, dashboard, auth |
| v1.1 | Pengayaan | Foto obat, PDF, kalender, dark mode, multi-bahasa |
| v1.2 | Reliability | Offline improvement, backup, evaluasi migrasi DB |
| v2.0 | Eksplorasi | Voice command, wearable, AI insights, telemedicine hook |

| Risiko | Dampak | Mitigasi |
| :---- | :---- | :---- |
| Lansia kesulitan memakai browser/PWA | Adopsi rendah | Onboarding didampingi, deep link sederhana, UI linear, uji partisipan riil |
| Web Push tidak konsisten | Reminder terlewat | Izin dijelaskan; fallback in-app; dokumentasikan batasan browser |
| Partisipan \<5 | Tidak memenuhi rubrik | Rekrut cadangan melalui keluarga/tetangga |
| Scope creep | MVP tidak selesai | Patuhi P0 dan out-of-scope |
| Kebocoran data | Risiko privasi | Data minimum, HTTPS, RBAC, hashing, tidak simpan rekam medis |
| SQLite write contention | Performa turun bila skala naik | Backup dan roadmap PostgreSQL |
| Warna/tekstur mengganggu baca | Aksesibilitas turun | Tekstur terbatas; contrast test; background teks polos |

| Open question | Keputusan sementara |
| :---- | :---- |
| Akun lansia atau profil saja? | MVP: caregiver dapat membuat profil; login lansia opsional dengan PIN sederhana. |
| Toleransi missed? | Default 30 menit; dapat dikonfigurasi caregiver. |
| Web Push real atau mock? | Figma mock; kode memprioritaskan Web Push bila waktu memungkinkan. |
| Bahasa daerah? | Ditentukan hasil Empathize; Indonesia menjadi default. |
| Apakah skor adherence adalah data medis? | Diposisikan sebagai self/caregiver-reported record, bukan clinical record. |

# **17\. Daftar Pustaka (APA 7th)**

Brooke, J. (2013). SUS: A retrospective. Journal of Usability Studies, 8(2), 29–40. https://uxpajournal.org/wp-content/uploads/pdf/JUS\_Brooke\_February\_2013.pdf

Interaction Design Foundation. (2016). The 5 stages in the design thinking process. https://ixdf.org/literature/article/5-stages-in-the-design-thinking-process

Lanke, V., et al. (2025). Evaluating the effectiveness of mobile apps on medication adherence for chronic conditions: Systematic review and meta-analyses. Journal of Medical Internet Research, 27, e60822. https://www.jmir.org/2025/1/e60822

Nguyen, A., Uppal, S., Mendoza Pereira, M., Pluti, A., & Gualtieri, L. (2024). MedHerent: Improving medication adherence in older adults with contextually sensitive alerts through an application that adheres to you. Mayo Clinic Proceedings: Digital Health, 2(1), 1\. https://pmc.ncbi.nlm.nih.gov/articles/PMC11975706/

Nielsen, J. (2024, January 29). 10 usability heuristics for user interface design. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/

Peng, Y., Wang, H., Fang, Q., Xie, L., Shu, L., Sun, W., & Liu, Q. (2020). Effectiveness of mobile applications on medication adherence in adults with chronic diseases: A systematic review and meta-analysis of randomized controlled trials. Journal of Managed Care & Specialty Pharmacy, 26(4), 550–561. https://doi.org/10.18553/jmcp.2020.26.4.550

Ping, Y., Visaria, A., Suppiah, S. D., Tan, Y. W., & Malhotra, R. (2022). Prevalence and correlates of medication reminder app use and use intention among older adults. Exploratory Research in Clinical and Social Pharmacy, 6, 100150\. https://pmc.ncbi.nlm.nih.gov/articles/PMC9218158/

Santo, K., Richtering, S. S., Chalmers, J., Thiagalingam, A., Chow, C. K., & Redfern, J. (2014). Mobile phone apps to improve medication adherence: A systematic stepwise process to identify high-quality apps. JMIR mHealth and uHealth, 2(4), e47. https://mhealth.jmir.org/2014/4/e47/

Stuck, R. E., Chong, A. W., Mitzner, T. L., & Rogers, W. A. (2017). Medication management apps: Usable by older adults? Proceedings of the Human Factors and Ergonomics Society Annual Meeting, 61(1), 1141–1144. https://doi.org/10.1177/1541931213601769

World Wide Web Consortium. (2018). Web Content Accessibility Guidelines (WCAG) 2.1. https://www.w3.org/TR/WCAG21/

# **18\. Persetujuan Dokumen**

| Peran | Nama | Tanggal | Tanda tangan |
| :---- | :---- | :---- | :---- |
| Product owner/penulis | Syahrul Ramadhan | 21 Juli 2026 |  |
| Dosen pengampu HCI |  |  |  |
| Reviewer teknis (opsional) |  |  |  |

