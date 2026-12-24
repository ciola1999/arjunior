# IMPLEMENTATION BLUEPRINT: Portfolio Website `arjunior.my.id`

> **Target Platform:** Next.js (App Router) + TypeScript + React Three Fiber (R3F) + Vercel  
> **Tujuan Utama:** Website portofolio profesional untuk melamar kerja dan menarik perhatian HRD maupun Tech Lead dengan prinsip **Privacy-by-Design**, **Product-First (tanpa foto wajah)**, **Tasteful 3D**, dan **Hardened Web Security**.

---

## 1. Peran & Aturan Wajib untuk Agent (Antigravity)

Kamu adalah **Senior Fullstack Engineer (Next.js, TypeScript, Three.js/R3F)** sekaligus **UI/UX & Cybersecurity Specialist**.  
Bangun website portofolio `arjunior.my.id` berdasarkan spesifikasi di dokumen ini dengan mematuhi aturan berikut:

1. **Privacy-by-Design (Non-Negotiable):**
   - **DILARANG** menyediakan tombol/file unduh CV PDF publik (`public/cv.pdf`, dll.).
   - **DILARANG** menampilkan nomor HP/WhatsApp pribadi (termasuk link `wa.me`), alamat email pribadi, alamat rumah lengkap, foto wajah, NIK, NIB, atau nama lengkap legal di kode frontend/HTML.
   - Seluruh data pribadi publik dibatasi pada: nama panggilan **Arjunior**, domisili **Bekasi, Indonesia**, serta riwayat pengalaman dan pendidikan secara generik (tanpa menyebut nama instansi/perusahaan spesifik).
   - Tautan media sosial eksternal yang ditampilkan **HANYA Instagram dan TikTok** (tanpa LinkedIn, GitHub, atau website komersial lain), dan wajib memakai atribut `target="_blank" rel="noopener noreferrer nofollow"`.
2. **Performa Ramah Laptop Kantor HRD:**
   - Seluruh komponen 3D R3F wajib dimuat dengan `next/dynamic(..., { ssr: false })`.
   - Wajib memiliki `<PerformanceMonitor>` dari `@react-three/drei`, jeda render saat *Hero Section* tidak terlihat (*IntersectionObserver*), dan fallback gambar/CSS ringan untuk perangkat *low-tier* atau `prefers-reduced-motion: reduce`.
3. **Bilingual Penuh (ID / EN):**
   - Bahasa default: **Bahasa Indonesia (`id`)**, dengan sakelar instan ke **Bahasa Inggris (`en`)** di Navbar.
   - Seluruh label UI, studi kasus, pesan form, dan *microcopy* tersimpan terstruktur di kamus i18n (`src/data/i18n.ts`).

---

## 2. Tech Stack & Dependencies

| Kategori | Paket / Layanan | Keterangan |
| :--- | :--- | :--- |
| **Core Framework** | `next` (App Router), `react`, `typescript` | Fondasi halaman statis/SSR dan API Route Handler. |
| **3D Engine** | `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei` | Render 3D Device Mockup prosedural tanpa `.glb` berat. |
| **Styling & UI** | `tailwindcss`, `shadcn/ui`, `lucide-react`, `next-themes`, `clsx`, `tailwind-merge` | Desain *Refined Bento*, Dark/Light Mode, ikon bersih. |
| **Animasi & Scroll** | `motion` (Framer Motion), `lenis` | Animasi transisi halus dan *smooth scroll* (nonaktif di mode *reduced motion*). |
| **Keamanan & Anti-Spam** | `zod`, `@marsidev/react-turnstile`, `@upstash/ratelimit`, `@upstash/redis` | Validasi input ketat, Cloudflare Turnstile, dan *distributed rate limiting*. |
| **Multi-Channel Relay** | `resend`, Telegram Bot API, **Fonnte API** | Notifikasi *server-side* ke Email, Telegram, dan WhatsApp (0% eksposur kontak). |
| **Hosting & Firewall** | **Vercel** + **Vercel Firewall** + `@vercel/analytics` | Deploy HTTPS `arjunior.my.id`, proteksi trafik, dan analitik *cookie-less*. |

---

## 3. Desain UI/UX & Tema Warna (Opsi A — Monochrome Slate + Electric Teal/Cyan)

