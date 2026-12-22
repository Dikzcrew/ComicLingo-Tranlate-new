# ComicLingo — Situs Company Profile & Dokumentasi

Situs statis multi-halaman untuk **ComicLingo**, alat penerjemahan dan typesetting komik/manga/manhwa berbasis web. Dibangun sepenuhnya dengan **HTML5 + CSS3 + JavaScript vanilla**, tanpa framework, tanpa CDN, dan tanpa aset eksternal.

## Struktur File

```text
comiclingo/
├── index.html   # Beranda / company profile (9 section)
├── pricing.html # Harga: Paket Tamu & ComicLingo PRO + matriks fitur
├── guides.html  # Panduan praktis scanlation (5 artikel)
├── docs.html    # Ikhtisar & Format: alur kerja, format, Studio, mesin, pintasan
├── style.css    # Variabel :root, tema gelap, system font, layout responsif, tabel
├── script.js    # Menu mobile, navbar aktif, Intersection Observer, accordion FAQ, form contoh
├── README.md    # Dokumentasi ini
└── opencode.json # Konfigurasi proyek OpenCode
```

## Daftar Halaman

| Halaman | File | Isi |
| --- | --- | --- |
| Beranda | `index.html` | Hero + mockup editor, Fitur, Cara Kerja, Perbandingan, Ulasan, FAQ, CTA Mulai |
| Panduan | `guides.html` | 5 panduan: BubbleScan, halftone, tipografi, tategaki, review & ekspor |
| Dokumentasi | `docs.html` | Alur kerja 6 tahap, format `.clingo`/CBZ/CBR/PDF, Inspektur Studio, mesin AI, 22 pintasan, menyimpan vs mengekspor |
| Harga | `pricing.html` | Paket Tamu (Gratis), ComicLingo PRO (Rp 125.000 / seumur hidup), perbandingan 9 fitur |

Navbar global: Fitur, Cara Kerja, Panduan, Dokumentasi, Harga, Ulasan, FAQ, Mulai + CTA `Coba Gratis`. Footer: Fitur, Cara Kerja, Panduan, Dokumentasi, Harga, FAQ, Kontak. Halaman aktif ditandai dengan `aria-current="page"`.

## Section Halaman Utama

1. **Navbar sticky** — logo, navigasi global (lihat di atas), CTA `Coba Gratis`, menu hamburger di mobile.
2. **Hero** — headline, subheadline, CTA `Mulai Gratis` & `Lihat Fitur`, mockup editor kanvas komik berbasis SVG/CSS.
3. **01 / FITUR** — Bentuk Vektor, Tipografi, Isi Balon, Impor & Ekspor.
4. **02 / CARA KERJA** — Deteksi & Terjemahkan, Bersihkan Artwork, Typeset & Ekspor.
5. **03 / PERBANDINGAN** — tabel alur kerja Tradisional vs ComicLingo.
6. **04 / ULASAN** — enam ulasan fiktif dari pengguna ComicLingo.
7. **05 / FAQ** — accordion enam pertanyaan umum (juga tersedia sebagai JSON-LD `FAQPage`).
8. **06 / MULAI** — ajakan komunitas dengan formulir contoh (validasi sisi klien, belum terhubung ke backend).
9. **Footer** — hak cipta, navigasi, tautan kontak.

> Seluruh produk diposisikan sebagai **alat web yang dibuka langsung di browser** dengan **API cloud (Gemini, OpenAI, OpenRouter, OpenCode Go, DeepL) memakai kunci API sendiri** untuk terjemahan. Tidak ada bagian, tombol, teks, maupun tautan instalasi aplikasi.

## Menjalankan Pratinjau

Halaman ini bisa dibuka langsung dari `index.html`, namun disarankan menjalankannya lewat server pratinjau agar path relatif, metadata, dan perilaku browser konsisten dengan hasil deploy.

**PowerShell (tanpa instalasi tambahan, Windows):**

