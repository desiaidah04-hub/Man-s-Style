// =======================================================
// MEN'S STYLE STORE
// promo.js
// =======================================================

const promoContainer = document.getElementById("promoContainer");
const cartCount = document.getElementById("cartCount");
const darkBtn = document.getElementById("darkMode");
const backTop = document.getElementById("backToTop");

// ================================
// DATA PRODUK PROMO
// (disamakan dengan produk.js, hanya yang promo: true)
// ================================

const products = [
  {
    id: 1,
    nama: "Kaos Basic Putih",
    kategori: "Kaos",
    harga: 120000,
    hargaPromo: 119900,
    diskon: 25,
    promo: true,
    gambar: "images/kaos-basic-putih.jpg",
  },
  {
    id: 2,
    nama: "Kemeja Oxford",
    kategori: "Kemeja",
    harga: 310000,
    hargaPromo: 289990,
    diskon: 25,
    promo: true,
    gambar: "images/kemeja-oxford.jpg",
  },
  {
    id: 3,
    nama: "Hoodie Oversize",
    kategori: "Hoodie",
    harga: 585000,
    hargaPromo: 579990,
    diskon: 25,
    promo: true,
    gambar: "images/hoodie-oversize.jpg",
  },
  {
    id: 4,
    nama: "Jaket Denim",
    kategori: "Jaket",
    harga: 479000,
    hargaPromo: 469900,
    diskon: 25,
    promo: true,
    gambar: "images/jaket-denim.jpg",
  },
  {
    id: 5,
    nama: "Celana Chino",
    kategori: "Celana",
    harga: 230000,
    hargaPromo: 219900,
    diskon: 25,
    promo: true,
    gambar: "images/celana-chino.jpg",
  },
  {
    id: 6,
    nama: "Sepatu Casual",
    kategori: "Sepatu",
    harga: 2135000,
    hargaPromo: 2093500,
    diskon: 25,
    promo: true,
    gambar: "images/sepatu-casual.jpg",
  },
  {
    id: 7,
    nama: "Kaos Hitam Premium",
    kategori: "Kaos",
    harga: 135000,
    hargaPromo: 129889,
    diskon: 25,
    promo: true,
    gambar: "images/kaos-hitam-premium.jpg",
  },
  {
    id: 8,
    nama: "SweatShort",
    kategori: "Celana",
    harga: 75000,
    hargaPromo: 69900,
    diskon: 25,
    promo: true,
    gambar: "images/sweatshort.jpg",
  },
  {
    id: 9,
    nama: "Core Worker Jacket Black",
    kategori: "Jaket",
    harga: 599000,
    hargaPromo: 499900,
    diskon: 25,
    promo: true,
    gambar: "images/core-worker-jacket-black.jpg",
  },
  {
    id: 10,
    nama: "Kaos Singlet",
    kategori: "Kaos",
    harga: 99000,
    hargaPromo: 89800,
    diskon: 25,
    promo: true,
    gambar: "images/kaos-singlet.jpg",
  },
];

function rupiah(angka) {
  return angka.toLocaleString("id-ID");
}

function tampilPromo(data) {
  if (!promoContainer) return;

  promoContainer.innerHTML = "";

  data
    .filter((item) => item.promo)
    .forEach((item) => {
      promoContainer.innerHTML += `
        <div class="promo-card">
          <span class="promo-badge">-${item.diskon}%</span>

          <img src="${item.gambar}" alt="${item.nama}">

          <div class="promo-info">
            <h3>${item.nama}</h3>

            <div class="promo-price">
              <span class="promo-harga-asli">Rp ${rupiah(item.harga)}</span>
              <span class="promo-harga-diskon">Rp ${rupiah(item.hargaPromo)}</span>
            </div>

            <a href="produk.html?kategori=${item.kategori}">Lihat Produk</a>
          </div>
        </div>
      `;
    });
}

tampilPromo(products);

// ==========================================
// CART BADGE
// ==========================================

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

updateCartBadge();

// ==========================================
// DARK MODE
// ==========================================

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

if (darkBtn) {
  darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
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
