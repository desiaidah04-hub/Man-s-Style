// =======================================================
// MEN'S STYLE STORE
// produk.js
// Bagian 1 : Load JSON + Render Produk
// =======================================================

// ================================
// ELEMENT HTML
// ================================

const varianModal = document.getElementById("varianModal");

const varianGambar = document.getElementById("varianGambar");

const varianNama = document.getElementById("varianNama");

const varianHarga = document.getElementById("varianHarga");

const pilihanUkuran = document.getElementById("pilihanUkuran");

const pilihanWarna = document.getElementById("pilihanWarna");

const btnTambahVarian = document.getElementById("btnTambahVarian");

const backTop = document.getElementById("backToTop");

let produkDipilih = null;

let ukuranDipilih = "";

let warnaDipilih = "";
const produkContainer = document.getElementById("produkContainer");
const cartCount = document.getElementById("cartCount");
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const filterButtons = document.querySelectorAll(".filter-btn");

// ================================
// DATA
// ================================

const products = [
  {
    id: 1,
    nama: "Kaos Basic Putih",
    kategori: "Kaos",
    harga: 120000,
    hargaPromo: 199000,
    diskon: 25,
    promo: true,
    warna: ["Putih"],
    ukuran: ["S", "M", "L", "XL"],
    gambar: "images/kaos-basic-putih.jpg",
    deskripsi:
      "Kaos Basic Putih berbahan Cotton Combed 30s premium yang lembut, adem, dan nyaman digunakan sepanjang hari. Cocok dipadukan dengan jeans maupun celana chino untuk tampilan kasual modern.",
  },

  {
    id: 2,
    nama: "Kemeja Oxford",
    kategori: "Kemeja",
    harga: 210000,
    hargaPromo: 10000,
    diskon: 25,
    promo: true,
    warna: ["Biru", "Putih"],
    ukuran: ["M", "L", "XL"],
    gambar: "images/kemeja-oxford.jpg",
    deskripsi:
      "Kemeja Oxford Premium dengan bahan katun berkualitas tinggi yang nyaman dipakai untuk kegiatan formal maupun santai. Memiliki desain slim fit yang membuat penampilan lebih elegan dan rapi.",
  },

  {
    id: 3,
    nama: "Hoodie Oversize",
    kategori: "Hoodie",
    harga: 285000,
    hargaPromo: 20000,
    diskon: 25,
    promo: true,
    warna: ["Hitam", "Abu-abu"],
    ukuran: ["M", "L", "XL", "XXL"],
    gambar: "images/hoodie-oversize.jpg",
    deskripsi:
      "Hoodie Oversize berbahan fleece premium yang tebal namun tetap nyaman. Desain kekinian dengan model oversized cocok untuk gaya streetwear dan aktivitas sehari-hari.",
  },

  {
    id: 4,
    nama: "Jaket Denim",
    kategori: "Jaket",
    harga: 350000,
    hargaPromo: 10000,
    diskon: 25,
    promo: true,
    warna: ["Biru"],
    ukuran: ["M", "L", "XL"],
    gambar: "images/jaket-denim.jpg",
    deskripsi:
      "Jaket Denim berbahan denim premium yang kuat dan tahan lama. Memiliki desain klasik dengan sentuhan modern sehingga cocok digunakan untuk berbagai kesempatan.",
  },

  {
    id: 5,
    nama: "Celana Chino",
    kategori: "Celana",
    harga: 230000,
    hargaPromo: 10000,
    diskon: 25,
    promo: true,
    warna: ["Coklat", "Hitam"],
    ukuran: ["S", "M", "L", "XL"],
    gambar: "images/celana-chino.jpg",
    deskripsi:
      "Celana Chino berbahan twill stretch yang nyaman dipakai sepanjang hari. Cocok dipadukan dengan kaos maupun kemeja untuk gaya kasual hingga semi formal.",
  },

  {
    id: 6,
    nama: "Sepatu Casual",
    kategori: "Sepatu",
    harga: 2135000,
    hargaPromo: 90000,
    diskon: 25,
    promo: true,
    warna: ["Hitam", "Coklat"],
    ukuran: ["39", "40", "41", "42", "43"],
    gambar: "images/sepatu-casual.jpg",
    deskripsi:
      "Bagian atas (upper) menggunakan bahan sintetis atau PVC, sedangkan sol luarnya terbuat dari PVC atau TPR yang tahan lama dan memberikan cengkeraman yang baik.",
  },

  {
    id: 7,
    nama: "Kaos Hitam Premium",
    kategori: "Kaos",
    harga: 135000,
    hargaPromo: 20000,
    diskon: 25,
    promo: true,
    warna: ["Hitam"],
    ukuran: ["S", "M", "L", "XL"],
    gambar: "images/kaos-hitam-premium.jpg",
    deskripsi:
      "Kaos Hitam Premium dengan bahan Cotton Combed berkualitas tinggi, nyaman, tidak mudah melar, dan cocok digunakan untuk aktivitas harian maupun outfit streetwear.",
  },

  {
    id: 8,
    nama: "SweatShort",
    kategori: "Celana",
    harga: 75000,
    hargaPromo: 5000,
    diskon: 25,
    promo: true,
    warna: ["Abu-abu", "Hitam"],
    ukuran: ["M", "L", "XL"],
    gambar: "images/sweatshort.jpg",
    deskripsi:
      "Bahan fleece atau katun sweat fabric yang lembut, elastis, dan menyerap keringat untuk kenyamanan maksimal sepanjang hari.",
  },

  {
    id: 9,
    nama: "Core Worker Jacket Black",
    kategori: "Jaket",
    harga: 599000,
    hargaPromo: 10000,
    diskon: 25,
    promo: true,
    warna: ["Hitam"],
    ukuran: ["M", "L", "XL"],
    gambar: "images/core-worker-jacket-black.jpg",
    deskripsi:
      "Bahan fleece atau katun sweat fabric yang lembut, elastis, dan menyerap keringat untuk kenyamanan maksimal sepanjang hari.",
  },

  {
    id: 10,
    nama: "Kaos Singlet",
    kategori: "Kaos",
    harga: 99000,
    hargaPromo: 10000,
    diskon: 25,
    promo: true,
    warna: ["Putih", "Hitam"],
    ukuran: ["S", "M", "L"],
    gambar: "images/kaos-singlet.jpg",
    deskripsi:
      "Umumnya menggunakan bahan katun atau PE yang adem, berkualitas baik, dan nyaman untuk penggunaan sehari-hari maupun olahraga seperti gym dan lari.",
  },
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
tampilProduk(products);

// ================================
// FILTER  + SEARCH + SORT
// ================================

let kategoriAktif = "Semua";

function terapkanFilter() {
  let hasil = [...products];

  // filter kategori
  if (kategoriAktif !== "Semua") {
    hasil = hasil.filter((item) => item.kategori === kategoriAktif);
  }

  // filter pencarian
  if (search && search.value.trim() !== "") {
    const kata = search.value.trim().toLowerCase();
    hasil = hasil.filter((item) => item.nama.toLowerCase().includes(kata));
  }

  // urutkan
  if (sort) {
    if (sort.value === "murah") {
      hasil.sort((a, b) => a.harga - b.harga);
    } else if (sort.value === "mahal") {
      hasil.sort((a, b) => b.harga - a.harga);
    } else if (sort.value === "nama") {
      hasil.sort((a, b) => a.nama.localeCompare(b.nama));
    }
  }

  tampilProduk(hasil);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    kategoriAktif = btn.dataset.category;
    terapkanFilter();
  });
});

