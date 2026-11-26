// Angka Nusantara — views.js
// Perender halaman: beranda, daftar cerita, tiga cerita data, Indeks Data,
// Provinsi, dan Metodologi. Semua angka diambil dari data.js (sumber BPS).

import { INDICATORS, SERIES, PROVINCES, SECTORS, STORIES, CATEGORIES } from './data.js';
import { lineChart, barChart, donutChart } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sourceLine(source, year) {
  return `<p class="src">Sumber: ${esc(source)}, ${year}</p>`;
}

function kpiCard(ind) {
  return `<article class="kpi"><p class="kpi-num">${esc(ind.value)}</p>`
    + `<h3>${esc(ind.name)}</h3><p class="kpi-meta">${esc(ind.source)} · ${ind.year}</p>`
    + `<p class="kpi-note">${esc(ind.note)}</p></article>`;
}

function storyCard(st) {
  return `<article class="story-card"><p class="kicker">${esc(st.kicker)}</p>`
    + `<h3><a href="#/cerita/${st.slug}">${esc(st.title)}</a></h3>`
    + `<p>${esc(st.dek)}</p>`
    + `<p class="story-stat"><strong>${esc(st.stat)}</strong> ${esc(st.statLabel)}</p>`
    + `<p><a class="read-more" href="#/cerita/${st.slug}">Baca cerita data →</a></p></article>`;
}

export function renderHome() {
  const kpis = ['penduduk', 'pdb-tumbuh', 'inflasi', 'kemiskinan'].map(
    (id) => INDICATORS.find((i) => i.id === id),
  );
  const top5 = PROVINCES.slice(0, 5);
  return `
  <section class="hero">
    <p class="dateline">PORTAL STATISTIK INDONESIA &nbsp;·&nbsp; EDISI 2024 &nbsp;·&nbsp; DATA BPS</p>
    <h1>281,6 Juta Jiwa,<br>Satu Cerita Angka.</h1>
    <p class="standfirst">Indonesia dalam angka — penduduk, ekonomi, harga, dan kehidupan sehari-hari —
    dirangkum dari publikasi resmi Badan Pusat Statistik, ditulis seperti majalah, dibaca seperti cerita.</p>
    <div class="hero-chart">
      <div class="chart-head"><h2 id="hero-title">Pertumbuhan Penduduk 2010–2024</h2>
      <div class="metric-switch" role="group" aria-label="Pilih indikator chart">
        <button type="button" data-series="penduduk" class="active">Penduduk</button>
        <button type="button" data-series="pdbTumbuh">PDB</button>
        <button type="button" data-series="inflasi">Inflasi</button>
        <button type="button" data-series="kemiskinan">Kemiskinan</button>
      </div>
      <p class="chart-sub" id="hero-sub">Jumlah penduduk Indonesia (juta jiwa) · Sensus &amp; proyeksi BPS</p></div>
      <div id="hero-chart-body">${lineChart(SERIES.penduduk)}</div>
      <p class="src" id="hero-src">Sumber: BPS, 2024</p>
      <p class="chart-note" id="hero-note">${esc(SERIES.penduduk.note)}</p>
    </div>
  </section>

  <section class="kpi-grid" aria-label="Angka utama">
    ${kpis.map(kpiCard).join('')}
  </section>

  <section class="section">
    <div class="section-head"><h2>Cerita Data</h2><a href="#/cerita">Semua cerita →</a></div>
    <div class="story-grid">${STORIES.map(storyCard).join('')}</div>
  </section>

  <section class="section split">
    <div>
      <div class="section-head"><h2>Di Mana Kita Tinggal</h2><a href="#/provinsi">Semua provinsi →</a></div>
      <p class="lede">Lebih dari separuh penduduk Indonesia tinggal di Pulau Jawa — 154,7 juta jiwa di atas
      6,6% luas daratan. Lima provinsi terpadat:</p>
      <ol class="rank-list">
        ${top5.map((p, i) => `<li><span class="rank">${i + 1}</span><strong>${esc(p.name)}</strong><span class="rank-num">${p.pop.toFixed(2).replace('.', ',')} juta</span></li>`).join('')}
      </ol>
      ${sourceLine('BPS, Proyeksi Penduduk', '2024')}
    </div>
    <div class="donut-wrap">
      ${donutChart([
        { label: 'di Pulau Jawa', value: 154.7, display: '54,9%', color: '#b3402a' },
        { label: 'di luar Jawa', value: 126.9, display: '45,1%', color: '#d8cdb4' },
      ])}
      <p class="donut-cap">Penduduk Pulau Jawa vs luar Jawa, 2024 (BPS)</p>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Ekonomi Sekilas</h2><a href="#/data">Indeks Data →</a></div>
    <p class="lede">PDB 2024 mencapai Rp22.139 triliun dan tumbuh 5,03%. Lapangan usaha terbesar:</p>
    ${barChart(SECTORS.slice(0, 5).map((s) => ({ label: s.name, value: s.share, display: String(s.share).replace('.', ',') + '%' })))}
    ${sourceLine('BPS', '2024')}
  </section>`;
}

