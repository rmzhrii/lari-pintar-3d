import * as THREE from 'three';

// ===== KOMPATIBILITAS THREE.JS =====
const REV = parseInt(THREE.REVISION, 10) || 128;
if (REV >= 152 && THREE.ColorManagement) THREE.ColorManagement.enabled = false;
const LI = REV >= 155 ? Math.PI : 1;

// ===== 10 KARAKTER LUAR ANGKASA BERTINGKAT =====
const CHARS = [
  {
    id: 'vortex',
    name: 'Vortex-01',
    tier: 'Tier I · Standar',
    styleLabel: 'Helm Kubah & Thruster Ganda',
    helmStyle: 'dome',
    backStyle: 'jetpack',
    powerLevel: 1,
    cost: 0,
    suit: 0xf1f5f9,
    trim: 0x2563eb,
    accent: 0xf97316,
    visor: 0x082f49,
    emissive: 0x22d3ee,
    trail: 0x22d3ee,
    hex: '#22d3ee'
  },
  {
    id: 'solstice',
    name: 'Solstice',
    tier: 'Tier II · Surya',
    styleLabel: 'Halo Surya & Sayap Foton',
    helmStyle: 'halo',
    backStyle: 'wings',
    powerLevel: 1,
    cost: 12,
    suit: 0xfdf2f8,
    trim: 0xdb2777,
    accent: 0xfacc15,
    visor: 0x4a044e,
    emissive: 0xe879f9,
    trail: 0xf472b6,
    hex: '#f472b6'
  },
  {
    id: 'zenith',
    name: 'Zenith',
    tier: 'Tier III · Orbit',
    styleLabel: 'Crest Orbit & Sirip Stabilisator',
    helmStyle: 'crest',
    backStyle: 'fins',
    powerLevel: 1,
    cost: 20,
    suit: 0xe2e8f0,
    trim: 0x0284c7,
    accent: 0x38bdf8,
    visor: 0x0c4a6e,
    emissive: 0x38bdf8,
    trail: 0x7dd3fc,
    hex: '#38bdf8'
  },
  {
    id: 'nebulon',
    name: 'Nebulon',
    tier: 'Tier IV · Nebula',
    styleLabel: 'Inti Kristal & Cincin Gyro',
    helmStyle: 'core',
    backStyle: 'ring',
    powerLevel: 2,
    cost: 30,
    suit: 0x334155,
    trim: 0x10b981,
    accent: 0xa3e635,
    visor: 0x064e3b,
    emissive: 0x10b981,
    trail: 0x34d399,
    hex: '#34d399'
  },
  {
    id: 'eclipse',
    name: 'Eclipse',
    tier: 'Tier V · Gerhana',
    styleLabel: 'Crest Gerhana & Koil Plasma',
    helmStyle: 'crest',
    backStyle: 'coil',
    powerLevel: 2,
    cost: 40,
    suit: 0xf8fafc,
    trim: 0x7c3aed,
    accent: 0xf43f5e,
    visor: 0x2e1065,
    emissive: 0xa855f7,
    trail: 0xc084fc,
    hex: '#c084fc'
  },
  {
    id: 'quasar',
    name: 'Quasar',
    tier: 'Tier VI · Kuasar',
    styleLabel: 'Mahkota Bintang & Sayap Plasma',
    helmStyle: 'crown',
    backStyle: 'wings',
    powerLevel: 2,
    cost: 55,
    suit: 0xfffbeb,
    trim: 0xd97706,
    accent: 0xef4444,
    visor: 0x451a03,
    emissive: 0xf59e0b,
    trail: 0xfbbf24,
    hex: '#fbbf24'
  },
  {
    id: 'pulsar',
    name: 'Pulsar',
    tier: 'Tier VII · Pulsar',
    styleLabel: 'Halo Denyut & Cincin Ganda',
    helmStyle: 'halo',
    backStyle: 'ring',
    powerLevel: 3,
    cost: 70,
    suit: 0xecfeff,
    trim: 0x0891b2,
    accent: 0xec4899,
    visor: 0x164e63,
    emissive: 0x06b6d4,
    trail: 0x67e8f9,
    hex: '#67e8f9'
  },
  {
    id: 'cosmosx',
    name: 'Cosmos-X',
    tier: 'Tier VIII · Kuantum',
    styleLabel: 'Inti Kuantum & Sayap Kuantum',
    helmStyle: 'core',
    backStyle: 'wings',
    powerLevel: 3,
    cost: 85,
    suit: 0x1e293b,
    trim: 0x6366f1,
    accent: 0x22d3ee,
    visor: 0x1e1b4b,
    emissive: 0x818cf8,
    trail: 0x818cf8,
    hex: '#818cf8'
  },
  {
    id: 'supernova',
    name: 'Supernova',
    tier: 'Tier IX · Supernova',
    styleLabel: 'Mahkota Nova & Koil Super',
    helmStyle: 'crown',
    backStyle: 'coil',
    powerLevel: 4,
    cost: 100,
    suit: 0xfef2f2,
    trim: 0xe11d48,
    accent: 0xfacc15,
    visor: 0x4c0519,
    emissive: 0xf43f5e,
    trail: 0xfb7185,
    hex: '#fb7185'
  },
  {
    id: 'astral',
    name: 'Astral Prime',
    tier: 'Tier X · Supreme',
    styleLabel: 'Mahkota Astral & Sayap Agung',
    helmStyle: 'crown',
    backStyle: 'wings',
    powerLevel: 4,
    cost: 120,
    suit: 0xffffff,
    trim: 0xeab308,
    accent: 0x38bdf8,
    visor: 0x0f172a,
    emissive: 0xfde047,
    trail: 0xfde047,
    hex: '#fde047'
  }
];

function charSvg(ch) {
  const suit = `#${ch.suit.toString(16).padStart(6, '0')}`;
  const trim = `#${ch.trim.toString(16).padStart(6, '0')}`;
  const acc = `#${ch.accent.toString(16).padStart(6, '0')}`;
  const visor = `#${ch.visor.toString(16).padStart(6, '0')}`;
  const glow = ch.hex;
  const wingSpread = ch.powerLevel >= 3 ? 1.18 : 1.0;

  const backExtra =
    ch.backStyle === 'wings'
      ? `<polygon points="23,44 ${4 * wingSpread},24 12,58" fill="${acc}" opacity="0.92"/><polygon points="57,44 ${76 - (wingSpread - 1) * 10},24 68,58" fill="${acc}" opacity="0.92"/>`
      : ch.backStyle === 'fins'
        ? `<rect x="13" y="36" width="9" height="24" rx="3" fill="${trim}"/><rect x="58" y="36" width="9" height="24" rx="3" fill="${trim}"/>`
        : ch.backStyle === 'ring'
          ? `<ellipse cx="40" cy="48" rx="26" ry="10" fill="none" stroke="${glow}" stroke-width="2.8"/>`
          : ch.backStyle === 'coil'
            ? `<circle cx="16" cy="48" r="7" fill="none" stroke="${acc}" stroke-width="2.8"/><circle cx="64" cy="48" r="7" fill="none" stroke="${acc}" stroke-width="2.8"/>`
            : `<rect x="22" y="40" width="36" height="18" rx="5" fill="${trim}"/>`;

  const headExtra =
    ch.helmStyle === 'crown'
      ? `<polygon points="27,15 32,5 40,12 48,5 53,15" fill="${acc}" stroke="${glow}" stroke-width="1.2"/>`
      : ch.helmStyle === 'halo'
        ? `<ellipse cx="40" cy="10" rx="19" ry="4.5" fill="none" stroke="${acc}" stroke-width="2.6"/>`
        : ch.helmStyle === 'crest'
          ? `<polygon points="34,16 40,5 46,16" fill="${acc}"/>`
          : ch.helmStyle === 'core'
            ? `<circle cx="40" cy="25" r="7.5" fill="${glow}"/>`
            : `<rect x="30" y="12" width="20" height="4" rx="2" fill="${acc}"/>`;

  const aura = ch.powerLevel >= 3 ? `<circle cx="40" cy="44" r="34" fill="none" stroke="${glow}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.75"/>` : '';

  return `<svg viewBox="0 0 80 86" width="84" height="84" aria-hidden="true">
    ${aura}
    ${backExtra}
    <rect x="28" y="60" width="9" height="17" rx="4" fill="${suit}" stroke="${trim}" stroke-width="2"/>
    <rect x="43" y="60" width="9" height="17" rx="4" fill="${suit}" stroke="${trim}" stroke-width="2"/>
    <rect x="25" y="37" width="30" height="25" rx="9" fill="${suit}" stroke="${trim}" stroke-width="2.5"/>
    <rect x="33" y="43" width="14" height="6" rx="3" fill="${acc}"/>
    <rect x="16" y="40" width="8" height="18" rx="4" fill="${trim}"/>
    <rect x="56" y="40" width="8" height="18" rx="4" fill="${trim}"/>
    <circle cx="40" cy="25" r="13" fill="${suit}" stroke="${trim}" stroke-width="2.5"/>
    <rect x="29" y="20" width="22" height="9" rx="4.5" fill="${visor}" stroke="${glow}" stroke-width="1.6"/>
    ${headExtra}
  </svg>`;
}