### 3.1 Palet Warna
- **Light Mode (Default — Ramah HRD Jam Kerja):**
  - Background: `#F8FAFC`
  - Surface / Card: `#FFFFFF`
  - Border: `#E2E8F0` (`1px solid`, tanpa *drop shadow* berat)
  - Teks Utama: `#0F172A` | Teks Sekunder: `#475569`
  - Aksen Utama: `#0284C7` (Sky) & `#0D9488` (Teal)
- **Dark Mode (Luxury Showcase — Efek 3D Maksimal):**
  - Background: `#09090B`
  - Surface / Card: `#111114`
  - Border: `#27272A`
  - Teks Utama: `#F4F4F5` | Teks Sekunder: `#A1A1AA`
  - Aksen Utama: `#22D3EE` (Cyan Glow) & `#2DD4BF` (Teal Glow)

### 3.2 Tipografi (`next/font/google`)
- **Heading & Body:** `Plus Jakarta Sans` (bersih, modern, optimal untuk Bahasa Indonesia & Inggris).
- **Label Teknis, Badge & Statistik:** `JetBrains Mono`.

### 3.3 Nudge Interaktif "Ubah ke Dark Mode"
- Saat pengguna berada di **Light Mode**, tampilkan *floating pill* halus di dekat tombol tema atau di bawah kanvas 3D Hero:
  - **ID:** *"Ingin tampilan 3D lebih mewah? Coba Mode Gelap 🌙"*
  - **EN:** *"Want a more luxurious 3D look? Try Dark Mode 🌙"*
- Klik satu kali langsung mengaktifkan Dark Mode dengan transisi warna halus (`300ms`) dan menyalakan pencahayaan *ambient cyan-teal* pada objek 3D.

---

## 4. Spesifikasi 3D Hero (`3D-2: Floating 3D App Showcase`)

Buat adegan 3D prosedural di sisi kanan *Hero Section* (atau bagian atas ringkas pada mobile) menggunakan `three` + `@react-three/fiber` + `@react-three/drei`:

1. **Objek Utama:**
   - Bingkai **Monitor/Laptop Desktop** dan bingkai **HP Android** melayang berdampingan (`<Float>`).
   - Permukaan layar menampilkan tekstur *screenshot* aplikasi **Manajemen Sekolah** (data demo *Yayasan Pendidikan Mekarsari*, kode QR disamarkan).
2. **Interaktivitas:**
   - Efek *parallax tilt* lembut mengikuti gerakan kursor.
   - **Screen Switcher (3 tombol mini di bawah kanvas):** *Dashboard*, *Data Siswa*, dan *Presensi Mobile* — mengganti tekstur layar 3D secara langsung tanpa reload.
3. **Adaptasi Tema Light vs Dark:**
   - **Light Mode:** Material bingkai *brushed silver aluminum* + `<ContactShadows>` lembut di bawah perangkat.
   - **Dark Mode:** Material bingkai *matte obsidian/titanium* + pendaran *cyan-teal rim light* di belakang layar.
4. **Pengaman Performa:**
   - Lazy load (`ssr: false`), `<PerformanceMonitor>` untuk menurunkan `dpr` otomatis saat FPS < 45, pause render saat *off-screen*, dan fallback gambar `.webp` + efek *CSS 3D Tilt* untuk perangkat rendah.

---

## 5. Struktur Halaman & Konten (Privacy-First, Bilingual ID/EN)

### 5.1 Navbar (Sticky Glass)
- **Kiri:** Monogram geometris `AR` + teks `arjunior.` (tanpa foto wajah).
- **Tengah (Desktop):** `Profil` / `Profile`, `Karya` / `Projects`, `Pengalaman` / `Experience`.
- **Kanan:** Sakelar Bahasa (`ID | EN`), Toggle Tema (`Light / Dark`), dan tombol CTA **"Hubungi & Minta CV"** / **"Contact & Request CV"**.

### 5.2 Hero Section (Split Layout)
- **Kiri:**
  - Badge status dengan titik hijau halus: `Bekasi, Indonesia • Tersedia untuk Peluang Karier` / `Available for Opportunities`.
  - Headline: **Arjunior** — *Fullstack Developer & Operational Systems Specialist*.
  - Sub-headline (2 baris): Menggabungkan pemahaman manajemen operasional & administrasi dengan rekayasa sistem terpadu lintas platform (Web, Desktop, Android).
  - CTA Utama: **Hubungi & Minta CV** (scroll ke form) | CTA Sekunder: **Lihat Studi Kasus**.
