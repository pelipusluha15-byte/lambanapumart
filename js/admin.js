// Array data produk untuk tabel dashboard admin.
// Setiap data disimpan berurutan: nama produk, kategori, harga, stok, dan status.
// Jika nanti memakai backend Laravel, data ini bisa diganti dengan respons API JSON dari database.
const adminProducts = [
  ["Beras Padi Premium", "Tanaman Pangan", "Rp13.500", "1.200 kg", "Unggulan"],
  ["Jagung Manis", "Tanaman Pangan", "Rp10.000", "2.500 kg", "Promo"],
  ["Ikan Nila", "Perikanan Air Tawar", "Rp50.000", "180 kg", "Aktif"],
  ["Ikan Nila Merah", "Perikanan Air Tawar", "Rp50.000", "160 kg", "Aktif"],
  ["Ikan Mas", "Perikanan Air Tawar", "Rp50.000", "150 kg", "Aktif"],
  ["Ikan Lele", "Perikanan Air Tawar", "Rp50.000", "220 kg", "Unggulan"],
  ["Kain Kawuru", "Tenun", "Rp1.000.000", "24 lembar", "Unggulan"],
  ["Kain Kombu", "Tenun", "Rp2.500.000", "18 lembar", "Unggulan"],
  ["Terong Ungu", "Hortikultura", "Rp15.000", "180 kg", "Baru"],
  ["Bawang", "Hortikultura", "Rp25.000", "100 kg", "Unggulan"],
  ["Kacang Panjang", "Hortikultura", "Rp12.000", "140 ikat", "Baru"],
  ["Sawi Hijau", "Hortikultura", "Rp10.000", "110 ikat", "Baru"],
  ["Tomat Merah", "Hortikultura", "Rp18.000", "160 kg", "Aktif"],
  ["Cabai Rawit Segar", "Hortikultura", "Rp45.000", "80 kg", "Baru"],
  ["Kedelai Edamame", "Hortikultura", "Rp25.000", "95 kg", "Baru"]
];

// Fungsi untuk menampilkan data produk ke dalam tabel admin.
function renderAdminRows() {
  // Mengambil elemen tbody sebagai tempat baris produk ditampilkan.
  const tbody = document.querySelector("#adminProductRows");

  // Jika elemen tabel tidak ditemukan, fungsi dihentikan agar tidak terjadi error.
  if (!tbody) return;

  // Mengubah setiap data produk di array menjadi baris HTML tabel.
  tbody.innerHTML = adminProducts.map(product => `
    <tr>
      <td><b>${product[0]}</b></td>
      <td>${product[1]}</td>
      <td>${product[2]}</td>
      <td>${product[3]}</td>
      <td><span class="badge text-bg-success">${product[4]}</span></td>
      <td>
        <button class="btn btn-sm btn-outline-primary" data-admin-action="Edit ${product[0]}" aria-label="Edit ${product[0]}"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-outline-danger" data-admin-action="Hapus ${product[0]}" aria-label="Hapus ${product[0]}"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

// Fungsi untuk membuat grafik penjualan pada halaman admin.
function initAdminChart() {
  // Mengambil elemen canvas yang akan digunakan oleh Chart.js.
  const canvas = document.querySelector("#adminChart");

  // Jika canvas atau library Chart.js belum tersedia, grafik tidak dijalankan.
  if (!canvas || !window.Chart) return;

  // Membuat grafik batang untuk menampilkan penjualan per kategori komoditas.
  new Chart(canvas, {
    type: "bar",
    data: {
      labels: ["Padi", "Ikan", "Hortikultura", "Tenun", "Lainnya"],
      datasets: [{
        label: "Penjualan",
        data: [88, 76, 69, 42, 38],
        backgroundColor: ["#198754", "#1976d2", "#f47b20", "#8b5e34", "#48a868"],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

// Fungsi untuk mengaktifkan tombol ganti tema terang/gelap.
function initThemeToggle() {
  // Mengambil tombol tema dan elemen root HTML.
  const toggle = document.querySelector("#themeToggle");
  const root = document.documentElement;

  // Mengambil tema yang pernah disimpan di localStorage browser.
  const savedTheme = localStorage.getItem("lambanapu-theme");

  // Jika ada tema tersimpan, gunakan tema tersebut saat halaman dibuka.
  if (savedTheme) {
    root.dataset.theme = savedTheme;
    if (toggle) {
      toggle.innerHTML = savedTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
    }
  }

  // Saat tombol tema diklik, ubah light menjadi dark atau dark menjadi light.
  toggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;

    // Simpan pilihan tema agar tetap digunakan saat halaman dibuka kembali.
    localStorage.setItem("lambanapu-theme", nextTheme);
    toggle.innerHTML = nextTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
  });
}

// Fungsi untuk menampilkan pesan kecil/notifikasi pada halaman admin.
function showAdminToast(message) {
  // Menghapus toast lama agar tidak menumpuk.
  document.querySelector(".app-toast")?.remove();

  // Membuat elemen toast baru secara dinamis.
  const toast = document.createElement("div");
  toast.className = "app-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  // Toast otomatis hilang setelah 2,6 detik.
  window.setTimeout(() => toast.remove(), 2600);
}

// Event utama untuk menangani klik tombol aksi admin.
document.addEventListener("click", event => {
  // Mencari tombol yang memiliki atribut data-admin-action.
  const actionButton = event.target.closest("[data-admin-action]");

  // Jika tombol aksi diklik, tampilkan pesan bahwa fitur siap dihubungkan ke backend.
  if (actionButton) {
    showAdminToast(`${actionButton.dataset.adminAction} siap digunakan pada versi backend.`);
  }

  const navLink = event.target.closest(".dashboard-sidebar nav a");
  if (navLink && navLink.getAttribute("href")?.startsWith("#")) {
    document.querySelectorAll(".dashboard-sidebar nav a").forEach(link => link.classList.remove("active"));
    navLink.classList.add("active");
  }
});

// Menjalankan fungsi awal setelah seluruh struktur HTML selesai dimuat.
document.addEventListener("DOMContentLoaded", () => {
  renderAdminRows();
  initAdminChart();
  initThemeToggle();
});