// ===== BANK SOAL BERTINGKAT =====
const BANK = {
  ipa: {
    mudah: [
      ['Planet terdekat dengan Matahari?', 'Merkurius', 'Venus', 'Mars', 'Merkurius adalah planet terdekat dari Matahari.'],
      ['Gas yang kita hirup untuk bernapas?', 'Oksigen', 'Nitrogen', 'Helium', 'Tubuh memakai oksigen untuk menghasilkan energi.'],
      ['Tumbuhan membuat makanan lewat…', 'Fotosintesis', 'Respirasi', 'Evaporasi', 'Fotosintesis memakai cahaya matahari di daun.'],
      ['Air membeku pada suhu…', '0 °C', '50 °C', '100 °C', 'Pada tekanan normal, air membeku di 0 °C.'],
      ['Organ pemompa darah adalah…', 'Jantung', 'Paru-paru', 'Hati', 'Jantung memompa darah ke seluruh tubuh.'],
      ['Satelit alami Bumi adalah…', 'Bulan', 'Mars', 'Matahari', 'Bulan mengorbit Bumi.'],
      ['Hewan pemakan tumbuhan disebut…', 'Herbivora', 'Karnivora', 'Omnivora', 'Herbivora memakan tumbuhan.'],
      ['Gaya yang menarik benda ke Bumi?', 'Gravitasi', 'Magnet', 'Gesekan', 'Gravitasi menarik benda ke pusat Bumi.']
    ],
    sedang: [
      ['Hukum I Newton berkaitan dengan sifat…', 'Inersia / kelembaman', 'Percepatan berbanding lurus gaya', 'Aksi-reaksi', 'Hukum I Newton membahas kelembaman benda.'],
      ['Perpindahan kalor tanpa zat perantara disebut…', 'Radiasi', 'Konduksi', 'Konveksi', 'Radiasi merambat lewat gelombang elektromagnetik.'],
      ['Tempat respirasi seluler penghasil energi sel?', 'Mitokondria', 'Ribosom', 'Vakuola', 'Mitokondria menghasilkan energi sel (ATP).'],
      ['Lensa yang bersifat mengumpulkan cahaya disebut…', 'Lensa cembung', 'Lensa cekung', 'Lensa datar', 'Lensa cembung bersifat konvergen.'],
      ['Ikatan kimia dengan pemakaian bersama elektron?', 'Ikatan kovalen', 'Ikatan ionik', 'Ikatan logam', 'Ikatan kovalen memakai pasangan elektron bersama.'],
      ['Bunyi tidak dapat merambat di…', 'Ruang hampa', 'Air', 'Logam', 'Bunyi membutuhkan medium rambat.'],
      ['Pembelahan sel penghasil sel gamet haploid?', 'Meiosis', 'Mitosis', 'Biner', 'Meiosis mengurangi jumlah kromosom menjadi setengah.'],
      ['Satuan hambatan listrik dalam SI adalah…', 'Ohm', 'Volt', 'Ampere', 'Hambatan listrik bersatuan Ohm.']
    ],
    sulit: [
      ['Efisiensi maksimum mesin Carnot bergantung pada…', 'Suhu reservoir (Kelvin)', 'Jenis gas ideal', 'Volume ruang bakar', 'Efisiensi Carnot = 1 − (T_dingin / T_panas).'],
      ['Gerbang logika yang keluarannya 1 jika input berbeda?', 'XOR', 'NAND', 'NOR', 'XOR bernilai 1 hanya ketika A ≠ B.'],
      ['Cahaya dari galaksi yang menjauh mengalami…', 'Redshift (pergeseran merah)', 'Blueshift', 'Polarisasi penuh', 'Panjang gelombang bergeser ke arah merah.'],
      ['Prinsip ketidakpastian Heisenberg membatasi…', 'Posisi & momentum', 'Arus & hambatan', 'Suhu & tekanan', 'Δx · Δp ≥ ħ/2.'],
      ['Konstanta waktu rangkaian RC seri adalah…', 'R × C', 'R / C', '1 / (R × C)', 'Satuan Ohm × Farad = detik (τ = RC).'],
      ['Lepasnya elektron logam karena foton cahaya disebut…', 'Efek fotolistrik', 'Efek Hall', 'Difraksi Bragg', 'Foton melepaskan elektron bila frekuensinya cukup.'],
      ['Fluks listrik tertutup menurut Hukum Gauss sama dengan…', 'Q_tertutup / ε₀', 'B × A', 'I × R', 'Φ = Q_enclose / ε₀.'],
      ['Pola terang interferensi celah ganda terjadi jika beda lintasan…', 'm × λ', '(m + 1/2) × λ', 'λ / 4', 'Interferensi konstruktif terjadi pada kelipatan bulat λ.']
    ]
  },
  bhs: {
    mudah: [
      ['Lawan kata “rajin” adalah…', 'Malas', 'Tekun', 'Giat', 'Rajin berlawanan dengan malas.'],
      ['Penulisan baku yang benar menurut KBBI?', 'Apotek', 'Apotik', 'Apotex', 'Bentuk bakunya “apotek”.'],
      ['Sinonim kata “pandai” adalah…', 'Pintar', 'Bodoh', 'Lambat', 'Pandai dan pintar bermakna sama.'],
      ['Penulisan baku yang benar?', 'Risiko', 'Resiko', 'Resico', 'Bentuk bakunya “risiko”.'],
      ['Penulisan baku yang benar?', 'Nasihat', 'Nasehat', 'Nasiat', 'Bentuk bakunya “nasihat”.'],
      ['me- + tulis menjadi…', 'Menulis', 'Mentulis', 'Metulis', 'Huruf t luluh: menulis.'],
      ['“Dia bagai singa” memakai majas…', 'Simile', 'Personifikasi', 'Hiperbola', 'Simile memakai kata seperti/bagai.'],
      ['Tanda baca akhir kalimat tanya?', 'Tanda tanya (?)', 'Titik (.)', 'Tanda seru (!)', 'Kalimat tanya diakhiri tanda tanya.']
    ],
    sedang: [
      ['Ciri kalimat efektif di antaranya…', 'Hemat kata & logis', 'Berbelit & mubazir', 'Ganda maknanya', 'Kalimat efektif hemat kata, padu, dan logis.'],
      ['“Dosen menugaskan proyek tim” — “proyek tim” adalah…', 'Objek', 'Pelengkap', 'Keterangan', 'Dapat menjadi subjek saat dipasifkan → Objek.'],
      ['Konjungsi antarklausa bermakna pertentangan?', 'Sedangkan', 'Akibatnya', 'Selanjutnya', '“Sedangkan” menunjukkan pertentangan.'],
      ['Imbuhan ber- pada “bersepeda” bermakna…', 'Mengendarai', 'Memiliki', 'Menjadi', 'Bersepeda berarti mengendarai sepeda.'],
      ['Paragraf deduktif menempatkan gagasan utama di…', 'Awal paragraf', 'Akhir paragraf', 'Tengah paragraf', 'Deduktif: umum di awal, khusus di akhir.'],
      ['Bentuk baku dari kata serapan modern adalah…', 'Modernisasi', 'Moderenisasi', 'Moderisasi', 'Bentuk baku KBBI: “modernisasi”.'],
      ['Ungkapan “tulang punggung” pada konteks nafkah bersifat…', 'Konotatif / kiasan', 'Denotatif murni', 'Istilah teknis', 'Bermakna kiasan (penopang keluarga).'],
      ['Penulisan gelar doktor yang tepat?', 'Dr. Budi Santoso, M.Kom.', 'DR Budi Santoso M.Kom', 'Dr Budi Santoso, M.kom', 'Gelar doktor disingkat Dr. dengan titik.']
    ],
    sulit: [
      ['Kepaduan teks lewat rujukan kata ganti disebut…', 'Kohesi gramatikal', 'Pleonasme', 'Homonimi', 'Kohesi gramatikal mengikat antarkalimat.'],
      ['Kesimpulan umum dari sampel terlalu sedikit disebut…', 'Hasty generalization', 'Ad hominem', 'Straw man', 'Terburu menyamaratakan dari bukti/sampel minim.'],
      ['Kalimat “Para hadirin sekalian” kurang efektif karena…', 'Jamak ganda', 'Salah imbuhan', 'Tanpa subjek', '“Para” dan “sekalian” sama-sama jamak.'],
      ['Koherensi paragraf menekankan pada…', 'Keterpaduan makna/logika', 'Jumlah konjungsi', 'Panjang kalimat', 'Koherensi menjaga alur gagasan tetap masuk akal.'],
      ['Pernyataan pendukung klaim ilmiah berbasis data disebut…', 'Bukti / evidence', 'Premis sesat', 'Redundansi', 'Klaim akademik diperkuat bukti/data relevan.'],
      ['Bentuk baku serapan dari “system” adalah…', 'Sistem', 'Sistim', 'Systim', 'Ejaan baku bahasa Indonesia: “sistem”.'],
      ['Pelesapan bagian kalimat yang jelas dari konteks disebut…', 'Elipsis', 'Metonimia', 'Antitesis', 'Elipsis menghilangkan unsur tanpa mengaburkan makna.'],
      ['Kutipan langsung >4 baris pada karya ilmiah umumnya…', 'Diblok & menjorok', 'Diapit tanda seru', 'Ditulis kapital semua', 'Kutipan panjang dipisahkan sebagai blok menjorok.']
    ]
  },
  umum: {
    mudah: [
      ['Pembaca teks Proklamasi Kemerdekaan RI?', 'Soekarno', 'Moh. Hatta', 'Sjahrir', 'Soekarno membacakannya pada 17 Agustus 1945.'],
      ['Samudra terluas di dunia?', 'Pasifik', 'Atlantik', 'Hindia', 'Samudra Pasifik adalah yang terluas.'],
      ['Mata uang negara Jepang?', 'Yen', 'Won', 'Yuan', 'Mata uang Jepang adalah Yen.'],
      ['Gunung tertinggi di dunia?', 'Everest', 'K2', 'Kilimanjaro', 'Everest sekitar 8.849 meter.'],
      ['Benua terluas di dunia?', 'Asia', 'Afrika', 'Eropa', 'Asia adalah benua terluas.'],
      ['Sumpah Pemuda diikrarkan tahun…', '1928', '1908', '1945', 'Sumpah Pemuda: 28 Oktober 1928.'],
      ['Alat musik petik khas NTT?', 'Sasando', 'Angklung', 'Tifa', 'Sasando berasal dari Rote, NTT.'],
      ['Ibu kota negara Prancis?', 'Paris', 'Lyon', 'Marseille', 'Paris adalah ibu kota Prancis.']
    ],
    sedang: [
      ['KAA pertama (1955) berlangsung di kota…', 'Bandung', 'Jakarta', 'Yogyakarta', 'Konferensi Asia-Afrika 1955 digelar di Bandung.'],
      ['Lembaga global untuk stabilitas moneter?', 'IMF', 'WHO', 'UNESCO', 'IMF mengawasi stabilitas moneter global.'],
      ['Selat antara Sumatra dan Semenanjung Malaya?', 'Selat Malaka', 'Selat Sunda', 'Selat Bali', 'Selat Malaka memisahkan Sumatra dan Semenanjung Malaya.'],
      ['Forum kerja sama ekonomi Asia-Pasifik?', 'APEC', 'ASEAN', 'OPEC', 'APEC adalah forum ekonomi Asia-Pasifik.'],
      ['Penemu mesin cetak huruf lepas di Eropa?', 'Johannes Gutenberg', 'Nikola Tesla', 'Galileo Galilei', 'Gutenberg mengembangkan mesin cetak bergerak.'],
      ['Perjanjian Renville terjadi pada tahun…', '1948', '1946', '1950', 'Perjanjian Renville disepakati awal 1948.'],
      ['Ibu kota negara Australia?', 'Canberra', 'Sydney', 'Melbourne', 'Canberra adalah ibu kota Australia.'],
      ['1.024 MB (standar biner) setara dengan…', '1 GiB / GB (biner)', '1 TB', '1 KB', '1.024 MB = 1 GiB/GB biner.']
    ],
    sulit: [
      ['Kompleksitas waktu binary search pada array terurut?', 'O(log n)', 'O(n)', 'O(n²)', 'Ruang pencarian dibagi dua tiap langkah: O(log n).'],
      ['Kondisi proses saling menunggu resource selamanya?', 'Deadlock', 'Paging', 'Spooling', 'Deadlock terjadi saat resource saling mengunci.'],
      ['Struktur data berprinsip LIFO adalah…', 'Stack', 'Queue', 'Tree', 'Last-In, First-Out adalah sifat Stack.'],
      ['Memori tercepat di dekat inti CPU adalah…', 'Register & Cache', 'HDD', 'Optical disc', 'Register dan cache memiliki latensi paling rendah.'],
      ['Transformasi 3D (translasi, rotasi, skala) memakai…', 'Matriks homogen 4×4', 'Vektor 1D', 'Skalar', 'Matriks 4×4 menyatukan translasi dan rotasi/skala.'],
      ['Penjadwalan CPU berbasis time quantum bergiliran?', 'Round Robin', 'FCFS', 'SJF', 'Round Robin memberi giliran time slice tiap proses.'],
      ['Protokol transport yang menjamin pengiriman andal?', 'TCP', 'UDP', 'ICMP', 'TCP menjamin urutan & pengiriman ulang bila hilang.'],
      ['Variabel yang sengaja diubah untuk menguji efek?', 'Variabel independen', 'Variabel dependen', 'Variabel acak', 'Variabel independen dimanipulasi dalam eksperimen.']
    ]
  }
};

const CATS = [
  ['campur', 'Campuran'],
  ['mat', 'Matematika'],
  ['ipa', 'IPA'],
  ['bhs', 'B. Indonesia'],
  ['umum', 'Umum & Tech']
];

const DIFF = {
  mudah: {
    n: 'Mudah',
    sp: 9.5,
    m: 1,
    time: 18,
    gateShift: 0,
    note: 'Mudah: Laju santai · 18d/soal · Batu loncat (W) & palang tunduk (S) · Skor ×1.'
  },
  sedang: {
    n: 'Sedang',
    sp: 12.2,
    m: 1.5,
    time: 14,
    gateShift: 0.28,
    note: 'Sedang: Laju menengah · 14d/soal · Batu loncat (W), palang tunduk (S) & gerbang energi · Skor ×1.5.'
  },
  sulit: {
    n: 'Sulit',
    sp: 14.8,
    m: 2.2,
    time: 11,
    gateShift: 0.65,
    note: 'Sulit : Laju cepat · 11d/soal · Gerbang geser & rintangan penuh · Skor ×2.2.'
  }
};

const MUSIC_TRACKS = [
  ['none', 'Tanpa Musik'],
  ['cosmic', 'Kosmik Santai'],
  ['orbit', 'Orbit Ceria'],
  ['galaksi', 'Pacu Galaksi']
];

