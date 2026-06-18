# Panduan Presentasi Lambanapu Mart

File ini dibuat sebagai bahan belajar sebelum presentasi. Isinya menjelaskan fungsi setiap bagian penting dari kode website Lambanapu Mart, alur kerja fitur, dan contoh jawaban jika ditanya.

## 1. Gambaran Umum Website

Lambanapu Mart adalah website e-commerce frontend untuk memasarkan hasil bumi dan produk lokal Kelurahan Lambanapu. Produk yang ditampilkan meliputi padi, ikan air tawar, hortikultura, dan kain tenun.

Kalimat presentasi singkat:

"Website ini saya buat sebagai marketplace lokal untuk membantu petani, pembudidaya ikan, penenun, dan pelaku hortikultura di Lambanapu memasarkan produk secara digital. Website ini masih frontend statis, tetapi struktur fiturnya sudah disiapkan agar nanti bisa dihubungkan ke Laravel dan database MySQL."

## 2. Struktur File Proyek

### index.html

File utama website. Berisi struktur halaman depan, katalog produk, modal detail produk, keranjang, checkout, dan bagian informasi seperti artikel, testimoni, tentang, serta kontak.

Yang bisa dijelaskan:

- HTML dipakai untuk menyusun struktur halaman.
- Bootstrap dipakai untuk layout, tombol, modal, offcanvas, dan komponen responsif.
- Bootstrap Icons dipakai untuk ikon keranjang, WhatsApp, pencarian, dan lainnya.
- CSS sendiri ada di `css/styles.css`.
- JavaScript utama ada di `js/app.js`.

### css/styles.css

File untuk mengatur tampilan website. Di sini warna, layout grid, kartu produk, navbar, hero section, modal, keranjang, dashboard, dan responsif mobile diatur.

Yang bisa dijelaskan:

- CSS variable di `:root` menyimpan warna utama agar mudah diganti.
- `[data-theme="dark"]` mengatur tema gelap.
- `.product-grid` mengatur susunan katalog produk.
- `.product-card` mengatur tampilan setiap kartu produk.
- `.product-actions` mengatur tombol Detail, Tambah, dan WhatsApp.
- Media query `@media` mengatur tampilan agar tetap rapi di tablet dan HP.

### js/app.js

File JavaScript utama untuk membuat website menjadi interaktif.

Yang bisa dijelaskan:

- Data produk disimpan sementara di array `products`.
- Keranjang disimpan sementara di object `state.cart`.
- Fungsi `renderProducts()` menampilkan produk ke katalog.
- Fungsi `addToCart()` memasukkan produk ke keranjang.
- Fungsi `renderCart()` menghitung total item dan total harga.
- Fungsi `renderProductDetail()` menampilkan detail produk di modal.
- Event listener menangani klik tombol Detail, Tambah, WhatsApp, filter, peta, checkout, dan tema gelap.

### admin.html

Halaman dashboard admin. Dipakai untuk menampilkan contoh pengelolaan produk, kategori, pesanan, laporan, dan ringkasan statistik.

Yang bisa dijelaskan:

"Admin page ini adalah prototype tampilan dashboard. Data masih statis, tetapi nanti bisa dihubungkan dengan database untuk tambah, edit, hapus produk, dan memantau pesanan."

### js/admin.js

JavaScript untuk halaman admin. Berisi data produk admin dan fungsi untuk menampilkan tabel produk serta notifikasi aksi admin.

### user-dashboard.html

Halaman dashboard pengguna. Berisi profil pembeli, pesanan, pre-order, dan ulasan.

### docs.html

Halaman dokumentasi yang menjelaskan use case, activity diagram, wireframe, dan struktur sistem.

### js/docs.js

JavaScript kecil untuk interaksi di halaman dokumentasi.

## 3. Penjelasan index.html Per Bagian

### Bagian head

Kode:

```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lambanapu Mart | Marketplace Hasil Bumi Lokal</title>
  ...
</head>
```

Penjelasan:

Bagian `head` berisi informasi halaman, judul tab browser, pengaturan responsif, serta pemanggilan library CSS seperti Bootstrap, Bootstrap Icons, AOS, dan file CSS buatan sendiri.