export function renderStories() {
  return `
  <section class="page-head">
    <p class="kicker">CERITA DATA</p>
    <h1>Angka yang Bercerita</h1>
    <p class="lede">Tiga cerita dari data resmi — bukan opini. Setiap angka di bawah ini punya sumber dan tahunnya.</p>
  </section>
  <div class="story-grid wide">${STORIES.map(storyCard).join('')}</div>`;
}

const STORY_BODIES = {
  '280-juta': {
    kicker: 'Penduduk', title: 'Indonesia 280 Juta: Siapa Kita?',
    intro: 'Pada pertengahan 2024, penduduk Indonesia mencapai 281,6 juta jiwa (BPS). Kita adalah negara keempat terpadat di dunia — satu dari setiap 29 manusia di bumi tinggal di kepulauan ini.',
    paras: [
      'Pertumbuhannya melambat, tapi tetap bertambah sekitar 2,9 juta jiwa setiap tahun. Pada 2010, Sensus Penduduk mencatat 237,64 juta jiwa; sepuluh tahun kemudian, Sensus 2020 mencatat 270,20 juta. Laju pertumbuhan penduduk 2024 sekitar 0,8% per tahun — setengah dari laju pada 1980-an.',
      'Persebarannya timpang. Pulau Jawa, yang luasnya hanya sekitar 6,6% daratan Indonesia, dihuni 154,7 juta jiwa — 54,9% penduduk. Jawa Barat sendiri (49,94 juta) lebih padat penduduknya daripada Malaysia. Sebaliknya, Papua — pulau terbesar — dihuni kurang dari 6 juta jiwa.',
      'Kita juga makin tua, perlahan. Usia median penduduk kini sekitar 30 tahun, naik dari 28 tahun satu dekade lalu. Bayi yang lahir pada 2024 diperkirakan hidup 74,16 tahun (BPS) — hampir 10 tahun lebih lama daripada bayi yang lahir pada 1990.',
    ],
    series: 'penduduk',
    facts: [
      ['281,6 juta', 'Penduduk 2024 (BPS)'],
      ['49,94 juta', 'Jawa Barat, provinsi terpadat (BPS, 2024)'],
      ['74,16 tahun', 'Umur harapan hidup 2024 (BPS)'],
      ['±16.100/km²', 'Kepadatan DKI Jakarta (BPS, 2024)'],
    ],
  },
  inflasi: {
    kicker: 'Harga', title: 'Harga Naik, Dompet Menjerit: Inflasi 2024',
    intro: 'Inflasi Desember 2024 tercatat 1,57% year-on-year (BPS) — terendah sejak 2020. Tapi angka tenang itu adalah akhir dari perjalanan yang bergejolak.',
    paras: [
      'Pada 2022, inflasi melonjak ke 5,51% setelah pemerintah menyesuaikan harga BBM bersubsidi pada September 2022. Harga angkutan, makanan, dan hampir semua kebutuhan ikut naik. Bank Indonesia menaikkan suku bunga acuan berkali-kali untuk meredamnya.',
      'Pada 2024, ceritanya berbalik: Mei hingga September 2024, Indonesia mencatat deflasi bulanan lima bulan beruntun — harga-harga justru turun, terutama bahan pangan seperti beras dan cabai setelah panen raya. Deflasi yang panjang itu menekan inflasi tahunan ke 1,57%.',
      'Tapi inflasi rendah bukan kabar baik untuk semua orang. Beras — makanan pokok 270 juta orang — harganya tetap tinggi: rata-rata sekitar Rp13.800 per kilogram sepanjang 2024. Bagi rumah tangga miskin, yang menghabiskan lebih dari separuh pengeluarannya untuk makanan, harga beras lebih penting daripada angka inflasi itu sendiri.',
    ],
    series: 'inflasi',
    facts: [
      ['1,57%', 'Inflasi Des 2024, y-on-y (BPS)'],
      ['5,51%', 'Inflasi Des 2022 — puncak pasca-BBM (BPS)'],
      ['5 bulan', 'Deflasi beruntun Mei–Sep 2024 (BPS)'],
      ['±Rp13.800/kg', 'Harga beras medium rata-rata 2024 (BPS)'],
    ],
  },
  'bonus-demografi': {
    kicker: 'Demografi', title: 'Bonus Demografi: Jendela 2030',
    intro: 'Hampir 7 dari 10 penduduk Indonesia berusia produktif (15–64 tahun) pada 2024 (BPS). Inilah bonus demografi — dan jendelanya memuncak sekitar 2030.',
    paras: [
      'Bonus demografi terjadi ketika penduduk usia kerja jauh lebih banyak daripada anak-anak dan lansia. Setiap 100 orang usia produktif hanya menanggung sekitar 43 orang usia non-produktif. Beban itu ringan — jika mereka yang bekerja mendapat pekerjaan yang baik.',
      'Di sinilah ceritanya rumit. Tingkat pengangguran terbuka memang turun ke 4,91% pada Agustus 2024 (BPS), terendah sejak sebelum pandemi. Tapi pengangguran pemuda usia 15–24 tahun masih 16,71% — lebih dari tiga kali lipat angka nasional. Seperlima angkatan kerja muda belum mendapat tempat.',
      'Pendidikan adalah kunci jendela ini. Rata-rata lama sekolah penduduk usia 25 tahun ke atas mencapai 9,01 tahun pada 2024 (BPS) — setara kelas 3 SMP. Indeks Pembangunan Manusia naik ke 75,02, masuk kategori tinggi. Pertanyaannya: bisakah kualitas pekerjaan mengejar kuantitas penduduknya?',
    ],
    series: 'pengangguran',
    facts: [
      ['69,8%', 'Penduduk usia produktif 2024 (BPS)'],
      ['16,71%', 'Pengangguran pemuda 15–24 th, Agu 2024 (BPS)'],
      ['4,91%', 'Pengangguran nasional, Agu 2024 (BPS)'],
      ['75,02', 'Indeks Pembangunan Manusia 2024 (BPS)'],
    ],
  },
};