const LIVES = 3;
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const shuffle = a => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = id => document.getElementById(id);
const ls = {
  g: (k, d) => {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  },
  s: (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
};

// ===== GENERATOR SOAL MATEMATIKA BERTINGKAT =====
function mathQ(tier, idx = 0) {
  let a, b, op, ans, qText, expText;
  if (tier === 'mudah') {
    op = ['+', '−', '×'][rnd(0, 2)];
    if (op === '×') {
      a = rnd(2, 9);
      b = rnd(2, 9);
      ans = a * b;
    } else if (op === '+') {
      a = rnd(6, 30);
      b = rnd(4, 20);
      ans = a + b;
    } else {
      a = rnd(15, 45);
      b = rnd(3, a - 1);
      ans = a - b;
    }
    qText = `${a} ${op} ${b} = …`;
    expText = `${a} ${op} ${b} = ${ans}`;
  } else if (tier === 'sedang') {
    const m = idx % 3;
    if (m === 0) {
      const x = rnd(2, 10), k = rnd(2, 5), c0 = rnd(2, 12);
      ans = x;
      qText = `Jika ${k}x + ${c0} = ${k * x + c0}, maka x = …`;
      expText = `${k}x = ${k * x} → x = ${x}`;
    } else if (m === 1) {
      const base = rnd(2, 6), add = rnd(1, 9);
      ans = base * base + add;
      qText = `${base}² + ${add} = …`;
      expText = `${base * base} + ${add} = ${ans}`;
    } else {
      const u1 = rnd(2, 12), d0 = rnd(2, 6);
      ans = u1 + 4 * d0;
      qText = `Suku ke-5 barisan ${u1}, ${u1 + d0}, ${u1 + 2 * d0}, … = …`;
      expText = `U5 = ${u1} + 4×${d0} = ${ans}`;
    }
  } else {
    const m = idx % 4;
    if (m === 0) {
      const a11 = rnd(2, 6), a22 = rnd(2, 6), a12 = rnd(1, 4), a21 = rnd(1, 4);
      ans = a11 * a22 - a12 * a21;
      qText = `Det [[${a11}, ${a12}], [${a21}, ${a22}]] = …`;
      expText = `(${a11}×${a22}) − (${a12}×${a21}) = ${ans}`;
    } else if (m === 1) {
      const ca = rnd(2, 4), cb = rnd(1, 7), xv = rnd(2, 4);
      ans = 2 * ca * xv + cb;
      qText = `f(x) = ${ca}x² + ${cb}x → f'(${xv}) = …`;
      expText = `f'(x) = ${2 * ca}x + ${cb} → ${ans}`;
    } else if (m === 2) {
      const n = rnd(5, 8);
      ans = (n * (n - 1)) / 2;
      qText = `Kombinasi C(${n}, 2) = …`;
      expText = `${n}×${n - 1}/2 = ${ans}`;
    } else {
      const k = rnd(3, 6), add = rnd(1, 6);
      ans = k + add;
      qText = `²log(${2 ** k}) + ${add} = …`;
      expText = `${k} + ${add} = ${ans}`;
    }
  }

  const set = new Set([ans]);
  let guard = 0;
  while (set.size < 3 && guard < 30) {
    guard++;
    const step = rnd(1, 5) * (Math.random() < 0.5 ? -1 : 1);
    const cand = ans + step;
    if (cand >= 0 && cand !== ans) set.add(cand);
  }
  for (const fb of [ans + 1, ans + 2, ans + 3]) {
    if (set.size >= 3) break;
    if (fb !== ans) set.add(fb);
  }
  const o = shuffle([...set]).slice(0, 3);
  return { q: qText, o: o.map(String), a: o.indexOf(ans), e: expText };
}

const mk = r => {
  const o = shuffle(r.slice(1, 4));
  return { q: r[0], o, a: o.indexOf(r[1]), e: r[4] };
};

function build(cat, tier) {
  const take = (k, t, n) => shuffle(BANK[k][t]).slice(0, n).map(mk);
  if (cat === 'mat') return Array.from({ length: 10 }, (_, i) => mathQ(tier, i));
  if (cat === 'campur') {
    const pool = [
      ...take('ipa', tier, 2),
      ...take('bhs', tier, 2),
      ...take('umum', tier, 2),
      mathQ(tier, 0),
      mathQ(tier, 1),
      mathQ(tier, 2),
      mathQ(tier, 3)
    ];
    return shuffle(pool).slice(0, 10);
  }
  return take(cat, tier, 8).concat([mathQ(tier, 1), mathQ(tier, 2)]).slice(0, 10);
}

// ===== SUARA & MUSIK LATAR (BISA PILIH TRACK / TANPA MUSIK) =====
let AC = null, muted = false;
let musicTrack = ls.g('lpMusic', 'cosmic');
let musicTimer = null, musicStep = 0;

const MUSIC_PATTERNS = {
  cosmic: {
    tempo: 360,
    type: 'sine',
    vol: 0.045,
    notes: [220, 261.63, 329.63, 392, 329.63, 261.63, 196, 246.94]
  },
  orbit: {
    tempo: 260,
    type: 'triangle',
    vol: 0.05,
    notes: [261.63, 329.63, 392, 523.25, 392, 349.23, 293.66, 392]
  },
  galaksi: {
    tempo: 195,
    type: 'sawtooth',
    vol: 0.035,
    notes: [146.83, 146.83, 220, 196, 174.61, 196, 220, 293.66]
  }
};

function ensureAudio() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {}
  }
  if (AC && AC.state === 'suspended') {
    AC.resume().catch(() => {});
  }
}

function stopMusicLoop() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

function startMusicLoop() {
  stopMusicLoop();
  if (muted || musicTrack === 'none') return;
  const pat = MUSIC_PATTERNS[musicTrack];
  if (!pat) return;

  musicStep = 0;
  musicTimer = setInterval(() => {
    if (muted || musicTrack === 'none' || !AC) return;
    if (S.active && S.paused) return;
    const freq = pat.notes[musicStep % pat.notes.length];
    musicStep++;
    tone(freq, (pat.tempo / 1000) * 0.85, pat.type, pat.vol);
  }, pat.tempo);
}

function tone(f, d, type = 'sine', v = 0.14, s = 0) {
  if (muted || !AC) return;
  try {
    const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + s;
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(v, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + d);
    o.connect(g);
    g.connect(AC.destination);
    o.start(t0);
    o.stop(t0 + d);
  } catch (e) {}
}
function sfx(k) {
  ({
    ok: () => { tone(660, 0.11); tone(880, 0.18, 'sine', 0.14, 0.09); },
    bad: () => tone(165, 0.36, 'sawtooth', 0.14),
    chomp: () => { tone(130, 0.28, 'sawtooth', 0.18); tone(78, 0.42, 'sawtooth', 0.16, 0.18); },
    coin: () => tone(1280, 0.07, 'square', 0.05),
    jump: () => tone(480, 0.11, 'sine', 0.08),
    duck: () => tone(240, 0.1, 'triangle', 0.08),
    shield: () => { tone(520, 0.18, 'triangle'); tone(780, 0.22, 'triangle', 0.12, 0.1); },
    dash: () => tone(420, 0.12, 'triangle', 0.1),
    unlock: () => { [587, 784, 988].forEach((f, i) => tone(f, 0.16, 'triangle', 0.12, i * 0.08)); },
    end: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.12, i * 0.12)); }
  })[k]?.();
}

// ===== INJEKSI UI PEMILIH MUSIK DI MENU AWAL (TANPA UBAH HTML) =====
(function injectMusicSelector() {
  const startEl = $('start');
  if (!startEl || $('musicWrap')) return;
  const wrap = document.createElement('div');
  wrap.id = 'musicWrap';
  wrap.style.cssText = 'margin-top:10px;text-align:left;';
  wrap.innerHTML = `<div style="font-size:12px;font-weight:700;opacity:.88;margin-bottom:6px;">🎵 Musik Latar</div><div id="musics" style="display:flex;flex-wrap:wrap;gap:6px;"></div>`;
  const startBtn = $('startBtn');
  if (startBtn && startBtn.parentNode === startEl) {
    startEl.insertBefore(wrap, startBtn);
  } else {
    startEl.appendChild(wrap);
  }
})();

// ===== RENDERER & SCENE 3D =====
const LANES = [-3.2, 0, 3.2];
const COL = [0xf43f5e, 0x3b82f6, 0xf59e0b];
const CSS = ['#f43f5e', '#3b82f6', '#f59e0b'];
const PZ = 2;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 280);
camera.position.set(0, 5.4, 10.8);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
if (REV >= 152) renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

(function () {
  const c = document.createElement('canvas');
  c.width = 2;
  c.height = 128;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#02030d');
  g.addColorStop(0.5, '#1b1152');
  g.addColorStop(1, '#1e3a8a');
  x.fillStyle = g;
  x.fillRect(0, 0, 2, 128);
  scene.background = new THREE.CanvasTexture(c);
})();

scene.fog = new THREE.Fog(0x0b1030, 75, 210);
scene.add(new THREE.HemisphereLight(0x93c5fd, 0x1e3a8a, 1.05 * LI));
const sun = new THREE.DirectionalLight(0xe0e7ff, 1.2 * LI);
sun.position.set(8, 16, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.bias = -0.0006;
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 55 });
scene.add(sun);

const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.45, metalness: 0.1 }, o));
const mesh = (g, m, x = 0, y = 0, z = 0, cast = true) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = cast;
  return o;
};
const flat = (o, x, y, z) => {
  o.scale.set(x, y, z);
  return o;
};

function trackCurveX(z) {
  return Math.sin(z * 0.045) * 4.2 + Math.cos(z * 0.022) * 1.8;
}
function earthSurfaceY(z) {
  return Math.sin(z * 0.075) * 0.55 + Math.cos(z * 0.035) * 0.25;
}

// Bintang & meteor di background
function makeStars(n, size, color) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const r = 150 + Math.random() * 80;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
    pos[i * 3 + 2] = r * Math.cos(ph);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color, size, sizeAttenuation: false, fog: false }));
}
const stars = new THREE.Group();
stars.add(makeStars(1000, 1.7, 0xffffff), makeStars(360, 2.6, 0xbae6fd), makeStars(200, 2.3, 0xfde68a));
scene.add(stars);

const meteors = [];
const meteorGeo = new THREE.ConeGeometry(0.18, 2.6, 6).rotateZ(Math.PI * 0.35);
const meteorMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, fog: false });
for (let i = 0; i < 10; i++) {
  const mm = new THREE.Mesh(meteorGeo, meteorMat);
  mm.position.set(rnd(-45, 45), rnd(6, 36), -rnd(25, 110));
  mm.userData.spd = rnd(14, 26);
  scene.add(mm);
  meteors.push(mm);
}

// Grup lintasan di atas Bumi (tampil saat bermain, tersembunyi di beranda)
const trackGroup = new THREE.Group();
scene.add(trackGroup);

const roadSegs = [];
const segLen = 5.5;
const segCount = 46;
const segGeo = new THREE.BoxGeometry(10.6, 0.42, segLen + 0.15);
const segMat = M(0x1e2952, { metalness: 0.55, roughness: 0.42 });
const railGeo = new THREE.BoxGeometry(0.24, 0.24, segLen + 0.15);
const railMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
const laneStripGeo = new THREE.BoxGeometry(0.08, 0.04, segLen * 0.65);
const laneStripMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 });

for (let i = 0; i < segCount; i++) {
  const sg = new THREE.Group();
  const body = new THREE.Mesh(segGeo, segMat);
  body.receiveShadow = true;
  sg.add(body);
  const rL = new THREE.Mesh(railGeo, railMat);
  rL.position.set(-5.2, 0.24, 0);
  const rR = new THREE.Mesh(railGeo, railMat);
  rR.position.set(5.2, 0.24, 0);
  sg.add(rL, rR);

  for (const lx of [-1.6, 1.6]) {
    const strip = new THREE.Mesh(laneStripGeo, laneStripMat);
    strip.position.set(lx, 0.22, 0);
    sg.add(strip);
  }

  const z0 = 14 - i * segLen;
  sg.position.set(trackCurveX(z0), earthSurfaceY(z0) - 0.22, z0);
  trackGroup.add(sg);
  roadSegs.push({ group: sg, z: z0 });
}

function earthTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#0ea5e9';
  x.fillRect(0, 0, 256, 128);
  x.fillStyle = '#0369a1';
  x.fillRect(0, 0, 256, 14);
  x.fillRect(0, 114, 256, 14);

  const lands = [
    [24, 28, 42, 26, '#22c55e'],
    [42, 54, 28, 34, '#16a34a'],
    [118, 22, 56, 32, '#4ade80'],
    [126, 54, 34, 38, '#15803d'],
    [186, 30, 48, 30, '#22c55e'],
    [82, 74, 26, 18, '#65a30d']
  ];
  for (const [lx, ly, lw, lh, col] of lands) {
    x.fillStyle = col;
    x.beginPath();
    x.ellipse(lx, ly, lw * 0.5, lh * 0.5, 0.2, 0, Math.PI * 2);
    x.fill();
  }

  x.fillStyle = 'rgba(255,255,255,0.42)';
  for (let i = 0; i < 18; i++) {
    x.beginPath();
    x.ellipse(rnd(8, 248), rnd(12, 116), rnd(10, 26), rnd(3, 7), 0, 0, Math.PI * 2);
    x.fill();
  }
  return new THREE.CanvasTexture(c);
}

const earthMesh = new THREE.Mesh(
  new THREE.SphereGeometry(54, 36, 24),
  new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.72, metalness: 0.08 })
);
earthMesh.position.set(0, -55.2, -52);
trackGroup.add(earthMesh);

