# Panduan Penggunaan Risalyze (Bahasa Indonesia)

Panduan ini menjelaskan langkah demi langkah cara memasang, mengonfigurasi, dan menjalankan **Risalyze** untuk merancang PRD, spesifikasi teknis, arsitektur web, hingga penyelarasan UI produksi pada proyek **Web App** Anda menggunakan **Google Antigravity**, **Claude Code**, atau **Gemini CLI**.

---

## 1. Apa yang Dihasilkan Risalyze?

Risalyze mengubah ide mentah, brief singkat, dan referensi *motion site* menjadi rangkaian dokumen spesifikasi terverifikasi yang saling terhubung di folder `docs/specs/` proyek Anda:

1. **`brief.md` + `.risalyze/state.json`** — Profil proyek, `stack_profile` pilihan Anda, bahasa diskusi/dokumen, status persetujuan (*approval gate*), dan backlog requirement.
2. **`PRD.md` (20 Bab)** — Dokumen kebutuhan produk & alur user dengan metodologi pilihan (`hybrid` default, `spec-driven-ears`, `agile`, `lean`, atau `technical-ddd`).
3. **`SRS.md` (22 Bab, IEEE 830 + EARS)** — Spesifikasi fungsional (`FR-xxx`), NFR terukur (termasuk target Lighthouse 100), skema data/database, kontrak API, manajemen state (server/client/URL), matriks *edge cases*, dan *Traceability Matrix (RTM)*.
4. **`architecture.md` (16 Bab)** — Diagram C4 Mermaid (Level 1–3), strategi rendering (`SSR`/`SSG`/`ISR`/`CSR`), topologi modul idiomatik sesuai framework, threat modeling **STRIDE**, caching, SEO, dan CI/CD.
5. **`motion-breakdown.md` + `design.md` (16 Bab)** — Hasil bedah referensi *motion sites* (GPU-only `transform`/`opacity`, `CLS = 0`, `prefers-reduced-motion`), **Prompt Pack siap pakai untuk Google Stitch**, token desain, dan panduan penyelarasan kode Stitch ke kode produksi.

---

## 2. Prasyarat

- **Git**
- **Node.js 20+** (dibutuhkan untuk menjalankan skrip audit `audit-specs.mjs`)
- Minimal salah satu AI coding agent berikut:
  - **Google Antigravity** (IDE / CLI)
  - **Claude Code** (`claude`)
  - **Gemini CLI** (`gemini`)

---

## 3. Cara Memasang Risalyze ke Proyek Web App

Ada **3 cara** memakai Risalyze. Pilih yang paling sesuai dengan kebutuhan Anda:

### Opsi A — Injeksi ke Proyek Web App Baru atau Existing (Direkomendasikan)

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
/path/to/risalyze/.agents/skills/risalyze-onboarding/scripts/init-project.sh \
  /path/to/my-webapp --runtime all --methodology hybrid
