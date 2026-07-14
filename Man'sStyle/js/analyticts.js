// =======================================================
// MEN'S STYLE STORE
// js/analytics.js
// Integrasi Google Analytics 4 (DUMMY untuk keperluan tugas)
// =======================================================
//
// CATATAN PENTING:
// Measurement ID di bawah ("G-DUMMY123456") adalah ID PALSU/DUMMY.
// Untuk produksi sungguhan, daftar properti GA4 di https://analytics.google.com,
// lalu ganti G-DUMMY123456 dengan Measurement ID asli (format G-XXXXXXXXXX)
// di file ini DAN di tag <script> gtag.js pada setiap file HTML.
//
// Selama masih dummy, setiap event akan tetap tercatat di console browser
// (lihat fungsi trackEvent) sehingga tetap bisa dipakai untuk demo/testing
// alur tracking tanpa perlu akun GA4 asli.

window.dataLayer = window.dataLayer || [];

function gtag() {
  dataLayer.push(arguments);
}

gtag("js", new Date());
gtag("config", "G-DUMMY123456");

// =======================================================
// HELPER UMUM
// =======================================================

function trackEvent(eventName, params = {}) {
  gtag("event", eventName, params);

  // dummy log supaya event tetap terlihat tanpa akun GA asli
  console.log("[Analytics]", eventName, params);
}

// =======================================================
// EVENT E-COMMERCE STANDAR GA4
// Panggil fungsi-fungsi ini dari produk.js / keranjang.js / checkout.js
// di titik yang sesuai pada funnel belanja.
// =======================================================

// saat pengunjung membuka halaman/section (dipanggil manual per halaman)
function trackPageView(pageName) {
  trackEvent("page_view", { page_title: pageName });
}

// saat pengunjung melihat detail 1 produk (modal detail / halaman detail)
function trackViewItem(produk) {
  trackEvent("view_item", {
    currency: "IDR",
    value: produk.harga,
    items: [
      {
        item_id: produk.id,
        item_name: produk.nama,
        item_category: produk.kategori,
        price: produk.harga,
      },
    ],
  });
}

// saat produk ditambahkan ke keranjang
function trackAddToCart(produk, qty = 1) {
  trackEvent("add_to_cart", {
    currency: "IDR",
    value: produk.harga * qty,
    items: [
      {
        item_id: produk.id,
        item_name: produk.nama,
        item_category: produk.kategori,
        price: produk.harga,
        quantity: qty,
      },
    ],
  });
}

// saat produk dihapus dari keranjang
function trackRemoveFromCart(produk, qty = 1) {
  trackEvent("remove_from_cart", {
    currency: "IDR",
    value: produk.harga * qty,
    items: [{ item_id: produk.id, item_name: produk.nama, quantity: qty }],
  });
}

// saat pengunjung membuka halaman checkout / mulai isi form checkout
function trackBeginCheckout(totalValue, items = []) {
  trackEvent("begin_checkout", {
    currency: "IDR",
    value: totalValue,
    items,
  });
}

// saat pengunjung memilih metode pembayaran
function trackAddPaymentInfo(metode, totalValue) {
  trackEvent("add_payment_info", {
    currency: "IDR",
    value: totalValue,
    payment_type: metode,
  });
}

// saat transaksi berhasil (paling penting untuk mengukur konversi)
function trackPurchase(orderId, totalValue, metode, items = []) {
  trackEvent("purchase", {
    transaction_id: orderId,
    currency: "IDR",
    value: totalValue,
    payment_type: metode,
    items,
  });
}

// saat pengunjung memakai fitur search
function trackSearch(keyword) {
  trackEvent("search", { search_term: keyword });
}
