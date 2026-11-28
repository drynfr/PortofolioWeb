# Panduan Setup & Arsitektur: Instagram Automation Ultimate Workflow (n8n Template)

Dokumen ini dirancang untuk **dua kegunaan sekaligus**:
1. **Panduan Setup Mandiri (Human Guide):** Langkah demi langkah menyiapkan sistem dari nol hingga siap berjalan otomatis.
2. **Konteks AI Assistant (AI-Ready Context):** Jika kamu mengalami kendala saat setup atau terkena error di n8n, cukup unggah/tempel file `.md` ini ke AI Assistant (ChatGPT, Claude, Gemini, atau Antigravity) lalu tanyakan masalahmu. AI akan langsung memahami seluruh arsitektur, nama node, skema Google Sheets, dan alur kerja sistem ini.

> **Contoh Prompt ke AI Assistant jika butuh bantuan:**
> *"Saya sedang men-setup workflow n8n menggunakan panduan `setup-template-workflow.md` terlampir. Saat ini saya berada di [sebutkan tahap/nama node] dan mengalami kendala [jelaskan masalah/pesan error]. Bantu pandu saya langkah demi langkah."*

---

## 1. Gambaran Umum & Cara Kerja Sistem

Sistem ini adalah pipeline otomasi konten Instagram *end-to-end* berbasis **Human-in-the-Loop (HITL)**. AI bertugas meriset fakta, menulis draf *caption* & *image prompt*, membuat desain poster, hingga menjadwalkan posting ke Instagram—namun tetap meminta persetujuan (*approval*) manusia melalui **Grup Telegram** pada setiap tahap krusial.

### File Utama dalam Paket Template
| Nama File | Fungsi |
| :--- | :--- |
| `Template - Instagram Automation Ultimate Workflow.json` | File workflow n8n (207 node: 149 node fungsional + 58 *sticky notes* panduan). |
| `TEMPLATE_Instagram_Automation_Database.xlsx` | File template database yang wajib di-upload ke Google Drive dan dibuka sebagai **Google Sheets** (berisi 6 tab: `Panduan_Setup`, `Config`, `Brand_Biodata`, `Content_Calendar`, `Tier1_Entitas_Log`, `Tier2_Topik_Log`). |

### 4 Modul Utama di Dalam Kanvas n8n
```text
[ Modul 3: Telegram Chatbot Multi-Agent ]
   ├── Tanya status/alur konten, tambah ide baru, set Urgent, ubah aturan visual (Content Handler)
   ├── Cek & isi konfigurasi tab Config (Config Handler)
   └── Pemicu jalan manual Main Workflow / Post Sekarang (Webhook Handler)
          │
          ▼
[ Modul 1: Config (State Dispatcher) ]
   └── Membaca Google Sheets (Config, Brand_Biodata, Content_Calendar, Tier1/Tier2 Log)
   └── Node `Sort1` & `Task` memilih 1 konten prioritas dan menentukan tahap berikutnya
          │
          ▼
[ Modul 2: Content Scraping & Generation ]
   ├── Tahap 1 (scrape)   : Riset fakta & gambar via Wikipedia + Wikimedia + Tavily ➔ Approval Telegram
   ├── Tahap 2 (download) : Unduh gambar referensi, kompresi, simpan ke folder Google Drive
   ├── Tahap 3 (prompt)   : Susun Hook, Caption, CTA, Hashtag, Image Prompt ➔ Form Edit Telegram
   └── Tahap 4 (generate) : Buat poster via OpenAI Edit Image (dengan foto referensi + logo) ➔ Approval Telegram ➔ Upload ke ImgBB
          │
          ▼
[ Modul 4: Post & Scheduler ]
   └── Berjalan tiap 15 menit (atau instan via webhook) ➔ Cek jadwal tayang ➔ Publish via Instagram Graph API
```

---

## 2. Urutan Setup dari Nol (Step-by-Step)

Ikuti urutan ini secara berurutan agar tidak ada referensi URL atau ID yang terlewat:

### Langkah 1: Siapkan Google Drive & Google Sheets
1. Buat struktur **4 folder** di Google Drive akunmu (gunakan akun yang sama untuk OAuth2 n8n):
   ```text
   📁 Drive Saya /
   └── 📁 n8n content/                          (Folder Induk Utama)
       ├── 📁 Logo/                             ➔ Untuk menyimpan file logo utama (dan sublogo opsional)
       └── 📁 Image Scrapping/
           ├── 📁 Tier1/                        ➔ Folder induk referensi Entitas Utama
           ├── 📁 Tier2/                        ➔ Folder induk referensi Topik Spesifik
           └── 📁 Image Generation/             ➔ Folder induk hasil poster AI
   ```
   > **ATURAN FILE LOGO (PENTING):**
   > - **Format Wajib:** `.png` (disarankan transparan), `.jpg`/`.jpeg`, atau `.webp`.
   > - **Format Dilarang:** **JANGAN** gunakan `.svg`, `.pdf`, atau `.ai` karena OpenAI Image API hanya menerima gambar raster (`image/png`, `image/jpeg`, `image/webp`) dan akan menolak `image/svg+xml` dengan error `400 Bad Request`.
   > - **Aturan Nama File (Urutan Abjad):** Sistem mengurutkan file di folder `Logo/` berdasarkan abjad (`localeCompare`). Jika memakai 2 logo, beri nama **`1-logo.png`** (Logo Utama di pojok kiri atas) dan **`2-sublogo.png`** (Sub-logo pendamping).
2. Upload file `TEMPLATE_Instagram_Automation_Database.xlsx` ke Google Drive.
3. Klik kanan file tersebut di Google Drive ➔ **Buka dengan Google Spreadsheet**, lalu klik menu **File ➔ Simpan sebagai Google Spreadsheet** (penting: n8n hanya bisa membaca format asli Google Sheets, bukan `.xlsx`).
4. Salin URL Google Sheets baru tersebut (contoh: `https://docs.google.com/spreadsheets/d/1abc.../edit`).

### Langkah 2: Buat Bot & Grup Telegram
1. Buka `@BotFather` di Telegram ➔ kirim `/newbot` ➔ ikuti instruksi dan simpan **Bot Token**.
2. Matikan *Group Privacy* di `@BotFather` (`/mybots` ➔ pilih bot ➔ *Bot Settings* ➔ *Group Privacy* ➔ **Turn off**) agar bot bisa membaca perintah `/bot` di dalam grup.
3. Buat **Grup Telegram** baru, masukkan bot kamu ke grup tersebut, dan jadikan **Admin**.
4. Ambil **Chat ID Grup** (format selalu diawali `-100...`, bisa dicek dengan memasukkan `@RawDataBot` atau `@userinfobot` ke grup lalu keluarkan kembali).

### Langkah 3: Isi Tab `Config` & `Brand_Biodata` di Google Sheets
1. Buka tab **`Config`** di Google Sheets kamu dan isi kolom **Nilai**:
   - Baris 2 (`Link Google Sheet`): Tempel URL Google Sheets kamu.
   - Baris 3 (`Base URL n8n`): URL domain n8n kamu (contoh: `https://n8n.domainkamu.com`).
   - Baris 4 (`Chat ID Notifikasi Telegram`): Chat ID grup Telegram (`-100...`).
   - Baris 5 (`ID Akun Instagram Business`): ID numerik akun Instagram Business kamu.
   - Baris 6 (`Zona Waktu`): `Asia/Jakarta` (atau `Asia/Makassar`, `Asia/Jayapura`).
   - Baris 7 (`Jam Publish Default`): Jam tayang default (contoh: `19:00`).
   - Baris 8–11: Tempel URL masing-masing 4 folder Google Drive (`Logo`, `Tier1`, `Tier2`, `Image Generation`).
   - Baris 12–16: Biarkan nilai rekomendasi bawaan atau sesuaikan via dropdown.
2. Buka tab **`Brand_Biodata`** dan sesuaikan 8 baris identitas brand kamu (`Nama Brand`, `Persona AI`, `Gaya Bahasa`, `Panggilan Audiens`, `Aturan Caption`, `Hashtag Wajib`, `Aturan Visual`, `Larangan`).

### Langkah 4: Import Workflow & Pasang Kredensial Induk (Sticky Hijau `Setup 1–8`)
Import `Template - Instagram Automation Ultimate Workflow.json` ke n8n, lalu selesaikan **Sticky Note Hijau (`Setup 1–8`)** terlebih dahulu:

| Kode Sticky | Nama Node | Jenis Credential / Pengaturan |
| :--- | :--- | :--- |
| **`Setup 1: Sheet`** | `Config` | Buat credential **Google Sheets OAuth2 API**, pilih dokumen Google Sheets kamu, dan pastikan Sheet = `Config`. |
| **`Setup 2A: Tele`** | `Scrape Info` | Buat credential **Telegram API** menggunakan Bot Token dari `@BotFather`. |
| **`Setup 2B`** | `Setup Chat & Izin` | Isi field `group_id` dengan Chat ID grup (`-100...`) dan biarkan `awalan_bot` berisi `/bot`. |
| **`Setup 3A & 3B`** | `Google Gemini Chat Model` / `OpenAI Chat Model` | Buat credential **Google Gemini (PaLM) API** atau **OpenAI API**, lalu hubungkan ke AI Agent terkait. |
| **`Setup 4: Tavily`** | `cari_web_umum_tavily` | Buat credential **Bearer Auth** dan isi Token dengan API Key dari `tavily.com`. |
| **`Setup 5: Drive`** | `Search files and folders5` | Buat credential **Google Drive OAuth2 API** (gunakan akun Google yang sama dengan Setup 1). |
| **`Setup 6: ImgBB`** | `ImgBB` | Buat credential **Query Auth** dengan `Name: key` dan `Value: API Key ImgBB` dari `api.imgbb.com`. |
| **`Setup 7: OpenAI`** | `OpenAI Edit Image` | Buat credential **OpenAI API** (wajib memiliki saldo kredit API aktif untuk model `gpt-image-1`). |
| **`Setup 8: IG API`** | `Instagram prepare media` | Buat credential **Facebook Graph API** (Long-Lived Token / System User Token dengan izin `instagram_basic`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement`). |

### Langkah 5: Hubungkan Webhook Kuning, Follower Biru (`Credential 1–60`), & Header Merah
1. **Sticky Kuning (`Webhook 1A`, `2A`, `1B`, `2B`):**
   - Buat credential **Header Auth** di `Webhook 1A` (contoh Name: `x-webhook-secret`, Value: password acak), lalu pilih credential yang sama di `Webhook 2A`, `Webhook 1B`, dan `Webhook 2B`.
   - Salin **Production URL** dari `Webhook 1A` (`Webhook Scraping & Generation`) ➔ tempel ke field `URL` di `Webhook 1B` (`webhook_jalankan_main`).
   - Salin **Production URL** dari `Webhook 2A` (`Webhook Post`) ➔ tempel ke field `URL` di `Webhook 2B` (`webhook_post_sekarang`).
2. **Sticky Biru (`Credential 1–60`):** Tidak perlu buat credential baru. Cukup pilih credential Induk dari Langkah 4:
   - **Google Sheets (`Setup 1`):** Pilih di `Credential 1–6`, `9–12`, `14–15`, `18–23`, `26`, `29–30`, `37`, `39–45`, `47–50`, `57`, `60`.
   - **Khusus `Credential 39–45` & `47–49`:** Tempel juga URL Google Sheets kamu di kolom **Document (By URL)**.
   - **Telegram (`Setup 2A`):** Pilih di `Credential 7–8`, `13`, `27–28`, `35`, `38`, `46`, `51–52`, `58–59`.
   - **Google Drive (`Setup 5`):** Pilih di `Credential 16–17`, `24–25`, `31–34`, `36`.
   - **Instagram Graph API (`Setup 8`):** Pilih di `Credential 53–56`.
3. **Sticky Merah (`User-Agent: Wikipedia & Wikimedia`):**
   - Pada node `cari_wikipedia_indonesia`, `cari_gambar_wikimedia`, dan `Download Gambar`, ganti email di dalam `User-Agent` menjadi email aktifmu: `ContentScrapeBot/1.0 (email@domainkamu.com)`.

### Langkah 6: Aktifkan Workflow & Uji lewat Bot Telegram
1. Simpan (*Save*) dan ubah toggle workflow menjadi **Active / Published** di pojok kanan atas n8n.
2. Buka Grup Telegram kamu dan ketik:
   ```text
   /bot cek setup config apakah sudah lengkap?
   ```
3. `Config Handler` akan memeriksa seluruh 15 baris tab `Config` di Google Sheets dan melaporkan jika masih ada kolom yang kosong atau belum sesuai format.

---

## 3. Cara Mengoperasikan Sistem Sehari-hari

### A. Perintah Chatbot Telegram (Awali dengan `/bot`)
Bot di grup hanya merespons pesan yang diawali `/bot`:
* **Cek konfigurasi:** `/bot cek config` atau `/bot ubah jam publish default jadi 18:30`
* **Tambah ide konten baru:** `/bot buatkan ide konten baru tentang [topik] untuk tanggal [YYYY-MM-DD]`
* **Cek status antrean & diagnosis error:** `/bot cek status konten CT-0001 sekarang diapain?` atau `/bot cek ada konten yang error nggak?`
* **Zero-Sheet Error Recovery (Reset Status):** `/bot reset status konten CT-0004 yang gagal generate gambar` atau `/bot ulangi scraping konten CT-0002`
* **Ubah aturan desain/caption:** `/bot ubah aturan visual di brand biodata agar tidak memakai bingkai kaku`
* **Jalankan pemrosesan (Scraping/Prompt/Gambar):** `/bot jalankan main workflow sekarang`
* **Prioritaskan konten:** `/bot jadikan CT-0002 urgent`
* **Posting instan ke Instagram:** `/bot post sekarang untuk CT-0001`

### B. Siklus Hidup Status & Progress di `Content_Calendar`
Node `Sort1` dan `Task` memindahkan satu konten dari tahap ke tahap secara otomatis:

| Tahap | Nilai `Status` | Nilai `Progress` | Apa yang Dilakukan Sistem |
| :--- | :--- | :--- | :--- |
| **1. Ide Baru / Revisi** | `New Idea` / `Revisi` | *(Kosong)* ➔ `Scraping: Tier 1/2 (Selesai)` | Meriset fakta & link gambar di Wikipedia/Wikimedia/Tavily, lalu meminta **Approval Scrape** di Telegram. |
| **2. Unduh Referensi** | `New Idea` / `Revisi` | `Download: Tier 1/2 Image Download (Selesai)` | Mengunduh gambar referensi yang disetujui ke folder Google Drive. |
| **3. Copywriting & Form** | `New Idea` / `Revisi` ➔ `Siap Generate Gambar` | `Content: Image Generation (Menunggu Scheduler)` | Menyusun Hook, Caption, CTA, Hashtag, & Image Prompt, lalu mengirim **Link Form Edit** ke Telegram. Setelah form disubmit, `Status` berubah menjadi `Siap Generate Gambar`. |
| **4. Buat Poster AI** | `Siap Generate Gambar` | `Generate Image Berhasil` | Menggabungkan foto referensi + logo brand ke `OpenAI Edit Image`, mengirim preview ke Telegram untuk **Approval Generate**, lalu menyimpan ke Google Drive. |
| **5. Hosting Gambar** | `Siap Generate Gambar` ➔ `Akan Diunggah` | `Link Embed Siap` | Mengunggah gambar dari Drive ke **ImgBB** agar memiliki URL publik langsung (`Link Embed`) untuk API Instagram. |
| **6. Publikasi IG** | `Akan Diunggah` / `Urgent: Akan Diunggah` ➔ `Terpublish` | `Done` | Dipilih oleh `Schedule Post` (tiap 15 menit saat jadwal tiba) atau `Webhook Post` (dengan approval Telegram), lalu dipublish ke Instagram. |
| **7. Error Recovery (Zero-Sheet)** | `Gagal Generate Gambar` / `Gagal Post` | `Gagal di Scheduler` / `Retry Scraping` | **Saat terjadi error:** Penyebab dicatat di kolom `Catatan`. Admin cukup perintahkan bot Telegram untuk me-reset statusnya kembali ke `Siap Generate Gambar` / `Akan Diunggah` / `New Idea (Retry Scraping)` tanpa perlu membuka Google Sheets. |

---

## 4. Troubleshooting (Masalah Umum & Solusinya)

### 1. Token Google Sheets / Drive Mati Setiap 7 Hari (`invalid_grant`)
* **Penyebab:** Status OAuth Consent Screen di Google Cloud Console masih **Testing**.
* **Solusi:** Buka Google Cloud Console ➔ *Google Auth Platform / OAuth consent screen* ➔ *Audience* ➔ klik **Publish App** agar status berubah menjadi **In production**.

### 2. Error `403 Forbidden` pada Wikipedia / Wikimedia / Download Gambar
* **Penyebab:** Header `User-Agent` kosong atau dihapus. Wikimedia mewajibkan format `NamaBot/1.0 (kontak)`.
* **Solusi:** Pastikan header `User-Agent` terisi dengan format `ContentScrapeBot/1.0 (email@domainkamu.com)`.

### 3. Webhook Gagal Dipanggil oleh Bot (`404` / `401` / `ECONNREFUSED`)
* **Penyebab:**
  1. Workflow belum di-set **Active** di n8n.
  2. URL yang ditempel di `webhook_jalankan_main` atau `webhook_post_sekarang` adalah **Test URL** (`/webhook-test/...`), padahal wajib **Production URL** (`/webhook/...`).
  3. Credential **Header Auth** antara `Webhook 1A`/`2A` dan `Webhook 1B`/`2B` tidak sama.

### 4. Bot Telegram Tidak Merespons Pesan di Grup
* **Penyebab:**
  1. Pesan tidak diawali `/bot` (sesuai pengaturan `awalan_bot` di node `Setup Chat & Izin`).
  2. `group_id` di node `Setup Chat & Izin` belum diganti dengan Chat ID grup kamu (`-100...`).
  3. *Group Privacy* di `@BotFather` masih *Enabled* (belum di-*Turn Off*).

### 5. Error `Bad Request: chat not found` pada Notifikasi Telegram
* **Penyebab:** Bot belum dimasukkan ke grup Telegram target, atau `Chat ID Notifikasi Telegram` di tab `Config` baris 4 salah ketik (lupa tanda minus `-100...`).