- **Kanan:** Kanvas 3D R3F (`HeroCanvas`) + nudge Dark Mode.

### 5.3 Bento Grid — Ringkasan Kapabilitas
- **Kotak 1 (Profil Singkat):** Fokus pada efisiensi administrasi, analisis data, promosi digital, dan pengembangan aplikasi internal *offline-first*.
- **Kotak 2 (Statistik Karya):** `37+ Modul Terpadu`, `3 Platform (Web • Desktop • Android)`, `Arsitektur Offline-First`.
- **Kotak 3 (Pendidikan — Generik):** Mahasiswa Tingkat Akhir S1 Manajemen — Universitas Terbuka (Semester 8, Tugas Akhir selesai).
- **Kotak 4 (Standar Keamanan & Kualitas):** RBAC, Kepatuhan Prinsip UU PDP, Dokumentasi Terstruktur.

### 5.4 Galeri Studi Kasus (Tanpa Harga / Tanpa Kesan Jualan)
Menampilkan kartu proyek dengan *screenshot* aplikasi asli (data demo, QR diburamkan, ber-watermark tipis). Klik kartu membuka **Slide-Over Drawer / Modal Detail** (*Tantangan → Solusi → Tech Stack → Hasil*):
1. **Sistem Manajemen Sekolah Multi-Platform (Proyek Utama):**
   - Next.js, React, TypeScript, Rust/Tauri v2, SQLite lokal ↔ LibSQL (Turso), 37 modul, *offline-first*, keamanan RBAC & kepatuhan prinsip UU PDP.
2. **Mini-ERP Operasional & HRIS:**
   - Aplikasi desktop 7 modul operasional dengan integrasi notifikasi Telegram internal.
3. **Desain & Promosi Digital SPMB:**
   - Materi visual kampanye, *landing page*, dan manajemen publikasi digital institusi pendidikan.

### 5.5 Linimasa Pengalaman & Peta Keahlian (Privasi Ketat)
- **Pengalaman (Generik tanpa nama perusahaan/sekolah):**
  - *2022 – Sekarang:* Administrasi Operasional, Promosi Digital & Pengembangan Sistem Internal — **Sektor Pendidikan**.
  - *Sebelumnya:* Administrasi Gudang, Rekonsiliasi Data & Monitoring Logistik — **Sektor Manufaktur & Logistik**.
- **Peta Keahlian (2 Tab):**
  - **Teknologi & Pengembangan Sistem:** Next.js, React, TypeScript, Three.js/R3F, Rust/Tauri, SQLite/LibSQL, Tailwind CSS, Git, Vercel.
  - **Manajemen, Data & Digital:** Administrasi Operasional, Microsoft Excel & Pelaporan, Promosi Digital / SPMB, Dokumentasi Sistem.

### 5.6 Section Kontak & Permintaan CV (Anti-Scraping)
- **Microcopy Ramah HRD:**
  - **ID:** *"Demi menjaga privasi data pribadi di ruang publik, berkas CV lengkap (PDF) dan kontak langsung akan saya kirimkan segera setelah Bapak/Ibu meninggalkan pesan singkat di bawah ini."*
  - **EN:** *"To protect personal data privacy in public spaces, my complete CV (PDF) and direct contact details will be sent promptly after you leave a brief message below."*
- **Field Form (Maksimal 4 Input + Turnstile):**
  1. Nama & Instansi/Perusahaan (`name`)
  2. Email atau Nomor WhatsApp HRD (`contact`)
  3. Keperluan (`purpose`: *Permintaan CV* / *Tawaran Kerja* / *Diskusi Teknis*)
  4. Pesan Singkat (`message`, opsional)
  - Widget **Cloudflare Turnstile** (mode *managed/invisible* agar tidak merepotkan HRD).
  - *Hidden Honeypot Field* (`website_url`) + *timestamp* mulai buka form (`started_at`) untuk menjebak bot.

### 5.7 Footer Minimalis
- `© 2026 Arjunior • Bekasi, Indonesia`
- Tautan eksternal **HANYA Instagram & TikTok** (dengan `target="_blank" rel="noopener noreferrer nofollow"`).

---

## 6. Arsitektur Backend Form (`POST /api/contact`) — 5 Lapis Keamanan & Multi-Channel Relay

