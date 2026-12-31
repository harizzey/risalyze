# Panduan Penggunaan Risalyze (Bahasa Indonesia)

Panduan ini menjelaskan langkah demi langkah cara memasang, mengonfigurasi, dan menjalankan **Risalyze** untuk merancang PRD, spesifikasi teknis, arsitektur web, hingga penyelarasan UI produksi pada proyek **Web App** Anda menggunakan **Codex**, **Google Antigravity**, **Claude Code**, atau **Gemini CLI**.

---

## Pilih jalur sebelum instalasi

| Kondisi | Mulai dari | Hasil pertama |
|---|---|---|
| Ide baru tanpa aplikasi | Onboarding lalu Discovery | Brief, kebutuhan dan pilihan stack |
| Website sudah berjalan | Tinjauan hanya-baca atas satu alur pengguna | Peta kondisi sekarang dan masalah terukur |
| UI perlu disegarkan | Bandingkan layar aktif dengan komponen yang ada atau ekspor Stitch | Daftar elemen yang dipakai ulang, diubah dan ditolak |
| Ingin mengganti framework | Uji kebutuhan dan bandingkan opsi pada satu rute | Rekomendasi pertahankan, optimalkan atau migrasikan bertahap |

**Mulai dari hasil yang kamu perlukan.** Untuk proyek existing, minta `risalyze-project-analyzer` membaca satu alur. Untuk mengganti stack, panggil `risalyze-migration-architect` setelah baseline tersedia. Workflow mengarahkan 15 skill sesuai kebutuhan. Mode audit dapat berhenti tanpa instalasi. Pilihan mode tidak menjalankan migrasi otomatis.

### A. Website sudah ada

1. **Periksa tanpa mengubah proyek.** Dengan URL publik, tinjau hal yang dapat diamati seperti navigasi, konten, responsivitas dan perilaku halaman. Untuk menilai dependensi, backend, database, tes dan arsitektur, buka juga repo aplikasi yang sesuai. Cocokkan revisi yang ditinjau dengan versi yang sedang berjalan. Tandai yang belum diketahui.
2. **Pilih satu pekerjaan pengguna.** Contohnya mencari jadwal dan memesan slot dari ponsel. Catat langkah, hambatan, frekuensi gagal, waktu menyelesaikan tugas dan sumber bukti. Jika data pengguna belum tersedia, sebut dugaan sebagai hipotesis.
3. **Petakan kondisi sekarang.** Baca manifest dan lockfile, rute, komponen, kontrak API, aturan bisnis, skema, tes serta pola deployment yang relevan. Pertahankan keputusan yang masih berlaku. Cocokkan dengan `.risalyze/state.json` bila tersedia. Hindari menebak stack hanya dari tampilan.
4. **Pisahkan kebutuhan lama dari perubahan.** Untuk tiap alur catat perilaku yang harus dipertahankan, masalah, perubahan yang diusulkan, kriteria terima dan uji regresi. Gunakan discovery untuk celah yang belum terjawab. Jika sudah ada PRD dan SRS, revisi bagian terdampak. Jika belum, susun baseline dari bukti dan mintakan konfirmasi sebelum menandai dokumen approved.
5. **Siapkan integrasi dengan aman.** Jalankan initializer dari repo sumber ke folder kosong terpisah. Bandingkan file yang dihasilkan dengan repo aplikasi. Gabungkan konfigurasi yang dibutuhkan secara selektif. Hindari menimpa AGENTS.md, adapter, .agents, state dan brief yang sudah ada. Gunakan --dry-run dan tinjau semua pesan KEEP. Periksa juga perubahan pada .gitignore.
6. **Uji perubahan terkecil.** Setelah persetujuan yang diperlukan, kerjakan satu alur, ukur kembali dengan lingkungan dan data setara, lalu putuskan apakah layak diperluas. Audit spesifikasi saja tidak membuktikan aplikasi berjalan.

**Prompt awal untuk proyek lama**

> Gunakan panduan Risalyze untuk meninjau proyek ini dalam mode baca saja. Fokus pada alur [nama alur] untuk [jenis pengguna]. Jangan jalankan initializer atau mengganti stack. Tunjukkan bukti per temuan, perilaku yang harus dipertahankan, hal yang belum diketahui, dan tiga perbaikan prioritas. Berhenti sebelum menulis kode.

