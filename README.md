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
| `/about/` | Potret, bio, pengalaman, kit, software |
| `/hire/` | Email (dengan tombol salin), Instagram, layanan, alur kerja |

## Pakai untuk portofolio sendiri

Fork atau clone repo ini, lalu jalankan wizard:

```bash
npm install
npm run setup
```

Wizard menanyakan nama, kota, email, Instagram/GitHub dan link lain, teks About (foto diri,
paragraf bio, pengalaman, kit), teks Hire, lalu membuat album dari folder foto di komputermu.
Tekan Enter untuk memakai nilai di dalam `[kurung]`. Tidak ada yang ditulis sebelum kamu
mengonfirmasi di langkah terakhir; Ctrl+C membatalkan tanpa mengubah apa pun.

- **Mulai baru** (jawab `y` di pertanyaan pertama) mengganti nama, link, teks About dan semua
  album pemilik sebelumnya beserta fotonya di `public/photos/`.
- **Ubah saja** (jawab `n`) memakai isi sekarang sebagai jawaban bawaan; cocok untuk
  menambah album baru.
- Foto disalin ke `public/photos/<album>/` (file asli tidak diubah). Di macOS foto otomatis
  diperkecil ke 2400 px; di sistem lain perkecil dulu sebelum menjalankan wizard.
- Di akhir, kalau GitHub CLI (`gh`) sudah login, wizard bisa commit, push dan menyalakan
  GitHub Pages sekaligus. Kalau tidak, ia menampilkan langkah manualnya (lihat
  [Deploy ke GitHub Pages](#deploy-ke-github-pages)).

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3003
npm run build      # hasil statis di ./out
```

## Mengganti konten

Semua isi yang menyebut pemilik situs ada di `content/` (wizard menulis ke sini; boleh juga
diedit langsung):

- **`content/site.json`:** nama, peran, kota, negara, tahun mulai, tagline, email, link sosial
  (`contact: true` = ikut tampil di Hire sebagai cara mengirim pesan).
- **`content/about.json`:** potret (`portrait`, boleh dihapus), paragraf `bio` (yang pertama
  paling besar), `experience`, dan daftar pendek seperti Kit dan Edit.
- **`content/hire.json`:** badge status, jangkauan kerja, layanan, langkah kerja.
- **`content/albums.json`:** album dan foto. Versi web foto ada di `public/photos/<album>/`;
  tiap foto punya `src`, `w` dan `h` (ukuran piksel file), `alt` (deskripsi untuk pembaca layar)
  dan `quote` (kutipan yang tampil sebagai keterangan). File asli boleh disimpan di `works/`
  (tidak ikut di-commit). Album dengan `featured: true` masuk carousel beranda, `mono: true`
  menampilkan album hitam-putih, `cover` memilih foto sampul (mulai dari 0), `credits` dan
  `gear` tampil di halaman album. Album yang semua fotonya portrait bisa diberi
  `layout: "portrait"` untuk susunan kolase (ukuran bertingkat zig-zag, keterangan vertikal,
  tanpa foto yang saling menumpuk).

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