Seluruh pemrosesan dilakukan di `src/app/api/contact/route.ts` (server-side) agar kontak pribadi dan API key **0% terekspos**:

### 6.1 5 Lapis Proteksi Anti-Spam & Anti-Abuse
1. **Origin Check:** Tolak request jika header `origin` tidak cocok dengan `https://arjunior.my.id` (atau `http://localhost:3000` saat *development*).
2. **Honeypot & Timing Check:** Jika `website_url` terisi atau durasi pengisian `< 2000ms`, langsung kembalikan `200 OK` palsu tanpa memicu notifikasi apa pun.
3. **Cloudflare Turnstile Verification:** Verifikasi `turnstileToken` ke `https://challenges.cloudflare.com/turnstile/v0/siteverify` menggunakan `TURNSTILE_SECRET_KEY`.
4. **Upstash Redis Distributed Rate Limiting:**
   - **Per-IP Limit:** Maksimal **3 permintaan / 1 jam** per IP.
   - **Global Circuit Breaker:** Maksimal **15 permintaan total / 1 jam** untuk seluruh situs agar kuota Resend dan akun WhatsApp Fonnte tidak pernah terkena *ban*/spam massal.
5. **Validasi & Sanitasi Ketat (Zod):**
   - Batasi panjang karakter (`name` max 100, `contact` max 100, `message` max 1000).
   - Strip tag HTML/skrip berbahaya dan lakukan *escaping* karakter khusus sebelum dikirim ke Email/Telegram/WhatsApp.

### 6.2 Pengiriman Paralel (`Promise.allSettled`)
- **Channel 1 — Email (Resend):** Kirim email terformat rapi ke `CONTACT_TO_EMAIL` memakai `RESEND_API_KEY`.
- **Channel 2 — Telegram Bot:** `POST` ke `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage` ke `TELEGRAM_CHAT_ID`.
- **Channel 3 — WhatsApp (Fonnte):** `POST` ke `https://api.fonnte.com/send` dengan header `Authorization: process.env.FONNTE_TOKEN` dan body `{ target: process.env.FONNTE_TARGET_NUMBER, message: formattedText }`.
- *Catatan:* Gunakan `Promise.allSettled` agar jika satu kanal sedang gangguan, dua kanal lainnya tetap terkirim sukses.

### 6.3 Environment Variables (`.env.local` & Vercel)
```env
# App Origin
NEXT_PUBLIC_SITE_URL=https://arjunior.my.id

# Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAAxxxxxxxx
TURNSTILE_SECRET_KEY=0x4AAAAAAAxxxxxxxx

# Upstash Redis (Distributed Rate Limit)
UPSTASH_REDIS_REST_URL=https://xxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=AXxxxxxxxx

# Resend (Email)
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_FROM_EMAIL=noreply@arjunior.my.id
CONTACT_TO_EMAIL=email-pribadi-kamu@gmail.com

# Telegram Bot
TELEGRAM_BOT_TOKEN=123456:ABC-DEFxxxx
TELEGRAM_CHAT_ID=123456789

# Fonnte (WhatsApp Server-Side)
FONNTE_TOKEN=xxxxxxxxx
FONNTE_TARGET_NUMBER=628xxxxxxxxxx
```

---

## 7. Web Security Hardening & OPSEC Checklist

1. **HTTP Security Headers (`next.config.ts`):**
   - `Content-Security-Policy (CSP)`: Mengunci sumber skrip/gaya/koneksi (izinkan hanya `self`, WebGL/Three.js, `challenges.cloudflare.com`, dan Vercel Analytics).
   - `X-Frame-Options: DENY` & `frame-ancestors 'none'` (anti-clickjacking).
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (HSTS).
   - `X-Content-Type-Options: nosniff`.
   - `Referrer-Policy: strict-origin-when-cross-origin`.
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
2. **Proteksi Source Code:**
   - Set `productionBrowserSourceMaps: false` di `next.config.ts`.
   - Simpan repositori GitHub dalam status **Private**.
3. **Proteksi Aset Gambar:**
   - Semua screenshot aplikasi memakai **data demo** (*Yayasan Pendidikan Mekarsari*), kode QR disensor/blur, berformat `.webp` (otomatis bersih dari metadata EXIF), dan diberi watermark tipis (`arjunior.my.id • Preview`).
