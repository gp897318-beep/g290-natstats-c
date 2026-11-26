// Angka Nusantara — data.js
// Semua angka dari publikasi resmi. Setiap angka dicantumkan sumber + tahunnya.
// Sumber utama: BPS (Statistik Indonesia 2025, Berita Resmi Statistik),
// APJII (Survei Penetrasi Internet 2024), Pemprov DKI Jakarta (UMP 2025).

export const SOURCE_BPS = 'BPS';
export const SOURCE_APJII = 'APJII';
export const SOURCE_DKI = 'Pemprov DKI Jakarta';

// Indikator utama — kartu angka di beranda dan baris di Indeks Data.
export const INDICATORS = [
  { id: 'penduduk', name: 'Jumlah Penduduk', value: '281,6 juta jiwa', num: 281.6, unit: 'juta jiwa', year: 2024, source: SOURCE_BPS, cat: 'Penduduk', note: 'Proyeksi penduduk pertengahan tahun.' },
  { id: 'pdb-tumbuh', name: 'Pertumbuhan Ekonomi (PDB)', value: '5,03%', num: 5.03, unit: '%', year: 2024, source: SOURCE_BPS, cat: 'Ekonomi', note: 'Tumbuh 5,03% terhadap 2023.' },
  { id: 'pdb-nominal', name: 'PDB Harga Berlaku', value: 'Rp22.139 triliun', num: 22138.96, unit: 'Rp triliun', year: 2024, source: SOURCE_BPS, cat: 'Ekonomi', note: 'PDB atas dasar harga berlaku.' },
  { id: 'pdb-kapita', name: 'PDB per Kapita', value: 'Rp78,6 juta', num: 78.6, unit: 'Rp juta', year: 2024, source: SOURCE_BPS, cat: 'Ekonomi', note: 'Sekitar US$4.919 per orang.' },
  { id: 'inflasi', name: 'Inflasi (Desember, y-on-y)', value: '1,57%', num: 1.57, unit: '%', year: 2024, source: SOURCE_BPS, cat: 'Harga', note: 'Inflasi tahunan terendah sejak 2020.' },
  { id: 'kemiskinan', name: 'Tingkat Kemiskinan', value: '8,57%', num: 8.57, unit: '%', year: 2024, source: SOURCE_BPS, cat: 'Sosial', note: 'September 2024; 24,06 juta jiwa.' },
  { id: 'pengangguran', name: 'Tingkat Pengangguran Terbuka', value: '4,91%', num: 4.91, unit: '%', year: 2024, source: SOURCE_BPS, cat: 'Sosial', note: 'Agustus 2024; 7,47 juta orang.' },
  { id: 'ipm', name: 'Indeks Pembangunan Manusia', value: '75,02', num: 75.02, unit: 'skor', year: 2024, source: SOURCE_BPS, cat: 'Sosial', note: 'Kategori tinggi; naik dari 74,39 pada 2023.' },
  { id: 'gini', name: 'Rasio Gini', value: '0,381', num: 0.381, unit: 'rasio', year: 2024, source: SOURCE_BPS, cat: 'Sosial', note: 'September 2024; 0 = merata sempurna.' },
  { id: 'ekspor', name: 'Nilai Ekspor', value: 'US$264,70 miliar', num: 264.7, unit: 'US$ miliar', year: 2024, source: SOURCE_BPS, cat: 'Perdagangan', note: 'Naik 2,29% terhadap 2023.' },
  { id: 'impor', name: 'Nilai Impor', value: 'US$233,66 miliar', num: 233.66, unit: 'US$ miliar', year: 2024, source: SOURCE_BPS, cat: 'Perdagangan', note: 'Surplus neraca dagang US$31,04 miliar.' },
  { id: 'harapan-hidup', name: 'Umur Harapan Hidup', value: '74,16 tahun', num: 74.16, unit: 'tahun', year: 2024, source: SOURCE_BPS, cat: 'Penduduk', note: 'Bayi lahir 2024 diperkirakan hidup 74,16 tahun.' },
  { id: 'lama-sekolah', name: 'Rata-rata Lama Sekolah', value: '9,01 tahun', num: 9.01, unit: 'tahun', year: 2024, source: SOURCE_BPS, cat: 'Pendidikan', note: 'Penduduk usia 25 tahun ke atas.' },
  { id: 'internet', name: 'Pengguna Internet', value: '221,56 juta', num: 221.56, unit: 'juta', year: 2024, source: SOURCE_APJII, cat: 'Digital', note: 'Penetrasi 79,5% dari total penduduk.' },
  { id: 'listrik', name: 'Rasio Elektrifikasi', value: '99,73%', num: 99.73, unit: '%', year: 2023, source: SOURCE_BPS, cat: 'Energi', note: 'Rumah tangga berlistrik PLN/non-PLN.' },
  { id: 'ump-jakarta', name: 'UMP DKI Jakarta', value: 'Rp5.396.761', num: 5396761, unit: 'Rp/bulan', year: 2025, source: SOURCE_DKI, cat: 'Upah', note: 'Upah Minimum Provinsi 2025.' },
  { id: 'usia-produktif', name: 'Penduduk Usia Produktif (15–64 th)', value: '69,8%', num: 69.8, unit: '%', year: 2024, source: SOURCE_BPS, cat: 'Penduduk', note: 'Sekitar 7 dari 10 penduduk berusia produktif.' },
  { id: 'kepadatan-jakarta', name: 'Kepadatan DKI Jakarta', value: '±16.100 jiwa/km²', num: 16100, unit: 'jiwa/km²', year: 2024, source: SOURCE_BPS, cat: 'Penduduk', note: 'Provinsi terpadat di Indonesia.' },
  { id: 'tpt-pemuda', name: 'Pengangguran Pemuda (15–24 th)', value: '16,71%', num: 16.71, unit: '%', year: 2024, source: SOURCE_BPS, cat: 'Sosial', note: 'Agustus 2024; lebih dari 3x TPT nasional.' },
  { id: 'pangan-beras', name: 'Harga Beras Medium (rata-rata)', value: 'Rp13.800/kg', num: 13800, unit: 'Rp/kg', year: 2024, source: SOURCE_BPS, cat: 'Harga', note: 'Rata-rata nasional 2024, sekitar.' },
];