```powershell
$root = (Get-Location).Path
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:8765/")
$listener.Start()
while ($true) {
  $ctx = $listener.GetContext()
  $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
  if (-not $rel) { $rel = "index.html" }
  $path = Join-Path $root ($rel -replace '/', '\')
  if (Test-Path $path -PathType Leaf) {
    $mime = switch ([IO.Path]::GetExtension($path)) {
      ".html" { "text/html; charset=utf-8" }
      ".css"  { "text/css; charset=utf-8" }
      ".js"   { "application/javascript; charset=utf-8" }
      default { "application/octet-stream" }
    }
    $bytes = [IO.File]::ReadAllBytes($path)
    $ctx.Response.StatusCode = 200
    $ctx.Response.ContentType = $mime
    $ctx.Response.ContentLength64 = $bytes.Length
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else { $ctx.Response.StatusCode = 404 }
  $ctx.Response.Close()
}
```

Lalu buka `http://localhost:8765`. Tekan `Ctrl+C` untuk menghentikan server.

**Alternatif lain:** `npx serve .` (Node.js) atau `python -m http.server 8765` (Python) dari folder `comiclingo`.

## Siap Deploy

Ini adalah situs statis murni — semua file dapat diunggah langsung ke root host statis tanpa build step:

- **Vercel**: hubungkan repositori dengan **Root Directory = folder yang berisi `index.html`** (bukan folder induk atau subfolder kosong). Framework Preset: **Other**, Build Command kosong, Output Directory `.` (root). `vercel.json` tidak memuat `rewrites`, sehingga `/style.css` dan `/script.js` selalu disajikan sebagai file statis.
- **Netlify / Cloudflare Pages**: drag-and-drop folder `comiclingo` atau hubungkan repositori; perintah build kosong, direktori output `.` (root).
- **GitHub Pages**: commit isi folder ke cabang `main` (atau `gh-pages`) dan aktifkan Pages dari root.
- **Shared hosting / Nginx / Apache**: salin keempat file `.html` beserta `style.css` dan `script.js` ke `public_html` atau document root.

Aset dirujuk dengan path absolut dari root deploy: `/style.css` dan `/script.js`. Tautan antarhalaman memakai path relatif (`index.html#fitur`, `pricing.html`, `guides.html`, `docs.html`) agar tetap berfungsi bila situs dipasang di subpath. Saat membuka file langsung dari disk (`file://`), gunakan server pratinjau di atas agar `/style.css` dan `/script.js` ter-resolve dengan benar.

## Kustomisasi

- **Warna, spacing & font**: ubah variabel di `:root` pada `style.css` — warna (`--bg`, `--bg-alt`, `--surface`, `--text`, `--muted`, `--accent`, `--warm`), spacing (`--space-1` … `--space-9`, `--container`, `--nav-h`), serta `--sans` / `--mono`. Font memakai system font stack sehingga tidak perlu memuat font dari internet.
- **Teks & ulasan**: seluruh salinan ada di masing-masing file HTML; ulasan bersifat fiktif dan dapat diganti dengan testimoni asli saat tersedia.
- **Tautan placeholder**: tombol `Mulai Gratis`, `Beli PRO`, `Baca Panduan`, serta tautan Syarat/Kebijakan memakai `href="#"` dan menampilkan notifikasi singkat dari `script.js`. Hubungkan ke URL atau endpoint nyata saat tersedia.
- **Formulir "Mulai Gratis" di beranda**: placeholder dengan validasi email di `script.js`. Hubungkan ke endpoint pendaftaran sendiri saat backend siap.
- **Kontak**: alamat `halo@comiclingo.id` di footer dapat diganti dengan alamat resmi.
- **Aksesibilitas & performa**: `prefers-reduced-motion` dihormati, navigasi keyboard tersedia, animasi memakai `IntersectionObserver`, dan metadata SEO/Open Graph sudah dalam bahasa Indonesia.