```

#### Parameter yang Tersedia:
- `--runtime` (`all` | `antigravity` | `claude` | `gemini`, default: `all`):
  - Selalu memasang `AGENTS.md` dan `.agents/` (termasuk `rules/`, `skills/`, dan `workflows/risalyze.md`) sebagai **Single Source of Truth**.
  - `claude` / `all`: menambahkan adapter tipis `CLAUDE.md` + menautkan `.claude/skills` ke `.agents/skills`.
  - `gemini` / `all`: menambahkan adapter tipis `GEMINI.md` + menautkan `.gemini/skills` ke `.agents/skills`.
- `--stack`: `undecided` *(default)*, `nextjs-react`, `laravel-inertia`, `fastapi-spa`, `django-spa`, `go-htmx`, `sveltekit`, `nuxt-vue`, `astro`, atau `custom`.
- `--methodology`: `hybrid` *(default)*, `spec-driven-ears`, `agile`, `lean`, atau `technical-ddd`.
- `--chat-lang`: `id` *(default)*, `en`, atau `auto`.
- `--doc-lang`: `en` *(default)*, `id`, atau `auto`.
- `--force`: Menimpa file `.agents/` / adapter jika melakukan pembaruan versi Risalyze.

### Opsi B — Gunakan Langsung sebagai Template Repositori
1. Clone atau fork repositori Risalyze untuk proyek baru Anda.
2. Buka folder tersebut sebagai *active workspace* di Antigravity, Claude Code, atau Gemini CLI.
3. Minta agent menjalankan `risalyze-onboarding` untuk mengisi `.risalyze/state.json` dan `docs/specs/brief.md`.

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

## 4. Alur Kerja Langkah demi Langkah (Atau Cukup Ketik `/risalyze`)

> **Cara Paling Praktis di Antigravity:** Setelah inisialisasi, ketik **`/risalyze`** di chat untuk menjalankan orkestrator interaktif (`.agents/workflows/risalyze.md`). Agent akan memandu Anda fase demi fase dari Fase 0 hingga Fase 5 dan **berhenti meminta persetujuan di setiap akhir fase**.  
> *(Opsional: Untuk Discovery awal di Gemini Web, Anda juga dapat menyalin inti aturan dari `AGENTS.md` ke **Gemini Gem**, lalu membawa hasil `brief.md` ke workspace Antigravity.)*

Risalyze menerapkan **Approval Gating berantai** agar arsitektur dan UI tidak melenceng dari kebutuhan bisnis. Ikuti tahap berikut secara berurutan:

### Tahap 0 — Onboarding & Cek State (`risalyze-onboarding`)
- Secara default, `--stack` bernilai `undecided` sehingga tidak memaksa framework di awal. Pastikan `.risalyze/state.json` dan `docs/specs/brief.md` sudah siap.
- Isi ringkasan awal ide Anda di `docs/specs/brief.md` (atau langsung ceritakan di chat).

### Tahap 1 — Discovery, Klarifikasi & Rekomendasi Framework (`risalyze-discovery`)
- Secara default, agent bekerja dalam **Discovery Mode**:
  - Menganalisis brief Anda, lalu mengajukan **1–3 pertanyaan klarifikasi** yang krusial (peran pengguna, alur utama, kebutuhan auth/RBAC, rute publik/SEO vs privat, ekspektasi state/offline).
  - Jika `stack_profile.preset` masih `undecided`, agent wajib menggali kebutuhan produk, skala traffic, kebutuhan SEO/interaktivitas, dan latar belakang tim Anda terlebih dahulu—lalu merekomendasikan 2–3 opsi framework terbaik beserta trade-off sebelum mengunci pilihan ke `.risalyze/state.json`.
  - Mencatat asumsi yang belum dikonfirmasi agar Anda bisa mengonfirmasi, mengoreksi, atau menolaknya.
  - Mengekstrak daftar kebutuhan awal (`REQ-001`, `REQ-002`, ...) dengan prioritas **MoSCoW** (`Must Have`, `Should Have`, `Could Have`, `Won't Have`) dalam format ringkas **TOON**.
- *Tips:* Jika Anda sudah memiliki spesifikasi lengkap dan ingin agent langsung mengeksekusi tanpa banyak bertanya, katakan: **"Gunakan Execution Mode"**.

### Tahap 2 — Penyusunan PRD (`risalyze-prd-generator`)
- Agent menyusun **`docs/specs/PRD.md`** (20 bab) sesuai `methodology` yang dipilih di `.risalyze/state.json`:
  - **`hybrid` (Default)**: Lean + Agile (MoSCoW) pada bagian strategi/produk, lalu EARS + DDD pada aturan bisnis, domain, dan *edge cases*.
  - **`spec-driven-ears`**: Setiap kebutuhan ditulis ketat memakai pola EARS (`WHEN ... IF ... THE SYSTEM SHALL ...`).
  - **`agile`**: Berbasis Epic → User Story → Acceptance Criteria (*Given-When-Then*) + *release slice*.
  - **`lean`**: Fokus validasi hipotesis, *Riskiest Assumptions*, *North Star Metric*, dan MVP ramping.
  - **`technical-ddd`**: Fokus *Ubiquitous Language*, *Bounded Contexts*, *Aggregates*, *Domain Events*, dan *State Machines*.