Jika ditanya:

"Kenapa memakai Bootstrap?"

Jawaban:

"Bootstrap membantu mempercepat pembuatan layout responsif, modal, navbar, tombol, dan offcanvas keranjang tanpa harus membuat semuanya dari nol."

### Navbar

Navbar adalah menu navigasi di bagian atas halaman.

Fungsinya:

- Menampilkan logo Lambanapu Mart.
- Mengarahkan pengguna ke bagian Beranda, Katalog, Fitur, Artikel, Tentang, dan Kontak.
- Menyediakan tombol tema gelap/terang.
- Menyediakan tombol keranjang.
- Menyediakan tombol masuk ke dashboard user.

Jika ditanya:

"Bagaimana tombol keranjang bisa terbuka?"

Jawaban:

"Tombol keranjang memakai komponen Offcanvas dari Bootstrap. Atribut `data-bs-toggle="offcanvas"` dan `data-bs-target="#cartCanvas"` menghubungkan tombol dengan panel keranjang."

### Hero Section

Hero section adalah tampilan awal website dengan carousel gambar dan tombol aksi.

Fungsinya:

- Menarik perhatian pengunjung.
- Menjelaskan identitas website.
- Mengarahkan pengguna ke katalog dan pre-order.

Jika ditanya:

"Kenapa memakai carousel?"

Jawaban:

"Carousel membuat halaman awal lebih hidup karena bisa menampilkan beberapa komoditas utama seperti sawah, ikan, kebun, dan kain tenun."

### Kategori Produk

Bagian ini berisi tombol kategori:

- Semua
- Tanaman Pangan
- Perikanan
- Tenun
- Hortikultura

Fungsinya untuk memfilter katalog dengan cepat.

Secara JavaScript, tombol kategori dibaca melalui atribut `data-filter-category`.

### Statistik Produksi

Bagian ini menampilkan ringkasan komoditas utama Lambanapu seperti padi, ikan, sayur, dan kain tenun.

Fungsinya:

- Memberi informasi visual bahwa produk tidak asal ditampilkan.
- Menunjukkan komoditas dominan hasil observasi/wawancara.

### Katalog Produk

Bagian katalog berisi:

- Input pencarian.
- Filter kategori.
- Filter harga.
- Filter lokasi.
- Area `productGrid`.

Kode penting:

```html
<div id="productGrid" class="product-grid"></div>
```

Penjelasan:

Elemen ini awalnya kosong. Isi produknya dibuat otomatis oleh JavaScript melalui fungsi `renderProducts()` dari `js/app.js`.

Jika ditanya:

"Kenapa produk tidak ditulis manual di HTML?"

Jawaban:

"Agar data produk lebih mudah dikelola. Produk disimpan dalam array JavaScript, lalu ditampilkan otomatis. Nanti saat memakai backend, array ini bisa diganti dengan data dari database."

### Fitur Inovatif

Bagian ini berisi:

- Peta potensi komoditas.
- Traceability komoditas.
- Kalender panen dan pre-order.

Penjelasan:

Peta masih berupa mockup visual, tetapi tombol titik peta bisa diklik untuk menampilkan informasi lokasi. Traceability menjelaskan asal produk, misalnya padi dari kelompok padi, ikan dari kelompok perikanan, dan tenun dari kelompok penenun.

### Profil Penjual

Bagian ini menampilkan identitas penjual lokal.

Fungsinya:

- Meningkatkan kepercayaan pembeli.
- Menunjukkan bahwa produk berasal dari kelompok lokal nyata.

### Dashboard Statistik

Bagian ini menampilkan grafik tren penjualan dan komoditas terlaris.

Grafik dibuat dengan Chart.js di fungsi `initChart()`.

Jika ditanya:

"Apakah data grafik sudah dari database?"

Jawaban:

"Belum. Saat ini masih data contoh untuk prototype. Jika dikembangkan, data grafik bisa diambil dari tabel transaksi di database."

### Artikel dan Edukasi

Bagian ini berisi artikel singkat tentang pertanian, tenun, dan harga pasar.

Fungsinya:

- Memberi edukasi kepada pengunjung.
- Membuat website bukan hanya tempat jual beli, tetapi juga sumber informasi.

### Testimoni

Bagian ini menampilkan komentar pelanggan.

Fungsinya untuk meningkatkan kepercayaan calon pembeli.

### Tentang Kami

Bagian ini menjelaskan tujuan website, visi, dan misi.

### Kontak

Bagian ini berisi nomor telepon, email, lokasi, dan form pesan.

Tombol kirim pesan ditangani oleh JavaScript dan menampilkan notifikasi.

### Offcanvas Keranjang

Kode keranjang ada di bagian bawah `index.html`.

Fungsinya:

- Menampilkan isi keranjang.
- Menampilkan total harga.
- Menyediakan tombol checkout.

Isi keranjang dibuat otomatis oleh fungsi `renderCart()`.

### Modal Checkout

Modal checkout berisi form data pembeli, nomor WhatsApp, alamat, metode pembayaran, dan metode pengiriman.

Fungsinya sebagai simulasi proses pesanan.

### Modal Detail Produk

Modal detail produk menampilkan:

- Gambar produk.
- Kategori produk.
- Nama produk.
- Harga.
- Stok.
- Rating.
- Deskripsi.
- Penjual.
- Lokasi.
- Tombol tambah ke keranjang.
- Tombol beli lewat WhatsApp.

Isi modal berubah sesuai produk yang dipilih melalui fungsi `renderProductDetail(productId)`.

## 4. Penjelasan CSS Utama

### CSS Variable

Kode:

```css
:root {
  --green: #198754;
  --orange: #f47b20;
  --surface: #ffffff;
}
```

Penjelasan:

CSS variable menyimpan warna utama. Keuntungannya, jika ingin mengganti warna tema, cukup ubah nilai variable.

### Dark Theme

Kode:

```css
[data-theme="dark"] {
  --ink: #eef7f2;
  --surface: #101915;
}
```

Penjelasan:

Saat atribut `data-theme` pada tag `html` bernilai `dark`, warna website berubah menjadi tema gelap.

### Product Grid

`.product-grid` mengatur susunan produk dalam bentuk grid.

Fungsinya:

- Produk rapi dalam beberapa kolom.
- Tampilan menyesuaikan ukuran layar.

### Product Card

`.product-card` mengatur tampilan kartu produk.

Fungsinya:

- Membuat setiap produk punya gambar, informasi, harga, stok, dan tombol aksi.
- Memberi border, shadow, dan hover effect.

### Product Actions

`.product-actions` mengatur baris tombol Detail, Tambah, dan WhatsApp.

Catatan perubahan terakhir:

```css
.product-actions {
  width: calc(100% + 2rem);
  margin-inline: -1rem;
}
```

Penjelasan:

Karena isi kartu punya padding `1rem`, tombol terlihat menyisakan ruang kiri. Kode ini membuat area tombol melebar melewati padding kartu sehingga tombol terlihat rata dengan sisi kartu.

### Media Query

Media query mengatur tampilan tablet dan HP.

Contoh:

```css
@media (max-width: 768px) {
  .product-actions { grid-template-columns: 1fr; }
}
```

Penjelasan:

Jika layar kecil, tombol produk disusun satu kolom agar tidak sempit.

## 5. Penjelasan JavaScript app.js

### Array products

`products` adalah data produk contoh.

Setiap produk punya:

- `id`: identitas unik produk.
- `name`: nama produk.
- `category`: kategori.
- `price`: harga angka.
- `stock`: stok.
- `location`: lokasi/kelompok.
- `seller`: nama penjual.
- `rating`: rating.
- `tag`: label tambahan.
- `image`: gambar produk.
- `philosophy`: makna motif khusus untuk tenun.

Jika ditanya:

"Kenapa harga disimpan sebagai angka?"

Jawaban:

"Agar mudah dihitung saat masuk keranjang. Setelah dihitung, angka diformat menjadi Rupiah dengan fungsi `rupiah()`."

### Object state

```js
const state = {
  cart: [],
  activeCategory: "all"
};
```

Penjelasan:

`state` menyimpan kondisi sementara website. `cart` menyimpan isi keranjang, sedangkan `activeCategory` menyimpan kategori yang sedang dipilih.

### Fungsi rupiah()

Fungsi ini mengubah angka menjadi format mata uang Rupiah.

Contoh:

`50000` menjadi `Rp50.000`.

### querySelector

Kode seperti:

```js
const productGrid = document.querySelector("#productGrid");
```

Penjelasan:

JavaScript mengambil elemen HTML berdasarkan id supaya elemen itu bisa diubah isinya.

### showToast(message)

Fungsi ini menampilkan notifikasi kecil.

Dipakai saat:

- Produk ditambahkan ke keranjang.
- Produk dihapus.
- Pre-order berhasil.
- Pesanan dikonfirmasi.

### renderProductDetail(productId)

Fungsi ini menampilkan detail produk ke modal.

Alurnya:

1. Cari produk berdasarkan `id`.
2. Ambil elemen modal dari HTML.
3. Isi gambar, nama, harga, stok, deskripsi, penjual, dan lokasi.
4. Ubah link WhatsApp sesuai nama produk.

Jika ditanya:

"Bagaimana modal detail bisa berubah sesuai produk?"

Jawaban:

"Setiap tombol Detail membawa `data-detail` berisi id produk. Saat diklik, JavaScript membaca id itu lalu memanggil `renderProductDetail()` untuk mengganti isi modal."

### renderProducts()

Fungsi utama untuk menampilkan katalog.

Alurnya:

1. Ambil kata kunci pencarian.
2. Ambil filter kategori, harga, dan lokasi.
3. Filter array `products`.
4. Urutkan produk unggulan.
5. Buat HTML kartu produk dengan template literal.
6. Masukkan hasilnya ke `productGrid`.

Jika ditanya:

"Bagaimana fitur pencarian bekerja?"

Jawaban:

"JavaScript menggabungkan nama produk, kategori, lokasi, penjual, tag, dan filosofi menjadi teks pencarian. Jika teks itu mengandung kata yang diketik pengguna, produk ditampilkan."

### addToCart(productId)

Fungsi ini memasukkan produk ke keranjang.

Alurnya:

1. Cari produk berdasarkan id.
2. Cek apakah produk sudah ada di keranjang.
3. Jika sudah ada, jumlahnya ditambah.
4. Jika belum ada, produk dimasukkan dengan `qty: 1`.
5. Panggil `renderCart()` untuk memperbarui tampilan.

### updateQty(productId, delta)

Fungsi ini menambah atau mengurangi jumlah produk di keranjang.

`delta` bernilai:

- `1` untuk tambah.
- `-1` untuk kurang.

Jika jumlah menjadi 0, produk dihapus dari keranjang.

### removeFromCart(productId)

Fungsi ini menghapus produk dari keranjang.

### renderCart()

Fungsi ini menghitung ulang isi keranjang.

Yang dihitung:

- Total jumlah barang.
- Total harga.
- Daftar produk di keranjang.
- Ringkasan checkout.

### initThemeToggle()

Fungsi ini mengaktifkan tombol tema terang/gelap.

Tema disimpan di `localStorage`, jadi pilihan pengguna tetap tersimpan walaupun halaman dibuka ulang.

### setActiveCategory(category)

Fungsi ini menyimpan kategori aktif dan memberi class `active` pada tombol kategori yang sedang dipilih.

### initChart()

Fungsi ini membuat grafik penjualan memakai Chart.js.

### Event Listener Click

Kode:

```js
document.addEventListener("click", event => {
  ...
});
```

Penjelasan:

Satu event listener utama dipakai untuk menangani banyak tombol. JavaScript mengecek elemen yang diklik memakai `closest()`.

Tombol yang ditangani:

- Tambah ke keranjang.
- Detail produk.
- Hapus produk.
- Tambah/kurang jumlah produk.
- Filter kategori.
- Titik peta komoditas.

### DOMContentLoaded

Kode:

```js
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initChart();
  renderProductDetail("kain-kawuru");
  renderProducts();
  renderCart();
});
```

Penjelasan:

Kode ini berjalan setelah HTML selesai dimuat. Fungsinya untuk menjalankan fitur awal website.

