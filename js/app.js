// Data produk contoh. Pada Laravel, data ini diganti dengan respons API dari database MySQL.
const products = [
  {
    id: "padi",
    name: "Beras Padi Premium",
    category: "Tanaman Pangan",
    price: 650000,
    stock: "1.200 kg",
    location: "Kelompok Padi Praikundu",
    seller: "Bapak Lukas Dundu Daua",
    rating: 4.9,
    tag: "Rp650.000 / 50kg",
    featured: true,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "jagung",
    name: "Jagung Manis",
    category: "Tanaman Pangan",
    price: 10000,
    stock: "2.500 kg",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.8,
    tag: "Promo",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "ikan-nila",
    name: "Ikan Nila",
    category: "Perikanan Air Tawar",
    price: 50000,
    stock: "180 kg",
    location: "Kelompok Perikanan Air Tawar Lambanapu",
    seller: "Bapak Duluwahid",
    rating: 4.7,
    tag: "Rp50.000 / kg",
    image: "nila.jpg"
  },
  {
    id: "ikan-nila-merah",
    name: "Ikan Nila Merah",
    category: "Perikanan Air Tawar",
    price: 50000,
    stock: "160 kg",
    location: "Kelompok Perikanan Air Tawar Lambanapu",
    seller: "Bapak Duluwahid",
    rating: 4.8,
    tag: "Rp50.000 / kg",
    image: "nila mera.jfif"
  },
  {
    id: "ikan-mas",
    name: "Ikan Mas",
    category: "Perikanan Air Tawar",
    price: 50000,
    stock: "150 kg",
    location: "Kelompok Perikanan Air Tawar Lambanapu",
    seller: "Bapak Duluwahid",
    rating: 4.8,
    tag: "Rp50.000 / kg",
    image: "ikan mas yang asli.jpg"
  },
  {
    id: "ikan-lele",
    name: "Ikan Lele",
    category: "Perikanan Air Tawar",
    price: 50000,
    stock: "220 kg",
    location: "Kelompok Perikanan Air Tawar Lambanapu",
    seller: "Bapak Duluwahid",
    rating: 4.9,
    tag: "Rp50.000 / kg",
    featured: true,
    image: "https://akcdn.detik.net.id/visual/2024/06/15/ilustrasi-ikan-lelefoto-pinterestcomasia-farming.jpeg?q=90&w=800"
  },
  {
    id: "kain-kawuru",
    name: "Kain Kawuru",
    category: "Tenun",
    price: 1000000,
    stock: "24 lembar",
    location: "Kelompok Tenun Palu Marung",
    seller: "Ednan Pulungtana",
    rating: 4.8,
    tag: "Motif Andung, Manu, Kuda",
    featured: true,
    image: "kain tenun kauru.jpeg",
    philosophy: "Motif Andung melambangkan kehidupan dan kehormatan; Manu melambangkan kesatuan keluarga; Kuda melambangkan keberanian, kekuatan, dan penghormatan kepada leluhur."
  },
  {
    id: "kain-kombu",
    name: "Kain Kombu",
    category: "Tenun",
    price: 2500000,
    stock: "18 lembar",
    location: "Kelompok Tenun Palu Marung",
    seller: "Ednan Pulungtana",
    rating: 4.9,
    tag: "Motif Gajah, Kakatua, Mahang",
    featured: true,
    image: "kain tenun kombu.JPG",
    philosophy: "Motif Gajah melambangkan kebijaksanaan dan kewibawaan; Kakatua melambangkan kebebasan, keindahan, dan hubungan harmonis dengan alam; Mahang melambangkan perlindungan, keseimbangan hidup, dan penghormatan kepada leluhur."
  },
  {
    id: "terong",
    name: "Terong Ungu",
    category: "Hortikultura",
    price: 5000,
    stock: "180 kg",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.9,
    tag: "Rp5.000 / 3 buah",
    image: "terong.jfif"
  },
  {
    id: "bawang",
    name: "Bawang",
    category: "Hortikultura",
    price: 80000,
    stock: "100 kg",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.9,
    tag: "Rp80.000 / kg",
    featured: true,
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "kacang-panjang",
    name: "Kacang Panjang",
    category: "Hortikultura",
    price: 10000,
    stock: "140 ikat",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.7,
    tag: "Rp10.000 / 4 ikat ",
    image: "gambar-tanaman-kacang-panjang-1.jpg"
  },
  {
    id: "sawi",
    name: "Sawi Hijau",
    category: "Hortikultura",
    price: 10000,
    stock: "110 ikat",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.7,
    tag: "Rp10.000 / 6 ikat",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "tomat",
    name: "Tomat Merah",
    category: "Hortikultura",
    price: 20000,
    stock: "160 kg",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.7,
    unit: "kg",
    tag: "Rp20.000 / kg",
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cabai",
    name: "Cabai Rawit Segar",
    category: "Hortikultura",
    price: 35000,
    stock: "80 kg",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.9,
    unit: "kg",
    tag: "Rp35.000 / kg",
    image: "cabai.jpg"
  },
  {
    id: "kedelai",
    name: "Kedelai Edamame",
    category: "Hortikultura",
    price: 15000,
    stock: "95 kg",
    location: "Kelompok Marangga Hamu",
    seller: "Bapak Hans Tanga Radda Andung",
    rating: 4.8,
    tag: "Rp15.000 / kg",
    image: "tanaman-kacang-kedelai-edamame.jpg"
  }
];