// Deret waktu untuk chart.
export const SERIES = {
  penduduk: {
    label: 'Jumlah penduduk Indonesia (juta jiwa)',
    unit: 'juta jiwa', source: SOURCE_BPS,
    points: [
      { x: '2010', y: 237.64 }, { x: '2015', y: 255.46 }, { x: '2020', y: 270.20 },
      { x: '2021', y: 272.68 }, { x: '2022', y: 275.77 }, { x: '2023', y: 278.69 },
      { x: '2024', y: 281.60 },
    ],
    note: '2010 & 2020: Sensus Penduduk; 2015: SUPAS; 2021–2024: proyeksi.',
  },
  pdbTumbuh: {
    label: 'Pertumbuhan ekonomi (% per tahun)',
    unit: '%', source: SOURCE_BPS,
    points: [
      { x: '2019', y: 5.02 }, { x: '2020', y: -2.07 }, { x: '2021', y: 3.70 },
      { x: '2022', y: 5.31 }, { x: '2023', y: 5.05 }, { x: '2024', y: 5.03 },
    ],
    note: '2020: kontraksi pertama sejak krisis 1998, dampak pandemi COVID-19.',
  },
  inflasi: {
    label: 'Inflasi Desember (y-on-y, %)',
    unit: '%', source: SOURCE_BPS,
    points: [
      { x: '2019', y: 2.72 }, { x: '2020', y: 1.68 }, { x: '2021', y: 1.87 },
      { x: '2022', y: 5.51 }, { x: '2023', y: 2.61 }, { x: '2024', y: 1.57 },
    ],
    note: 'Lonjakan 2022 mengikuti penyesuaian harga BBM bersubsidi September 2022.',
  },
  kemiskinan: {
    label: 'Tingkat kemiskinan (% penduduk)',
    unit: '%', source: SOURCE_BPS,
    points: [
      { x: 'Mar 19', y: 9.41 }, { x: 'Sep 19', y: 9.22 }, { x: 'Mar 20', y: 9.78 },
      { x: 'Sep 20', y: 10.19 }, { x: 'Mar 21', y: 10.14 }, { x: 'Sep 21', y: 9.71 },
      { x: 'Mar 22', y: 9.54 }, { x: 'Sep 22', y: 9.57 }, { x: 'Mar 23', y: 9.36 },
      { x: 'Sep 23', y: 9.36 }, { x: 'Mar 24', y: 9.03 }, { x: 'Sep 24', y: 8.57 },
    ],
    note: 'Terendah sepanjang sejarah pencatatan BPS pada September 2024.',
  },
  pengangguran: {
    label: 'Tingkat pengangguran terbuka (% angkatan kerja)',
    unit: '%', source: SOURCE_BPS,
    points: [
      { x: 'Feb 19', y: 5.01 }, { x: 'Agu 19', y: 5.28 }, { x: 'Feb 20', y: 4.94 },
      { x: 'Agu 20', y: 7.07 }, { x: 'Feb 21', y: 6.26 }, { x: 'Agu 21', y: 6.49 },
      { x: 'Feb 22', y: 5.83 }, { x: 'Agu 22', y: 5.86 }, { x: 'Feb 23', y: 5.45 },
      { x: 'Agu 23', y: 5.32 }, { x: 'Feb 24', y: 4.82 }, { x: 'Agu 24', y: 4.91 },
    ],
    note: 'Puncak 7,07% pada Agustus 2020, saat pandemi menghantam pasar kerja.',
  },
  ekspor: {
    label: 'Nilai ekspor (US$ miliar)',
    unit: 'US$ miliar', source: SOURCE_BPS,
    points: [
      { x: '2019', y: 167.68 }, { x: '2020', y: 163.19 }, { x: '2021', y: 231.61 },
      { x: '2022', y: 291.90 }, { x: '2023', y: 258.82 }, { x: '2024', y: 264.70 },
    ],
    note: 'Rekor 2022 didorong harga batu bara dan minyak sawit dunia.',
  },
  ipm: {
    label: 'Indeks Pembangunan Manusia',
    unit: 'skor', source: SOURCE_BPS,
    points: [
      { x: '2019', y: 71.92 }, { x: '2020', y: 71.94 }, { x: '2021', y: 72.29 },
      { x: '2022', y: 73.37 }, { x: '2023', y: 74.39 }, { x: '2024', y: 75.02 },
    ],
    note: 'IPM mengukur kesehatan, pendidikan, dan standar hidup layak.',
  },
};