## 6. Alur Fitur yang Bisa Dipresentasikan

### Alur melihat produk

1. Pengguna membuka halaman utama.
2. JavaScript menjalankan `renderProducts()`.
3. Produk dari array `products` tampil sebagai kartu.
4. Pengguna bisa mencari atau memfilter produk.

### Alur melihat detail produk

1. Pengguna klik tombol Detail.
2. JavaScript membaca id produk dari `data-detail`.
3. Fungsi `renderProductDetail()` mengisi modal.
4. Modal detail produk terbuka.

### Alur menambah ke keranjang

1. Pengguna klik tombol Tambah.
2. Fungsi `addToCart()` dipanggil.
3. Produk masuk ke `state.cart`.
4. Fungsi `renderCart()` memperbarui jumlah item dan total harga.

### Alur checkout

1. Pengguna membuka keranjang.
2. Pengguna klik Checkout.
3. Modal checkout muncul.
4. Jika keranjang tidak kosong, tombol Konfirmasi Pesanan akan mengosongkan keranjang dan menampilkan notifikasi.

### Alur filter produk

1. Pengguna mengetik pencarian atau memilih filter.
2. Fungsi `renderProducts()` dijalankan ulang.
3. Produk yang tidak cocok disembunyikan.
4. Produk yang cocok ditampilkan.

## 7. Kelebihan Website

- Tampilan responsif untuk desktop dan mobile.
- Ada katalog produk lokal.
- Ada filter pencarian, kategori, harga, dan lokasi.
- Ada detail produk.
- Ada keranjang belanja.
- Ada simulasi checkout.
- Ada integrasi link WhatsApp.
- Ada tema gelap/terang.
- Ada dashboard admin prototype.
- Ada dashboard pengguna prototype.
- Ada dokumentasi sistem.
- Siap dikembangkan ke Laravel dan MySQL.

## 8. Keterbatasan Saat Ini

Website ini masih frontend statis.

Artinya:

- Data belum tersimpan ke database.
- Login belum benar-benar memakai autentikasi.
- Checkout belum benar-benar mengirim pesanan ke server.
- WhatsApp masih memakai link chat biasa.
- Peta masih mockup, belum Google Maps API asli.

Kalimat aman saat presentasi:

"Untuk tahap UAS ini, fokus saya adalah membuat prototype frontend yang lengkap dari sisi tampilan dan alur pengguna. Untuk pengembangan berikutnya, data produk, transaksi, login, dan pesanan akan dihubungkan ke Laravel dan MySQL."

## 9. Pertanyaan yang Mungkin Muncul dan Jawabannya

### Apa tujuan website ini?

Tujuannya membantu produk lokal Lambanapu dipasarkan secara digital agar pembeli lebih mudah melihat produk, harga, stok, penjual, dan lokasi asal produk.

### Apakah website ini sudah memakai database?

Belum. Saat ini data masih disimpan di JavaScript sebagai data contoh. Namun struktur datanya sudah disiapkan agar nanti mudah dipindahkan ke database MySQL.

### Kenapa memakai JavaScript?

JavaScript dipakai untuk membuat halaman interaktif, seperti menampilkan produk otomatis, filter produk, keranjang, modal detail, tema gelap, dan notifikasi.

### Kenapa memakai Bootstrap?

Bootstrap mempercepat pembuatan tampilan responsif dan menyediakan komponen siap pakai seperti navbar, modal, offcanvas, grid, dan tombol.

### Bagaimana cara kerja keranjang?

Keranjang disimpan sementara di `state.cart`. Saat tombol Tambah diklik, produk masuk ke array keranjang. Setelah itu total item dan total harga dihitung ulang oleh `renderCart()`.

### Bagaimana cara kerja filter produk?

Filter bekerja dengan menyaring array `products` berdasarkan kata kunci, kategori, harga, dan lokasi. Produk yang cocok ditampilkan ulang di katalog.

### Apa fungsi WhatsApp?

Tombol WhatsApp membuka chat ke nomor penjual dengan teks otomatis berisi nama produk yang ingin dibeli.