4. **Infrastruktur & Domain OPSEC:**
   - Pastikan **WHOIS Privacy / ID Protection** aktif di registrar domain `arjunior.my.id`.
   - Aktifkan **Vercel Firewall** (Attack Challenge Mode / Rate Limit Rules) di dashboard Vercel.
   - Pastikan akun Instagram & TikTok yang ditautkan bersih dari alamat rumah, nomor HP pribadi, atau dokumen sensitif.

---

## 8. Struktur Folder Proyek

```text
arjunior-portfolio/
├── public/
│   ├── images/
│   │   ├── projects/          # Screenshot DATA DEMO (.webp, QR blur, watermark tipis)
│   │   │   ├── school-dashboard.webp
│   │   │   ├── school-students.webp
│   │   │   ├── school-mobile.webp
│   │   │   ├── mini-erp.webp
│   │   │   └── spmb-promo.webp
│   │   └── og-image.webp      # Preview link saat dibagikan ke WA/Email HRD
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Fonts, Metadata, OG, ThemeProvider, LanguageProvider
│   │   ├── page.tsx           # Perakitan seluruh section
│   │   ├── globals.css        # Tailwind + CSS Variables Opsi A (Light/Dark)
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts   # Origin + Honeypot + Turnstile + Upstash + Zod + Resend/Tele/Fonnte
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── HeroCanvas.tsx       # dynamic import (ssr: false) + Fallback + Observer
│   │   │   ├── Scene3D.tsx          # R3F Canvas + PerformanceMonitor + Lighting
│   │   │   └── DeviceMockup3D.tsx   # Desktop + Android 3D mesh + texture switcher
│   │   ├── sections/
│   │   │   ├── Navbar.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── BentoSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── ContactSection.tsx   # Form Minta CV + Cloudflare Turnstile
│   │   │   └── Footer.tsx           # Instagram & TikTok only
│   │   └── ui/                # shadcn/ui (Button, Badge, Dialog/Sheet, Input, Tabs)
│   ├── context/
│   │   └── LanguageContext.tsx # State ID / EN (default: 'id')
│   ├── data/
│   │   └── i18n.ts            # Kamus konten lengkap ID & EN (privasi ketat)
│   └── lib/
│       ├── validators.ts      # Skema Zod + sanitasi teks
│       └── rate-limit.ts      # Konfigurasi Upstash Redis (Per-IP & Global Circuit Breaker)
└── next.config.ts             # Security Headers + productionBrowserSourceMaps: false
```

---

## 9. Tahapan Eksekusi & Verifikasi di Antigravity

1. **Step 1 — Setup Proyek, Tema & Security Headers:** Inisialisasi Next.js (App Router, TS, Tailwind), pasang `shadcn/ui`, `next-themes`, `LanguageContext` (ID/EN), font `Plus Jakarta Sans` + `JetBrains Mono`, palet warna Opsi A, serta konfigurasi `next.config.ts` (CSP, HSTS, `productionBrowserSourceMaps: false`).
2. **Step 2 — Bangun UI Inti & Konten Privasi Ketat:** Buat `Navbar`, `HeroSection` (teks), `BentoSection`, `ProjectsSection` (dengan Modal/Drawer detail), `ExperienceSection`, `ContactSection` (dengan Turnstile), dan `Footer` (Instagram & TikTok saja).
3. **Step 3 — Implementasi 3D-2 R3F:** Bangun `DeviceMockup3D.tsx`, `Scene3D.tsx`, dan `HeroCanvas.tsx` lengkap dengan *screen switcher*, adaptasi Light/Dark mode, `PerformanceMonitor`, dan fallback perangkat rendah.
4. **Step 4 — Backend Hardened Multi-Channel Kontak:** Implementasikan `POST /api/contact` dengan Origin Check, Honeypot/Timing, verifikasi Cloudflare Turnstile, Upstash Redis Rate Limit (Per-IP + Global Circuit Breaker), sanitasi Zod, dan `Promise.allSettled` untuk **Resend + Telegram + Fonnte**.
5. **Step 5 — Audit Keamanan & Deploy Vercel:**
   - Cek *View Page Source* dan *Network tab*: pastikan 0% email, nomor WA, atau API key bocor.
   - Uji skor **Lighthouse** (Performance > 90, Accessibility & Best Practices > 95) dan uji header keamanan di `securityheaders.com`.
   - Deploy ke Vercel, aktifkan **Vercel Firewall**, isi seluruh Environment Variables, dan hubungkan domain `arjunior.my.id`.