if (search) {
  search.addEventListener("input", terapkanFilter);

  let searchDebounce;
  search.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      if (search.value.trim() && typeof trackSearch === "function") {
        trackSearch(search.value.trim());
      }
    }, 600);
  });
}

if (sort) {
  sort.addEventListener("change", terapkanFilter);
}

// ================================
// FORMAT RUPIAH
// ================================

function rupiah(angka) {
  return angka.toLocaleString("id-ID");
}

// ================================
// RENDER PRODUK
// ================================

function tampilProduk(data) {
  if (!produkContainer) return;

  produkContainer.innerHTML = "";

  if (data.length === 0) {
    produkContainer.innerHTML = "<h2>Produk tidak ditemukan</h2>";
    return;
  }

  data.forEach((item) => {
    produkContainer.innerHTML += `
        <div class="product-card" data-id="${item.id}">

            <button class="wishlist-btn" onclick="toggleWishlist(${item.id})" title="Tambah ke Wishlist">
                <i class="fa-regular fa-heart"></i>
            </button>

            <img src="${item.gambar}">

            <h3>${item.nama}</h3>

            <p class="price">
                Rp ${rupiah(item.harga)}
            </p>

            <div class="btn-group">

                <button class="btn-detail"
                    onclick="lihatDetail(${item.id})">
                    Detail
                </button>

                <button class="btn-cart"
                    onclick="tambahKeranjang(${item.id})">
                    <i class="fas fa-cart-plus"></i>
                </button>

                <button class="btn-buy"
                    onclick="beliSekarang(${item.id})">
                    <i class="fas fa-bag-shopping"></i>
                </button>

            </div>

        </div>
        `;
  });

  updateWishlistIcons();
}