const state = {
  // Menyimpan produk yang sudah dimasukkan ke keranjang.
  cart: [],

  // Menyimpan kategori yang sedang aktif pada tombol kategori cepat.
  activeCategory: "all"
};

// Fungsi untuk mengubah angka harga menjadi format Rupiah Indonesia.
const rupiah = value => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
}).format(value);

// Mengambil elemen-elemen utama dari HTML yang akan diubah oleh JavaScript.
const productGrid = document.querySelector("#productGrid");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const checkoutSummary = document.querySelector("#checkoutSummary");

// Fungsi untuk menampilkan notifikasi singkat kepada pengguna.
function showToast(message) {
  // Menghapus toast sebelumnya supaya notifikasi tidak menumpuk.
  document.querySelector(".app-toast")?.remove();

  // Membuat elemen toast baru.
  const toast = document.createElement("div");
  toast.className = "app-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  // Menghilangkan toast otomatis setelah 2,6 detik.
  window.setTimeout(() => toast.remove(), 2600);
}

// Fungsi untuk menutup modal Bootstrap berdasarkan selector.
function closeModal(selector) {
  const modal = document.querySelector(selector);
  if (modal && window.bootstrap) {
    window.bootstrap.Modal.getOrCreateInstance(modal).hide();
  }
}

// Fungsi untuk membuka modal Bootstrap berdasarkan selector.
function openModal(selector) {
  const modal = document.querySelector(selector);
  if (modal && window.bootstrap) {
    window.bootstrap.Modal.getOrCreateInstance(modal).show();
  }
}

// Membuat deskripsi detail sesuai karakter tiap kategori produk.
function getProductDescription(product) {
  if (product.philosophy) return product.philosophy;

  const descriptions = {
    "Tanaman Pangan": `${product.name} dipasok dari kelompok pangan lokal dengan stok yang disiapkan untuk kebutuhan rumah tangga, warung, dan pembelian rutin.`,
    "Perikanan Air Tawar": `${product.name} berasal dari pembudidaya air tawar Lambanapu. Produk cocok untuk pesanan harian, acara keluarga, dan kebutuhan usaha kuliner.`,
    "Hortikultura": `${product.name} dipanen dari kebun lokal dan dipilih agar pembeli mendapat produk segar dengan informasi asal yang jelas.`
  };

  return descriptions[product.category] || `${product.name} adalah produk lokal Lambanapu yang siap dipesan melalui katalog digital.`;
}