export function renderStory(slug) {
  const st = STORY_BODIES[slug];
  if (!st) return `<section class="page-head"><h1>Cerita tidak ditemukan</h1><p class="lede"><a href="#/cerita">Kembali ke daftar cerita →</a></p></section>`;
  const series = SERIES[st.series];
  return `
  <article class="story">
    <p class="kicker">${esc(st.kicker)} · CERITA DATA</p>
    <h1>${esc(st.title)}</h1>
    <p class="standfirst">${esc(st.intro)}</p>
    <div class="fact-box">
      ${st.facts.map((f) => `<div><strong>${esc(f[0])}</strong><span>${esc(f[1])}</span></div>`).join('')}
    </div>
    ${st.paras.map((p) => `<p>${esc(p)}</p>`).join('')}
    <div class="hero-chart">
      <div class="chart-head"><h2>${esc(series.label)}</h2></div>
      ${lineChart(series)}
      ${sourceLine(series.source, '2024')}
      <p class="chart-note">${esc(series.note)}</p>
    </div>
    <p class="story-nav"><a href="#/cerita">← Semua cerita</a> &nbsp;·&nbsp; <a href="#/data">Lihat Indeks Data →</a></p>
  </article>`;
}

export function renderData() {
  return `
  <section class="page-head">
    <p class="kicker">INDEKS DATA</p>
    <h1>Semua Indikator, Satu Tabel</h1>
    <p class="lede">20 indikator utama Indonesia — cari, saring menurut kategori, atau urutkan dengan mengklik judul kolom.
    Setiap angka punya sumber dan tahun.</p>
  </section>
  <div class="controls">
    <label class="search-label">Cari indikator
      <input id="q" type="search" placeholder="mis. inflasi, kemiskinan, ekspor…" autocomplete="off">
    </label>
    <div class="cat-row" id="cats" role="group" aria-label="Saring kategori">
      ${CATEGORIES.map((c) => `<button type="button" data-cat="${esc(c)}" class="${c === 'Semua' ? 'active' : ''}">${esc(c)}</button>`).join('')}
    </div>
  </div>
  <p class="result-count" id="count"></p>
  <div class="table-wrap">
    <table id="data-table">
      <thead><tr>
        <th data-sort="name">Indikator ↕</th><th data-sort="value">Nilai ↕</th>
        <th data-sort="year">Tahun ↕</th><th data-sort="source">Sumber ↕</th><th>Keterangan</th>
      </tr></thead>
      <tbody id="data-body"></tbody>
    </table>
  </div>
  <p class="src">Sumber: BPS (Statistik Indonesia 2025 &amp; Berita Resmi Statistik), APJII (Survei 2024),
  Pemprov DKI Jakarta (UMP 2025). Angka dibulatkan; lihat Metodologi untuk detail.</p>`;
}