- Review `PRD.md`. Jika sudah sesuai, katakan kepada agent: **"Saya approve PRD.md"**. Status di `.risalyze/state.json` akan berubah menjadi `approved` dan membuka Tahap 3.

### Tahap 3 & 4 — SRS & Arsitektur Web (`risalyze-srs-architect`)
- **Tahap 3 (`docs/specs/SRS.md` — 22 Bab)**:
  - Menurunkan `PRD.md` yang sudah di-approve menjadi `FR-xxx` berformat EARS, NFR terukur (termasuk target Lighthouse 100), desain data/database, kontrak API, matriks manajemen state (Server vs Client vs URL), matriks *edge cases* (`loading`, `empty`, `validation`, `401/403`, `404`, `409`, `429`, `5xx`, `offline`), dan *Traceability Matrix*.
  - Review lalu berikan persetujuan: **"Approve SRS.md"**.
- **Tahap 4 (`docs/specs/architecture.md` — 16 Bab)**:
  - Merancang C4 Mermaid diagram (Level 1–3), batas modul sesuai `stack_profile`, strategi rendering per rute (`SSR`/`SSG`/`ISR`/`CSR`), threat modeling **STRIDE**, strategi caching, dan pipeline CI/CD.
  - Review lalu berikan persetujuan: **"Approve architecture.md"**.

### Tahap 5 — UI Pipeline: Motion Sites → Google Stitch → Alignment (`risalyze-ui-stitch-pipeline`)
Pipeline UI dibagi menjadi 3 langkah:

1. **Tahap 5A — Bedah Referensi Motion Sites**:
   - Letakkan screenshot, catatan, atau kode referensi HTML/CSS ke folder `_ref_ui/` (otomatis diabaikan Git) atau berikan URL referensi ke agent.
   - Agent menghasilkan `docs/specs/motion-breakdown.md` berisi anatomi grid, tipografi, token warna, dan inventaris koreografi animasi yang sudah dinormalisasi menjadi **GPU-composited (`transform`/`opacity`)**, `CLS = 0`, dan dukungan `prefers-reduced-motion`.
2. **Tahap 5B — Prompt Google Stitch & Design System (`docs/specs/design.md`)**:
   - Agent menggabungkan `motion-breakdown.md` + `PRD.md` + `SRS.md` menjadi **`docs/specs/design.md`** (16 bab) lengkap dengan **Google Stitch Prompt Pack** per layar (termasuk state kosong, loading skeleton fixed-height, error state, dan aturan Lighthouse 100).
   - Salin prompt tersebut ke **Google Stitch** untuk menghasilkan desain/kode UI.
   - Review lalu berikan persetujuan: **"Approve design.md"**.
3. **Tahap 5C — Stitch-to-Production PRD Alignment**:
   - Bawa hasil UI dari Google Stitch ke proyek Anda dan minta agent melakukan penyelarasan (*alignment*).
   - Agent akan memecah UI ke komponen idiomatik framework Anda (`stack_profile`), mengganti data dummy dengan state & API nyata sesuai `SRS.md`, memasang semua *edge cases* yang belum ada, dan mengaudit ulang kepatuhan **Lighthouse 100**.

---

## 5. Hard Constraint: Google Lighthouse 100

Setiap desain dan implementasi web yang dipandu Risalyze wajib memenuhi target **100 / 100 / 100 / 100**:

