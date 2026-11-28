# Portfolio — Rizki Ramdani

Website portfolio pribadi **Rizki Ramdani** — Fresh Graduate Informatics Engineering,
Cyber Security, Full-Stack Engineer — dibangun dengan **React.js + Vite**.

Situs publik bisa dilihat siapa saja tanpa login. Pemilik mengedit seluruh isi
portfolio lewat **halaman login tersembunyi** (tidak ada tautan login di situs publik),
dan pengunjung bisa mengunduh seluruh portfolio sebagai **PDF slide deck**.

## Fitur

- **Situs publik** — Hero, About Me, Experience, Projects (grid card), My Skills
  (badge per kategori), Contact (form `mailto`), Footer. Responsif.
- **Login owner tersembunyi** — hanya lewat route `/owner` (atau triple-click
  nama/logo di navbar). Tidak ada tombol/tautan login di UI publik.
- **Dashboard admin (`/admin`, terproteksi)** — CRUD lengkap:
  Hero (nama, judul, ringkasan, foto), About (bio, pendidikan, sertifikasi,
  organisasi, galeri foto), Experience, Projects, Skills per kategori, Contact.
  Semua perubahan tersimpan otomatis di `localStorage` (`portfolio_data_v1`)
  dan langsung tampil di situs publik. Ada tombol **Reset ke Data Awal**.
- **Upload foto** — foto Hero & galeri About diunggah dari dashboard, otomatis
  diperkecil (maks. 800px, JPEG) dan dibatasi ~800 KB sebelum disimpan sebagai
  base64 di `localStorage`. Foto tampil dengan animasi reveal (fade + naik +
  scale via `IntersectionObserver`) dan bingkai aksen merah; tanpa foto, tampil
  avatar inisial "RR" yang elegan — tidak pernah gambar rusak.
- **Download PDF** — tombol di navbar & hero. Menghasilkan `Rizki-Ramdani-Portfolio.pdf`
  (landscape A4) sebagai slide deck: Cover → About → **satu slide per Experience**
  → **satu slide per Project** → Skills → Contact. Jumlah slide dinamis:
  `4 + jumlah Experience + jumlah Project`, mengikuti data saat ini (termasuk
  hasil edit). Dibuat dengan `jsPDF` (teks & bentuk, tanpa html2canvas); foto
  ikut tercetak bila ada.
- **Tanpa backend** — 100% statis, data di `localStorage` browser pemilik.

## Tech Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | React 19 + Vite |
| Routing | react-router-dom (`/`, `/owner`, `/admin`) |
| PDF | jspdf |
| Styling | CSS murni (CSS variables), tanpa framework CSS |
| Data | localStorage (`portfolio_data_v1`, `portfolio_admin_auth`, `portfolio_admin_creds`) |

Palet: background abu-abu terang `#F5F5F5`, navy `#2C3E50`, aksen merah `#E74C3C`.

## Menjalankan

```bash
npm install
npm run dev      # development server
npm run build    # build produksi -> dist/
npm run preview  # pratinjau hasil build
```

## Deploy

Build statis (`dist/`) — deploy ke mana saja:

- **Vercel / Netlify**: hubungkan repo, build command `npm run build`,
  output directory `dist`.
- **GitHub Pages**: `vite.config.js` sudah memakai `base: './'` (path relatif),
  jadi hasil build bisa di-host di sub-path repo. Build lalu publish folder
  `dist/` (mis. via GitHub Actions `actions/deploy-pages`).

## Login Owner (tersembunyi)

- **Route:** `/owner` — ketik langsung di address bar, atau **triple-click**
  nama/logo "Rizki Ramdani" di navbar.
- **Kredensial default:** username `admin`, password `rizki2026!`
- **Ganti password:** login → tab **Keamanan** di dashboard → simpan username &
  password baru. Kredensial tersimpan di `localStorage` browser (`portfolio_admin_creds`).
- **Logout:** tombol Logout hanya ada di dashboard.
- Halaman `/admin` tanpa sesi login otomatis dialihkan ke `/owner`.

> ⚠️ Ini autentikasi sisi-klien untuk portfolio statis — cukup untuk menyembunyikan
> editor dari pengunjung biasa, bukan pengganti auth server-side. Jangan simpan
> data sensitif di sini, dan ganti password default setelah deploy.

## Cara kerja PDF

`src/utils/exportPdf.js` menggambar setiap slide dengan jsPDF (teks + bentuk
dalam palet navy/merah/abu). Slide dihitung dari data aktif, jadi menambah
Experience/Project menambah slide PDF secara otomatis. Foto Hero & foto About
pertama ikut dimasukkan bila tersedia (`addImage`, dibungkus try/catch).

## Cara upload foto

Login → dashboard → tab **Hero** (foto utama) atau **About** (galeri, bisa
beberapa foto). Pilih file gambar (JPG/PNG/WebP, maks. ~800 KB) — foto otomatis
di-downscale ke maks. 800px dan disimpan sebagai data URL di `localStorage`.

## Struktur Proyek

```
portfolio-rizki-ramdani/
├── index.html
├── vite.config.js            # base './' (ramah GitHub Pages)
├── src/
│   ├── main.jsx              # BrowserRouter + PortfolioProvider
│   ├── App.jsx               # Routes: / , /owner, /admin (protected)
│   ├── index.css             # Design tokens & base styles
│   ├── App.css               # Semua styling komponen/halaman
│   ├── data/
│   │   └── defaultData.js    # Data awal dari CV + kredensial default
│   ├── context/
│   │   └── PortfolioContext.jsx  # State, localStorage, auth
│   ├── components/
│   │   ├── Navbar.jsx        # Tanpa link login; triple-click brand -> /owner
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── PhotoReveal.jsx   # Animasi reveal foto (IntersectionObserver)
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AdminLogin.jsx    # Halaman /owner
│   │   └── AdminDashboard.jsx # CRUD semua section + ganti password + reset
│   └── utils/
│       ├── exportPdf.js      # Slide-deck PDF dengan jsPDF
│       └── image.js          # Validasi & downscale foto upload
└── README.md
```

## Lisensi

MIT — lihat `LICENSE`.
