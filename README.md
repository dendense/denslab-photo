# denslab-photo

Portofolio fotografer bergaya kanvas: putih, banyak ruang kosong, tanpa sudut membulat.
Dibangun dengan Next.js 16 (static export) dan komponen **Dens-UI** v0.2.0, lalu
di-deploy ke GitHub Pages.

## Halaman

| Route | Isi |
|---|---|
| `/` | Slide carousel album unggulan (wipe transition, autoplay + garis progres, panah, keyboard, swipe) |
| `/works/` | Indeks semua album, digantung asimetris di grid 12 kolom |
| `/works/<album>/` | Satu album lengkap, klik foto untuk lightbox layar penuh |
| `/about/` | Potret, bio, klien, pameran, kit |
| `/hire/` | Email (dengan tombol salin), Instagram, layanan, alur kerja |

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3003
npm run build      # hasil statis di ./out
```

## Mengganti konten

- **Nama, email, sosial media:** `lib/site.ts`
- **Album dan foto:** `lib/works.ts`. Taruh versi web foto di `public/photos/<album>/`, lalu isi
  `src: "/photos/<album>/nama.jpg"` beserta `w` dan `h` (ukuran piksel file). File asli boleh
  disimpan di `works/` (tidak ikut di-commit). Album dengan `featured: true` masuk carousel beranda,
  `mono: true` menampilkan album hitam-putih, `cover` memilih foto sampul.
  Album yang semua fotonya portrait bisa diberi `layout: "portrait"` untuk susunan kolase
  (ukuran bertingkat zig-zag, keterangan vertikal, tanpa foto yang saling menumpuk).
- **Teks About dan Hire:** `app/(pages)/about/page.tsx`, `app/(pages)/hire/page.tsx`

## Dens-UI

Komponen disalin dari Dens-UI (cara shadcn/ui) ke `components/ui/`: Button, Badge, Navbar,
Dropdown Menu, Footer, Dialog, Separator, Kbd. Tema ada di `styles/dens-ui.css`.

Penyesuaian untuk portofolio ini:

- `--radius: 0` dan semua kelas `rounded-*` diganti `rounded-none`; `app/globals.css` juga
  memaksa `border-radius: 0` di semua elemen.
- Navbar mendapat varian baru `plain` (tanpa panel, ring, atau bayangan).
- Latar halaman memakai `--card` (putih) sebagai kanvas.

## Deploy ke GitHub Pages

1. Push repo ini ke GitHub (branch `main`).
2. Di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan build dan deploy otomatis setiap push ke `main`.

Base path diatur otomatis: `/<nama-repo>` untuk project site, kosong untuk repo
`<user>.github.io` atau custom domain (lewat `PAGES_BASE_PATH` di `next.config.ts`).