function planetTex(c1, c2) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = c1;
  x.fillRect(0, 0, 128, 128);
  for (let k = 0; k < 16; k++) {
    x.globalAlpha = 0.25 + Math.random() * 0.35;
    x.fillStyle = k % 3 ? c2 : c1;
    x.fillRect(0, rnd(0, 124), 128, rnd(4, 14));
  }
  x.globalAlpha = 1;
  return new THREE.CanvasTexture(c);
}
const spinners = [];
function bodySpace(r, c1, c2, x, y, z, ring) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(r, 24, 18),
    new THREE.MeshLambertMaterial({ map: planetTex(c1, c2), emissive: 0x1a1a33, fog: false })
  );
  g.add(body);
  spinners.push(body);
  if (ring) {
    const rg = new THREE.Mesh(
      new THREE.RingGeometry(r * 1.35, r * 2.1, 36),
      new THREE.MeshBasicMaterial({ color: ring, side: THREE.DoubleSide, transparent: true, opacity: 0.65, fog: false })
    );
    rg.rotation.x = Math.PI / 2.3;
    rg.rotation.y = 0.25;
    g.add(rg);
  }
  g.position.set(x, y, z);
  scene.add(g);
  return g;
}
bodySpace(8.5, '#cbd5e1', '#64748b', -44, 18, -165);
bodySpace(14, '#d9a066', '#a8693a', 52, 15, -175, 0xf5d6a0);
bodySpace(6.5, '#38bdf8', '#0284c7', -18, 28, -120);
bodySpace(4.2, '#f472b6', '#be185d', 24, 24, -105);

const menuOrbitRings = [];
for (let rIdx = 0; rIdx < 3; rIdx++) {
  const mr = new THREE.Mesh(
    new THREE.TorusGeometry(13 + rIdx * 5.5, 0.09, 10, 64),
    new THREE.MeshBasicMaterial({
      color: [0x22d3ee, 0xf472b6, 0xfbbf24][rIdx],
      transparent: true,
      opacity: 0.36
    })
  );
  mr.position.set(2.5, 3.2, -12 - rIdx * 8);
  mr.rotation.x = Math.PI * 0.35 + rIdx * 0.22;
  scene.add(mr);
  menuOrbitRings.push(mr);
}

function nebTex(col) {
  const c = document.createElement('canvas');
  c.width = c.height = 96;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(48, 48, 0, 48, 48, 48);
  g.addColorStop(0, col + 'cc');
  g.addColorStop(0.5, col + '55');
  g.addColorStop(1, col + '00');
  x.fillStyle = g;
  x.fillRect(0, 0, 96, 96);
  return new THREE.CanvasTexture(c);
}
const nebTexs = ['#38bdf8', '#e879f9', '#22d3ee', '#fbbf24'].map(nebTex);
const nebulae = [];
for (let k = 0; k < 10; k++) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: nebTexs[k % 4],
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    })
  );
  const sc = rnd(52, 90);
  s.scale.set(sc, sc * 0.62, 1);
  s.position.set(rnd(-85, 85), rnd(8, 46), -rnd(55, 155));
  scene.add(s);
  nebulae.push(s);
}

const deco = [];
const rockG = new THREE.DodecahedronGeometry(0.75, 0);
const crystG = new THREE.OctahedronGeometry(0.65, 0);
const rockM = M(0x7c6f64, { roughness: 0.95, metalness: 0 });
const crystM = [
  M(0x22d3ee, { emissive: 0x0ea5b7, emissiveIntensity: 0.95, roughness: 0.2 }),
  M(0xf472b6, { emissive: 0xbe185d, emissiveIntensity: 0.95, roughness: 0.2 })
];
const metalM = M(0xcbd5e1, { metalness: 0.8, roughness: 0.3 });
const panelM = M(0x1e3a8a, { metalness: 0.7, roughness: 0.25 });

for (let k = 0; k < 28; k++) {
  const g = new THREE.Group();
  const r = k % 3;
  if (r === 0) {
    const a = mesh(rockG, rockM, 0, 0, 0, false);
    a.scale.set(rnd(10, 28) / 10, rnd(8, 22) / 10, rnd(10, 24) / 10);
    g.add(a);
  } else if (r === 1) {
    for (let j = 0; j < 3; j++) {
      const c = mesh(crystG, crystM[(k + j) % 2], j * 0.7 - 0.7, (j % 2) * 0.3, 0, false);
      c.scale.set(0.72, 1.65 + j * 0.3, 0.72);
      g.add(c);
    }
  } else {
    g.add(
      mesh(new THREE.BoxGeometry(1.1, 1.1, 1.5), metalM, 0, 0, 0, false),
      mesh(new THREE.BoxGeometry(2.4, 0.06, 1.05), panelM, -1.8, 0, 0, false),
      mesh(new THREE.BoxGeometry(2.4, 0.06, 1.05), panelM, 1.8, 0, 0, false)
    );
  }
  const dz = -rnd(0, 130);
  g.position.set(trackCurveX(dz) + (k % 2 ? 1 : -1) * rnd(7, 20), earthSurfaceY(dz) + rnd(-2, 85) / 10, dz);
  g.userData.s = rnd(3, 12) / 10;
  scene.add(g);
  deco.push(g);
}

// ===== KARAKTER PEMAIN =====
const SUIT = M(0xf1f5f9, { roughness: 0.42, metalness: 0.18 });
const TRIM = M(0x2563eb, { metalness: 0.38, roughness: 0.32 });
const ACC = M(0xf97316, { metalness: 0.28, roughness: 0.36 });
const DARK = M(0x16254d, { metalness: 0.45, roughness: 0.38 });
const VISOR = M(0x082f49, { metalness: 0.9, roughness: 0.08, emissive: 0x22d3ee, emissiveIntensity: 0.7 });
const TRAIL = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

const player = new THREE.Group();
const rig = new THREE.Group();
const flames = [];
rig.rotation.y = Math.PI;
player.add(rig);

const ring = (r, t, mat, x, y, z) => mesh(new THREE.TorusGeometry(r, t, 8, 20).rotateX(Math.PI / 2), mat, x, y, z);

rig.add(
  mesh(new THREE.CylinderGeometry(0.45, 0.52, 0.95, 20), SUIT, 0, 1.3, 0),
  flat(mesh(new THREE.SphereGeometry(0.52, 18, 12), SUIT, 0, 0.86, 0), 1, 0.55, 0.85),
  flat(mesh(new THREE.SphereGeometry(0.5, 18, 12), SUIT, 0, 1.78, 0), 1.1, 0.5, 0.8),
  ring(0.5, 0.05, ACC, 0, 0.98, 0),
  ring(0.3, 0.07, TRIM, 0, 1.9, 0)
);

const backJetpack = new THREE.Group();
backJetpack.add(mesh(new THREE.BoxGeometry(0.8, 0.95, 0.38), TRIM, 0, 1.35, -0.5));
for (const s of [-1, 1]) {
  backJetpack.add(
    mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.85, 12), SUIT, s * 0.22, 1.35, -0.76),
    mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.2, 10), ACC, s * 0.22, 0.82, -0.68)
  );
  const f = mesh(new THREE.ConeGeometry(0.13, 0.52, 8).rotateX(Math.PI).translate(0, -0.26, 0), TRAIL, s * 0.22, 0.72, -0.68, false);
  backJetpack.add(f);
  flames.push(f);
}
rig.add(backJetpack);

const backWings = new THREE.Group();
for (const s of [-1, 1]) {
  const w = mesh(new THREE.BoxGeometry(1.35, 0.09, 0.5), ACC, s * 1.02, 1.58, -0.45, false);
  w.rotation.z = s * 0.28;
  w.rotation.y = -s * 0.25;
  backWings.add(w);
}
rig.add(backWings);

const backFins = new THREE.Group();
for (const s of [-1, 1]) {
  const fin = mesh(new THREE.BoxGeometry(0.12, 0.92, 0.6), TRIM, s * 0.56, 1.48, -0.45, false);
  fin.rotation.z = -s * 0.2;
  backFins.add(fin);
}
rig.add(backFins);

const backRing = new THREE.Group();
const gyroRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.055, 10, 28), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
gyroRing.position.set(0, 1.55, -0.45);
backRing.add(gyroRing);
rig.add(backRing);

const backCoil = new THREE.Group();
for (const s of [-1, 1]) {
  backCoil.add(mesh(new THREE.TorusGeometry(0.26, 0.06, 8, 18), ACC, s * 0.66, 1.5, -0.42, false));
}
rig.add(backCoil);

const head = new THREE.Group();
head.position.y = 2.45;
head.add(
  mesh(new THREE.SphereGeometry(0.58, 22, 16), SUIT),
  flat(mesh(new THREE.SphereGeometry(0.48, 20, 14), VISOR, 0, 0, 0.32), 1, 0.72, 0.72)
);
for (const sx of [-0.15, 0.15]) head.add(mesh(new THREE.SphereGeometry(0.055, 8, 6), TRAIL, sx, 0, 0.65, false));

const helmCrown = new THREE.Group();
helmCrown.add(mesh(new THREE.CylinderGeometry(0.52, 0.42, 0.26, 8), ACC, 0, 0.72, 0, false));
head.add(helmCrown);

const helmHalo = new THREE.Group();
const haloMesh = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 8, 24).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
haloMesh.position.set(0, 0.78, 0);
helmHalo.add(haloMesh);
head.add(helmHalo);

const helmCrest = new THREE.Group();
helmCrest.add(mesh(new THREE.ConeGeometry(0.22, 0.56, 8), ACC, 0, 0.78, 0.05, false));
head.add(helmCrest);

const helmCore = new THREE.Group();
helmCore.add(mesh(new THREE.OctahedronGeometry(0.24, 0), TRAIL, 0, 0.25, 0.6, false));
head.add(helmCore);

const helmDome = new THREE.Group();
for (const s of [-1, 1]) {
  const ear = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.14, 12), TRIM, s * 0.58, 0, 0);
  ear.rotation.z = Math.PI / 2;
  helmDome.add(ear);
}
head.add(helmDome);

function arm(x) {
  const g = new THREE.Group();
  g.position.set(x, 1.8, 0);
  g.add(
    mesh(new THREE.SphereGeometry(0.2, 10, 8), TRIM),
    mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.75, 10), SUIT, 0, -0.375, 0),
    ring(0.14, 0.03, TRIM, 0, -0.55, 0),
    mesh(new THREE.SphereGeometry(0.18, 10, 8), ACC, 0, -0.82, 0)
  );
  g.rotation.z = x < 0 ? -0.12 : 0.12;
  return g;
}
function leg(x) {
  const g = new THREE.Group();
  g.position.set(x, 0.9, 0);
  g.add(
    mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.72, 12), SUIT, 0, -0.36, 0),
    ring(0.17, 0.03, TRIM, 0, -0.4, 0),
    mesh(new THREE.BoxGeometry(0.36, 0.2, 0.6), DARK, 0, -0.78, 0.08),
    mesh(new THREE.BoxGeometry(0.38, 0.06, 0.62), ACC, 0, -0.87, 0.08)
  );
  return g;
}
const armL = arm(-0.68), armR = arm(0.68), legL = leg(-0.26), legR = leg(0.26);
rig.add(head, armL, armR, legL, legR);

const shieldMesh = new THREE.Mesh(
  new THREE.SphereGeometry(1.75, 18, 12),
  new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.24 })
);
shieldMesh.position.y = 1.55;
shieldMesh.visible = false;
player.add(shieldMesh);

const charAuraRing = new THREE.Mesh(
  new THREE.RingGeometry(0.85, 1.05, 28).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
);
charAuraRing.position.y = 0.06;
player.add(charAuraRing);

scene.add(player);

function applyCharModel(charId) {
  const ch = CHARS.find(c => c.id === charId) || CHARS[0];
  SUIT.color.setHex(ch.suit);
  TRIM.color.setHex(ch.trim);
  ACC.color.setHex(ch.accent);
  VISOR.color.setHex(ch.visor);
  VISOR.emissive.setHex(ch.emissive);
  TRAIL.color.setHex(ch.trail);
  gyroRing.material.color.setHex(ch.trail);
  haloMesh.material.color.setHex(ch.accent);
  charAuraRing.material.color.setHex(ch.trail);

  backJetpack.visible = ch.backStyle === 'jetpack';
  backWings.visible = ch.backStyle === 'wings';
  backFins.visible = ch.backStyle === 'fins';
  backRing.visible = ch.backStyle === 'ring';
  backCoil.visible = ch.backStyle === 'coil';

  helmCrown.visible = ch.helmStyle === 'crown';
  helmHalo.visible = ch.helmStyle === 'halo';
  helmCrest.visible = ch.helmStyle === 'crest';
  helmCore.visible = ch.helmStyle === 'core';
  helmDome.visible = ch.helmStyle === 'dome';

  const sc = 0.96 + ch.powerLevel * 0.055;
  rig.scale.setScalar(sc);

  $('activeCharSummary').textContent = `Karakter: ${ch.name} (${ch.tier})`;
}

