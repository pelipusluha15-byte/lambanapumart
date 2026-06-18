// Fungsi untuk mengaktifkan tombol ganti tema terang/gelap pada dashboard pengguna.
function initThemeToggle() {
  // Mengambil tombol tema dan elemen root HTML.
  const toggle = document.querySelector("#themeToggle");
  const root = document.documentElement;

  // Mengambil tema yang sebelumnya disimpan di browser.
  const savedTheme = localStorage.getItem("lambanapu-theme");

  // Jika tema tersimpan ada, langsung gunakan saat halaman dibuka.
  if (savedTheme) {
    root.dataset.theme = savedTheme;
    if (toggle) {
      toggle.innerHTML = savedTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
    }
  }

  // Saat tombol tema diklik, sistem mengganti tema dan menyimpannya.
  toggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem("lambanapu-theme", nextTheme);
    toggle.innerHTML = nextTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
  });
}

// Fungsi untuk menampilkan notifikasi singkat pada dashboard pengguna.
function showUserToast(message) {
  // Menghapus toast lama supaya hanya ada satu notifikasi yang tampil.
  document.querySelector(".app-toast")?.remove();

  // Membuat elemen toast baru.
  const toast = document.createElement("div");
  toast.className = "app-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  // Menghapus toast otomatis setelah 2,6 detik.
  window.setTimeout(() => toast.remove(), 2600);
}

// Event klik untuk semua tombol aksi pengguna.
document.addEventListener("click", event => {
  // Mencari elemen yang punya atribut data-user-action.
  const actionButton = event.target.closest("[data-user-action]");

  // Jika ditemukan, tampilkan isi data-user-action sebagai notifikasi.
  if (actionButton) {
    showUserToast(actionButton.dataset.userAction);
  }

  const navLink = event.target.closest(".dashboard-sidebar nav a");
  if (navLink && navLink.getAttribute("href")?.startsWith("#")) {
    document.querySelectorAll(".dashboard-sidebar nav a").forEach(link => link.classList.remove("active"));
    navLink.classList.add("active");
  }
});

// Menjalankan pengaturan tema setelah HTML selesai dimuat.
document.addEventListener("DOMContentLoaded", initThemeToggle);