- **Performance (100)**: Hanya menganimasi `transform` dan `opacity` (60fps, bebas *layout thrashing*), menjaga `CLS = 0` (dimensi eksplisit pada gambar/media/skeleton), optimasi font (`font-display: swap`, preload WOFF2), format gambar `AVIF`/`WebP`, dan code-splitting JS.
- **Accessibility (100)**: Wajib mendukung `@media (prefers-reduced-motion: reduce)`, HTML5 semantik (`<header>`, `<nav>`, `<main>`, `<button>`, `<a href>`), kontras WCAG 2.2 AA (`>= 4.5:1`), label form, dan `:focus-visible`.
- **Best Practices (100)**: Nol error konsol, HTTPS, kesiapan header keamanan/CSP, dan rasio aspek gambar presisi.
- **SEO (100)**: Satu `<h1>` per halaman, hierarki heading rapi, `<title>`, meta description, canonical, OpenGraph, `robots.txt`, `sitemap.xml`, dan HTML yang dapat di-crawl (SSR/prerender pada rute publik).

---

## 6. Contoh Prompt Siap Pakai

Anda dapat memakai prompt berikut di **Antigravity**, **Claude Code**, atau **Gemini CLI** setelah proyek diinisialisasi:

- **Memulai Discovery:**
  > "Gunakan skill `risalyze-discovery`. Saya ingin membangun web app manajemen booking klinik gigi untuk admin dan pasien. Tolong analisis ide ini, cek `stack_profile` di `.risalyze/state.json`, dan ajukan pertanyaan klarifikasi sebelum menyusun PRD."
- **Membuat PRD:**
  > "Semua klarifikasi sudah terjawab. Gunakan `risalyze-prd-generator` dengan metodologi `hybrid` dan bahasa dokumen Indonesia formal (`doc_language: id`) untuk menyusun `docs/specs/PRD.md`."
- **Revisi Sebagian Bab (Section-Level):**
  > "Perbarui hanya Bab 14 (Business Rules) di `docs/specs/PRD.md` untuk menambahkan aturan pembatalan H-24 jam, lalu jalankan audit dan tandai dokumen hilir jika perlu sinkronisasi."
- **Lanjut ke SRS / Arsitektur:**
  > "Saya approve `PRD.md`. Sekarang jalankan `risalyze-srs-architect` untuk menyusun `docs/specs/SRS.md` sesuai stack `laravel-inertia`."
- **Membedah Motion Site & Membuat Prompt Google Stitch:**
  > "Gunakan `risalyze-ui-stitch-pipeline`. Bedah referensi di `_ref_ui/` menjadi `docs/specs/motion-breakdown.md`, lalu buatkan `docs/specs/design.md` beserta prompt Google Stitch untuk halaman Landing dan Dashboard."
- **Menyelaraskan Hasil Google Stitch ke Produksi:**
  > "Ini hasil kode UI dari Google Stitch di `tmp/stitch-export.html`. Gunakan `risalyze-ui-stitch-pipeline` tahap 5C untuk memfaktorkannya menjadi komponen idiomatik sesuai `stack_profile`, hubungkan ke kontrak PRD/SRS, dan pastikan memenuhi checklist Lighthouse 100."

---

## 7. Menjalankan Audit Otomatis & Menjaga Sinkronisasi

Jalankan perintah berikut kapan saja dari root proyek Anda untuk memeriksa kelengkapan bab, deteksi kata ambigu (Indonesia & Inggris), kepatuhan EARS, keterlacakan `REQ-xxx` di SRS (*Traceability Matrix*), kebocoran istilah internal, dan status `outdated`:

```bash
# Audit proyek aktif
node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --project .

# Mode ketat (warning dianggap gagal / exit code 1)
node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --project . --strict
```

Jika Anda memodifikasi `PRD.md` yang sebelumnya sudah `approved`, pastikan status `SRS.md`, `architecture.md`, dan `design.md` diperbarui (*Outdated Healing*) agar seluruh dokumen tetap selaras.