// ===== ALIEN PENGEJAR & ALIEN RAKSASA =====
const alien = new THREE.Group();
const alienRig = new THREE.Group();
alienRig.rotation.y = Math.PI;
alien.add(alienRig);

const alienSkin = M(0x15803d, { roughness: 0.34, metalness: 0.28, emissive: 0x052e16, emissiveIntensity: 0.6, transparent: true, opacity: 1 });
const alienArmor = M(0x1e1b4b, { roughness: 0.38, metalness: 0.65, transparent: true, opacity: 1 });
const alienJawMat = M(0x450a0a, { roughness: 0.5, metalness: 0.2, transparent: true, opacity: 1 });
const alienEyeMat = new THREE.MeshBasicMaterial({ color: 0xff2a55, transparent: true, opacity: 1 });
const fangMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 1 });

alienRig.add(
  flat(mesh(new THREE.CylinderGeometry(0.56, 0.36, 1.18, 16), alienSkin, 0, 1.28, 0), 1.15, 1, 0.92),
  mesh(new THREE.BoxGeometry(0.76, 0.56, 0.48), alienArmor, 0, 1.56, 0.04)
);
for (let sp = 0; sp < 3; sp++) {
  const spike = mesh(new THREE.ConeGeometry(0.11, 0.45, 7), fangMat, 0, 1.75 - sp * 0.28, -0.36, false);
  spike.rotation.x = -0.85;
  alienRig.add(spike);
}

const alienHead = new THREE.Group();
alienHead.position.set(0, 2.38, 0.14);

const upperCranium = flat(mesh(new THREE.SphereGeometry(0.66, 20, 16), alienSkin, 0, 0.2, -0.14), 0.95, 1.08, 1.48);
upperCranium.rotation.x = 0.18;
alienHead.add(
  upperCranium,
  flat(mesh(new THREE.SphereGeometry(0.16, 10, 8), alienEyeMat, -0.26, 0.1, 0.52), 1.35, 0.72, 0.55),
  flat(mesh(new THREE.SphereGeometry(0.16, 10, 8), alienEyeMat, 0.26, 0.1, 0.52), 1.35, 0.72, 0.55)
);
for (const s of [-1, 1]) {
  const horn = mesh(new THREE.ConeGeometry(0.09, 0.65, 8), alienArmor, s * 0.44, 0.55, -0.15, false);
  horn.rotation.z = -s * 0.45;
  horn.rotation.x = -0.3;
  alienHead.add(horn);
}

const alienJaw = new THREE.Group();
alienJaw.position.set(0, -0.12, 0.18);
alienJaw.add(flat(mesh(new THREE.BoxGeometry(0.56, 0.22, 0.68), alienJawMat, 0, -0.06, 0.12), 0.9, 1, 1));
for (let f = -2; f <= 2; f++) {
  alienJaw.add(mesh(new THREE.ConeGeometry(0.045, 0.2, 6), fangMat, f * 0.11, 0.08, 0.35, false));
}
alienHead.add(alienJaw);
alienRig.add(alienHead);

function makeAlienArm(x) {
  const g = new THREE.Group();
  g.position.set(x, 1.78, 0.04);
  g.add(
    mesh(new THREE.SphereGeometry(0.24, 12, 10), alienArmor),
    mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.88, 10), alienSkin, 0, -0.44, 0.05)
  );
  for (let c = -1; c <= 1; c++) {
    const claw = mesh(new THREE.ConeGeometry(0.055, 0.34, 6).rotateX(Math.PI * 0.7), fangMat, c * 0.1, -0.96, 0.22, false);
    g.add(claw);
  }
  return g;
}
function makeAlienLeg(x) {
  const g = new THREE.Group();
  g.position.set(x, 0.78, 0);
  g.add(
    mesh(new THREE.SphereGeometry(0.24, 10, 8), alienArmor),
    mesh(new THREE.CylinderGeometry(0.21, 0.15, 0.82, 10), alienSkin, 0, -0.41, 0),
    mesh(new THREE.BoxGeometry(0.36, 0.18, 0.56), alienArmor, 0, -0.82, 0.1)
  );
  return g;
}
const alienArmL = makeAlienArm(-0.76);
const alienArmR = makeAlienArm(0.76);
const alienLegL = makeAlienLeg(-0.28);
const alienLegR = makeAlienLeg(0.28);
alienRig.add(alienArmL, alienArmR, alienLegL, alienLegR);

alien.visible = false;
scene.add(alien);

function setAlienOpacity(op) {
  alienSkin.opacity = op;
  alienArmor.opacity = op;
  alienJawMat.opacity = op;
  alienEyeMat.opacity = op;
  fangMat.opacity = op;
  alien.visible = op > 0.02;
}

// ===== GERBANG (CACHE TEKSTUR), KOIN, RINTANGAN & ORB =====
function wrap(ctx, text, maxW) {
  const lines = [];
  let cur = '';
  for (const w of String(text).split(' ')) {
    const t = cur ? cur + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = t;
    }
  }
  lines.push(cur);
  return lines;
}

const texCache = new Map();
function labelTex(text, i) {
  const key = `${i}:${text}`;
  if (texCache.has(key)) return texCache.get(key);

  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 512, 512);
  x.fillStyle = CSS[i];
  x.fillRect(0, 0, 512, 76);
  x.fillStyle = '#ffffff';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = "800 54px 'Trebuchet MS',sans-serif";
  x.fillText('ABC'[i], 256, 39);

  x.fillStyle = '#16254d';
  let fs = 112;
  let lines = [text];
  for (; fs > 28; fs -= 4) {
    x.font = `800 ${fs}px 'Trebuchet MS',sans-serif`;
    lines = wrap(x, text, 445);
    if (lines.length * fs * 1.18 <= 395 && lines.every(l => x.measureText(l).width <= 445)) break;
  }
  const lh = fs * 1.18;
  const y0 = 294 - ((lines.length - 1) * lh) / 2;
  lines.forEach((l, k) => x.fillText(l, 256, y0 + k * lh));

  const t = new THREE.CanvasTexture(c);
  if (texCache.size > 90) {
    const firstKey = texCache.keys().next().value;
    texCache.get(firstKey)?.dispose();
    texCache.delete(firstKey);
  }
  texCache.set(key, t);
  return t;
}

let gate = null;
function spawnGate(q) {
  removeGate();
  const g = new THREE.Group();
  g.userData = { fr: [], fc: [], dead: [] };
  q.o.forEach((txt, i) => {
    const panel = new THREE.Group();
    panel.position.set(LANES[i], 0, 0);
    panel.userData.baseX = LANES[i];

    const f = mesh(new THREE.BoxGeometry(3, 3.3, 0.4), M(COL[i]), 0, 1.9, 0);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(2.65, 2.75),
      new THREE.MeshBasicMaterial({ map: labelTex(txt, i) })
    );
    face.position.set(0, 1.8, 0.21);
    panel.add(f, face);
    g.add(panel);
    g.userData.fr.push(f);
    g.userData.fc.push(face);
  });
  for (const x of [-5.1, 5.1]) {
    g.add(mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.2, 10), M(0x16254d), x, 2.1, 0));
  }
  g.add(mesh(new THREE.BoxGeometry(10.8, 0.5, 0.5), M(0x16254d), 0, 4.3, 0));
  const gz = -96;
  g.position.set(trackCurveX(gz), earthSurfaceY(gz), gz);
  trackGroup.add(g);
  gate = g;
}

function removeGate() {
  if (!gate) return;
  gate.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
  });
  trackGroup.remove(gate);
  gate = null;
}

const coins = [];
const cg = new THREE.CylinderGeometry(0.46, 0.46, 0.14, 18).rotateX(Math.PI / 2);
const cm = M(0xffc107, { metalness: 0.8, roughness: 0.25, emissive: 0xb8860b, emissiveIntensity: 0.45 });
let coinLane = 1;

function spawnCoins() {
  const L = rnd(0, 2);
  coinLane = L;
  for (let k = 0; k < 5; k++) {
    const cz = -20 - k * 6.5;
    const c = mesh(cg, cm, trackCurveX(cz) + LANES[L], earthSurfaceY(cz) + 1.1, cz, false);
    c.userData = { lane: L, prevZ: cz };
    trackGroup.add(c);
    coins.push(c);
  }
}
function clearCoins() {
  coins.forEach(c => trackGroup.remove(c));
  coins.length = 0;
}

const pg = new THREE.SphereGeometry(0.12, 6, 4);
const mGold = new THREE.MeshBasicMaterial({ color: 0xffd84d });
const mGreen = new THREE.MeshBasicMaterial({ color: 0x34d399 });
const mOrange = new THREE.MeshBasicMaterial({ color: 0xfb7185 });
const parts = [];

function burst(x, y, z, mat, n = 18) {
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(pg, mat);
    m.position.set(x, y, z);
    m.userData = {
      v: new THREE.Vector3((Math.random() - 0.5) * 7, Math.random() * 5.5 + 1.5, (Math.random() - 0.5) * 7),
      l: 0.75
    };
    scene.add(m);
    parts.push(m);
  }
}

// Rintangan:
// - 'rock': Batu Lava + cincin api lantai -> wajib LONCAT (W / ↑) jika lewat jalur ini
// - 'lowGate': Palang Laser Atas bertiang -> wajib TUNDUK (S / ↓) jika lewat jalur ini
// - 'pulseGate': Penghalang Energi Berdenyut -> bisa dilewati dengan LONCAT (W / ↑) atau DASH (Shift / E)
const obs = [], orbs = [];
const lavaM = M(0xff4500, { emissive: 0xff2200, emissiveIntensity: 1.0, roughness: 0.45 });
const lavaRingM = new THREE.MeshBasicMaterial({ color: 0xff9500, transparent: true, opacity: 0.55 });
const beamM = new THREE.MeshBasicMaterial({ color: 0xff2d55 });
const pulseM = M(0xa855f7, { emissive: 0x7e22ce, emissiveIntensity: 0.95, roughness: 0.3 });
const postObsM = M(0x334155, { metalness: 0.7, roughness: 0.3 });
const warnM = new THREE.MeshBasicMaterial({ color: 0xff2d55, transparent: true, opacity: 0.38 });

const rockObsG = new THREE.DodecahedronGeometry(0.85, 0);
const postObsG = new THREE.CylinderGeometry(0.14, 0.14, 2.8, 8);
const beamObsG = new THREE.BoxGeometry(2.9, 0.36, 0.24);
const pulseObsG = new THREE.BoxGeometry(2.7, 0.95, 0.36);
const orbG = new THREE.IcosahedronGeometry(0.58, 0);

const orbM = {
  slow: M(0x22d3ee, { emissive: 0x0ea5b7, emissiveIntensity: 1, roughness: 0.2 }),
  hint: M(0x34d399, { emissive: 0x10b981, emissiveIntensity: 1, roughness: 0.2 }),
  magnet: M(0xf472b6, { emissive: 0xdb2777, emissiveIntensity: 1, roughness: 0.2 }),
  pulse: M(0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 1, roughness: 0.2 })
};

function makeObs(type, lane, z) {
  const g = new THREE.Group();
  g.userData = { type, lane, hit: false, prevZ: z };
  if (type === 'rock') {
    const r = mesh(rockObsG, lavaM, 0, 0.78, 0);
    r.scale.set(1.45, 1.15, 1.25);
    const ringFloor = new THREE.Mesh(new THREE.RingGeometry(0.65, 1.35, 20).rotateX(-Math.PI / 2), lavaRingM);
    ringFloor.position.y = 0.04;
    g.add(r, ringFloor);
  } else if (type === 'lowGate') {
    for (const sx of [-1, 1]) g.add(mesh(postObsG, postObsM, sx * 1.4, 1.4, 0));
    g.add(mesh(beamObsG, beamM, 0, 1.72, 0, false));
    const w = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.55), warnM);
    w.rotation.x = -Math.PI / 2;
    w.position.y = 0.03;
    g.add(w);
  } else {
    g.add(mesh(pulseObsG, pulseM, 0, 0.55, 0, false));
  }
  g.position.set(trackCurveX(z) + LANES[lane], earthSurfaceY(z), z);
  trackGroup.add(g);
  obs.push(g);
}