// ===============================
// BUKA MODAL PILIH VARIAN (dipakai keranjang & beli sekarang)
// ===============================

let modeAksi = "keranjang"; // "keranjang" atau "beli"

function bukaVarian(id, mode) {
  produkDipilih = products.find((item) => item.id == id);

  if (!produkDipilih) return;

  modeAksi = mode;

  ukuranDipilih = "";
  warnaDipilih = "";

  varianGambar.src = produkDipilih.gambar;

  varianNama.innerHTML = produkDipilih.nama;

  varianHarga.innerHTML = "Rp " + produkDipilih.harga.toLocaleString("id-ID");

  pilihanUkuran.innerHTML = "";

  produkDipilih.ukuran.forEach((item) => {
    pilihanUkuran.innerHTML += `

        <button class="opsi"
        onclick="pilihUkuran('${item}',this)">
            ${item}
        </button>

        `;
  });

  pilihanWarna.innerHTML = "";

  produkDipilih.warna.forEach((item) => {
    pilihanWarna.innerHTML += `

        <button class="opsi"
        onclick="pilihWarna('${item}',this)">
            ${item}
        </button>

        `;
  });

  btnTambahVarian.textContent =
    mode === "beli" ? "Beli Sekarang" : "Tambah ke Keranjang";

  varianModal.style.display = "flex";
}

function tambahKeranjang(id) {
  bukaVarian(id, "keranjang");
}
function pilihUkuran(value, tombol) {
  ukuranDipilih = value;

  document
    .querySelectorAll("#pilihanUkuran .opsi")
    .forEach((btn) => btn.classList.remove("active"));

  tombol.classList.add("active");
}

function pilihWarna(value, tombol) {
  warnaDipilih = value;

  document
    .querySelectorAll("#pilihanWarna .opsi")
    .forEach((btn) => btn.classList.remove("active"));

  tombol.classList.add("active");
}
btnTambahVarian.onclick = function () {
  if (ukuranDipilih == "") {
    alert("Pilih ukuran terlebih dahulu");

    return;
  }

  if (warnaDipilih == "") {
    alert("Pilih warna terlebih dahulu");

    return;
  }

  if (modeAksi === "beli") {
    localStorage.setItem(
      "checkoutProduk",
      JSON.stringify({
        ...produkDipilih,
        ukuran: ukuranDipilih,
        warna: warnaDipilih,
        qty: 1,
      }),
    );

    tutupVarian();

    window.location.href = "checkout.html";

    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    id: produkDipilih.id,

    nama: produkDipilih.nama,

    harga: produkDipilih.harga,

    gambar: produkDipilih.gambar,

    ukuran: ukuranDipilih,

    warna: warnaDipilih,

    qty: 1,
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartBadge();

  // catat event GA4: add_to_cart
  if (typeof trackAddToCart === "function") {
    trackAddToCart(produkDipilih, 1);
  }

  alert("Produk masuk keranjang");

  tutupVarian();
};
function tutupVarian() {
  varianModal.style.display = "none";
}

function beliSekarang(id) {
  bukaVarian(id, "beli");
}

// ================================
// HITUNG TOTAL ITEM
// ================================

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  let total = 0;

  cart.forEach((item) => {
    total += item.qty;
  });

  if (cartCount) {
    cartCount.textContent = total;
  }
}

