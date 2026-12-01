// ============================================================================
// PUSAT DATA PROFIL, PENGALAMAN, SKILLS, PROYEK, FOTO, & FILE CV
// Cukup edit file ini jika ingin memperbarui isi CV tanpa menyentuh file lain.
// ============================================================================

window.CV_DATA = {
  PROFILE_DATA: {
    shortName: "Khasrul",
    heroName: "Khasrul, A.Md.Kom",
    role: "IT Support & Full-Stack Developer",
    location: "Sambas, Kalimantan Barat, Indonesia",
    email: "me@acul.my.id",
    github: "https://github.com/khsrul",
    githubHandle: "@khsrul",
    whatsappDisplay: "08989970449",
    whatsappNumber: "628989970449",
    availability: "Terbuka untuk Proyek IT, Pengembangan Aplikasi Web & Kolaborasi Digital",

    // Taruh foto profil di folder assets/, lalu isi path-nya di bawah (contoh: "./assets/foto-profil.jpg")
    photoUrl: "",

    // Taruh file CV (PDF atau gambar .jpg/.png) di folder assets/, lalu isi path-nya di bawah
    // Contoh: "./assets/CV-Khasrul.pdf" atau "./assets/CV-Khasrul.png"
    // Jika masih kosong (""), tombol di sidebar otomatis menjalankan fungsi cetak browser (window.print)
    cvFileUrl: "",

    summary:
      "Saya merupakan profesional di bidang Teknologi Informasi dengan latar belakang pendidikan D3 Manajemen Informatika dan pengalaman bekerja di lingkungan rumah sakit sebagai Pengolah Data Informasi. Memiliki pengalaman dalam pengelolaan Sistem Informasi Manajemen Rumah Sakit (SIMRS), administrasi database, pengolahan data, pemeliharaan infrastruktur IT, serta pengembangan aplikasi berbasis web menggunakan Java, PHP, CodeIgniter, dan SQL. Selain bidang teknologi informasi, saya juga memiliki ketertarikan dan keterampilan dalam desain grafis, khususnya ilustrasi digital dengan teknik WPAP (Wedha's Pop Art Portrait). Memiliki kombinasi kemampuan teknis dan kreatif, dengan minat pada pengembangan software, desain visual, serta solusi digital yang inovatif dan fungsional."
  },

  NAV_TABS: [
    { id: "overview", label: "Overview", path: "/" },
    { id: "experience", label: "Experience", path: "/experience" },
    { id: "skills", label: "Skills", path: "/skills" },
    { id: "projects", label: "Projects", path: "/projects" },
    { id: "contact", label: "Contact", path: "/contact" }
  ],

  EXPERIENCE_DATA: [
    {
      period: "2023 — Sekarang",
      title: "Pengolah Data dan Informasi",
      organization: "RSUD Sambas",
      location: "Sambas, Kalimantan Barat, Indonesia",
      type: "Full-Time",
      highlights: [
      "Mengembangkan, menyesuaikan, dan memelihara modul kustom SIMRS Khanza untuk mendukung kebutuhan operasional rumah sakit.",
      "Melakukan pengembangan dan penyesuaian fitur pada aplikasi web Sistem Informasi Kesehatan Terintegrasi Mutu (SI-SANTIMU) untuk mendukung pengelolaan dan pemantauan mutu pelayanan rumah sakit.",
      "Melaksanakan dukungan teknis dan pemeliharaan infrastruktur IT, meliputi troubleshooting komputer, printer, jaringan, instalasi perangkat lunak, serta penanganan permasalahan perangkat keras dan sistem.",
      "Mendukung kebutuhan desain media informasi dan dokumentasi kegiatan rumah sakit melalui pembuatan poster serta penyuntingan video."
      ]
    },
    {
      period: "2023 — Sekarang",
      title: "Founder & Digital Illustrator",
      organization: "Setingkat",
      location: "Sambas, Kalimantan Barat, Indonesia",
      type: "Independent Creative Brand",
      url: "https://setingkat.web.id",
      highlights: [
        "Membangun dan mengembangkan brand Setingkat sebagai wadah kreatif untuk memasarkan karya ilustrasi digital dan layanan desain visual.",
        "Menghasilkan ilustrasi digital bergaya WPAP (Wedha's Pop Art Portrait), desain poster acara, serta materi visual untuk kebutuhan personal, komunitas, dan promosi."
      ]
    }
  ],

  // Ubah angka `level` (0 - 100), teks persentase dan panjang grafik bar otomatis menyesuaikan
  SKILLS_DATA: [
    {
      name: "Java & Java Swing",
      category: "Software Development",
      level: 85,
      detail: "Pengembangan dan kustomisasi modul SIMRS Khanza, pemeliharaan aplikasi desktop, serta integrasi JasperReports."
    },
    {
      name: "PHP & CodeIgniter 3",
      category: "Software Development",
      level: 80,
      detail: "Pengembangan dan penyesuaian fitur aplikasi web, termasuk Sistem Informasi Kesehatan Terintegrasi Mutu (SI-SANTIMU) dengan arsitektur HMVC."
    },
    {
      name: "React JS & Recoil",
      category: "Frontend Development",
      level: 70,
      detail: "Pengalaman mengembangkan aplikasi web Cafetaria menggunakan React JS, Recoil, Axios, React Router DOM, dan React Bootstrap."
    },
    {
      name: "HTML, CSS & JavaScript",
      category: "Frontend Development",
      level: 70,
      detail: "Pengembangan dan penyesuaian antarmuka aplikasi web serta implementasi interaksi menggunakan JavaScript."
    },
    {
      name: "MySQL & MariaDB",
      category: "Database Management",
      level: 85,
      detail: "Pengelolaan database, penyusunan query SQL, JOIN, agregasi data, dan optimasi query untuk kebutuhan laporan dan operasional SIMRS."
    },
    {
      name: "IT Support & Troubleshooting",
      category: "IT Infrastructure",
      level: 90,
      detail: "Penanganan permasalahan komputer, printer, instalasi sistem operasi, perangkat lunak, dan dukungan teknis pengguna."
    },
    {
      name: "PC Building & Hardware Maintenance",
      category: "IT Infrastructure",
      level: 90,
      detail: "Perakitan PC, konfigurasi perangkat keras, troubleshooting komponen, cleaning, dan repasting."
    },
    {
      name: "Networking & LAN Configuration",
      category: "IT Infrastructure",
      level: 70,
      detail: "Konfigurasi jaringan lokal, konektivitas antarperangkat, file sharing, dan printer sharing."
    },
    {
      name: "WPAP & Digital Illustration",
      category: "Graphic Design",
      level: 90,
      detail: "Pembuatan ilustrasi potret bergaya WPAP, pengolahan bentuk geometris, permainan warna, dan karya ilustrasi digital."
    },
    {
      name: "Graphic Design & Poster Design",
      category: "Graphic Design",
      level: 75,
      detail: "Pembuatan desain poster acara, materi promosi, dan kebutuhan visual untuk media digital."
    },
    {
      name: "Video Editing",
      category: "Creative Media",
      level: 60,
      detail: "Penyuntingan video pendek untuk dokumentasi dan kebutuhan konten promosi."
    }
  ],

  // Simpan foto screenshot proyek di folder assets/projects/, lalu daftarkan path-nya di `screenshots`
  // Contoh:
  // screenshots: [
  //   { src: "./assets/projects/simrs-1.png", caption: "Tampilan modul SIMRS Khanza" },
  //   "./assets/projects/simrs-2.png"
  // ]
  // Isi `url` jika ingin menampilkan tombol "Kunjungi Situs" (kosongkan "" jika tidak ada tautan publik)
  PROJECTS_DATA: [
    {
      id: "simrs-khanza-custom",
      title: "Custom Development — SIMRS Khanza",
      category: "Desktop Application",
      year: "2023 — Sekarang",
      url: "",
      repoUrl: "",
      screenshots: [
        {
          src: "./assets/projects/simrs_khanza1.png",
          caption: "Halaman Utama SIMRS Khanza"
        },
        {
          src: "./assets/projects/simrs_khanza2.png",
          caption: "Menu Rawat Jalan"
        },
        {
          src: "./assets/projects/simrs_khanza3.png",
          caption: "Menu Rawat Inap"
        }
      ],
      summary: "Pengembangan dan penyesuaian modul SIMRS Khanza berbasis Java Swing untuk memenuhi kebutuhan operasional RSUD Sambas.",
      tech: [
        "Java",
        "Java Swing",
        "JDK 15",
        "MariaDB",
        "MySQL",
        "JasperReports"
      ],
      impact: "Mendukung penyesuaian alur kerja dan kebutuhan informasi pada layanan rawat jalan, rawat inap, serta unit penunjang medis."
    },
    {
      id: "simutu",
      title: "Sistem Informasi Kesehatan Terintegrasi Mutu (SI-SANTIMU) RSUD Sambas",
      category: "Web Development",
      year: "2026 — Sekarang",
      url: "",
      repoUrl: "",
      screenshots: [
        {
          src: "./assets/projects/simutu1.png",
          caption: "Halaman Utama SI-SANTIMU"
        },
        {
          src: "./assets/projects/simutu2.png",
          caption: "Menu Dashboard"
        },
        {
          src: "./assets/projects/simutu3.png",
          caption: "Menu Rekap Data"
        }
      ],
      summary: "Pengembangan dan penyesuaian fitur aplikasi web Sistem Informasi Manajemen Mutu  RSUD Sambas menggunakan PHP dan CodeIgniter 3 dengan arsitektur HMVC.",
      tech: [
        "PHP",
        "CodeIgniter 3",
        "HMVC",
        "MySQL",
        "HTML",
        "CSS",
        "JavaScript"
      ],
      impact: "Mendukung digitalisasi pengelolaan data dan kebutuhan administrasi manajemen mutu rumah sakit."
    },
    {
      id: "cafetaria",
      title: "Cafetaria — Web Application",
      category: "Personal Project",
      year: "Proyek Personal",
      url: "https://cafetaria.acul.my.id",
      repoUrl: "https://github.com/khsrul/Cafetaria",
      screenshots: [],
      summary: "Proyek aplikasi web pengelolaan kafe menggunakan React JS sebagai frontend dan CodeIgniter 4 sebagai backend.",
      tech: [
        "React JS",
        "Recoil",
        "CodeIgniter 4",
        "Axios",
        "React Bootstrap"
      ],
      impact: "Menjadi implementasi pengalaman pengembangan aplikasi web dengan teknologi frontend React dan backend PHP."
    }
  ]
};