### B. Memilih dan membaca hasil Google Stitch

Gunakan Stitch untuk eksplorasi visual cepat, variasi layout dan rancangan awal layar baru. Jika aplikasi sudah memiliki design system stabil, mulai dari komponen asli. Jika masalahnya berupa respons API lambat atau proses checkout gagal, periksa alur data dan penanganan error sebelum membuat desain baru.

| Bahan yang tersedia | Yang dapat diperiksa | Batas pemeriksaan |
|---|---|---|
| HTML dan CSS hasil ekspor beserta aset | Struktur, gaya, dependensi, breakpoint dan calon komponen | Jalankan serta uji integrasi terpisah untuk memastikan perilaku |
| Gambar layar | Hierarki, tata letak, tipografi dan perbedaan visual | Tidak membuktikan kode, animasi, urutan fokus atau aksesibilitas |
| Tautan proyek atau ID layar | Bisa digunakan jika runtime memiliki akses sah ke proyek dan alat yang mendukung | Tautan privat atau ID saja belum memberi akses |
| Proyek melalui SDK atau MCP | Integrasi yang dikonfigurasi dapat mengambil artefak layar | Belum ada konektor bawaan pada Risalyze versi ini |

**Jalur lokal.** Di folder aplikasi, simpan satu ekspor yang relevan misalnya `_ref_ui/booking/index.html`, stylesheet, folder aset serta gambar pembanding. Jika menerima ZIP, ekstrak terlebih dahulu sambil mempertahankan struktur folder. Periksa bahwa `_ref_ui/` diabaikan Git. Minta agent membaca file yang dipilih dan melaporkan aset yang hilang. Jangan menjalankan kode ekspor secara otomatis. Simpan keputusan desain di `docs/specs/design.md` setelah persetujuan yang diperlukan.

