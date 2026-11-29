# CV Web — Khasrul, A.Md.Kom (Modular Architecture)

Portofolio dan Curriculum Vitae interaktif berbasis **React 17**, **Recoil JS**, dan **Tailwind CSS** yang dipisah menjadi modul-modul terstruktur agar mudah dikelola dan langsung siap di-upload ke **GitHub Pages** tanpa proses *build*.

## Struktur Folder & File
```text
├── index.html                  # Halaman utama (kerangka HTML & pemuat CSS/JS)
├── css/
│   └── styles.css              # Animasi Scroll-Reveal halus, font, & aturan cetak (print)
├── js/
│   ├── data.js                 # Pusat data profil, pengalaman, skills, proyek, foto, & file CV
│   ├── state.js                # Recoil JS Atoms & Selectors (tab, tema, filter, modal)
│   ├── utils.js                # Safe clipboard & kumpulan ikon SVG
│   ├── bootstrap.js            # Pemuat library CDN React/Recoil & inisialisasi modul
│   ├── app.js                  # Shell utama aplikasi & footer
│   ├── components/
│   │   └── common.js           # Floating Icon Sidebar, ScrollReveal, Modal, Go To Top
│   └── sections/
│       ├── overview.js         # Tab Overview (Hero & Bento Highlight)
│       ├── experience.js       # Tab Experience (Riwayat kerja)
│       ├── skills.js           # Tab Skills (Filter & grafik persentase dinamis)
│       ├── projects.js         # Tab Projects (Studi kasus & detail modal)
│       └── contact.js          # Tab Contact (Email, WhatsApp, & form pesan cepat)
└── assets/                     # Tempat menyimpan foto profil & file CV (PDF / JPG / PNG)
```

## Panduan Maintenance (Cukup Edit `js/data.js` & Folder `assets/`)
1. **Mengubah Profil, Pengalaman, Skills, atau Proyek**: Buka `js/data.js`. Untuk mengubah persentase grafik *skill*, ubah angka pada properti `level` (`0`–`100`).
2. **Menambah Foto Profil**: Taruh file foto di folder `assets/` (misal `assets/foto-profil.jpg`), lalu isi `photoUrl: "./assets/foto-profil.jpg"` di `js/data.js`.
3. **Menghubungkan File CV (PDF / Gambar)**: Taruh file CV di folder `assets/` (misal `assets/CV-Khasrul.pdf` atau `assets/CV-Khasrul.png`), lalu isi `cvFileUrl: "./assets/CV-Khasrul.pdf"` di `js/data.js`. Tombol di *Floating Sidebar* akan otomatis mengarahkan ke file CV tersebut.
4. **Deploy ke GitHub Pages**: Upload seluruh folder & file di atas ke root repository `cv-web`, lalu aktifkan **Settings > Pages > Branch `main` (`/root`)**.
