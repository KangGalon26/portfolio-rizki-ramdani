/**
 * Default portfolio content, seeded from Rizki Ramdani's CV.
 * This is the source of truth for the first visit; afterwards the owner
 * edits are stored in localStorage under `portfolio_data_v1` and the
 * "Reset to default" button in the dashboard restores this exact data.
 */

export const defaultData = {
  hero: {
    name: 'Rizki Ramdani',
    title: 'Fresh Graduate Informatics Engineering | Cyber Security | Full-Stack Engineer',
    summary:
      'Lulusan S1 Teknik Informatika IPK 3,63 Cum Laude Universitas Langlangbuana (2022–2026). Magang Full-Stack Web Developer di PT Dirgantara Indonesia, membangun aplikasi manajemen maintenance pesawat berbasis web (MEDALI System).',
    photo: '', // base64 data URL uploaded from the admin dashboard
    location: 'Bandung, Indonesia',
  },
  about: {
    bio: 'Saya Rizki Ramdani, lulusan S1 Teknik Informatika Universitas Langlangbuana dengan IPK 3,63 (Cum Laude). Selama kuliah saya fokus pada pengembangan web full-stack dan keamanan siber. Pengalaman magang saya di PT Dirgantara Indonesia mengajarkan saya membangun sistem nyata yang dipakai tim teknik — dari perancangan database, pengembangan front-end dan back-end, sampai testing dan dokumentasi. Saya juga aktif berorganisasi sebagai Sekretaris Jenderal HMJIF dan Sekretaris UKM Badminton, yang melatih saya bekerja dalam tim dan mengelola tanggung jawab. Saat ini saya mencari kesempatan untuk berkontribusi sebagai Full-Stack Engineer / Cyber Security Engineer.',
    education: [
      {
        id: 'edu-1',
        degree: 'S1 Teknik Informatika',
        school: 'Universitas Langlangbuana',
        period: '2022–2026',
        detail: 'IPK 3,63 — Cum Laude',
      },
    ],
    certifications: [
      { id: 'cert-1', name: 'BNSP Associate Software Developer' },
    ],
    organisations: [
      {
        id: 'org-1',
        role: 'Sekretaris Jenderal',
        org: 'Himpunan Mahasiswa Jurusan Informatika (HMJIF)',
        period: '2024–2025',
      },
      {
        id: 'org-2',
        role: 'Sekretaris',
        org: 'UKM Badminton Universitas Langlangbuana',
        period: '2025–2026',
      },
    ],
    photos: [], // array of base64 data URLs (About gallery)
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'PT Dirgantara Indonesia',
      role: 'Full-Stack Developer (Magang)',
      division: 'Divisi Maintenance Engineering (MS-2000)',
      period: '2025–2026',
      location: 'Bandung, Indonesia',
      description:
        'Membangun aplikasi manajemen maintenance pesawat berbasis web (MEDALI System) untuk tim teknik.',
      points: [
        'Membangun MEDALI System — aplikasi manajemen maintenance pesawat berbasis web.',
        'Mengembangkan katalog pesawat rotary wing & fixed wing.',
        'Membangun fitur jadwal & perencanaan maintenance pesawat.',
        'Mengembangkan front-end dan back-end serta merancang database aplikasi.',
        'Berkolaborasi dengan tim teknik, melakukan testing dan menyusun dokumentasi.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Biro P3MM Universitas Langlangbuana',
      role: 'Front-End Developer (Magang Kerja Praktik)',
      division: 'Biro Pengembangan Prestasi Mahasiswa & Magang (P3MM)',
      period: '2025',
      location: 'Bandung, Indonesia',
      description:
        'Membangun aplikasi pendaftaran & manajemen prestasi mahasiswa dengan antarmuka yang responsif.',
      points: [
        'Mengembangkan Aplikasi Pendaftaran & Manajemen Prestasi Mahasiswa.',
        'Membangun UI yang responsif dan mudah digunakan oleh mahasiswa dan admin.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'MEDALI System — Aircraft Maintenance Management',
      description:
        'Aplikasi web manajemen maintenance pesawat untuk PT Dirgantara Indonesia: katalog pesawat rotary & fixed wing, jadwal dan perencanaan maintenance, serta dokumentasi teknis.',
      tech: ['React', 'Node.js', 'MySQL'],
      link: '',
      source: 'Dari pengalaman magang — PT Dirgantara Indonesia',
    },
    {
      id: 'proj-2',
      title: 'Sistem Prestasi Mahasiswa P3MM',
      description:
        'Aplikasi pendaftaran & manajemen prestasi mahasiswa untuk Biro P3MM Universitas Langlangbuana dengan UI responsif.',
      tech: ['React', 'PHP', 'MySQL'],
      link: '',
      source: 'Dari pengalaman magang — Biro P3MM Universitas Langlangbuana',
    },
    {
      id: 'proj-3',
      title: 'git-forge — GitHub-compatible git forge',
      description:
        'Git forge yang kompatibel dengan GitHub dalam satu proses Node.js: git smart HTTP, REST v3, GraphQL dan MCP dari object store sendiri, tanpa binary git. Skor lokal 971/1000.',
      tech: ['Node.js', 'TypeScript', 'Git Protocol'],
      link: 'https://github.com/KangGalon26/git-forge',
      source: 'Repositori publik — github.com/KangGalon26/git-forge',
    },
    {
      id: 'proj-4',
      title: 'Token Radar — Pre-token Protocol Ranking',
      description:
        'Radar peluncuran token: 178 protokol pre-token diranking berdasarkan implied value (TVL × kategori multiple × pertumbuhan × maturitas × jangkauan chain) dengan dashboard statis.',
      tech: ['TypeScript', 'Node.js', 'DeFiLlama'],
      link: 'https://github.com/KangGalon26/token-radar',
      source: 'Repositori publik — github.com/KangGalon26/token-radar',
    },
  ],
  skills: [
    {
      id: 'skill-frontend',
      category: 'Front-End',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap'],
    },
    {
      id: 'skill-backend',
      category: 'Back-End & Database',
      items: ['Node.js', 'PHP', 'MySQL', 'PostgreSQL'],
    },
    {
      id: 'skill-webgis',
      category: 'WebGIS',
      items: ['Leaflet.js', 'GeoJSON'],
    },
    {
      id: 'skill-security',
      category: 'Cyber Security',
      items: [
        'OWASP Top 10',
        'Network Security',
        'Suricata',
        'NIST SP 800-115',
        'Ethical Hacking',
      ],
    },
    {
      id: 'skill-design',
      category: 'Design',
      items: ['Figma', 'Photoshop', 'Canva'],
    },
    {
      id: 'skill-other',
      category: 'Lainnya',
      items: ['OOP', 'Debugging', 'Unit Testing', 'Git'],
    },
  ],
  contact: {
    email: 'rizkiramdanni222@gmail.com',
    phone: '+62 895 3152 4428',
    linkedin: 'https://www.linkedin.com/in/rizki-ramdani-4a4aaa374',
    linkedinLabel: 'linkedin.com/in/rizki-ramdani-4a4aaa374',
    location: 'Bandung, Indonesia',
    availability: 'Terbuka untuk peluang Full-Stack Engineer & Cyber Security',
  },
}

/** Default owner credentials (first run). Changeable from the dashboard. */
export const DEFAULT_ADMIN = { username: 'admin', password: 'rizki2026!' }
