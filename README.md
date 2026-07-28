# Rabiatul Hikmah — Portfolio

Portfolio satu halaman (React + Vite), tanpa backend, siap di-deploy sebagai
static site.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build production

```bash
npm run build
```

Hasilnya ada di folder `dist/` — file statis murni (HTML/CSS/JS), siap
di-hosting di mana saja.

## Deploy ke Vercel (paling simpel)

1. Push folder project ini ke repo GitHub baru.
2. Buka vercel.com -> Add New Project -> import repo GitHub tadi.
3. Vercel otomatis mendeteksi framework "Vite" - biarkan default:
   - Build Command: `vite build` (atau `npm run build`)
   - Output Directory: `dist`
4. Klik Deploy. Selesai - dapat URL gratis `namaproject.vercel.app`.

Setiap kali kamu push ke branch utama, Vercel otomatis build & deploy ulang.

## Catatan teknis

- `lucide-react` di-pin ke versi `0.577.0` (bukan versi terbaru) karena versi
  1.x sudah menghapus ikon brand (Github, Linkedin, dll). Jangan
  `npm update` package ini tanpa cek ulang, nanti build error lagi.

## Struktur

```
src/
  data/          isi konten (skills, projects, certificates, contact)
  hooks/         useTypewriter, useActiveSection
  components/    tiap section + CSS module masing-masing
  index.css      design tokens (ganti tema di sini, lihat komentar di file)
```