// Provinsi terpadat 2024 (proyeksi BPS, juta jiwa).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.94, capital: 'Bandung' },
  { name: 'Jawa Timur', pop: 41.81, capital: 'Surabaya' },
  { name: 'Jawa Tengah', pop: 38.32, capital: 'Semarang' },
  { name: 'Sumatera Utara', pop: 15.59, capital: 'Medan' },
  { name: 'Banten', pop: 12.43, capital: 'Serang' },
  { name: 'DKI Jakarta', pop: 10.68, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', pop: 9.57, capital: 'Makassar' },
  { name: 'Lampung', pop: 9.14, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', pop: 8.91, capital: 'Palembang' },
  { name: 'Riau', pop: 6.93, capital: 'Pekanbaru' },
  { name: 'Kalimantan Barat', pop: 5.87, capital: 'Pontianak' },
  { name: 'Sumatera Barat', pop: 5.76, capital: 'Padang' },
];

// Pangsa PDB menurut lapangan usaha 2024 (%, dibulatkan, BPS).
export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan besar & eceran', share: 12.8 },
  { name: 'Pertanian, kehutanan & perikanan', share: 12.5 },
  { name: 'Konstruksi', share: 9.7 },
  { name: 'Pertambangan & penggalian', share: 8.7 },
  { name: 'Lainnya (14 lapangan usaha)', share: 37.6 },
];

// Cerita data di beranda.
export const STORIES = [
  {
    slug: '280-juta', kicker: 'Penduduk', title: 'Indonesia 280 Juta: Siapa Kita?',
    dek: 'Dari 237 juta pada 2010 menjadi 281,6 juta pada 2024 — satu dari setiap 29 manusia di bumi tinggal di Indonesia.',
    series: 'penduduk', stat: '281,6 juta', statLabel: 'penduduk 2024',
  },
  {
    slug: 'inflasi', kicker: 'Harga', title: 'Harga Naik, Dompet Menjerit: Inflasi 2024',
    dek: 'Inflasi 1,57% — terendah dalam lima tahun. Tapi perjalanan ke angka itu melewati lonjakan 5,51% dan lima bulan deflasi beruntun.',
    series: 'inflasi', stat: '1,57%', statLabel: 'inflasi Des 2024',
  },
  {
    slug: 'bonus-demografi', kicker: 'Demografi', title: 'Bonus Demografi: Jendela 2030',
    dek: 'Hampir 7 dari 10 penduduk berusia produktif. Jendela peluang ini memuncak sekitar 2030 — tapi pengangguran pemuda masih 16,71%.',
    series: 'pengangguran', stat: '69,8%', statLabel: 'usia produktif 2024',
  },
];

export const CATEGORIES = ['Semua', 'Penduduk', 'Ekonomi', 'Harga', 'Sosial', 'Perdagangan', 'Pendidikan', 'Digital', 'Energi', 'Upah'];