function spawnObstacles() {
  const otherLanes = [0, 1, 2].filter(l => l !== coinLane);
  const laneA = otherLanes[0] ?? 0;
  const laneB = otherLanes[1] ?? ((coinLane + 1) % 3);

  makeObs('rock', laneA, -28);
  makeObs('lowGate', laneB, -42);

  if (S.diff === 'sulit' || S.i >= 2) {
    makeObs(S.i % 2 === 0 ? 'pulseGate' : 'rock', coinLane, -58);
  }
}

function spawnOrb() {
  if (Math.random() > 0.65) return;
  const pool = ['slow', 'hint', 'magnet', 'pulse'];
  const type = pool[rnd(0, pool.length - 1)];
  const oz = -62;
  const o = mesh(orbG, orbM[type], trackCurveX(oz) + LANES[coinLane], earthSurfaceY(oz) + 1.25, oz, false);
  o.userData = { type, lane: coinLane, prevZ: oz };
  trackGroup.add(o);
  orbs.push(o);
}

function clearObs() {
  obs.forEach(o => trackGroup.remove(o));
  obs.length = 0;
  orbs.forEach(o => trackGroup.remove(o));
  orbs.length = 0;
}

function useHint() {
  if (!gate || S.phase !== 'run') return say('💡 Petunjuk datang terlambat!', '#67e8f9');
  const q = S.qs[S.i];
  const dead = gate.userData.dead || (gate.userData.dead = []);
  const wrong = [0, 1, 2].filter(i => i !== q.a && !dead.includes(i));
  if (!wrong.length) return;
  const idx = wrong[rnd(0, wrong.length - 1)];
  const f = gate.userData.fc[idx];
  dead.push(idx);
  gate.userData.fr[idx].material.color.set(0x64748b);
  f.material.map = labelTex('✕', idx);
  f.material.needsUpdate = true;
  say('💡 Satu jawaban salah dicoret!', '#34d399');
}

function collectOrb(type) {
  sfx('shield');
  burst(player.position.x, player.position.y + 1.5, PZ, mGreen, 14);
  if (type === 'slow') {
    S.slow = 6;
    say('⏳ Waktu melambat 6 detik!', '#67e8f9');
  } else if (type === 'hint') {
    useHint();
  } else if (type === 'magnet') {
    S.magnet = 7;
    say('🧲 Magnet Koin aktif 7 detik!', '#f472b6');
  } else {
    for (let i = obs.length - 1; i >= 0; i--) {
      trackGroup.remove(obs[i]);
      obs.splice(i, 1);
    }
    S.alienActive = false;
    setAlienOpacity(0);
    S.score += Math.round(15 * D().m);
    say('⚡ Rintangan dibersihkan & Alien terhalau!', '#ffd84d');
  }
  hud();
}

function summonAlien() {
  S.alienActive = true;
  S.alienIdleTimer = 7.5;
  alien.scale.setScalar(0.92);
  alien.position.z = 7.6;
  alien.position.x = trackCurveX(7.6) + laneOffset;
  alien.position.y = earthSurfaceY(7.6);
  setAlienOpacity(1);
}

function banishAlienStep() {
  if (!S.alienActive) return;
  S.alienActive = false;
  setAlienOpacity(0);
  say('✅ Jawaban benar! Alien mundur dan menghilang!', '#34d399');
}

function hitObs(o) {
  o.userData.hit = true;
  burst(player.position.x, player.position.y + 1.5, PZ, mOrange, 20);
  if (S.shield) {
    S.shield = false;
    say('🛡️ Perisai menahan tabrakan!', '#93c5fd');
    sfx('shield');
  } else {
    S.lives--;
    S.streak = 0;
    S.shake = 0.75;
    sfx('bad');
    hud();
    if (S.lives <= 0) {
      triggerGiantAlienEat();
      return;
    }
    say(
      o.userData.type === 'rock'
        ? '💥 Kena Batu Lava! Tekan W / ↑ untuk melompat.'
        : o.userData.type === 'pulseGate'
          ? '💥 Kena Energi Ungu! Loncat (W / ↑) atau Dash (Shift) untuk lewat.'
          : '💥 Kena Palang Laser Atas! Tahan S / ↓ untuk merunduk.',
      '#fb7185'
    );
    summonAlien();
  }
  hud();
}

// ===== STATE, WALLET KOIN & ALUR GAME =====
let S = { active: false, paused: false, chompPhase: false };
let playerName = 'Penjelajah';
let cat = ls.g('lpCat', 'campur');
let diff = ls.g('lpDiff', 'sedang');
let wallet = ls.g('lpWallet', 0);
let unlockedChars = ls.g('lpUnlockedChars', ['vortex']);
let selectedChar = ls.g('lpSelectedChar', 'vortex');
if (!unlockedChars.includes('vortex')) unlockedChars.unshift('vortex');

const D = () => DIFF[S.diff || diff];
const mult = () => Math.min(1 + Math.floor(S.streak / 3), 4);
const say = (t, c) => {
  const m = $('msg');
  m.textContent = t;
  m.style.color = c || '#f8fafc';
  m.classList.toggle('hidden', !t);
};

function saveWalletAndChars() {
  ls.s('lpWallet', wallet);
  ls.s('lpUnlockedChars', unlockedChars);
  ls.s('lpSelectedChar', selectedChar);
}

function updateWalletUI() {
  $('walletCoins').textContent = wallet;
  $('charPageCoins').textContent = wallet;
  const rk = ls.g('lpRank', []);
  $('bestBadge').textContent = `🏆 Rekor: ${rk.length ? rk[0].s : 0}`;
}

function renderCharPage() {
  updateWalletUI();
  const ch = CHARS.find(c => c.id === selectedChar) || CHARS[0];
  const isUnlocked = unlockedChars.includes(ch.id);

  $('charSvgPreview').innerHTML = charSvg(ch);
  $('previewName').textContent = ch.name;
  $('previewSpec').textContent = `${ch.tier} · ${ch.styleLabel}`;
  $('previewStatus').textContent = isUnlocked
    ? 'Status: Terbuka (Siap dipakai)'
    : `Terkunci · Harga: ${ch.cost} 🪙`;
  $('previewStatus').style.color = isUnlocked ? '#34d399' : '#ffd84d';

  const ub = $('unlockCharBtn');
  if (!isUnlocked) {
    ub.classList.remove('hidden');
    const canAfford = wallet >= ch.cost;
    ub.textContent = canAfford ? `Buka (${ch.cost} 🪙)` : `Butuh ${ch.cost} 🪙`;
    ub.disabled = !canAfford;
    ub.style.opacity = canAfford ? '1' : '0.55';
    ub.onclick = () => {
      if (wallet < ch.cost) return;
      wallet -= ch.cost;
      unlockedChars.push(ch.id);
      applyCharModel(ch.id);
      saveWalletAndChars();
      sfx('unlock');
      renderCharPage();
    };
  } else {
    ub.classList.add('hidden');
  }

  const roster = $('charRoster');
  roster.innerHTML = '';
  CHARS.forEach(item => {
    const ok = unlockedChars.includes(item.id);
    const active = selectedChar === item.id;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'roster-item' + (active ? ' on' : '') + (!ok ? ' locked' : '');
    b.innerHTML = `<span><span class="roster-title">${esc(item.name)}</span><span class="roster-sub">${esc(item.tier)}</span></span><span>${ok ? (active ? '✓' : 'Buka') : `🔒 ${item.cost}`}</span>`;
    b.onclick = () => {
      selectedChar = item.id;
      if (ok) {
        applyCharModel(item.id);
        saveWalletAndChars();
      }
      renderCharPage();
    };
    roster.appendChild(b);
  });
}

function hud() {
  $('prog').textContent = `Soal ${Math.min(S.i + 1, S.qs.length)}/${S.qs.length}`;
  $('lives').textContent = '♥'.repeat(S.lives) + '♡'.repeat(Math.max(0, LIVES - S.lives));
  $('qTimer').textContent = Math.max(0, Math.ceil(S.qTime || 0));
  $('dashBar').textContent = `${Math.round((dashCd <= 0 ? 1 : 1 - dashCd / DASH_MAX_CD) * 100)}%`;
  $('shield').classList.toggle('hidden', !S.shield);
  shieldMesh.visible = !!S.shield;
  $('coins').textContent = S.coins;
  $('score').textContent = S.score;
}

function showScreen(id) {
  ['start', 'charPage', 'how', 'about', 'rank', 'end', 'pause'].forEach(x => $(x).classList.toggle('hidden', x !== id));
  if (id === 'start') {
    trackGroup.visible = false;
    updateWalletUI();
  }
  if (id === 'charPage') renderCharPage();
}
function hideAll() {
  ['start', 'charPage', 'how', 'about', 'rank', 'end', 'pause'].forEach(x => $(x).classList.add('hidden'));
}
function showHome() {
  S.active = false;
  S.paused = false;
  S.chompPhase = false;
  S.alienActive = false;
  player.visible = true;
  player.scale.set(1, 1, 1);
  alien.scale.setScalar(0.92);
  setAlienOpacity(0);
  removeGate();
  clearCoins();
  clearObs();
  $('top').classList.add('off');
  $('bottom').classList.add('off');
  showScreen('start');
}

function startGame() {
  if (!unlockedChars.includes(selectedChar)) {
    selectedChar = unlockedChars[0] || 'vortex';
    applyCharModel(selectedChar);
    saveWalletAndChars();
  }

  ensureAudio();
  startMusicLoop();

  removeGate();
  clearCoins();
  clearObs();
  trackGroup.visible = true;
  player.visible = true;
  player.scale.set(1, 1, 1);
  playerName = $('nameInput').value.trim() || 'Penjelajah';
  ls.s('lpName', $('nameInput').value.trim());
  $('hint').textContent = '← → / A D / 1 2 3 jalur · W loncat · S tunduk · Shift dash';

  S = {
    active: true,
    paused: false,
    chompPhase: false,
    chompTimer: 0,
    cat,
    diff,
    qs: build(cat, diff),
    i: 0,
    lives: LIVES,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    coins: 0,
    shield: false,
    wrong: [],
    lane: 1,
    phase: 'run',
    wait: 0,
    speed: DIFF[diff].sp,
    shake: 0,
    slow: 0,
    magnet: 0,
    qTime: DIFF[diff].time,
    bonus: false,
    alienActive: false,
    alienIdleTimer: 0,
    pwTxt: ''
  };

  alien.scale.setScalar(0.92);
  setAlienOpacity(0);
  jy = 0;
  jv = 0;
  duck = false;
  duckT = 0;
  dashCd = 0;
  dashBoost = 0;
  laneOffset = LANES[1];
  player.position.set(trackCurveX(PZ) + laneOffset, earthSurfaceY(PZ), PZ);

  hideAll();
  $('top').classList.remove('off');
  $('bottom').classList.remove('off');
  nextQuestion();
}

function nextQuestion() {
  if (S.i >= S.qs.length || S.lives <= 0) return endGame();
  const q = S.qs[S.i];
  S.bonus = S.i % 5 === 4;
  S.qTime = D().time;
  $('q').textContent = (S.bonus ? '⚡ BONUS ×2 · ' : '') + q.q;
  $('q').classList.remove('hidden');
  $('q').style.background = S.bonus
    ? 'linear-gradient(135deg,#fb923c,#ef4444)'
    : 'linear-gradient(135deg,#ffd84d,#f59e0b)';
  $('q').style.color = S.bonus ? '#ffffff' : '#080c22';

  say(
    S.bonus
      ? '⚡ SOAL BONUS! Poin ×2, laju lebih cepat!'
      : S.streak >= 3
        ? `🔥 Streak ${S.streak}! Skor ×${mult()}`
        : '',
    S.bonus ? '#fda4af' : '#34d399'
  );

  S.speed = D().sp + S.i * 0.55;
  spawnGate(q);
  spawnCoins();
  spawnObstacles();
  spawnOrb();
  S.phase = 'run';
  hud();
}

function triggerGiantAlienEat() {
  S.active = false;
  S.chompPhase = true;
  S.chompTimer = 1.9;
  S.shake = 1.2;
  removeGate();
  clearCoins();
  clearObs();
  sfx('chomp');
  say('👾 ALIEN RAKSASA MENERKAM KARAKTERMU!', '#fb7185');

  alien.visible = true;
  setAlienOpacity(1);
  alien.scale.setScalar(2.35);
  alien.position.set(player.position.x, player.position.y + 0.2, PZ + 4.8);
}