// ================================
// TOTAL HARGA
// ================================

function totalHargaKeranjang() {
  let total = 0;

  cart.forEach((item) => {
    total += item.harga * item.qty;
  });

  return total;
}

// ================================
// CEK KERANJANG
// ================================

console.log("Isi Keranjang :", cart);

// =======================================================
// BAGIAN 3
// Dark Mode + Wishlist + Back To Top + Toast Notification
// =======================================================

// ==========================================
// DARK MODE
// ==========================================

const darkBtn = document.getElementById("darkMode");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// ==========================================
// TOAST NOTIFICATION
// ==========================================

function showToast(text) {
  let toast = document.createElement("div");

  toast.className = "toast";

  toast.innerHTML = text;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}

// ==========================================
// BACK TO TOP
// ==========================================

if (backTop) {
  window.addEventListener("scroll", () => {
    backTop.style.display = window.scrollY > 300 ? "flex" : "none";
  });

  backTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  });
}

// ==========================================
// QUICK VIEW
// ==========================================

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("quick-view")) {
    e.preventDefault();

    const card = e.target.closest(".product-card");

    const nama = card.querySelector(".product-name").innerText;

    const harga = card.querySelector(".price").innerText;

    showToast(nama + " | " + harga);
  }
});

// ==========================================
// LOAD
// ==========================================

window.addEventListener("load", () => {
  console.log("MEN'S STYLE STORE READY");
});
updateCartBadge();
function lihatDetail(id) {
  const produk = products.find((item) => item.id == id);

  if (!produk) return;

  document.getElementById("detailGambar").src = produk.gambar;

  document.getElementById("detailNama").innerHTML = produk.nama;

  document.getElementById("detailHarga").innerHTML =
    "Rp " + produk.harga.toLocaleString("id-ID");

  document.getElementById("detailDeskripsi").innerHTML = produk.deskripsi;

  // simpan id produk untuk kebutuhan lain
  document.getElementById("detailModal").dataset.id = produk.id;

  // tampilkan modal detail
  document.getElementById("detailModal").style.display = "flex";

  // catat event GA4: view_item
  if (typeof trackViewItem === "function") trackViewItem(produk);
}

function tutupDetail() {
  document.getElementById("detailModal").style.display = "none";
}
const searchIcon = document.getElementById("searchIcon");
const searchInput = document.getElementById("searchInput");

if (searchIcon && searchInput) {
  searchIcon.addEventListener("click", function () {
    searchInput.focus();
  });
}

// ==========================================
// WISHLIST (ICON LOVE)
// ==========================================

function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function simpanWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function toggleWishlist(id) {
  const produk = products.find((item) => item.id == id);

  if (!produk) return;

  let wishlist = getWishlist();

  const index = wishlist.findIndex((item) => item.id == id);

  if (index === -1) {
    wishlist.push(produk);

    simpanWishlist(wishlist);

    showToast("💖 " + produk.nama + " ditambahkan ke wishlist");
  } else {
    wishlist.splice(index, 1);

    simpanWishlist(wishlist);

    showToast("💔 " + produk.nama + " dihapus dari wishlist");
  }

  updateWishlistIcons();
}

function updateWishlistIcons() {
  const wishlist = getWishlist();

  document.querySelectorAll(".product-card").forEach((card) => {
    const id = Number(card.dataset.id);

    const btn = card.querySelector(".wishlist-btn");

    if (!btn) return;

    const icon = btn.querySelector("i");

    const aktif = wishlist.some((item) => item.id == id);

    btn.classList.toggle("active", aktif);

    icon.className = aktif ? "fa-solid fa-heart" : "fa-regular fa-heart";
  });
}