export function renderProvinces() {
  const rows = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  return `
  <section class="page-head">
    <p class="kicker">PROVINSI</p>
    <h1>12 Provinsi Terpadat</h1>
    <p class="lede">Indonesia punya 38 provinsi. Dua belas di bawah ini menampung lebih dari 80% penduduk.
    Klik judul kolom untuk mengurutkan — coba urutkan menurut nama.</p>
  </section>
  <div class="hero-chart">
    <div class="chart-head"><h2>Penduduk menurut provinsi (juta jiwa)</h2>
    <p class="chart-sub">Proyeksi penduduk pertengahan 2024</p></div>
    ${barChart(rows.map((p) => ({ label: p.name, value: p.pop, display: p.pop.toFixed(2).replace('.', ',') })))}
    ${sourceLine('BPS, Proyeksi Penduduk', '2024')}
  </div>
  <div class="table-wrap">
    <table id="prov-table">
      <thead><tr><th data-sort="rank">#</th><th data-sort="name">Provinsi ↕</th>
      <th data-sort="capital">Ibu Kota ↕</th><th data-sort="pop">Penduduk (juta) ↕</th></tr></thead>
      <tbody>
        ${rows.map((p, i) => `<tr><td>${i + 1}</td><td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td><td>${p.pop.toFixed(2).replace('.', ',')}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>
  <p class="lede">Tiga provinsi terpadat — Jawa Barat, Jawa Timur, Jawa Tengah — semuanya di Pulau Jawa.
  Provinsi paling sedikit penduduknya adalah Papua Pegunungan dan Papua Selatan, masing-masing di bawah 1,5 juta jiwa (BPS, 2024).</p>
  ${sourceLine('BPS, Proyeksi Penduduk', '2024')}`;
}

export function renderMethodology() {
  return `
  <section class="page-head">
    <p class="kicker">METODOLOGI &amp; SUMBER</p>
    <h1>Dari Mana Angka-Angka Ini?</h1>
    <p class="lede">Angka Nusantara bukan lembaga statistik — kami merangkum dan menyajikan angka resmi
    agar mudah dibaca. Semua angka di situs ini berasal dari publikasi berikut:</p>
  </section>
  <div class="method">
    <h2>Sumber utama</h2>
    <ul>
      <li><strong>Badan Pusat Statistik (BPS)</strong> — <em>Statistik Indonesia 2025</em>, Berita Resmi Statistik
      (pertumbuhan ekonomi, inflasi, kemiskinan, pengangguran, ekspor-impor, IPM, proyeksi penduduk). Diakses November 2026.</li>
      <li><strong>APJII</strong> — <em>Survei Penetrasi Internet Indonesia 2024</em>: 221,56 juta pengguna internet.</li>
      <li><strong>Pemerintah Provinsi DKI Jakarta</strong> — Keputusan Gubernur tentang UMP 2025: Rp5.396.761 per bulan.</li>
    </ul>
    <h2>Cara kami bekerja</h2>
    <ul>
      <li>Setiap angka di situs ini mencantumkan sumber dan tahunnya, di tempat angka itu tampil.</li>
      <li>Angka dibulatkan untuk keterbacaan (mis. pangsa PDB satu desimal); nilai aslinya ada di publikasi sumber.</li>
      <li>Deret waktu memakai definisi yang sama dari tahun ke tahun; bila BPS merevisi angka, kami memakai angka revisi terbaru.</li>
      <li>Proyeksi penduduk 2021–2024 memakai hasil Sensus Penduduk 2020 sebagai dasar.</li>
      <li>Situs ini berjalan sepenuhnya luring: tidak ada permintaan jaringan, tidak ada pelacak, tidak ada iklan.</li>
    </ul>
    <h2>Koreksi</h2>
    <p>Menemukan angka yang keliru? Situs ini dibuat untuk dibaca manusia dan diperiksa manusia.
    Bandingkan dengan publikasi BPS yang kami cantumkan — itulah sumber kebenarannya.</p>
    <p><a href="#/">← Kembali ke Beranda</a></p>
  </div>`;
}
