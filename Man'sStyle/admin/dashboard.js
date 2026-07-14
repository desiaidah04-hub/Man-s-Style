// ======================================
// DASHBOARD ADMIN
// MEN'S STYLE STORE
// ======================================

// Statistik
const totalProduk = document.getElementById("produk");
const totalPesanan = document.getElementById("pesanan");
const totalCustomer = document.getElementById("customer");
const totalPendapatan = document.getElementById("pendapatan");

// Tabel
const produkTable = document.getElementById("produkTable");

// ======================================
// LOAD DATA PRODUK
// ======================================

const STORAGE_KEY = "mensStyleProdukData";

function loadProduk() {
  try {
    // Ambil data dari localStorage kalau sudah pernah diedit lewat halaman
    // Produk (tambah/edit/hapus). Kalau belum ada sama sekali, pakai
    // data awal dari PRODUK_DATA (produk-data.js).
    const stored = localStorage.getItem(STORAGE_KEY);
    let produk;

    if (stored) {
      produk = JSON.parse(stored);
    } else {
      if (typeof PRODUK_DATA === "undefined") {
        throw new Error(
          "PRODUK_DATA tidak ditemukan — pastikan produk-data.js sudah di-include sebelum dashboard.js",
        );
      }
      produk = PRODUK_DATA;
    }

    tampilProduk(produk);

    isiStatistik(produk);
  } catch (error) {
    console.error(error);

    produkTable.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center;color:red;">
                Gagal memuat data produk (${error.message})
            </td>
        </tr>
        `;
  }
}

// ======================================
// TAMPILKAN DATA KE TABEL
// ======================================

function tampilProduk(data) {
  produkTable.innerHTML = "";

  data.forEach((item) => {
    const stok = item.stok ?? 20;

    const status =
      stok > 0
        ? '<span class="status tersedia">Tersedia</span>'
        : '<span class="status habis">Habis</span>';

    produkTable.innerHTML += `

        <tr>

            <td>
                <img src="../${item.gambar}" alt="${item.nama}">
            </td>

            <td>${item.nama}</td>

            <td>${item.kategori}</td>

            <td>
                Rp ${item.harga.toLocaleString("id-ID")}
            </td>

            <td>${stok}</td>

            <td>${status}</td>

        </tr>

        `;
  });
}

// ======================================
// ISI STATISTIK
// ======================================

function isiStatistik(data) {
  totalProduk.innerText = data.length;

  // Dummy
  totalPesanan.innerText = 27;

  totalCustomer.innerText = 15;

  let pendapatan = 0;

  data.forEach((item) => {
    pendapatan += item.harga;
  });

  totalPendapatan.innerText = "Rp " + pendapatan.toLocaleString("id-ID");
}

// ======================================

loadProduk();