function resolve(timedOut = false) {
  const q = S.qs[S.i];
  const fr = gate ? gate.userData.fr : [];
  fr.forEach((f, i) => f.material.color.set(i === q.a ? 0x34d399 : 0x64748b));

  if (!timedOut && S.lane === q.a) {
    S.streak++;
    S.correct++;
    S.bestStreak = Math.max(S.bestStreak, S.streak);
    const gain = Math.round(10 * mult() * D().m * (S.bonus ? 2 : 1));
    S.score += gain;
    burst(player.position.x, player.position.y + 2, PZ, mGreen);
    sfx('ok');
    if (S.alienActive) {
      banishAlienStep();
    } else {
      say(`Benar! +${gain} — ${q.e}`, '#34d399');
    }
  } else {
    if (!timedOut && fr[S.lane]) fr[S.lane].material.color.set(0xf43f5e);
    S.streak = 0;
    S.wrong.push({ q: q.q, a: q.o[q.a] });
    if (S.shield) {
      S.shield = false;
      say(`🛡️ Perisai melindungimu! Jawaban: ${q.o[q.a]} — ${q.e}`, '#93c5fd');
      sfx('shield');
    } else {
      S.lives--;
      S.shake = 0.65;
      sfx('bad');
      hud();
      if (S.lives <= 0) {
        triggerGiantAlienEat();
        return;
      }
      say(
        timedOut ? `⏱ Waktu habis! Alien muncul mengejar — ${q.e}` : `Salah! Alien muncul mengejar — ${q.e}`,
        '#fb7185'
      );
      summonAlien();
    }
  }

  S.phase = 'fb';
  S.wait = 2.4;
  hud();
}

function grab(c) {
  trackGroup.remove(c);
  S.coins++;
  wallet++;
  saveWalletAndChars();
  S.score += Math.round(5 * D().m);
  sfx('coin');
  burst(c.position.x, c.position.y + 0.5, c.position.z, mGold, 8);
  if (S.coins % 10 === 0) {
    if (S.lives < LIVES) {
      S.lives++;
      say('🪙 10 koin! Nyawa +1 ♥', '#fb7185');
    } else {
      S.shield = true;
      say('🪙 10 koin! Perisai aktif 🛡️', '#93c5fd');
    }
    sfx('shield');
  }
  hud();
}

function endGame() {
  S.active = false;
  S.chompPhase = false;
  S.alienActive = false;
  player.visible = true;
  player.scale.set(1, 1, 1);
  alien.scale.setScalar(0.92);
  setAlienOpacity(0);
  removeGate();
  clearCoins();
  clearObs();
  sfx('end');

  const catName = (CATS.find(c => c[0] === S.cat) || [])[1] || 'Campuran';
  const rk = ls.g('lpRank', []);
  rk.push({ n: playerName, s: S.score, c: `${catName} · ${D().n}` });
  rk.sort((a, b) => b.s - a.s);
  ls.s('lpRank', rk.slice(0, 6));

  const pct = S.correct / Math.max(1, S.qs.length);
  const g = pct >= 0.9 ? 'A' : pct >= 0.7 ? 'B' : pct >= 0.5 ? 'C' : 'D';
  $('endTitle').textContent = (S.lives <= 0 ? 'Diterkam Alien — ' : 'Rapor ') + playerName;
  $('grade').textContent = g;
  $('endMsg').textContent =
    S.lives <= 0
      ? 'Alien Raksasa menerkam karaktermu. Ayo coba lagi dan jawab benar agar alien menghilang!'
      : {
          A: 'Luar biasa! Kamu menguasai materinya.',
          B: 'Bagus! Sedikit lagi sempurna.',
          C: 'Lumayan. Pelajari lagi lalu coba ulang.',
          D: 'Jangan menyerah. Ulangi dan perhatikan penjelasannya.'
        }[g];

  $('fScore').textContent = S.score;
  $('fCorrect').textContent = `${S.correct}/${S.qs.length}`;
  $('fCoins').textContent = S.coins;
  $('fStreak').textContent = S.bestStreak;

  $('review').innerHTML = S.wrong.length
    ? '<b>Perlu dipelajari lagi:</b><br>' +
      S.wrong
        .slice(0, 4)
        .map(w => `• ${esc(w.q)} → <b>${esc(w.a)}</b>`)
        .join('<br>')
    : '<b>Semua jawabanmu benar! 🎉</b>';

  $('q').classList.add('hidden');
  say('');
  $('top').classList.add('off');
  $('bottom').classList.add('off');
  showScreen('end');
}

function togglePause() {
  if (!S.active) return;
  S.paused = !S.paused;
  showScreen(S.paused ? 'pause' : '');
}

// ===== STEP 1 INTRO TIMER =====
let introDone = false;
let introProgress = 0;
function finishIntro() {
  if (introDone) return;
  introDone = true;
  $('intro').classList.add('hidden');
  trackGroup.visible = false;
  showScreen('start');
}
$('skipIntroBtn').onclick = finishIntro;

// ===== KONTROL, LONCAT, TUNDUK & DASH =====
let jy = 0, jv = 0, duck = false, duckT = 0;
let dashCd = 0, dashBoost = 0;
const DASH_MAX_CD = 1.6;

function jump() {
  if (S.active && !S.paused && jy === 0 && jv <= 0) {
    jv = 9.6;
    duck = false;
    duckT = 0;
    sfx('jump');
  }
}
function startDuck() {
  if (S.active && !S.paused) {
    if (!duck && jy === 0) sfx('duck');
    duck = true;
    duckT = 0.75;
  }
}
function move(d) {
  if (S.active && !S.paused) S.lane = Math.max(0, Math.min(2, S.lane + d));
}
function triggerDash() {
  if (S.active && !S.paused && dashCd <= 0) {
    dashCd = DASH_MAX_CD;
    dashBoost = 0.25;
    sfx('dash');
  }
}

addEventListener('keydown', e => {
  if (['ArrowLeft', 'a', 'A'].includes(e.key)) move(-1);
  if (['ArrowRight', 'd', 'D'].includes(e.key)) move(1);
  if (['1', '2', '3'].includes(e.key) && S.active && !S.paused) S.lane = +e.key - 1;
  if (['w', 'W', 'ArrowUp'].includes(e.key)) jump();
  if (['s', 'S', 'ArrowDown'].includes(e.key)) startDuck();
  if (['Shift', 'e', 'E'].includes(e.key)) triggerDash();
  if (['p', 'P', 'Escape'].includes(e.key)) togglePause();
});

addEventListener('keyup', e => {
  if (['s', 'S', 'ArrowDown'].includes(e.key)) duck = false;
});

let sx0 = 0, sy0 = 0, lastTap = 0;
renderer.domElement.addEventListener('pointerdown', e => {
  sx0 = e.clientX;
  sy0 = e.clientY;
});
renderer.domElement.addEventListener('pointerup', e => {
  if (!S.active || S.paused) return;
  const now = performance.now();
  if (now - lastTap < 260) triggerDash();
  lastTap = now;

  const dy = e.clientY - sy0;
  if (dy < -42) jump();
  else if (dy > 42) startDuck();
  else move(e.clientX < innerWidth / 2 ? -1 : 1);
});

function chips(id, items, get, set) {
  const el = $(id);
  if (!el) return;
  el.innerHTML = '';
  items.forEach(([k, n]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (get() === k ? ' on' : '');
    b.textContent = n;
    b.onclick = () => {
      set(k);
      chips(id, items, get, set);
      if ($('modeNote')) $('modeNote').textContent = DIFF[diff].note;
    };
    el.appendChild(b);
  });
}

applyCharModel(selectedChar);
updateWalletUI();
chips('cats', CATS, () => cat, k => {
  cat = k;
  ls.s('lpCat', k);
});
chips(
  'diffs',
  Object.entries(DIFF).map(([k, v]) => [k, v.n]),
  () => diff,
  k => {
    diff = k;
    ls.s('lpDiff', k);
  }
);
chips('musics', MUSIC_TRACKS, () => musicTrack, k => {
  musicTrack = k;
  ls.s('lpMusic', k);
  ensureAudio();
  if (k === 'none') {
    stopMusicLoop();
  } else if (!muted) {
    startMusicLoop();
  }
});
$('modeNote').textContent = DIFF[diff].note;

$('nameInput').value = ls.g('lpName', '');
$('nameInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') startGame();
  e.stopPropagation();
});

$('openCharBtn').onclick = () => showScreen('charPage');
$('closeCharBtn').onclick = () => showScreen('start');
$('startBtn').onclick = startGame;
$('againBtn').onclick = startGame;
$('homeBtn').onclick = showHome;
$('quitBtn').onclick = showHome;
$('howBtn').onclick = () => showScreen('how');
$('aboutBtn').onclick = () => showScreen('about');
$('rankBtn').onclick = () => {
  const rk = ls.g('lpRank', []);
  $('rankList').innerHTML = rk.length
    ? rk.map(r => `<li><b>${esc(r.n)}</b> — ${r.s} (${esc(r.c)})</li>`).join('')
    : '<li>Belum ada skor. Ayo main!</li>';
  showScreen('rank');
};
document.querySelectorAll('.backBtn').forEach(b => {
  b.onclick = () => showScreen('start');
});
$('pauseBtn').onclick = togglePause;
$('resumeBtn').onclick = togglePause;
$('muteBtn').onclick = () => {
  muted = !muted;
  $('muteBtn').textContent = muted ? '🔇' : '🔊';
  if (muted) {
    stopMusicLoop();
  } else {
    ensureAudio();
    startMusicLoop();
  }
};

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ===== LOOP UTAMA =====
const clock = new THREE.Clock();
let t = 0;
let laneOffset = 0;

function crossedPlayerZ(prevZ, curZ) {
  return (prevZ <= PZ + 0.9 && curZ >= PZ - 0.9) || Math.abs(curZ - PZ) < 0.8;
}

