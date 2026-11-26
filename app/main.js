// Angka Nusantara — main.js
// Router hash + semua kontrol interaktif: pengalih metrik chart beranda,
// cari/saring/urutkan di Indeks Data, urutkan tabel Provinsi.

import { INDICATORS, SERIES, PROVINCES } from './data.js';
import { lineChart } from './charts.js';
import {
  renderHome, renderStories, renderStory, renderData, renderProvinces, renderMethodology,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/').filter(Boolean);
  let html = '';
  let section = 'beranda';
  if (parts.length === 0) { html = renderHome(); section = 'beranda'; }
  else if (parts[0] === 'cerita' && parts[1]) { html = renderStory(parts[1]); section = 'cerita'; }
  else if (parts[0] === 'cerita') { html = renderStories(); section = 'cerita'; }
  else if (parts[0] === 'data') { html = renderData(); section = 'data'; }
  else if (parts[0] === 'provinsi') { html = renderProvinces(); section = 'provinsi'; }
  else if (parts[0] === 'metodologi') { html = renderMethodology(); section = 'metodologi'; }
  else { html = renderHome(); }
  app.innerHTML = html;
  navLinks.forEach((a) => a.classList.toggle('current', a.dataset.nav === section));
  window.scrollTo(0, 0);
  if (section === 'beranda') initHeroSwitch();
  if (section === 'data') initDataTable();
  if (section === 'provinsi') initProvTable();
}

// Beranda: pengalih metrik chart hero.
function initHeroSwitch() {
  const body = document.getElementById('hero-chart-body');
  const title = document.getElementById('hero-title');
  const sub = document.getElementById('hero-sub');
  const note = document.getElementById('hero-note');
  if (!body) return;
  document.querySelectorAll('.metric-switch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = SERIES[btn.dataset.series];
      if (!s) return;
      document.querySelectorAll('.metric-switch button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      title.textContent = s.label;
      sub.textContent = `${s.label} · ${s.source}`;
      body.innerHTML = lineChart(s);
      note.textContent = s.note;
    });
  });
}

// Indeks Data: cari + saring kategori + urutkan kolom.
let dataState = { q: '', cat: 'Semua', sort: 'name', dir: 1 };

function renderDataRows() {
  const tbody = document.getElementById('data-body');
  const count = document.getElementById('count');
  if (!tbody) return;
  const q = dataState.q.trim().toLowerCase();
  let rows = INDICATORS.filter((ind) => {
    const okCat = dataState.cat === 'Semua' || ind.cat === dataState.cat;
    const okQ = !q || ind.name.toLowerCase().includes(q) || ind.value.toLowerCase().includes(q)
      || ind.note.toLowerCase().includes(q);
    return okCat && okQ;
  });
  const key = dataState.sort;
  rows.sort((a, b) => {
    const av = a[key], bv = b[key];
    const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv), 'id');
    return cmp * dataState.dir;
  });
  tbody.innerHTML = rows.map((ind) => `<tr><td><strong>${ind.name}</strong></td><td>${ind.value}</td>`
    + `<td>${ind.year}</td><td>${ind.source}</td><td>${ind.note}</td></tr>`).join('')
    || `<tr><td colspan="5">Tidak ada indikator yang cocok dengan “${dataState.q}”. Coba kata kunci lain.</td></tr>`;
  count.textContent = `Menampilkan ${rows.length} dari ${INDICATORS.length} indikator.`;
}

function initDataTable() {
  renderDataRows();
  const input = document.getElementById('q');
  input.addEventListener('input', () => { dataState.q = input.value; renderDataRows(); });
  document.querySelectorAll('#cats button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#cats button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      dataState.cat = btn.dataset.cat;
      renderDataRows();
    });
  });
  document.querySelectorAll('#data-table th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (dataState.sort === key) dataState.dir *= -1;
      else { dataState.sort = key; dataState.dir = 1; }
      renderDataRows();
    });
  });
}

// Provinsi: urutkan tabel dengan klik judul kolom.
function initProvTable() {
  const table = document.getElementById('prov-table');
  if (!table) return;
  const tbody = table.querySelector('tbody');
  let sortKey = 'pop';
  let dir = -1;
  const rows = [...PROVINCES].map((p, i) => ({ ...p, rank: i + 1 }));
  function draw() {
    const sorted = [...rows].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv), 'id');
      return cmp * dir;
    });
    tbody.innerHTML = sorted.map((p) => `<tr><td>${p.rank}</td><td><strong>${p.name}</strong></td>`
      + `<td>${p.capital}</td><td>${p.pop.toFixed(2).replace('.', ',')}</td></tr>`).join('');
  }
  table.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) dir *= -1;
      else { sortKey = key; dir = key === 'pop' ? -1 : 1; }
      draw();
    });
  });
}

window.addEventListener('hashchange', route);
route();