**Jalur terhubung.** [Dokumentasi SDK Google Stitch](https://github.com/google-labs-code/stitch-sdk/blob/main/packages/sdk/README.md) menjelaskan pemilihan proyek dan layar lewat `stitch.project(projectId)` dan `getScreen(screenId)`, lalu `getHtml()` dan `getImage()` untuk membaca artefak. Gunakan akses runtime yang sudah dikonfigurasi, tanpa menempelkan kunci API ke chat, brief atau Git. Jika tidak tersedia, gunakan ekspor lokal. Jangan mengirim kode aplikasi atau data pengguna ke layanan luar tanpa persetujuan.

**Prompt pembanding**

> Baca ekspor di _ref_ui/booking/ dan komponen halaman booking saat ini. Petakan setiap elemen ke REQ dari PRD dan FR dari SRS bila tersedia. Tampilkan apa yang perlu dipertahankan, diadaptasi atau dibuang. Periksa mobile, desktop, loading, empty, error, offline, fokus keyboard dan reduced motion. Tandai bagian yang hanya bisa dibuktikan lewat browser. Tunjukkan rencana perubahan sebelum implementasi.

Pilih rancangan berdasarkan keberhasilan tugas, kesesuaian brand, aksesibilitas, biaya pemeliharaan dan performa. Bandingkan minimal satu alur yang sama pada aplikasi lama dan prototipe. Jika sudah ada ekspor, evaluasi bahan tersebut sebelum meminta desain baru. Untuk jalur tanpa Stitch, sepakati penggunaan design system yang ada secara eksplisit dan pertahankan persetujuan desain sebelum implementasi.

### C. Evaluasi dan migrasi framework

**Jangan mengubah stack_profile untuk mencoba kandidat.** Simpan stack aktif sebagai acuan. Catat kandidat, alasan, biaya dan hasil eksperimen secara terpisah. Mengubah preset hanya memengaruhi konfigurasi perencanaan. Kode, dependensi dan data tetap memerlukan pekerjaan migrasi tersendiri.

| Gejala pengguna | Uji dahulu | Kapan mengevaluasi framework lain |
|---|---|---|
| Landing lambat di ponsel | Gambar utama, font, JS awal, waktu respons server dan caching | Hambatan rendering tetap terbukti setelah optimasi terarah |
| Pencarian atau checkout lambat | Latensi API p95, query, integrasi eksternal, retry dan error | Batas stack terkait terukur dan perbaikan lokal belum memadai |
| Formulir sulit diselesaikan | Langkah, label, validasi, akses keyboard dan pemulihan input | Komponen atau pola rendering lama terbukti menghalangi hasil yang dibutuhkan |
| Tim sulit merilis perubahan | Waktu build, frekuensi regresi, dukungan versi, biaya operasi dan pengalaman tim | Kandidat menurunkan beban total termasuk waktu belajar dan migrasi |

**Eksekusi per sesi**

1. **Baseline.** Pilih satu rute dan satu tugas penting. Tetapkan ambang sukses serta batas regresi sebelum mencoba kandidat. Catat revisi, perangkat, jaringan dan data uji.
2. **Keputusan awal.** Bandingkan mempertahankan stack, mengoptimalkan versi sekarang dan mengganti satu lapisan. Jika hanya frontend berubah, pertahankan kontrak backend dan database kecuali ada kebutuhan terpisah. Cari bukti yang dapat membatalkan masing-masing opsi.
3. **Prototipe terisolasi.** Setelah disetujui, implementasikan satu alur representatif di branch terpisah. Uji URL lama, tautan langsung, autentikasi, peran, formulir, API, error, aksesibilitas, SEO halaman publik dan performa. Pakai dataset setara. Bedakan metrik lab dari data pengguna nyata.
4. **Keputusan lanjut atau batal.** Bandingkan hasil dengan baseline dan biaya migrasi. Hentikan bila hasil tidak melewati ambang atau fungsi penting rusak. Jika disetujui, catat keputusan arsitektur, target dan kondisi rollback. Perbarui versi spesifikasi serta approval yang terdampak. Bedakan stack target dari stack yang masih berjalan selama transisi.
5. **Peralihan bertahap.** Pindah per rute atau modul setelah pengujian. Pertahankan jalur lama yang dapat dipulihkan, pantau kesalahan dan hasil tugas pengguna, lalu perluas hanya jika stabil. Perubahan skema memerlukan rencana kompatibilitas dan pemulihan data tersendiri. Deployment memerlukan otorisasi terpisah.

**Prompt keputusan migrasi**

> Evaluasi apakah [stack sekarang] perlu diganti untuk memperbaiki [masalah pengguna]. Bandingkan mempertahankan, mengoptimalkan dan memigrasikan satu modul. Gunakan bukti dari repo dan data yang tersedia. Pisahkan asumsi. Usulkan satu eksperimen, metrik, batas pembatalan dan rollback. Jangan mengubah stack_profile, kode atau deployment pada tahap analisis.

**Agar konteks tetap ringkas**, buka satu alur per sesi. Simpan ringkasan keputusan, revisi, ID kebutuhan, hasil uji dan langkah berikutnya. Rujuk file sumber melalui path. Hindari menggandakan ekspor, log atau isi chat. Abaikan angka token yang tidak diukur oleh runtime.

---


## 1. Apa yang Dihasilkan Risalyze?

Risalyze mengubah ide mentah, brief singkat, dan referensi *motion site* menjadi rangkaian dokumen spesifikasi terverifikasi yang saling terhubung di folder `docs/specs/` proyek Anda:

1. **`brief.md` + `.risalyze/state.json`** — Profil proyek, `stack_profile` pilihan Anda, bahasa diskusi/dokumen, status persetujuan (*approval gate*), dan backlog requirement.
2. **`PRD.md` (20 Bab)** — Dokumen kebutuhan produk & alur user dengan metodologi pilihan (`hybrid` default, `spec-driven-ears`, `agile`, `lean`, atau `technical-ddd`).
3. **`SRS.md` (22 Bab, IEEE 830 + EARS)** — Spesifikasi fungsional (`FR-xxx`), NFR terukur (termasuk target Lighthouse 100), skema data/database, kontrak API, manajemen state (server/client/URL), matriks *edge cases*, dan *Traceability Matrix (RTM)*.
4. **`architecture.md` (16 Bab)** — Diagram C4 Mermaid (Level 1–3), strategi rendering (`SSR`/`SSG`/`ISR`/`CSR`), topologi modul idiomatik sesuai framework, threat modeling **STRIDE**, caching, SEO, dan CI/CD.
5. **`design.md` (16 Bab) dan `motion-breakdown.md` opsional** — Hasil bedah referensi *motion sites* (GPU-only `transform`/`opacity`, `CLS = 0`, `prefers-reduced-motion`), prompt Google Stitch bila dipilih, token desain, dan panduan penyelarasan kode Stitch ke kode produksi.

---

## 2. Prasyarat

- **Git**
- **Node.js 20+** (untuk kedua installer, CLI state dan auditor)
- Minimal salah satu AI coding agent berikut:
  - **OpenAI Codex** (aplikasi atau CLI)
  - **Google Antigravity** (IDE / CLI)
  - **Claude Code** (`claude`)
  - **Gemini CLI** (`gemini`)

---

## 3. Cara Memasang Risalyze ke Proyek Web App

Ada **3 cara** memakai Risalyze. Pilih yang paling sesuai dengan kebutuhan Anda:

### Opsi A — Inisialisasi di folder kosong

Untuk aplikasi yang sudah berjalan, ikuti bagian A di awal panduan sebelum menjalankan perintah apa pun. Pilih satu contoh sesuai kebutuhan.

Clone repositori Risalyze sekali di komputer Anda (misalnya di `D:\Projects\risalyze`), lalu jalankan skrip onboarding ke folder proyek web app target:

**Windows (PowerShell):**
```powershell
# Pasang untuk semua runtime dengan stack default 'undecided' (direkomendasikan saat Discovery)
D:\Projects\risalyze\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 `
  -TargetPath "D:\Projects\my-webapp" `
  --runtime all `
  --methodology hybrid

# Contoh: Langsung menentukan stack Laravel + Inertia khusus untuk Claude Code
D:\Projects\risalyze\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 `
  -TargetPath "D:\Projects\my-laravel-app" `
  --runtime claude `
  --stack laravel-inertia
```

**macOS / Linux (Bash):**
```bash
# Pasang untuk semua runtime (stack default: undecided)
bash /path/to/risalyze/.agents/skills/risalyze-onboarding/scripts/init-project.sh \
  /path/to/my-webapp --runtime all --methodology hybrid
```

#### Menggunakan Codex

Untuk proyek baru, jalankan dari root sumber Risalyze dengan folder tujuan terpisah. Pilih satu contoh instalasi saja.

```powershell
node .agents/skills/risalyze-onboarding/scripts/init-project.mjs 'D:\Projects\aplikasi-saya' --runtime codex
```

Buka folder aplikasi tujuan di Codex. Pilihan `codex` dan `all` sudah menyediakan `AGENTS.md` dan 15 skill di `.agents/skills/`. Jika sudah memakai `all`, tidak perlu menginstal ulang. Untuk mulai, kirim prompt berikut.

> Ikuti .agents/workflows/risalyze.md, cek status proyek dan berhenti di keputusan pertama yang memerlukan konfirmasi saya.

Untuk meninjau aplikasi lama, pilih `$risalyze-project-analyzer` dan sebutkan alur yang ingin diperiksa. Panduan resmi menjelaskan [cara Codex membaca skill proyek](https://learn.chatgpt.com/docs/build-skills).

#### Parameter yang Tersedia:
- `--runtime` (`all` | `antigravity` | `claude` | `gemini` | `codex`, default: `all`):
  - Selalu memasang `AGENTS.md` dan `.agents/` (termasuk `rules/`, `skills/`, dan `workflows/risalyze.md`) sebagai **Single Source of Truth**.
  - `claude` / `all`: menambahkan adapter tipis `CLAUDE.md` + menautkan `.claude/skills` ke `.agents/skills`.
  - `gemini` / `all`: menambahkan adapter tipis `GEMINI.md` + menautkan `.gemini/skills` ke `.agents/skills`.
- `--stack`: `undecided` *(default)*, `nextjs-react`, `laravel-inertia`, `fastapi-spa`, `django-spa`, `go-htmx`, `sveltekit`, `nuxt-vue`, `astro`, atau `custom`.
- `--methodology`: `hybrid` *(default)*, `spec-driven-ears`, `agile`, `lean`, atau `technical-ddd`.
- `--chat-lang`: `id` *(default)*, `en`, atau `auto`.
- `--doc-lang`: `en` *(default)*, `id`, atau `auto`.
- `--mode` memilih greenfield (default), brownfield, feature, redesign, migration, optimization atau audit.
- `--dry-run` menampilkan rencana tanpa menulis. `--upgrade` memperbarui file kelolaan yang isinya masih cocok dengan catatan instalasi. `--force` ditolak. File kustom, brief dan state tetap dipertahankan. Mode, stack dan bahasa saat init tidak mengubah state yang sudah ada.

### Opsi B — Gunakan Repositori sebagai Sumber Template
1. Clone atau fork repositori Risalyze untuk proyek baru Anda.
2. Pilih folder aplikasi terpisah dari sumber Risalyze. Kedua initializer menolak root repositori sumber sebagai target.
3. Ikuti Opsi A pada folder baru, lalu buka folder aplikasi untuk memeriksa state dan brief.

### Opsi C — Pasang Global di Antigravity (`~/.gemini/config/skills.json`)
Jika Anda ingin skill Risalyze otomatis tersedia di semua proyek Antigravity tanpa menyalin folder `.agents/skills/` ke tiap repo, tambahkan pada `~/.gemini/config/skills.json`:

```json
{
  "inherits": [
    {
      "path": "D:/Projects/risalyze/.agents/skills.json"
    }
  ]
}
```

---


## 4. Mulai, perbarui, atau lanjutkan sesi

**Aplikasi baru.** Buka folder aplikasi setelah instalasi. Jalankan `/risalyze` bila runtime mendukungnya. Alternatifnya gunakan prompt berikut.

> Ikuti AGENTS.md dan .agents/workflows/risalyze.md. Baca status terlebih dahulu. Tujuan aplikasi ini adalah pengunjung bisa memesan satu slot studio. Kerjakan satu tahap, jelaskan hasil dan keputusan yang diperlukan, lalu berhenti sebelum pindah fase.

**Proyek lama.** Gunakan prompt di bagian A terlebih dahulu. Jalankan contoh berikut dari PowerShell hanya bila ingin memasang atau memperbarui file Risalyze. Perintah ini hanya menampilkan rencana.

```powershell
$init = 'D:\Projects\risalyze\.agents\skills\risalyze-onboarding\scripts\init-project.mjs'
node $init 'D:\Projects\aplikasi-saya' --mode brownfield --upgrade --dry-run
```

Tinjau setiap `KEEP`. File lama tanpa catatan checksum yang berbeda dari versi baru perlu digabung manual, khususnya workflow, AGENTS.md, auditor dan launcher. Tinjau perubahan di Git. Hilangkan `--dry-run` hanya jika siap menulis. File yang dikelola dicatat di `.risalyze/installed.json`. Jika direktori skill runtime sudah ada, pertahankan skill lokal dan periksa apakah runtime dapat membaca `.agents/skills`.

**Migrasi state 1.0.0.** Pastikan tooling baru sudah lengkap dan simpan cadangan proyek. Dari root aplikasi, jalankan `node .agents/workflows/state.mjs migrate` untuk pindah ke 1.1.0. Perintah membuat `.risalyze/state.json.v1.bak` dan menyimpan riwayat keputusan lama. Dokumen approved lama perlu ditinjau ulang karena versi sebelumnya belum mengikat keputusan ke isi file. Periksa ulang brief, discovery, PRD, SRS, arsitektur, dan desain secara berurutan. Migrasi state ini tidak mengganti framework aplikasi.

**Lanjut sesi.** Ketik `node .agents/workflows/state.mjs status`. Baca nilai next, workflow.checkpoint dan dokumen terkait. Jika seluruh spesifikasi sudah disetujui, cocokkan checkpoint dengan kode, hasil tes dan build terakhir. Tentukan apakah lanjut implementasi, verifikasi atau delivery. Jangan memulai ulang proyek hanya karena chat berubah.

## 5. Urutan kerja 15 skill

Nama di tabel memakai awalan `risalyze-` di folder `.agents/skills/`. Setiap fase berhenti untuk konfirmasi sebelum melanjutkan. Pekerjaan yang hanya membutuhkan review boleh berhenti di fase 0.

| Fase | Skill yang dimuat sesuai kebutuhan | Keputusan pengguna |
|---|---|---|
| 0 | project-analyzer atau onboarding | Pastikan tujuan, batas pekerjaan dan brief |
| 1 | discovery, migration-architect jika perlu | Konfirmasi aktor, kebutuhan utama, asumsi dan stack |
| 2 | prd-generator | Baca bab 1–7, 8–14 dan 15–20 lalu setujui PRD utuh |
| 3A | srs-architect | Baca bab 1–7, 8–16 dan 17–22. Verifikasi perilaku, kontrak dan matriks tes |
| 3B | srs-architect, migration-architect bila perlu | Tinjau arsitektur bab 1–7, 8–12 dan 13–16, biaya dan rencana pemulihan |
| 4A | ui-design-system, ui-stitch-pipeline bila relevan | Pilih UI direct, existing atau stitch dan setujui desain 16 bab |
| 4B | database-engineering, backend-implementation, frontend-implementation | Tinjau perubahan satu alur sampai data tersimpan. Lewati lapisan yang tidak berubah |
| 4C | flow-qa, web-performance | Periksa hasil positif, kegagalan, pemulihan, aksesibilitas dan performa |
| 5 | spec-auditor, juga dipakai di setiap fase dokumen | Tinjau cakupan, laporan aktual dan masalah tersisa |
| 6 | devops-delivery | Tinjau rencana deploy, observasi dan rollback. Otorisasi produksi terpisah |

**Contoh handoff satu alur.** Masukkan REQ-001 di PRD bab 9 dan daftar discovery.requirements. Di SRS bab 6 definisikan `FR-001 KETIKA slot tersedia, SISTEM HARUS membuat satu reservasi` serta `FR-002 JIKA slot terisi, MAKA SISTEM HARUS menolak permintaan dan menampilkan pilihan lain`. Di bab 7 tetapkan `NFR-001 CLS = 0`. Beri satu baris per definisi, lalu buat relasi di tabel bab 21.

| REQ | FR/NFR | Rute atau API | Tes |
|---|---|---|---|
| REQ-001 | FR-001 | POST /bookings | T-01 setelah refresh ID reservasi tetap sama |
| REQ-001 | FR-002 | POST /bookings | T-02 dua permintaan bersamaan hanya menghasilkan satu reservasi |
| REQ-001 | NFR-001 | /booking | T-03 periksa pergeseran tata letak saat memuat |

Auditor mencocokkan ID utuh. Kebutuhan yang ditunda tetap dicatat di katalog. Beri prioritas `Won't Have` atau `deferred_reason` pada kebutuhan non-Must yang ditunda. Definisi FR memakai `SISTEM HARUS` atau `THE SYSTEM SHALL`. Lengkapi setiap bab dengan isi atau alasan bila tidak berlaku. Jangan meninggalkan placeholder template.

## 6. Kontrol versi, persetujuan dan token

Perintah berikut dijalankan dari root aplikasi oleh pengguna atau agent. **Jangan menjalankan semua langkah sekaligus.** Ganti teks keputusan dengan keputusan asli. Tinjau versi terbaru sebelum setiap persetujuan.

```powershell
$state = '.agents/workflows/state.mjs'
$audit = '.agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs'
node $state status
node $audit --mode setup
```

1. Lengkapi brief, jalankan `node $state draft brief` dan lihat nomor versi yang muncul. Periksa dengan `node $audit --mode approval --stage brief`. Sesudah pengguna menyetujui versi itu, gunakan `node $state approve brief NOMOR_VERSI "keputusan pengguna"`.
2. Saat discovery, isi stack_profile dari preset yang dipilih, daftar kebutuhan, pertanyaan dan asumsi di state. Pertanyaan kritis memerlukan `blocking: true` dan `answer`. Asumsi kritis memerlukan status confirmed. Bila brief berubah ulangi review brief. Sesudah pengguna mengonfirmasi hasil, jalankan `node $state confirm "keputusan pengguna"`. Jika stack atau kebutuhan berubah, konfirmasi ulang setelah review.
3. Setelah menulis bagian PRD jalankan `node $state draft prd` dan `node $audit --mode draft --stage prd`. Simpan titik lanjut dengan `node $state checkpoint 2 "Lanjut PRD 8-14, cek REQ-001"`. Bagian parsial belum layak disetujui.
4. Setelah PRD lengkap, jalankan `node $audit --mode approval --stage prd --strict` dan periksa isi. Untuk persetujuan eksplisit gunakan `node $state approve prd NOMOR_VERSI "keputusan pengguna"`. Ulangi pola yang sama untuk `srs`, `architecture` lalu `design`. Bila file diedit, rekam draft baru. Versi atau isi yang sudah berbeda akan ditolak.
5. Ketika merevisi PRD lama, gunakan audit sesuai tahap. Hilir berstatus outdated boleh menunggu sampai revisi upstream selesai. Setelah itu sinkronkan dokumen hilir berurutan. Gunakan `node $audit --project . --strict` untuk mengecek seluruh dokumen yang tersedia.

**Periksa ukuran konteks.** Jalankan `node $state context 3A .risalyze/state.json docs/specs/PRD.md` untuk daftar kandidat file fase 3A beserta berkas tambahan. CLI selalu menampilkan byte dan, jika modul opsional js-tiktoken tersedia, jumlah token teks o200k_base. Tambahkan path referensi yang dibutuhkan sebagai argumen. Angka belum mencakup instruksi runtime, chat, gambar atau keluaran berikutnya. Gunakan sisa konteks yang ditampilkan runtime untuk memutuskan apakah harus memecah tahap. Baca hanya skill yang relevan. Jangan mengirim riwayat mentah ke sesi berikutnya.

**Sebelum menulis kode**, jalankan `node $audit --mode implementation --strict`. Pemeriksaan ini memerlukan state 1.1.0 dan seluruh dokumen yang sudah disetujui. Audit proyek biasa dapat lulus pada proyek baru yang belum memiliki dokumen lengkap.

## 7. Bukti penerimaan dan batas otomatisasi

Buat build aplikasi yang bisa diuji. Jalankan tes alur, keyboard dan pembaca layar, audit Lighthouse mobile/desktop berulang dan pengukuran backend yang relevan. Catat rute akhir, versi build, alat, data uji dan lokasi bukti. Target internal tetap Lighthouse 100 di empat kategori dan CLS 0. Catat pengukuran pengguna nyata secara terpisah. Bila belum diukur, tulis belum diuji.

Contoh bentuk field `evidence` di `.risalyze/state.json` berikut sengaja belum lulus. Isi dengan hasil asli dari revisi yang sama, gunakan nomor versi desain sebenarnya dan buat entri setiap ID tes aktif.

```json
{
  "evidence": {
    "revision": "BUILD_ID",
    "design_version": 1,
    "checks": {
      "build": {"status":"pending","path":"reports/build.txt"},
      "accessibility": {"status":"pending","path":"reports/manual.md"},
      "lighthouse": {"status":"pending","path":"reports/lighthouse.json"},
      "T-01": {"status":"pending","path":"reports/booking.txt"},
      "T-02": {"status":"pending","path":"reports/conflict.txt"},
      "T-03": {"status":"pending","path":"reports/layout.txt"}
    }
  }
}
```

Gunakan `pass` hanya untuk hasil yang benar-benar lulus. Jalankan `node $audit --mode release --revision BUILD_ID --strict`. Pemeriksaan ini memvalidasi daftar bukti, versi, status dan keberadaan laporan berisi data. Agent dan reviewer tetap harus membaca laporan dan menilai isinya. Audit tidak membuka browser, tidak mengukur Lighthouse sendiri dan tidak menjalankan deployment. Jika hasil gagal, perbaiki lapisan terkait lalu kumpulkan ulang bukti untuk build baru.

**Prompt pelaksanaan singkat**

> Kerjakan satu alur REQ-001 dari kontrak yang sudah disetujui. Periksa data, backend dan UI sesuai kebutuhan. Buktikan sukses, konflik dan pemulihan dengan tes. Tampilkan file berubah, hasil yang bisa diverifikasi, pekerjaan tertunda dan checkpoint. Berhenti sebelum publikasi atau deployment.
