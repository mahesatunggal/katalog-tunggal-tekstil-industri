# Katalog Digital PT Tunggal Tekstil Industri

Website statis (HTML, CSS, JavaScript) berisi katalog mesin dan proses produksi benang.
Dibuka lewat HP dengan scan QR Code, tanpa instal aplikasi.

## Struktur Folder

```
katalog-tunggal-tekstil-industri/
├── index.html          Beranda
├── blow-room.html      Halaman mesin (urut sesuai proses produksi)
├── carding.html
├── drawing.html
├── roving.html
├── ring-spinning.html
├── winding.html
├── k3.html             Keselamatan dan Kesehatan Kerja
├── tentang.html        Tentang katalog
├── qr.html             Pembuat QR Code
├── 404.html            Halaman tidak ditemukan
├── favicon.svg
├── .nojekyll           Menonaktifkan Jekyll di GitHub Pages
├── css/style.css
├── js/script.js
├── js/foto.js          Sumber/keterangan foto
├── images/             Semua foto mesin
└── qrcode/             Simpan PNG QR Code hasil qr.html di sini
```

## Hosting di GitHub Pages

1. Buat repository baru di GitHub bernama `katalog-tunggal-tekstil-industri` (Public).
2. Upload **isi** folder ini ke root repository (`index.html` harus berada di paling atas, bukan di dalam subfolder).
3. Buka **Settings > Pages**, pilih **Source: Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1-2 menit. Alamat website:
   `https://USERNAME.github.io/katalog-tunggal-tekstil-industri/`
5. Buka `.../qr.html`, isi alamat di atas, buat QR Code tiap mesin, lalu unduh PNG ke folder `qrcode/`.

> Semua file halaman harus tetap satu folder (root), karena QR Code dan menu navigasi memakai alamat `nama-halaman.html`.
