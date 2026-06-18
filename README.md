# Lambanapu Mart

Website e-commerce frontend untuk pemasaran hasil bumi Kelurahan Lambanapu, Kabupaten Sumba Timur.

## Cara Menjalankan

1. Buka `index.html` di browser untuk halaman utama.
2. Buka `admin.html` untuk dashboard admin.
3. Buka `user-dashboard.html` untuk dashboard pengguna.
4. Buka `docs.html` untuk struktur proyek, use case diagram, activity diagram, wireframe, dan dokumentasi.

## Teknologi Frontend

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons
- AOS animation
- Chart.js

## Catatan Integrasi Backend

Versi ini adalah frontend statis. Untuk Laravel 12:

- Pindahkan halaman ke file Blade.
- Simpan data produk, kategori, pengguna, pesanan, rating, dan traceability di MySQL.
- Gunakan middleware role untuk Admin, Penjual, dan Pembeli.
- Aktifkan CSRF protection, password hashing, email verification, dan CAPTCHA.
- Hubungkan tombol chat ke WhatsApp API resmi.
- Ganti peta mockup dengan Google Maps API menggunakan API key.