### Apa fungsi dashboard admin?

Dashboard admin adalah prototype untuk pengelolaan produk, kategori, pesanan, dan laporan. Nanti bisa dihubungkan ke backend.

### Apa fungsi dashboard pengguna?

Dashboard pengguna menampilkan profil, riwayat pesanan, pre-order, dan ulasan pembeli.

### Apakah website ini aman?

Untuk frontend statis, belum ada sistem keamanan backend. Jika dikembangkan dengan Laravel, keamanan bisa ditambahkan dengan CSRF protection, password hashing, middleware role, validasi input, dan autentikasi.

## 10. Script Presentasi Singkat

Pembukaan:

"Selamat pagi/siang. Saya akan mempresentasikan website Lambanapu Mart, yaitu marketplace hasil bumi lokal Kelurahan Lambanapu. Website ini dibuat untuk membantu pemasaran produk padi, ikan air tawar, hortikultura, dan kain tenun."

Penjelasan fitur:

"Di halaman utama terdapat hero section, kategori produk, katalog, fitur peta komoditas, traceability, pre-order panen, profil penjual, statistik, artikel, testimoni, dan kontak. Pengguna bisa mencari produk, memfilter produk, melihat detail produk, menambah produk ke keranjang, dan melakukan simulasi checkout."

Penjelasan teknis:

"Secara teknis, struktur halaman dibuat dengan HTML, tampilan diatur dengan CSS dan Bootstrap, lalu interaksi seperti filter, keranjang, modal detail, grafik, dan tema gelap dibuat dengan JavaScript."

Penutup:

"Website ini masih berbentuk frontend statis, tetapi sudah disiapkan agar bisa dikembangkan menjadi sistem penuh dengan Laravel dan MySQL. Dengan begitu, data produk dan transaksi bisa tersimpan secara permanen."

## 11. Bagian Kode yang Harus Diingat

Paling penting untuk diingat:

- `index.html`: struktur halaman utama.
- `css/styles.css`: tampilan dan responsif.
- `js/app.js`: interaksi website.
- `products`: data produk.
- `renderProducts()`: menampilkan katalog.
- `renderProductDetail()`: menampilkan detail produk.
- `addToCart()`: menambah produk ke keranjang.
- `renderCart()`: menghitung dan menampilkan isi keranjang.
- `initThemeToggle()`: tema terang/gelap.
- `initChart()`: grafik statistik.

## 12. Cara Menjalankan Saat Presentasi

1. Buka folder proyek.
2. Klik dua kali `index.html`.
3. Tunjukkan halaman utama.
4. Scroll ke katalog.
5. Coba filter kategori.
6. Klik tombol Detail.
7. Klik Tambah.
8. Buka Keranjang.
9. Klik Checkout.
10. Tunjukkan `admin.html`, `user-dashboard.html`, dan `docs.html` jika diminta.

## 13. Jawaban Jika Kode Error Saat Ditanya

Kalimat yang bisa dipakai:

"Karena ini frontend statis, beberapa fitur seperti checkout dan login masih simulasi. Namun alur, tampilan, dan struktur datanya sudah dibuat agar bisa dikembangkan ke backend."

## 14. Pengembangan Berikutnya

Rencana pengembangan:

- Mengubah HTML menjadi Blade Laravel.
- Membuat database MySQL untuk produk, user, pesanan, kategori, dan ulasan.
- Membuat login multi role untuk admin, penjual, dan pembeli.
- Menyimpan pesanan checkout ke database.
- Menghubungkan WhatsApp API.
- Menggunakan Google Maps API untuk peta lokasi produk.
- Membuat upload foto produk untuk admin.

## 15. Ringkasan Super Singkat

Jika hanya diberi waktu 1 menit:

"Lambanapu Mart adalah prototype marketplace lokal untuk produk Lambanapu. HTML digunakan untuk struktur, CSS dan Bootstrap untuk tampilan, JavaScript untuk interaksi seperti katalog, filter, detail produk, keranjang, checkout, tema gelap, dan grafik. Data produk masih statis di array JavaScript, tetapi sudah disiapkan agar nanti bisa dihubungkan ke Laravel dan MySQL."