// Membuat catatan unik pada modal detail supaya setiap kategori terasa berbeda.
function getProductNote(product) {
  if (product.category === "Tenun") {
    return "Motif, makna, penjual, dan lokasi produksi ditampilkan agar pembeli memahami nilai budaya kain sebelum membeli.";
  }

  if (product.category === "Perikanan Air Tawar") {
    return "Harga ditampilkan per kg dan stok mengikuti hasil budidaya kelompok perikanan air tawar.";
  }

  if (product.category === "Hortikultura") {
    return "Stok sayur mengikuti musim panen kebun, jadi pembeli bisa memakai fitur pre-order saat stok berubah.";
  }

  return "Produk pangan ditampilkan dengan asal kelompok dan stok supaya pembeli lebih mudah memperkirakan kebutuhan.";
}

// Menampilkan detail produk yang dipilih pada modal.
function renderProductDetail(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  const detailImage = document.querySelector("#detailImage");
  const detailBadge = document.querySelector("#detailBadge");
  const detailName = document.querySelector("#detailName");
  const detailPrice = document.querySelector("#detailPrice");
  const detailMeta = document.querySelector("#detailMeta");
  const detailDescription = document.querySelector("#detailDescription");
  const detailTrace = document.querySelector("#detailTrace");
  const detailNote = document.querySelector("#detailNote");
  const detailAddButton = document.querySelector("#detailAddButton");
  const detailWhatsapp = document.querySelector("#detailWhatsapp");

  if (!detailImage || !detailBadge || !detailName || !detailPrice || !detailMeta || !detailDescription || !detailTrace || !detailNote || !detailAddButton || !detailWhatsapp) {
    return;
  }

  detailImage.src = product.image;
  detailImage.alt = `Foto ${product.name}`;
  detailBadge.textContent = product.featured ? `${product.category} Unggulan` : product.category;
  detailName.textContent = product.name;
  detailPrice.textContent = `${rupiah(product.price)}${product.unit ? ` / ${product.unit}` : ""}`;
  detailMeta.innerHTML = `Stok: ${product.stock} | Rating: <i class="bi bi-star-fill text-warning"></i> ${product.rating}`;
  detailDescription.textContent = getProductDescription(product);
  detailTrace.innerHTML = `
    <div><b>Penjual</b><span>${product.seller}</span></div>
    <div><b>Kelompok/Lokasi</b><span>${product.location}</span></div>
    <div><b>Kategori</b><span>${product.category}</span></div>
    <div><b>Label</b><span>${product.tag}</span></div>
  `;
  detailNote.innerHTML = `<i class="bi bi-star-fill text-warning"></i> ${getProductNote(product)}`;
  detailAddButton.dataset.addDetail = product.id;
  detailWhatsapp.href = `https://wa.me/6281234567890?text=Halo%20saya%20ingin%20membeli%20${encodeURIComponent(product.name)}%20Lambanapu`;
}

