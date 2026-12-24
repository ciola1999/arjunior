export type Locale = "id" | "en";

export type ScreenKey = "dashboard" | "students" | "mobile";

export type ContactPurpose = "cv_request" | "job_offer" | "tech_discussion";

export interface ProjectGalleryItem {
  key: ScreenKey | "sync";
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  isPortrait?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  featured: boolean;
  tags: string[];
  details: {
    challenge: string;
    solution: string;
    outcome: string;
    impactHighlights: string[];
    stack: string[];
    gallery?: ProjectGalleryItem[];
    demoNote: string;
  };
}

export interface ExperienceItem {
  period: string;
  role: string;
  sector: string;
  summary: string;
  highlights: string[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    profile: string;
    projects: string;
    experience: string;
    cta: string;
    menu: string;
    closeMenu: string;
    switchLang: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
  };
  hero: {
    status: string;
    name: string;
    role: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    nudgeDark: string;
    switcherLabel: string;
    screens: Record<ScreenKey, string>;
    previewCaption: string;
    fallbackBadge: string;
  };
  bento: {
    heading: string;
    subheading: string;
    profile: {
      eyebrow: string;
      title: string;
      body: string;
    };
    stats: {
      eyebrow: string;
      items: Array<{ value: string; label: string }>;
    };
    education: {
      eyebrow: string;
      degree: string;
      institution: string;
      status: string;
    };
    standards: {
      eyebrow: string;
      title: string;
      items: Array<{ title: string; description: string }>;
    };
  };
  projects: {
    heading: string;
    subheading: string;
    readCaseStudy: string;
    closeDrawer: string;
    galleryLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    outcomeLabel: string;
    stackLabel: string;
    previewBadge: string;
    items: ProjectItem[];
  };
  experience: {
    heading: string;
    subheading: string;
    timelineHeading: string;
    skillsHeading: string;
    skillTabs: {
      ops: string;
      tech: string;
    };
    timeline: ExperienceItem[];
    skills: {
      ops: Array<{ group: string; items: string[] }>;
      tech: Array<{ group: string; items: string[] }>;
    };
  };
  contact: {
    heading: string;
    privacyCopy: string;
    responseNote: string;
    securityNote: string;
    labels: {
      name: string;
      contact: string;
      purpose: string;
      message: string;
    };
    placeholders: {
      name: string;
      contact: string;
      message: string;
    };
    purposes: Record<ContactPurpose, string>;
    submit: string;
    submitting: string;
    devTurnstileNote: string;
    validation: {
      name: string;
      contact: string;
      purpose: string;
      message: string;
      turnstile: string;
    };
    states: {
      successTitle: string;
      successBody: string;
      sendAnother: string;
      rateLimitError: string;
      genericError: string;
      retry: string;
    };
  };
  footer: {
    copyright: string;
    socialHeading: string;
    comingSoon: string;
    privacyNote: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  id: {
    meta: {
      title: "Arjunior | Spesialis Operasional, Administrasi & Digital",
      description:
        "Portofolio profesional Arjunior dari Bekasi, Indonesia. Spesialis operasional, administrasi, dan promosi digital dengan nilai tambah pengembangan sistem internal lintas platform.",
    },
    skipToContent: "Langsung ke konten utama",
    nav: {
      profile: "Profil",
      projects: "Karya",
      experience: "Pengalaman",
      cta: "Hubungi & Minta CV",
      menu: "Menu",
      closeMenu: "Tutup menu",
      switchLang: "Ganti bahasa",
      switchThemeToDark: "Aktifkan mode gelap",
      switchThemeToLight: "Aktifkan mode terang",
    },
    hero: {
      status: "Bekasi, Indonesia • Tersedia untuk Peluang Karier",
      name: "Arjunior",
      role: "Spesialis Operasional, Administrasi & Digital • Pengembang Sistem Internal",
      description:
        "Menjaga ketertiban administrasi, rekonsiliasi data, dan promosi digital harian, diperkuat kemampuan membangun sistem internal lintas platform (Web, Desktop, Android).",
      primaryCta: "Hubungi & Minta CV",
      secondaryCta: "Lihat Studi Kasus",
      nudgeDark: "Ingin tampilan 3D lebih mewah? Coba Mode Gelap",
      switcherLabel: "Pilih tampilan layar pratinjau",
      screens: {
        dashboard: "Dashboard",
        students: "Data Siswa",
        mobile: "Presensi Mobile",
      },
      previewCaption:
        "Tangkapan layar asli dengan data demo & penyamaran privasi",
      fallbackBadge: "Mode Pratinjau Ringan",
    },
    bento: {
      heading: "Ringkasan Kapabilitas",
      subheading:
        "Berawal dari kebutuhan administrasi dan operasional nyata, didukung rekayasa aplikasi internal yang stabil dan mudah didokumentasikan.",
      profile: {
        eyebrow: "Profil Singkat",
        title: "Tertib operasional dengan nilai tambah rekayasa sistem",
        body: "Berpengalaman menangani administrasi operasional, rekonsiliasi data logistik dan persediaan, serta promosi digital SPMB. Ketika alur kerja manual membutuhkan alat bantu khusus, saya merancang aplikasi internal offline-first agar pencatatan tetap berjalan meski koneksi terbatas.",
      },
      stats: {
        eyebrow: "Cakupan Karya",
        items: [
          { value: "37+", label: "Modul Terpadu" },
          { value: "3 Platform", label: "Web • Desktop • Android" },
          { value: "Offline-First", label: "Arsitektur Sinkronisasi" },
        ],
      },
      education: {
        eyebrow: "Pendidikan",
        degree: "S1 Manajemen (Mahasiswa Tingkat Akhir)",
        institution: "Universitas Terbuka",
        status: "Semester 8, Tugas Akhir selesai.",
      },
      standards: {
        eyebrow: "Standar Keamanan & Kualitas",
        title: "Dibangun dengan kontrol akses jelas dan catatan kerja rapi",
        items: [
          {
            title: "Kontrol Akses Berbasis Peran (RBAC)",
            description:
              "Setiap aksi dan data sensitif dipisahkan sesuai peran pengguna di sisi backend.",
          },
          {
            title: "Kepatuhan Prinsip UU PDP",
            description:
              "Data pribadi diminimalkan di ruang publik, diproses seperlunya, dan diamankan dari eksposur langsung.",
          },
          {
            title: "Dokumentasi Terstruktur",
            description:
              "SOP operasional, skema data, dan panduan penggunaan dicatat rapi agar mudah dipelihara.",
          },
        ],
      },
    },
    projects: {
      heading: "Studi Kasus Terpilih",
      subheading:
        "Seluruh tangkapan layar aplikasi telah melalui penyamaran privasi (nama/identitas sensitif disensor), bersih metadata EXIF, dan diberi watermark tipis.",
      readCaseStudy: "Baca Studi Kasus",
      closeDrawer: "Tutup detail studi kasus",
      galleryLabel: "Pilih layar pratinjau proyek",
      challengeLabel: "Tantangan Operasional",
      solutionLabel: "Solusi",
      outcomeLabel: "Dampak Operasional",
      stackLabel: "Tech Stack Pendukung",
      previewBadge: "Data Demo Tersensor",
      items: [
        {
          id: "school-management",
          title: "Sistem Manajemen Sekolah Multi-Platform",
          category: "Proyek Utama",
          summary:
            "Platform operasional sekolah 37+ modul yang menyatukan administrasi harian, presensi, dan pelaporan dengan arsitektur offline-first lintas Web, Desktop, dan Android.",
          image: "/images/projects/school-dashboard.webp",
          imageAlt:
            "Tangkapan layar dashboard Sistem Manajemen Sekolah dengan data demo",
          width: 1440,
          height: 900,
          featured: true,
          tags: [
            "Operasional 37+ Modul",
            "Offline-First",
            "Web • Desktop • Android",
            "RBAC",
          ],
          details: {
            challenge:
              "Operasional harian sekolah membutuhkan pencatatan presensi, data siswa, keuangan, dan administrasi yang tetap berjalan di jaringan tidak stabil tanpa risiko kehilangan data atau pencatatan ganda.",
            solution:
              "Merancang alur kerja terpusat dengan arsitektur 3-tier berbasis Next.js, React, TypeScript, dan Rust/Tauri v2. Setiap mutasi ditulis ke SQLite lokal bersama antrean outbox dalam satu transaksi lalu disinkronkan ke LibSQL (Turso) ketika koneksi tersedia.",
            outcome:
              "Seluruh 37+ modul operasional dapat digunakan lintas Web, Desktop Windows, dan Android dengan pembatasan akses RBAC serta penerapan prinsip perlindungan data pribadi.",
            impactHighlights: [
              "Menyatukan pencatatan presensi, data siswa, administrasi, dan pelaporan dalam satu alur terstruktur.",
              "Pekerjaan lapangan tetap berjalan saat koneksi terputus melalui SQLite lokal dan antrean sinkronisasi.",
              "Hak akses dipisah per peran sehingga staf administrasi hanya melihat modul sesuai tugasnya.",
            ],
            stack: [
              "Next.js",
              "React",
              "TypeScript",
              "Rust / Tauri v2",
              "SQLite Lokal",
              "LibSQL (Turso)",
              "RBAC",
            ],
            gallery: [
              {
                key: "dashboard",
                label: "Dashboard",
                src: "/images/projects/school-dashboard.webp",
                alt: "Tangkapan layar Dashboard Sistem Manajemen Sekolah (data demo)",
                width: 1440,
                height: 900,
              },
              {
                key: "students",
                label: "Data Siswa",
                src: "/images/projects/school-students.webp",
                alt: "Tangkapan layar Data Siswa dengan identitas disamarkan",
                width: 1440,
                height: 900,
              },
              {
                key: "mobile",
                label: "Presensi Mobile",
                src: "/images/projects/school-mobile.webp",
                alt: "Tangkapan layar aplikasi Android Presensi Mobile (identitas disamarkan)",
                width: 540,
                height: 1120,
                isPortrait: true,
              },
              {
                key: "sync",
                label: "Sinkronisasi Offline-First",
                src: "/images/projects/school-sync.webp",
                alt: "Tangkapan layar status sinkronisasi offline-first berhasil tanpa konflik",
                width: 1440,
                height: 900,
              },
            ],
            demoNote:
              "Tangkapan layar asli dengan data demo; identitas siswa, NISN, wali, serta merek internal telah disamarkan dan EXIF dihapus.",
          },
        },
        {
          id: "mini-erp-hris",
          title: "Mini-ERP Operasional & HRIS",
          category: "Aplikasi Desktop",
          summary:
            "Aplikasi desktop 7 modul operasional untuk pencatatan aktivitas kerja, administrasi SDM, dan notifikasi internal melalui Telegram.",
          image: "/images/projects/mini-erp.webp",
          imageAlt:
            "Tangkapan layar antarmuka Penggajian dan Operasional HRIS (identitas disamarkan)",
          width: 1440,
          height: 900,
          featured: false,
          tags: ["Administrasi SDM", "7 Modul", "Notifikasi Telegram"],
          details: {
            challenge:
              "Koordinasi laporan operasional harian dan pembaruan data kepegawaian masih terpecah di banyak berkas terpisah sehingga rekap memakan waktu.",
            solution:
              "Menyatukan 7 modul operasional dan HRIS ke dalam satu aplikasi desktop ringan yang mengirim ringkasan notifikasi internal otomatis ke grup Telegram terkait.",
            outcome:
              "Alur pencatatan, pemeriksaan, dan pemberitahuan internal berada di satu tempat dengan jejak waktu yang konsisten.",
            impactHighlights: [
              "Mengurangi pemindahan data manual antar berkas laporan harian.",
              "Notifikasi internal langsung terkirim ke tim terkait saat ada pembaruan status.",
            ],
            stack: [
              "TypeScript",
              "React",
              "Desktop Runtime",
              "SQLite",
              "Telegram Bot API",
            ],
            demoNote:
              "Tangkapan layar asli modul penggajian/operasional dengan taskbar dipotong, identitas internal disamarkan, dan EXIF dihapus.",
          },
        },
        {
          id: "spmb-digital",
          title: "Desain & Promosi Digital SPMB",
          category: "Promosi Digital",
          summary:
            "Penyusunan materi visual kampanye, halaman informasi penerimaan murid baru, dan pengelolaan publikasi digital institusi pendidikan.",
          image: "/images/projects/spmb-promo.webp",
          imageAlt:
            "Tangkapan layar desain halaman informasi publik dan promosi SPMB (identitas disamarkan)",
          width: 1440,
          height: 900,
          featured: false,
          tags: ["Publikasi Digital", "Materi Kampanye", "Landing Page"],
          details: {
            challenge:
              "Calon wali murid memerlukan informasi jadwal, syarat berkas, dan alur pendaftaran yang jelas di layar ponsel tanpa bingung mencari pengumuman.",
            solution:
              "Merancang materi visual kampanye yang seragam sekaligus halaman informasi penerimaan yang rapi, mudah dibaca di ponsel, dan terstruktur per gelombang.",
            outcome:
              "Informasi penerimaan tersaji lebih terarah dan konsisten di kanal publikasi digital institusi.",
            impactHighlights: [
              "Pesan jadwal, syarat berkas, dan alur pendaftaran tampil seragam di seluruh kanal.",
              "Halaman informasi mudah dibaca oleh calon wali murid langsung dari ponsel.",
            ],
            stack: [
              "Desain Visual Kampanye",
              "Copywriting Informasi",
              "Next.js",
              "Tailwind CSS",
            ],
            demoNote:
              "Tangkapan layar asli halaman publik SPMB dengan merek internal dan thumbnail foto kecil disamarkan serta EXIF dihapus.",
          },
        },
      ],
    },
    experience: {
      heading: "Pengalaman & Peta Keahlian",
      subheading:
        "Ringkasan latar kerja berdasarkan sektor (tanpa mencantumkan nama instansi atau perusahaan demi privasi).",
      timelineHeading: "Linimasa Pengalaman",
      skillsHeading: "Peta Keahlian",
      skillTabs: {
        ops: "Manajemen, Data & Digital",
        tech: "Teknologi & Sistem",
      },
      timeline: [
        {
          period: "2022 - Sekarang",
          role: "Administrasi Operasional, Promosi Digital & Pengembangan Sistem Internal",
          sector: "Sektor Pendidikan",
          summary:
            "Menangani operasional harian sekaligus membangun sistem aplikasi internal untuk mendukung pencatatan, pelaporan, dan publikasi digital.",
          highlights: [
            "Mengelola kebutuhan administrasi operasional serta dokumentasi prosedur kerja (SOP).",
            "Menyiapkan materi kampanye visual dan halaman informasi untuk kegiatan penerimaan.",
            "Merancang dan memelihara aplikasi manajemen internal lintas platform (Web, Desktop, Android).",
          ],
        },
        {
          period: "Sebelumnya",
          role: "Administrasi Gudang, Rekonsiliasi Data & Monitoring Logistik",
          sector: "Sektor Manufaktur & Logistik",
          summary:
            "Berfokus pada ketepatan pencatatan keluar-masuk barang, pencocokan data stok, dan pemantauan pengiriman.",
          highlights: [
            "Melakukan rekonsiliasi data persediaan harian antara dokumen fisik dan lembar rekap.",
            "Menyusun laporan monitoring logistik yang rapi untuk kebutuhan koordinasi tim.",
            "Membiasakan alur kerja yang teliti, terdokumentasi, dan berbasis data.",
          ],
        },
      ],
      skills: {
        ops: [
          {
            group: "Operasional & Pelaporan",
            items: [
              "Administrasi Operasional",
              "Microsoft Excel & Pelaporan",
              "Rekonsiliasi Data",
              "Monitoring Logistik",
            ],
          },
          {
            group: "Digital & Dokumentasi",
            items: [
              "Promosi Digital / SPMB",
              "Dokumentasi Sistem",
              "Penyusunan SOP",
              "Koordinasi Tim Lintas Fungsi",
            ],
          },
        ],
        tech: [
          {
            group: "Frontend & Web",
            items: [
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Three.js / R3F",
            ],
          },
          {
            group: "Desktop, Mobile & Database",
            items: ["Rust / Tauri", "SQLite", "LibSQL (Turso)", "Zod"],
          },
          {
            group: "Alur Kerja & Deploy",
            items: ["Git", "Vercel", "REST API", "Keamanan Web & RBAC"],
          },
        ],
      },
    },
    contact: {
      heading: "Kontak & Permintaan CV",
      privacyCopy:
        "Demi menjaga privasi data pribadi di ruang publik, berkas CV lengkap (PDF) dan kontak langsung akan saya kirimkan segera setelah Bapak/Ibu meninggalkan pesan singkat di bawah ini.",
      responseNote:
        "Pesan diteruskan secara privat ke kanal notifikasi server-side dan akan saya balas manual (tanpa auto-reply) agar distribusi berkas CV tetap terkontrol.",
      securityNote:
        "Dilindungi validasi server, pembatasan laju permintaan, dan verifikasi anti-bot.",
      labels: {
        name: "Nama & Instansi/Perusahaan",
        contact: "Email atau Nomor WhatsApp HRD",
        purpose: "Keperluan",
        message: "Pesan Singkat (opsional)",
      },
      placeholders: {
        name: "Contoh: Nama Anda, Nama Perusahaan",
        contact: "hr@perusahaan.com atau 0812xxxxxxxx",
        message: "Tuliskan posisi, jadwal diskusi, atau catatan singkat...",
      },
      purposes: {
        cv_request: "Permintaan CV",
        job_offer: "Tawaran Kerja",
        tech_discussion: "Diskusi Teknis",
      },
      submit: "Kirim Permintaan",
      submitting: "Mengirim...",
      devTurnstileNote:
        "Mode pengembangan lokal: kunci Cloudflare Turnstile belum diisi di .env.local.",
      validation: {
        name: "Mohon isi nama dan instansi/perusahaan (minimal 2 karakter).",
        contact:
          "Masukkan alamat email yang valid (hr@perusahaan.com) atau nomor WhatsApp (0812xxxxxxxx / +628xxxxxxxx).",
        purpose: "Pilih salah satu keperluan.",
        message: "Pesan maksimal 1.000 karakter.",
        turnstile: "Mohon selesaikan verifikasi keamanan terlebih dahulu.",
      },
      states: {
        successTitle: "Pesan berhasil dikirim",
        successBody:
          "Terima kasih telah menghubungi. CV lengkap dan kontak langsung akan segera saya kirimkan secara manual ke kontak yang Bapak/Ibu cantumkan.",
        sendAnother: "Kirim pesan lain",
        rateLimitError:
          "Batas pengiriman sementara tercapai. Silakan coba lagi dalam beberapa saat.",
        genericError:
          "Permintaan belum dapat diproses saat ini. Mohon periksa isian Anda lalu coba kembali.",
        retry: "Coba lagi",
      },
    },
    footer: {
      copyright: "© 2026 Arjunior • Bekasi, Indonesia",
      socialHeading: "Media Sosial Publik",
      comingSoon: "Segera diperbarui",
      privacyNote:
        "Tidak menampilkan nomor telepon, email pribadi, atau unduhan CV publik.",
    },
  },
  en: {
    meta: {
      title: "Arjunior | Operational, Administration & Digital Specialist",
      description:
        "Professional portfolio of Arjunior from Bekasi, Indonesia. Operational, administration, and digital promotion specialist with cross-platform internal systems development as an added advantage.",
    },
    skipToContent: "Skip to main content",
    nav: {
      profile: "Profile",
      projects: "Projects",
      experience: "Experience",
      cta: "Contact & Request CV",
      menu: "Menu",
      closeMenu: "Close menu",
      switchLang: "Switch language",
      switchThemeToDark: "Enable dark mode",
      switchThemeToLight: "Enable light mode",
    },
    hero: {
      status: "Bekasi, Indonesia • Available for Opportunities",
      name: "Arjunior",
      role: "Operational, Administration & Digital Specialist • Internal Systems Developer",
      description:
        "Keeping daily administration, data reconciliation, and digital promotion orderly, strengthened by the ability to build cross-platform internal systems (Web, Desktop, Android).",
      primaryCta: "Contact & Request CV",
      secondaryCta: "View Case Studies",
      nudgeDark: "Want a more luxurious 3D look? Try Dark Mode",
      switcherLabel: "Choose preview screen",
      screens: {
        dashboard: "Dashboard",
        students: "Student Data",
        mobile: "Mobile Attendance",
      },
      previewCaption: "Real app screenshots with demo data & privacy masking",
      fallbackBadge: "Lightweight Preview Mode",
    },
    bento: {
      heading: "Capability Summary",
      subheading:
        "Rooted in real administrative and operational needs, backed by reliable and well-documented internal software.",
      profile: {
        eyebrow: "Brief Profile",
        title: "Operational discipline strengthened by systems engineering",
        body: "Experienced in operational administration, logistics and inventory reconciliation, and SPMB digital promotion. When manual workflows need dedicated tools, I build offline-first internal apps so daily recording continues reliably even under limited connectivity.",
      },
      stats: {
        eyebrow: "Project Scope",
        items: [
          { value: "37+", label: "Integrated Modules" },
          { value: "3 Platforms", label: "Web • Desktop • Android" },
          { value: "Offline-First", label: "Sync Architecture" },
        ],
      },
      education: {
        eyebrow: "Education",
        degree: "B.Sc. in Management (Final-Year Student)",
        institution: "Universitas Terbuka",
        status: "Semester 8, final thesis completed.",
      },
      standards: {
        eyebrow: "Security & Quality Standards",
        title:
          "Built with explicit access control and structured documentation",
        items: [
          {
            title: "Role-Based Access Control (RBAC)",
            description:
              "Every sensitive action and dataset is gated by user role on the backend.",
          },
          {
            title: "UU PDP Principle Alignment",
            description:
              "Personal data is minimized in public views, processed only as needed, and shielded from scraping.",
          },
          {
            title: "Structured Documentation",
            description:
              "Operational SOPs, schemas, and user guides are documented for long-term maintainability.",
          },
        ],
      },
    },
    projects: {
      heading: "Selected Case Studies",
      subheading:
        "All application screenshots have been privacy-masked (sensitive names/identifiers blurred), stripped of EXIF metadata, and lightly watermarked.",
      readCaseStudy: "Read Case Study",
      closeDrawer: "Close case study details",
      galleryLabel: "Select project preview screen",
      challengeLabel: "Operational Challenge",
      solutionLabel: "Solution",
      outcomeLabel: "Operational Impact",
      stackLabel: "Supporting Tech Stack",
      previewBadge: "Privacy-Masked Demo",
      items: [
        {
          id: "school-management",
          title: "Multi-Platform School Management System",
          category: "Flagship Project",
          summary:
            "A 37+ module school operations suite unifying daily administration, attendance, and reporting with offline-first sync across Web, Desktop, and Android.",
          image: "/images/projects/school-dashboard.webp",
          imageAlt:
            "School Management System dashboard screenshot with demo data",
          width: 1440,
          height: 900,
          featured: true,
          tags: [
            "37+ Ops Modules",
            "Offline-First",
            "Web • Desktop • Android",
            "RBAC",
          ],
          details: {
            challenge:
              "Daily school operations require attendance, student records, finance, and administration to keep working over unreliable networks without risking lost or duplicated records.",
            solution:
              "Designed a centralized 3-tier workflow using Next.js, React, TypeScript, and Rust/Tauri v2. Every write commits atomically to local SQLite plus an outbox queue, then syncs to LibSQL (Turso) when online.",
            outcome:
              "All 37+ operational modules run across Web, Windows Desktop, and Android with RBAC access checks and privacy-aligned data handling.",
            impactHighlights: [
              "Unifies attendance, student records, administration, and reporting into one structured workflow.",
              "Field work continues uninterrupted during outages via local SQLite and queued sync.",
              "Access is separated by role so staff only see modules relevant to their duties.",
            ],
            stack: [
              "Next.js",
              "React",
              "TypeScript",
              "Rust / Tauri v2",
              "Local SQLite",
              "LibSQL (Turso)",
              "RBAC",
            ],
            gallery: [
              {
                key: "dashboard",
                label: "Dashboard",
                src: "/images/projects/school-dashboard.webp",
                alt: "School Management System Dashboard screenshot (demo data)",
                width: 1440,
                height: 900,
              },
              {
                key: "students",
                label: "Student Data",
                src: "/images/projects/school-students.webp",
                alt: "Student Data screenshot with sensitive identifiers blurred",
                width: 1440,
                height: 900,
              },
              {
                key: "mobile",
                label: "Mobile Attendance",
                src: "/images/projects/school-mobile.webp",
                alt: "Android Mobile Attendance screenshot (branding blurred)",
                width: 540,
                height: 1120,
                isPortrait: true,
              },
              {
                key: "sync",
                label: "Offline-First Sync",
                src: "/images/projects/school-sync.webp",
                alt: "Offline-first sync success screen with zero conflicts",
                width: 1440,
                height: 900,
              },
            ],
            demoNote:
              "Real application screenshot with demo data; student names, NISNs, parent name, and internal branding are masked and EXIF is stripped.",
          },
        },
        {
          id: "mini-erp-hris",
          title: "Operational Mini-ERP & HRIS",
          category: "Desktop Application",
          summary:
            "A 7-module desktop application covering daily operations, HR administration, and internal Telegram notifications.",
          image: "/images/projects/mini-erp.webp",
          imageAlt:
            "Operational Mini-ERP and HRIS payroll screenshot (branding masked)",
          width: 1440,
          height: 900,
          featured: false,
          tags: ["HR Administration", "7 Modules", "Telegram Alerts"],
          details: {
            challenge:
              "Daily operational reporting and staffing updates were scattered across separate files, slowing down internal coordination.",
            solution:
              "Consolidated 7 operational and HRIS modules into one desktop app with automated internal status notifications via Telegram.",
            outcome:
              "Recording, review, and internal notifications live in one place with consistent timestamps.",
            impactHighlights: [
              "Cuts down manual copy-pasting across separate daily report files.",
              "Internal updates reach the right team automatically via Telegram.",
            ],
            stack: [
              "TypeScript",
              "React",
              "Desktop Runtime",
              "SQLite",
              "Telegram Bot API",
            ],
            demoNote:
              "Real payroll/operations screenshot with OS taskbar cropped, internal branding masked, and EXIF stripped.",
          },
        },
        {
          id: "spmb-digital",
          title: "SPMB Digital Design & Promotion",
          category: "Digital Promotion",
          summary:
            "Campaign visual assets, admissions landing page, and structured digital publishing for an educational institution.",
          image: "/images/projects/spmb-promo.webp",
          imageAlt:
            "SPMB public admissions landing page screenshot (branding masked)",
          width: 1440,
          height: 900,
          featured: false,
          tags: ["Digital Publishing", "Campaign Visuals", "Landing Page"],
          details: {
            challenge:
              "Prospective parents needed clear schedules, required documents, and registration steps readable on mobile screens.",
            solution:
              "Created cohesive campaign visuals paired with a structured, mobile-friendly admissions information page grouped by intake wave.",
            outcome:
              "Admissions information became clearer and more consistent across the institution's public channels.",
            impactHighlights: [
              "Schedules, document checklists, and registration steps stay consistent across channels.",
              "Information page is easy for parents to read on mobile devices.",
            ],
            stack: [
              "Campaign Visual Design",
              "Structured Copy",
              "Next.js",
              "Tailwind CSS",
            ],
            demoNote:
              "Real SPMB public page screenshot with internal branding and small photo insets masked, EXIF stripped.",
          },
        },
      ],
    },
    experience: {
      heading: "Experience & Skills Map",
      subheading:
        "Background summary organized by industry sector (employer and institution names are omitted for privacy).",
      timelineHeading: "Experience Timeline",
      skillsHeading: "Skills Map",
      skillTabs: {
        ops: "Management, Data & Digital",
        tech: "Technology & Systems",
      },
      timeline: [
        {
          period: "2022 - Present",
          role: "Operational Administration, Digital Promotion & Internal Systems Development",
          sector: "Education Sector",
          summary:
            "Managing daily operational workflows while building internal software tools for records, reporting, and digital publishing.",
          highlights: [
            "Handled operational administration and structured workflow documentation (SOPs).",
            "Prepared visual campaign materials and information pages for admissions.",
            "Designed and maintained cross-platform internal management apps (Web, Desktop, Android).",
          ],
        },
        {
          period: "Previously",
          role: "Warehouse Administration, Data Reconciliation & Logistics Monitoring",
          sector: "Manufacturing & Logistics Sector",
          summary:
            "Focused on accurate stock movement records, inventory reconciliation, and delivery monitoring.",
          highlights: [
            "Reconciled daily inventory data between physical documents and tracking sheets.",
            "Prepared clear logistics monitoring reports for team coordination.",
            "Developed disciplined, documented, data-backed operational habits.",
          ],
        },
      ],
      skills: {
        ops: [
          {
            group: "Operations & Reporting",
            items: [
              "Operational Administration",
              "Microsoft Excel & Reporting",
              "Data Reconciliation",
              "Logistics Monitoring",
            ],
          },
          {
            group: "Digital & Documentation",
            items: [
              "Digital Promotion / SPMB",
              "System Documentation",
              "SOP Writing",
              "Cross-Functional Coordination",
            ],
          },
        ],
        tech: [
          {
            group: "Frontend & Web",
            items: [
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Three.js / R3F",
            ],
          },
          {
            group: "Desktop, Mobile & Database",
            items: ["Rust / Tauri", "SQLite", "LibSQL (Turso)", "Zod"],
          },
          {
            group: "Workflow & Deployment",
            items: ["Git", "Vercel", "REST API", "Web Security & RBAC"],
          },
        ],
      },
    },
    contact: {
      heading: "Contact & CV Request",
      privacyCopy:
        "To protect personal data privacy in public spaces, my complete CV (PDF) and direct contact details will be sent promptly after you leave a brief message below.",
      responseNote:
        "Submissions are relayed privately to server-side notification channels and answered manually (no auto-reply) so CV distribution stays controlled.",
      securityNote:
        "Protected by server validation, rate limiting, and anti-bot verification.",
      labels: {
        name: "Name & Organization / Company",
        contact: "Recruiter Email or WhatsApp Number",
        purpose: "Purpose",
        message: "Brief Message (optional)",
      },
      placeholders: {
        name: "Example: Your Name, Company Name",
        contact: "hr@company.com or +62812xxxxxxxx",
        message: "Share the role, schedule preference, or brief note...",
      },
      purposes: {
        cv_request: "CV Request",
        job_offer: "Job Offer",
        tech_discussion: "Technical Discussion",
      },
      submit: "Send Request",
      submitting: "Sending...",
      devTurnstileNote:
        "Local development mode: Cloudflare Turnstile key is not configured in .env.local.",
      validation: {
        name: "Please enter your name and organization (at least 2 characters).",
        contact:
          "Enter a valid email address (hr@company.com) or WhatsApp number (0812xxxxxxxx / +628xxxxxxxx).",
        purpose: "Please select a purpose.",
        message: "Message must be 1,000 characters or fewer.",
        turnstile: "Please complete the security verification first.",
      },
      states: {
        successTitle: "Request sent successfully",
        successBody:
          "Thank you for reaching out. I will send my full CV and direct contact details manually to the contact you provided shortly.",
        sendAnother: "Send another message",
        rateLimitError:
          "Temporary submission limit reached. Please try again in a little while.",
        genericError:
          "Your request could not be processed right now. Please check your entries and try again.",
        retry: "Try again",
      },
    },
    footer: {
      copyright: "© 2026 Arjunior • Bekasi, Indonesia",
      socialHeading: "Public Social Channels",
      comingSoon: "Coming soon",
      privacyNote:
        "No personal phone number, email address, or public CV download is published.",
    },
  },
};
