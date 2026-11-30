window.CVData = {
  profile: {
    name: "Khasrul, A.Md.Kom",
    alias: "Acul",
    role: "IT Healthcare Systems & Full-Stack Developer",
    tagline: "Mengembangkan ekosistem SIMRS Khanza, integrasi SATUSEHAT FHIR R4, serta solusi aplikasi web, desktop, dan infrastruktur IT yang andal.",
    location: "Sambas, Kalimantan Barat, Indonesia",
    availability: "Terbuka untuk Kolaborasi & Proyek IT",
    email: "halo@acul.my.id",
    website: "https://acul.my.id",
    github: "https://github.com/khsrul",
    githubHandle: "@khsrul",
    brandName: "Setingkat IT & Creative",
    summary: "Lulusan Ahli Madya Komputer (A.Md.Kom) dengan fokus utama pada pengembangan dan kustomisasi Sistem Informasi Manajemen Rumah Sakit (SIMRS Khanza) di RSUD Sambas. Berpengalaman membangun modul Java Swing, optimasi kueri MySQL/MariaDB skala besar, perancangan laporan klinis & billing berbasis JasperReports, serta integrasi API nasional Kemenkes SATUSEHAT (FHIR R4). Di luar lingkungan rumah sakit, aktif membangun aplikasi web modern dan mengelola layanan Setingkat untuk perakitan/troubleshooting PC serta desain grafis."
  },
  highlights: [
    { label: "Fokus Utama", value: "SIMRS Khanza & SATUSEHAT" },
    { label: "Gelar Akademik", value: "A.Md.Kom" },
    { label: "Domisili", value: "Sambas, Kalbar" },
    { label: "Unit Usaha", value: "Setingkat IT & Design" }
  ],
  navigation: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "experience", label: "Experience", icon: "briefcase" },
    { id: "skills", label: "Skills", icon: "code" },
    { id: "projects", label: "Projects", icon: "folder" },
    { id: "contact", label: "Contact", icon: "mail" }
  ],
  experiences: [
    {
      id: "rsud-sambas",
      period: "2023 — Sekarang",
      role: "IT Programmer & SIMRS Khanza Specialist",
      organization: "RSUD Sambas",
      location: "Sambas, Kalimantan Barat",
      type: "Full-Time",
      description: "Bertanggung jawab atas pemeliharaan, kustomisasi fitur klinis/administratif, dan interoperabilitas data kesehatan pada SIMRS Khanza.",
      achievements: [
        "Mengembangkan dan memodifikasi modul aplikasi desktop Java Swing pada SIMRS Khanza sesuai alur pelayanan poli, rawat inap, IGD, dan penunjang medis.",
        "Merancang dan mengintegrasikan bridging REST API SATUSEHAT Kemenkes (standar HL7 FHIR R4) untuk pengiriman data Encounter, Condition, Observation, dan Medication.",
        "Melakukan optimasi kueri database MySQL/MariaDB serta perancangan cetakan rekam medis dan billing rumah sakit menggunakan JasperReports.",
        "Menyusun dokumentasi teknis, materi pelatihan, serta menjadi fasilitator In-House Training (IHT) SIMRS Khanza bagi tenaga kesehatan dan staf administrasi."
      ],
      tags: ["Java Swing", "SIMRS Khanza", "MySQL/MariaDB", "SATUSEHAT FHIR R4", "JasperReports"]
    },
    {
      id: "setingkat",
      period: "2021 — Sekarang",
      role: "Founder, PC Technician & Graphic Designer",
      organization: "Setingkat (Independent IT & Design)",
      location: "Sambas, Kalimantan Barat",
      type: "Independent",
      description: "Menyediakan layanan teknis perangkat keras komputer serta produksi aset visual digital untuk klien personal maupun instansi.",
      achievements: [
        "Menangani perakitan PC kustom, instalasi sistem operasi Windows & aplikasi produktivitas, optimasi performa, pembersihan hardware, serta repasting termal CPU/GPU.",
        "Memproduksi karya ilustrasi WPAP (Wedha's Pop Art Portrait), poster promosi kegiatan, infografis kesehatan, dan video rekap acara menggunakan Adobe Illustrator, Photoshop, CorelDRAW, dan CapCut."
      ],
      tags: ["PC Hardware", "Troubleshooting", "Adobe Illustrator", "CorelDRAW", "WPAP Art"]
    }
  ],
  education: [
    {
      degree: "Diploma III (A.Md.Kom) — Teknik Informatika / Manajemen Informatika",
      institution: "Politeknik Negeri Sambas",
      period: "Lulus",
      note: "Fokus pada rekayasa perangkat lunak, basis data relasional, dan jaringan komputer."
    }
  ],
  skillCategories: [
    {
      title: "Healthcare IT & Backend",
      icon: "database",
      skills: [
        { name: "SIMRS Khanza Customization", level: "Expert" },
        { name: "Java Swing (JDK 15 / NetBeans)", level: "Advanced" },
        { name: "SATUSEHAT HL7 FHIR R4 API", level: "Advanced" },
        { name: "MySQL / MariaDB Optimization", level: "Advanced" },
        { name: "JasperReports & iReport", level: "Advanced" },
        { name: "PHP (CodeIgniter) & REST API", level: "Intermediate" }
      ]
    },
    {
      title: "Frontend & Modern Web",
      icon: "layout",
      skills: [
        { name: "React JS & State Management (Recoil)", level: "Intermediate" },
        { name: "Tailwind CSS & Responsive UI", level: "Advanced" },
        { name: "JavaScript (ES6+) & HTML5/CSS3", level: "Advanced" },
        { name: "Git, GitHub & GitHub Pages", level: "Advanced" }
      ]
    },
    {
      title: "Infrastructure, Hardware & Design",
      icon: "cpu",
      skills: [
        { name: "PC Assembly, Diagnostics & Tuning", level: "Expert" },
        { name: "Windows Server / Linux Basic Admin", level: "Intermediate" },
        { name: "Adobe Illustrator & CorelDRAW (WPAP)", level: "Advanced" },
        { name: "Adobe Photoshop & CapCut Video", level: "Advanced" }
      ]
    }
  ],
  projects: [
    {
      id: "satusehat-bridge",
      title: "Modul Bridging SATUSEHAT FHIR R4 — SIMRS Khanza",
      category: "Healthcare Interoperability",
      year: "2025 — 2026",
      summary: "Integrasi pengiriman resume medis elektronik dari SIMRS Khanza ke platform SATUSEHAT Kemenkes secara terstruktur dan tervalidasi.",
      details: "Membangun layanan sinkronisasi otomatis dan manual berbasis Java untuk pemetaan kode ICD-10, SNOMED-CT, dan LOINC ke format JSON FHIR R4, lengkap dengan pencatatan log respons API dan validasi ID Organisasi/Lokasi/Praktisi.",
      stack: ["Java Swing", "REST JSON", "FHIR R4", "MariaDB"],
      repoUrl: "https://github.com/khsrul",
      demoUrl: ""
    },
    {
      id: "simrs-custom-modules",
      title: "Kustomisasi Modul Klinis & Billing SIMRS Khanza",
      category: "Desktop Enterprise App",
      year: "2023 — 2026",
      summary: "Pengembangan antarmuka input rekam medis elektronik, validasi klaim, dan cetakan formulir rumah sakit berbasis JasperReports.",
      details: "Menyesuaikan alur kerja pemeriksaan rawat jalan, farmasi, dan laboratorium agar mempercepat waktu pelayanan pasien serta mengurangi kesalahan entri data administrasi.",
      stack: ["Java", "NetBeans 12", "MySQL", "JasperReports"],
      repoUrl: "https://github.com/khsrul",
      demoUrl: ""
    },
    {
      id: "cv-web-portfolio",
      title: "Personal CV & Portfolio Web (acul.my.id)",
      category: "Frontend Web",
      year: "2026",
      summary: "Website CV interaktif dengan arsitektur modular React, Recoil state management, Tailwind CSS, dan mode cetak dokumen A4.",
      details: "Dirancang dengan navigasi floating sidebar yang responsif, dukungan tema terang/gelap, filter proyek interaktif, serta stylesheet khusus media cetak untuk menghasilkan dokumen CV siap unduh/print.",
      stack: ["React", "Recoil JS", "Tailwind CSS", "GitHub Pages"],
      repoUrl: "https://github.com/khsrul/cv-web",
      demoUrl: "https://acul.my.id"
    },
    {
      id: "setingkat-showcase",
      title: "Setingkat Studio — WPAP Art & IT Services Portal",
      category: "Creative & Web",
      year: "2026",
      summary: "Halaman portofolio karya ilustrasi vektor WPAP, desain poster instansi, dan katalog layanan teknis komputer.",
      details: "Menampilkan galeri karya desain dengan pratinjau lightbox detail, switcher tema terang/gelap, serta integrasi pemesanan langsung melalui WhatsApp.",
      stack: ["React", "Tailwind CSS", "Adobe Illustrator", "CorelDRAW"],
      repoUrl: "https://github.com/setingkat",
      demoUrl: "https://setingkat.github.io"
    }
  ]
};