function update(dt) {
  if (S.paused) return;
  t += dt;

  if (!introDone) {
    introProgress = Math.min(100, introProgress + dt * 42);
    $('introFill').style.width = `${introProgress}%`;
    if (introProgress >= 100) finishIntro();
  }

  if (dashCd > 0) dashCd = Math.max(0, dashCd - dt);
  if (dashBoost > 0) dashBoost = Math.max(0, dashBoost - dt);

  const spd = S.active
    ? S.speed * (S.slow > 0 ? 0.62 : 1) * (S.bonus ? 1.24 : 1) * (dashBoost > 0 ? 1.45 : 1)
    : 7.5;

  meteors.forEach(mm => {
    mm.position.x -= mm.userData.spd * dt * 0.7;
    mm.position.y -= mm.userData.spd * dt * 0.45;
    mm.position.z += mm.userData.spd * dt * 0.65;
    if (mm.position.z > 14 || mm.position.y < -6) {
      mm.position.set(rnd(-35, 50), rnd(14, 38), -rnd(55, 125));
    }
  });

  menuOrbitRings.forEach((mr, idx) => {
    mr.visible = !trackGroup.visible;
    mr.rotation.z += dt * (0.18 + idx * 0.08);
  });

  if (trackGroup.visible) {
    const totalLen = segCount * segLen;
    roadSegs.forEach(item => {
      item.z += spd * dt;
      if (item.z > 15) item.z -= totalLen;
      const z = item.z;
      const cx = trackCurveX(z);
      const cy = earthSurfaceY(z);
      item.group.position.set(cx, cy - 0.22, z);
      const nz = z - segLen * 0.5;
      const dx = trackCurveX(nz) - cx;
      const dy = earthSurfaceY(nz) - cy;
      item.group.rotation.y = Math.atan2(dx, segLen * 0.5);
      item.group.rotation.x = Math.atan2(dy, segLen * 0.5);
    });
    earthMesh.rotation.y += spd * dt * 0.018;
    earthMesh.rotation.x += spd * dt * 0.01;
  }

  deco.forEach(o => {
    o.position.z += spd * dt;
    o.rotation.y += dt * o.userData.s;
    o.rotation.x += dt * o.userData.s * 0.3;
    if (o.position.z > 12) {
      const nz = -130;
      o.position.z = nz;
      o.position.x = (trackGroup.visible ? trackCurveX(nz) : 0) + (o.position.x > 0 ? 1 : -1) * rnd(7, 20);
      o.position.y = (trackGroup.visible ? earthSurfaceY(nz) : 0) + rnd(-2, 85) / 10;
    }
  });

  nebulae.forEach(c => {
    c.position.x += dt * 0.75;
    if (c.position.x > 95) c.position.x = -95;
  });

  stars.rotation.z = t * 0.008;
  stars.rotation.y = t * 0.004;
  spinners.forEach(b => {
    b.rotation.y += dt * 0.06;
  });
  gyroRing.rotation.z = t * 2.2;
  gyroRing.rotation.x = Math.sin(t * 1.5) * 0.6;
  charAuraRing.rotation.z += dt * 1.6;
  charAuraRing.scale.setScalar(1 + Math.sin(t * 5) * 0.08);

  let isDuckingNow = false;

  if (S.chompPhase) {
    S.chompTimer -= dt;
    const progress = 1 - Math.max(0, S.chompTimer / 1.9);

    alien.position.z += (PZ + 0.6 - alien.position.z) * Math.min(1, dt * 7.5);
    alien.position.x += (player.position.x - alien.position.x) * Math.min(1, dt * 7.5);
    alien.position.y = player.position.y + Math.abs(Math.sin(t * 18)) * 0.25;
    alien.rotation.y = 0;

    alienJaw.rotation.x = 0.55 + Math.sin(t * 22) * 0.35;
    alienArmL.rotation.x = -1.35 + Math.sin(t * 16) * 0.35;
    alienArmR.rotation.x = -1.35 - Math.sin(t * 16) * 0.35;
    alienLegL.rotation.x = Math.sin(t * 15) * 0.85;
    alienLegR.rotation.x = -Math.sin(t * 15) * 0.85;

    if (progress > 0.25) {
      const eatP = Math.min(1, (progress - 0.25) / 0.65);
      player.position.y += dt * 1.4;
      player.rotation.z += dt * 7;
      player.rotation.x += dt * 5;
      const shrink = Math.max(0.01, 1 - eatP);
      player.scale.setScalar(shrink);
      if (shrink <= 0.05) player.visible = false;
    }

    if (S.chompTimer <= 0) {
      player.scale.set(1, 1, 1);
      player.rotation.set(0, 0, 0);
      endGame();
      return;
    }
  } else if (!trackGroup.visible) {
    player.visible = true;
    player.position.x = 2.4 + Math.cos(t * 0.9) * 2.4;
    player.position.y = 2.6 + Math.sin(t * 1.65) * 1.15;
    player.position.z = PZ + Math.sin(t * 0.7) * 1.6;
    player.rotation.y = Math.sin(t * 0.85) * 0.55;
    player.rotation.z = Math.cos(t * 1.2) * 0.14;
    player.rotation.x = Math.sin(t * 1.1) * 0.12;

    legL.rotation.x = 0.25 + Math.sin(t * 3) * 0.2;
    legR.rotation.x = -0.15 + Math.cos(t * 3) * 0.2;
    armL.rotation.x = -0.45 + Math.sin(t * 2.5) * 0.2;
    armR.rotation.x = -0.45 - Math.sin(t * 2.5) * 0.2;
  } else {
    player.visible = true;
    const ln = S.lane ?? 1;
    const moveRate = dashBoost > 0 ? 24 : 12;
    laneOffset += (LANES[ln] - laneOffset) * Math.min(1, dt * moveRate);

    if (jy > 0 || jv > 0) {
      jv -= 22.5 * dt;
      jy = Math.max(0, jy + jv * dt);
      if (jy === 0) jv = 0;
    }

    if (duckT > 0) duckT -= dt;
    isDuckingNow = (duck || duckT > 0) && S.active && jy <= 0.05;
    player.scale.y += ((isDuckingNow ? 0.45 : 1) - player.scale.y) * Math.min(1, dt * 18);

    const baseY = earthSurfaceY(PZ);
    const baseX = trackCurveX(PZ);
    const run = Math.sin(t * 14);
    player.position.x = baseX + laneOffset;
    player.position.y = baseY + Math.abs(run) * 0.12 + jy;
    player.position.z = PZ;

    legL.rotation.x = jy > 0.1 ? 0.65 : run * 0.9;
    legR.rotation.x = jy > 0.1 ? -0.45 : -run * 0.9;
    armL.rotation.x = isDuckingNow ? -0.8 : -run * 0.9;
    armR.rotation.x = isDuckingNow ? -0.8 : run * 0.9;

    const turnYaw = Math.atan2(trackCurveX(PZ - 4) - baseX, 4);
    player.rotation.x = isDuckingNow ? 0.35 : 0;
    player.rotation.y = turnYaw;
    player.rotation.z = (LANES[ln] - laneOffset) * -0.08;
  }

  shieldMesh.rotation.y += dt;
  flames.forEach((f, i) => {
    f.scale.y = (1 + Math.sin(t * 35 + i * 2) * 0.35) * (dashBoost > 0 ? 1.8 : 1.25);
  });

  if (S.active && S.alienActive) {
    S.alienIdleTimer -= dt;
    const fade = S.alienIdleTimer < 1.2 ? Math.max(0, S.alienIdleTimer / 1.2) : 1;
    setAlienOpacity(fade);
    if (S.alienIdleTimer <= 0) {
      S.alienActive = false;
      setAlienOpacity(0);
    } else {
      const aRun = Math.sin(t * 17);
      const az = 7.2;
      alien.scale.setScalar(0.92);
      alien.position.z = az;
      const targetAx = trackCurveX(az) + laneOffset + Math.sin(t * 2.5) * 0.75;
      alien.position.x += (targetAx - alien.position.x) * Math.min(1, dt * 5.2);
      alien.position.y = earthSurfaceY(az) + Math.abs(aRun) * 0.16;
      alien.rotation.y = Math.atan2(trackCurveX(az - 3) - trackCurveX(az), 3);

      alienLegL.rotation.x = aRun * 1.1;
      alienLegR.rotation.x = -aRun * 1.1;
      alienArmL.rotation.x = -aRun * 1.1 - 0.55;
      alienArmR.rotation.x = aRun * 1.1 - 0.55;
      alienJaw.rotation.x = 0.25 + Math.abs(Math.sin(t * 12)) * 0.35;
      alienHead.rotation.z = Math.sin(t * 8.5) * 0.12;
    }
  } else if (!S.chompPhase) {
    setAlienOpacity(0);
  }

  let shakeX = 0, shakeY = 0;
  if (S.shake > 0) {
    S.shake = Math.max(0, S.shake - dt);
    shakeX = (Math.random() - 0.5) * S.shake * 0.75;
    shakeY = (Math.random() - 0.5) * S.shake * 0.55;
  }

  if (!trackGroup.visible) {
    camera.position.x += (Math.sin(t * 0.4) * 2.2 - camera.position.x) * Math.min(1, dt * 4);
    camera.position.y += (3.4 + Math.cos(t * 0.6) * 0.5 - camera.position.y) * Math.min(1, dt * 4);
    camera.position.z = 11.2;
    camera.lookAt(1.8, 2.5, -6);
  } else {
    const baseY = earthSurfaceY(PZ);
    const baseX = trackCurveX(PZ);
    const camTargetX = baseX + (S.active ? laneOffset * 0.45 : 0) + shakeX;
    camera.position.x += (camTargetX - camera.position.x) * Math.min(1, dt * 6);
    const targetCamY = baseY + 5.1 + Math.sin(t * 0.7) * 0.12 + shakeY;
    camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 6);
    camera.position.z = 10.6;
    camera.lookAt(trackCurveX(-12) + laneOffset * 0.35, earthSurfaceY(-12) + 2.2, -14);
  }

  if (S.active) {
    if (S.slow > 0) S.slow = Math.max(0, S.slow - dt);
    if (S.magnet > 0) S.magnet = Math.max(0, S.magnet - dt);

    const pwParts = [];
    if (S.slow > 0) pwParts.push(`⏳ ${Math.ceil(S.slow)}d`);
    if (S.magnet > 0) pwParts.push(`🧲 ${Math.ceil(S.magnet)}d`);
    const pwTxt = pwParts.join(' · ');
    if (pwTxt !== S.pwTxt) {
      S.pwTxt = pwTxt;
      $('pw').textContent = pwTxt;
      $('pw').classList.toggle('hidden', !pwTxt);
    }

    if (S.phase === 'run') {
      S.qTime -= dt * (S.slow > 0 ? 0.65 : 1);
      if (S.qTime <= 0) {
        S.qTime = 0;
        resolve(true);
      }
    }

    if (gate) {
      gate.position.z += spd * dt;
      const gz = gate.position.z;
      gate.position.x = trackCurveX(gz);
      gate.position.y = earthSurfaceY(gz);

      const shiftAmp = D().gateShift;
      gate.children.forEach((ch, idx) => {
        if (ch.userData && typeof ch.userData.baseX === 'number') {
          ch.position.x = ch.userData.baseX + (shiftAmp > 0 && S.phase === 'run' ? Math.sin(t * 2.4 + idx * 1.7) * shiftAmp : 0);
        }
      });

      if (S.phase === 'run' && gz >= PZ) resolve(false);
      if (gate && gate.position.z > 13) removeGate();
    }

    for (let i = coins.length - 1; i >= 0; i--) {
      const c = coins[i];
      const prevZ = c.userData.prevZ ?? c.position.z;
      const cz = c.position.z + spd * dt;
      c.userData.prevZ = cz;
      c.position.z = cz;
      const cLaneX = LANES[c.userData.lane ?? 1];
      let cx = trackCurveX(cz) + cLaneX;
      let cy = earthSurfaceY(cz) + 1.1;

      if (S.magnet > 0 && Math.abs(cz - PZ) < 16) {
        cx += (player.position.x - cx) * Math.min(1, dt * 8);
        cy += (player.position.y + 1.1 - cy) * Math.min(1, dt * 8);
      }

      c.position.set(cx, cy, cz);
      c.rotation.y += dt * 5;

      const grabReach = S.magnet > 0 ? 3.2 : 1.55;
      if (crossedPlayerZ(prevZ, cz) && Math.abs(cx - player.position.x) < grabReach) {
        grab(c);
        coins.splice(i, 1);
      } else if (cz > 12) {
        trackGroup.remove(c);
        coins.splice(i, 1);
      }
    }

    for (let i = orbs.length - 1; i >= 0; i--) {
      const o = orbs[i];
      const prevZ = o.userData.prevZ ?? o.position.z;
      const oz = o.position.z + spd * dt;
      o.userData.prevZ = oz;
      o.position.z = oz;
      const oLaneX = LANES[o.userData.lane ?? 1];
      o.position.x = trackCurveX(oz) + oLaneX;
      o.position.y = earthSurfaceY(oz) + 1.25 + Math.sin(t * 5 + i) * 0.2;
      o.rotation.y += dt * 3;

      if (crossedPlayerZ(prevZ, oz) && Math.abs(oLaneX - laneOffset) < 1.6) {
        const tp = o.userData.type;
        trackGroup.remove(o);
        orbs.splice(i, 1);
        collectOrb(tp);
      } else if (oz > 12) {
        trackGroup.remove(o);
        orbs.splice(i, 1);
      }
    }

    for (let i = obs.length - 1; i >= 0; i--) {
      const o = obs[i];
      const prevZ = o.userData.prevZ ?? o.position.z;
      const oz = o.position.z + spd * dt;
      o.userData.prevZ = oz;
      o.position.z = oz;
      const oLaneX = LANES[o.userData.lane ?? 1];
      o.position.x = trackCurveX(oz) + oLaneX;
      o.position.y = earthSurfaceY(oz);

      if (o.userData.type === 'pulseGate') {
        o.scale.y = 0.8 + Math.sin(t * 9) * 0.25;
      }

      if (!o.userData.hit && crossedPlayerZ(prevZ, oz) && Math.abs(oLaneX - laneOffset) < 1.35) {
        const type = o.userData.type;
        const safeJump = (type === 'rock' || type === 'pulseGate') && jy > 0.75;
        const safeDuck = type === 'lowGate' && isDuckingNow;
        const safeDash = type === 'pulseGate' && dashBoost > 0;
        if (!safeJump && !safeDuck && !safeDash) {
          hitObs(o);
          if (!S.active) return;
        }
      }

      if (oz > 12) {
        trackGroup.remove(o);
        obs.splice(i, 1);
      }
    }

    if (S.phase === 'fb') {
      S.wait -= dt;
      if (S.wait <= 0) {
        S.i++;
        clearCoins();
        clearObs();
        nextQuestion();
      }
    }

    hud();
  }

  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.userData.l -= dt;
    p.userData.v.y -= 13 * dt;
    p.position.addScaledVector(p.userData.v, dt);
    if (p.userData.l <= 0) {
      scene.remove(p);
      parts.splice(i, 1);
    }
  }
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  try {
    update(dt);
    renderer.render(scene, camera);
  } catch (err) {
    console.error(err);
  }
}

animate();