// Render kartu produk berdasarkan filter aktif.
function renderProducts() {
  // Jika area produk tidak ada di halaman, proses render dihentikan.
  if (!productGrid) return;

  // Mengambil nilai pencarian dan filter dari input/select di halaman.
  const query = document.querySelector("#searchInput")?.value.toLowerCase() || "";
  const category = document.querySelector("#categoryFilter")?.value || "all";
  const price = document.querySelector("#priceFilter")?.value || "all";
  const location = document.querySelector("#locationFilter")?.value || "all";

  // Menyaring produk berdasarkan pencarian, kategori, lokasi, dan harga.
  const filtered = products.filter(product => {
    const searchableText = [
      product.name,
      product.category,
      product.location,
      product.seller,
      product.tag,
      product.philosophy || ""
    ].join(" ").toLowerCase();
    const matchQuery = searchableText.includes(query);
    const matchCategory = category === "all" || product.category === category;
    const matchQuickCategory = state.activeCategory === "all" || product.category === state.activeCategory;
    const matchLocation = location === "all" || product.location === location;
    const matchPrice =
      price === "all" ||
      (price === "low" && product.price < 25000) ||
      (price === "mid" && product.price >= 25000 && product.price <= 100000) ||
      (price === "high" && product.price > 100000);

    return matchQuery && matchCategory && matchQuickCategory && matchLocation && matchPrice;
  });

  // Produk tenun yang punya filosofi ditampilkan paling atas, lalu komoditas unggulan lain.
  const sortedProducts = [...filtered].sort((a, b) => {
    const rank = product => (product.philosophy ? 2 : 0) + (product.featured ? 1 : 0);
    return rank(b) - rank(a);
  });

  // Jika hasil filter kosong, tampilkan pesan produk tidak ditemukan.
  if (!sortedProducts.length) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-search"></i>
        <b>Produk tidak ditemukan</b>
        <span>Coba ubah kata kunci, kategori, harga, atau lokasi.</span>
      </div>
    `;
    return;
  }

  // Menampilkan semua produk hasil filter dalam bentuk kartu produk.
  productGrid.innerHTML = sortedProducts.map(product => `
    <article class="product-card ${product.featured ? "featured-product" : ""} ${product.philosophy ? "has-philosophy" : ""}" data-aos="fade-up">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-card-body">
        <div class="product-meta"><span>${product.category}</span><span><i class="bi bi-star-fill text-warning"></i> ${product.rating}</span></div>
        ${product.featured ? '<span class="featured-badge"><i class="bi bi-lightning-charge-fill"></i> Komoditas unggulan hasil wawancara</span>' : ""}
        <h3 class="product-title">${product.name}</h3>
        <div class="price">${rupiah(product.price)}${product.unit ? ` / ${product.unit}` : ""}</div>
        <div class="product-meta"><span>Stok ${product.stock}</span><span>${product.location}</span></div>
        <div class="product-meta"><span>${product.seller}</span><span>${product.tag}</span></div>
        ${product.philosophy ? `<p class="product-philosophy">${product.philosophy}</p>` : ""}
        <div class="product-actions">
          <button class="btn btn-outline-success" data-detail="${product.id}"><i class="bi bi-eye"></i> Detail</button>
          <button class="btn btn-success" data-add="${product.id}"><i class="bi bi-cart-plus"></i> Tambah</button>
          <a class="btn btn-outline-success" target="_blank" href="https://wa.me/6281234567890?text=Halo%20saya%20ingin%20membeli%20${encodeURIComponent(product.name)}" aria-label="Chat penjual ${product.name}">
            <i class="bi bi-whatsapp"></i>
          </a>
        </div>
      </div>
    </article>
  `).join("");
}

// Fungsi untuk menambahkan produk ke keranjang.
function addToCart(productId) {
  // Mencari data produk berdasarkan id.
  const product = products.find(item => item.id === productId);

  // Mengecek apakah produk sudah ada di keranjang.
  const existing = state.cart.find(item => item.id === productId);

  // Jika sudah ada, jumlahnya ditambah. Jika belum, produk baru dimasukkan ke keranjang.
  if (existing) {
    existing.qty += 1;
  } else if (product) {
    state.cart.push({ ...product, qty: 1 });
  }

  renderCart();
  if (product) showToast(`${product.name} ditambahkan ke keranjang.`);
}

// Fungsi untuk menambah atau mengurangi jumlah produk di keranjang.
function updateQty(productId, delta) {
  const item = state.cart.find(product => product.id === productId);
  if (!item) return;

  // Delta bernilai 1 untuk tambah dan -1 untuk kurang.
  item.qty += delta;

  // Jika jumlah menjadi 0 atau kurang, produk dihapus dari keranjang.
  if (item.qty <= 0) {
    state.cart = state.cart.filter(product => product.id !== productId);
  }
  renderCart();
}

// Fungsi untuk menghapus satu produk dari keranjang.
function removeFromCart(productId) {
  const removed = state.cart.find(product => product.id === productId);
  state.cart = state.cart.filter(product => product.id !== productId);
  renderCart();
  if (removed) showToast(`${removed.name} dihapus dari keranjang.`);
}

// Keranjang dihitung ulang setiap ada perubahan jumlah, hapus, atau tambah produk.
function renderCart() {
  // Jika elemen keranjang tidak ada, fungsi dihentikan.
  if (!cartItems || !cartCount || !cartTotal || !checkoutSummary) return;

  // Menghitung total jumlah barang dan total harga semua produk di keranjang.
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Menampilkan total jumlah dan harga ke halaman.
  cartCount.textContent = totalQty;
  cartTotal.textContent = rupiah(totalPrice);

  // Menampilkan ringkasan pesanan pada modal checkout.
  checkoutSummary.textContent = state.cart.length
    ? `${totalQty} item dengan total ${rupiah(totalPrice)}`
    : "Ringkasan pesanan akan tampil setelah produk dipilih.";

  // Menampilkan daftar produk di keranjang, atau pesan kosong jika belum ada produk.
  cartItems.innerHTML = state.cart.length ? state.cart.map(item => `
    <div class="cart-row">
      <div>
        <b>${item.name}</b>
        <small class="d-block text-muted">${rupiah(item.price)} x ${item.qty}</small>
        <button class="btn btn-link p-0 text-danger" data-remove="${item.id}">Hapus</button>
      </div>
      <div class="qty-control">
        <button data-qty="${item.id}" data-delta="-1">-</button>
        <span>${item.qty}</span>
        <button data-qty="${item.id}" data-delta="1">+</button>
      </div>
    </div>
  `).join("") : "<p class='text-muted'>Keranjang masih kosong.</p>";
}

// Fungsi untuk mengaktifkan pilihan tema terang/gelap.
function initThemeToggle() {
  const toggle = document.querySelector("#themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("lambanapu-theme");

  if (savedTheme) {
    root.dataset.theme = savedTheme;
    if (toggle) {
      toggle.innerHTML = savedTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
    }
  }

  toggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem("lambanapu-theme", nextTheme);
    toggle.innerHTML = nextTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
  });
}

// Fungsi untuk mengubah kategori aktif pada tombol kategori.
function setActiveCategory(category) {
  state.activeCategory = category;

  // Memberi class active hanya pada kategori yang sedang dipilih.
  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle("active", card.dataset.filterCategory === category);
  });
}

// Fungsi untuk membuat grafik penjualan pada halaman utama.
function initChart() {
  const canvas = document.querySelector("#salesChart");
  if (!canvas || !window.Chart) return;

  // Chart.js digunakan untuk menampilkan tren penjualan bulanan.
  new Chart(canvas, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
      datasets: [{
        label: "Penjualan",
        data: [18, 25, 31, 44, 52, 67],
        borderColor: "#198754",
        backgroundColor: "rgba(25, 135, 84, .14)",
        fill: true,
        tension: .38
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

// Event klik utama untuk menangani tombol tambah produk, kategori, keranjang, dan peta.
document.addEventListener("click", event => {
  // Mengambil elemen yang diklik berdasarkan atribut atau class tertentu.
  const addButton = event.target.closest("[data-add]");
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  const quickCategory = event.target.closest("[data-filter-category]");
  const mapPin = event.target.closest(".map-pin");
  const detailButton = event.target.closest("[data-add-detail]");
  const productDetailButton = event.target.closest("[data-detail]");

  // Aksi tombol produk dan keranjang.
  if (addButton) addToCart(addButton.dataset.add);
  if (detailButton) addToCart(detailButton.dataset.addDetail);
  if (productDetailButton) {
    renderProductDetail(productDetailButton.dataset.detail);
    openModal("#productDetailModal");
  }
  if (qtyButton) updateQty(qtyButton.dataset.qty, Number(qtyButton.dataset.delta));
  if (removeButton) removeFromCart(removeButton.dataset.remove);

  // Aksi tombol kategori cepat untuk memfilter produk.
  if (quickCategory) {
    const category = quickCategory.dataset.filterCategory;
    setActiveCategory(category);
    const categoryFilter = document.querySelector("#categoryFilter");
    if (categoryFilter) categoryFilter.value = category;
    renderProducts();
    if (!quickCategory.classList.contains("category-card")) {
      document.querySelector("#katalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`Menampilkan produk kategori ${category}.`);
    }
  }

  // Aksi titik peta komoditas untuk menampilkan informasi lokasi.
  if (mapPin) {
    const info = document.querySelector("#mapInfo");
    if (info) {
      const coordinates = mapPin.dataset.lat && mapPin.dataset.lng
        ? ` | Koordinat: ${mapPin.dataset.lat}, ${mapPin.dataset.lng}`
        : "";
      info.textContent = `${mapPin.dataset.location}${coordinates}`;
    }
  }
});

// Event submit untuk form pre-order panen.
document.querySelector("#preorderForm")?.addEventListener("submit", event => {
  // Mencegah halaman refresh saat form dikirim.
  event.preventDefault();

  // Mengambil nilai nama produk dan jumlah pre-order.
  const productInput = document.querySelector("#preorderProduct");
  const qtyInput = document.querySelector("#preorderQty");
  const productName = productInput.value.trim();
  const qty = qtyInput.value.trim();

  // Validasi sederhana agar input tidak kosong.
  if (!productName || !qty) {
    showToast("Isi nama produk dan jumlah pre-order dulu.");
    return;
  }

  // Menampilkan notifikasi sukses dan mengosongkan form.
  showToast(`Pre-order ${productName} sebanyak ${qty} berhasil dicatat.`);
  event.currentTarget.reset();
});

// Event tombol kirim pesan pada form kontak.
document.querySelector("#contactSubmit")?.addEventListener("click", () => {
  showToast("Pesan berhasil disiapkan. Tim Lambanapu Mart akan menghubungi kembali.");
});

// Event tombol konfirmasi pesanan pada modal checkout.
document.querySelector("#confirmOrder")?.addEventListener("click", () => {
  // Pesanan tidak bisa dikonfirmasi jika keranjang masih kosong.
  if (!state.cart.length) {
    showToast("Keranjang masih kosong. Pilih produk dulu sebelum konfirmasi.");
    return;
  }

  // Setelah pesanan dikonfirmasi, keranjang dikosongkan.
  state.cart = [];
  renderCart();
  closeModal("#checkoutModal");
  showToast("Pesanan berhasil dikonfirmasi.");
});

// Event filter kategori dari dropdown katalog.
document.querySelector("#categoryFilter")?.addEventListener("change", event => {
  setActiveCategory(event.target.value);
  renderProducts();
});

// Event filter pencarian, harga, dan lokasi agar katalog berubah otomatis.
["searchInput", "priceFilter", "locationFilter"].forEach(id => {
  document.querySelector(`#${id}`)?.addEventListener("input", renderProducts);
  document.querySelector(`#${id}`)?.addEventListener("change", renderProducts);
});

// Menutup menu mobile setelah salah satu link navigasi dipilih.
document.querySelectorAll("#mainNav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.querySelector("#mainNav");
    if (menu?.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Menjalankan semua fungsi awal setelah HTML selesai dimuat.
document.addEventListener("DOMContentLoaded", () => {
  // AOS dipanggil hanya jika library CDN berhasil dimuat.
  if (window.AOS) {
    window.AOS.init({ duration: 700, once: true, offset: 80 });
  }
  initThemeToggle();
  initChart();
  renderProductDetail("kain-kawuru");
  renderProducts();
  renderCart();
});
