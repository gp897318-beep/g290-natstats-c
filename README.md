# Angka Nusantara — Portal Statistik Indonesia

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Data: BPS 2024](https://img.shields.io/badge/Data-BPS%202024-red.svg)](https://www.bps.go.id)
[![Offline first](https://img.shields.io/badge/Offline-first-green.svg)](#)

**Angka Nusantara** adalah portal statistik Indonesia bergaya majalah editorial:
beranda seperti sampul majalah, tiga "cerita data" berbasis angka resmi, Indeks Data
(20 indikator yang bisa dicari, disaring, dan diurutkan), halaman Provinsi, dan
Metodologi & Sumber. Semua angka asli dari BPS (Statistik Indonesia 2025 &
Berita Resmi Statistik), APJII, dan Pemprov DKI Jakarta — masing-masing dengan
sumber dan tahunnya.

Kompetisi: [Make the best national statistics site — make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

## Menjalankan

Situs statis tanpa build step, tanpa permintaan jaringan sama sekali:

```sh
cd app
python3 -m http.server 8080
# buka http://localhost:8080
```

Atau sajikan folder `app/` dengan server statis apa pun.

## Struktur

- `app/index.html` — kerangka halaman (masthead, navigasi, footer)
- `app/style.css` — gaya majalah editorial (kertas krem, tinta, merah bata)
- `app/data.js` — semua angka: indikator, deret waktu, provinsi, sektor
- `app/charts.js` — chart SVG (garis, batang, donat) digambar sendiri
- `app/views.js` — perender halaman: beranda, cerita, Indeks Data, provinsi, metodologi
- `app/main.js` — router hash + kontrol interaktif
- `screenshots/` — 4 render asli situs (beranda desktop, cerita, Indeks Data, beranda phone)
- `main.ts` — menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json`

## Lisensi

MIT — lihat [LICENSE](LICENSE).
