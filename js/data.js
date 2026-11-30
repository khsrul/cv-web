// ============================================================================
// PUSAT DATA PROFIL, PENGALAMAN, SKILLS, PROYEK, FOTO, & FILE CV
// Cukup edit file ini jika ingin memperbarui isi CV tanpa menyentuh file lain.
// ============================================================================

window.CV_DATA = {
  PROFILE_DATA: {
    shortName: "Khasrul",
    heroName: "Khasrul, A.Md.Kom",
    role: "Hospital IT & Full-Stack System Integrator",
    location: "Sambas, Kalimantan Barat",
    email: "me@acul.my.id",
    github: "https://github.com/khsrul",
    githubHandle: "@khsrul",
    whatsappDisplay: "08989970449",
    whatsappNumber: "628989970449",
    availability: "Terbuka untuk Kolaborasi Sistem & Desain",

    // Taruh foto profil di folder assets/, lalu isi path-nya di bawah (contoh: "./assets/foto-profil.jpg")
    photoUrl: "",

    // Taruh file CV (PDF atau gambar .jpg/.png) di folder assets/, lalu isi path-nya di bawah
    // Contoh: "./assets/CV-Khasrul.pdf" atau "./assets/CV-Khasrul.png"
    // Jika masih kosong (""), tombol di sidebar otomatis menjalankan fungsi cetak browser (window.print)
    cvFileUrl: "",

    summary:
      "Praktisi Teknologi Informasi Rumah Sakit dan Pengembang Sistem yang berfokus pada kustomisasi SIMRS Khanza (Java Swing & MySQL/MariaDB), integrasi API SATUSEHAT FHIR R4, serta jembatan PACS/DICOM Orthanc. Selain rekayasa perangkat lunak kesehatan, aktif mengelola studio kreatif Setingkat untuk layanan instalasi infrastruktur IT dan desain grafis vektor (WPAP & Poster)."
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
      title: "IT System Administrator & SIMRS Developer",
      organization: "RSUD Sambas",
      location: "Sambas, Kalimantan Barat",
      type: "Full-Time",
      highlights: [
        "Mengembangkan dan memelihara modul kustom SIMRS Khanza berbasis Java Swing (JDK 15) dan optimasi query MariaDB/MySQL untuk layanan rawat jalan, rawat inap, dan penunjang medis.",
        "Merancang dan mengimplementasikan bridging API SATUSEHAT Kemenkes (FHIR R4) mencakup pengiriman data Encounter, Condition, Observation, serta e-Resep (MedicationRequest).",
        "Mengintegrasikan server PACS Orthanc DICOM dengan alur kerja radiologi rumah sakit serta menyusun kurikulum & evaluasi In-House Training (IHT) SIMRS Khanza bagi 100+ tenaga kesehatan."
      ]
    },
    {
      period: "2022 — Sekarang",
      title: "Founder, IT Technician & Digital Illustrator",
      organization: "Setingkat Studio",
      location: "Sambas, Kalimantan Barat",
      type: "Independent Venture",
      highlights: [
        "Menangani perakitan PC kustom, instalasi sistem operasi & perangkat lunak produktivitas, serta pemeliharaan termal (cleaning & repasting) perangkat keras.",
        "Memproduksi ilustrasi digital bergaya WPAP (Wedha's Pop Art Portrait), desain poster acara, identitas visual, serta konten rekap video pendek untuk kebutuhan promosi."
      ]
    }
  ],

  // Ubah angka `level` (0 - 100), teks persentase dan panjang grafik bar otomatis menyesuaikan
  SKILLS_DATA: [
    {
      name: "Java (JDK 15) & Swing UI",
      category: "Hospital & Backend",
      level: 92,
      detail: "Kustomisasi modul SIMRS Khanza, integrasi JasperReports, dan pemrosesan transaksi klinis."
    },
    {
      name: "MySQL / MariaDB Optimization",
      category: "Hospital & Backend",
      level: 90,
      detail: "Perancangan skema relasional, indexing, serta optimasi query laporan billing & SOAPIE."
    },
    {
      name: "SATUSEHAT FHIR R4 & REST API",
      category: "Hospital & Backend",
      level: 88,
      detail: "Bridging rekam medis elektronik, autentikasi OAuth2, dan validasi payload standar Kemenkes."
    },
    {
      name: "Orthanc PACS & DICOM Bridging",
      category: "Hospital & Backend",
      level: 84,
      detail: "Integrasi citra medis radiologi ke sistem informasi rumah sakit secara real-time."
    },
    {
      name: "React JS & Recoil State Management",
      category: "Frontend & Web",
      level: 86,
      detail: "Pengembangan aplikasi web reaktif, komponen modular, dan manajemen state atomik."
    },
    {
      name: "Tailwind CSS & Responsive Bento UI",
      category: "Frontend & Web",
      level: 91,
      detail: "Antarmuka modern minimalis yang ringan, aksesibel, dan responsif di berbagai layar."
    },
    {
      name: "Google Apps Script & Automation",
      category: "Frontend & Web",
      level: 85,
      detail: "Otomatisasi evaluasi Pre-Test/Post-Test IHT, rekap nilai otomatis, dan integrasi Google Workspace."
    },
    {
      name: "WPAP Vector Art & Adobe Illustrator",
      category: "Design & Tools",
      level: 94,
      detail: "Pembuatan potret faset geometris penuh warna, poster promosi, dan aset vektor berlapis."
    },
    {
      name: "PC Hardware Diagnostics & Servicing",
      category: "Design & Tools",
      level: 93,
      detail: "Perakitan workstation, konfigurasi BIOS, troubleshooting perangkat keras, dan optimalisasi performa."
    }
  ],

  // Isi `url` pada masing-masing proyek jika ingin menampilkan tombol "Kunjungi Situs" (kosongkan "" jika tidak ada tautan publik)
  PROJECTS_DATA: [
    {
      id: "simrs-satusehat",
      title: "SIMRS Khanza — SATUSEHAT FHIR R4 Bridge",
      category: "Hospital IT",
      year: "2025 — 2026",
      url: "",
      summary: "Modul integrasi pengiriman data kunjungan, diagnosis ICD-10, tanda vital, dan e-Resep ke platform SATUSEHAT secara terstruktur.",
      tech: ["Java JDK 15", "Swing", "MariaDB", "REST JSON", "FHIR R4"],
      impact: "Mempercepat sinkronisasi data rekam medis elektronik poliklinik dan farmasi dengan log monitoring status pengiriman."
    },
    {
      id: "orthanc-pacs",
      title: "Integrasi PACS Orthanc & JasperReports Radiologi",
      category: "Hospital IT",
      year: "2025",
      url: "",
      summary: "Penghubung otomatis hasil pencitraan DICOM dari modalitas radiologi ke lembar hasil pemeriksaan pasien di SIMRS.",
      tech: ["Orthanc DICOM", "Java", "JasperReports", "MySQL"],
      impact: "Memangkas waktu distribusi hasil bacaan radiologi ke unit rawat jalan dan IGD tanpa proses manual berulang."
    },
    {
      id: "iht-assessment",
      title: "Sistem Evaluasi Terpadu IHT SIMRS Khanza",
      category: "Web & Automation",
      year: "2026",
      url: "",
      summary: "Alur otomatis Pre-Test dan Post-Test berbasis Google Forms & Apps Script untuk 100+ peserta pelatihan internal rumah sakit.",
      tech: ["Google Apps Script", "JavaScript", "Google Sheets"],
      impact: "Rekapitulasi nilai kelulusan peserta tersusun otomatis secara real-time untuk pelaporan diklat."
    },
    {
      id: "setingkat-web",
      title: "Setingkat Creative & IT Portfolio Platform",
      category: "Web & Design",
      year: "2026",
      url: "https://setingkat.github.io",
      summary: "Aplikasi web portofolio interaktif untuk menampilkan karya WPAP, poster acara, dan pemesanan layanan teknis langsung via WhatsApp.",
      tech: ["React JS", "Tailwind CSS", "Responsive UI"],
      impact: "Memudahkan calon klien meninjau katalog karya seni vektor dan memesan jasa secara langsung."
    }
  ]
};
