// ======================================================
// MEN'S STYLE STORE
// admin/customer.js
// CRUD Customer (localStorage) + Riwayat Belanja, Alamat,
// Keranjang, Wishlist, Segmentasi, Komplain
// ======================================================

// ===============================
// ELEMENT HTML
// ===============================

const tableCustomer = document.getElementById("tableCustomer");
const formCustomer = document.getElementById("formCustomer");
const modalCustomer = document.getElementById("modalCustomer");
const btnTambah = document.getElementById("btnTambah");
const closeModal = document.getElementById("closeModal");
const judulModal = document.getElementById("judulModal");
const search = document.getElementById("search");
const filterSegmen = document.getElementById("filterSegmen");

const modalDetail = document.getElementById("modalDetail");
const closeDetail = document.getElementById("closeDetail");
const detailNama = document.getElementById("detailNama");
const detailTabs = document.getElementById("detailTabs");

// ===============================
// INPUT FORM CUSTOMER
// ===============================

const idCustomer = document.getElementById("idCustomer");
const nama = document.getElementById("nama");
const email = document.getElementById("email");
const telepon = document.getElementById("telepon");
const segmen = document.getElementById("segmen");

// ===============================
// DATA
// ===============================

let daftarCustomer = [];
let modeEdit = false;
let idCustomerAktif = null; // customer yang sedang dibuka di modal detail

// ===============================
// LOAD DATA
// ===============================

function loadCustomer() {
  const data = localStorage.getItem("customer");

  if (data) {
    daftarCustomer = JSON.parse(data);
  } else {
    daftarCustomer = [
      {
        id: 1,
        nama: "Andra Wibowo",
        email: "andra.wibowo@mail.com",
        telepon: "0812-3456-7890",
        segmen: "VIP",
        bergabung: "2023-02-14",
        alamat: [
          {
            label: "Rumah",
            detail: "Jl. Kemang Raya No. 12, Jakarta Selatan, 12730",
          },
          {
            label: "Kantor",
            detail: "Jl. Sudirman Kav. 25, Jakarta Pusat, 10220",
          },
        ],
        pesanan: [
          {
            id: "ORD-8841",
            tanggal: "2026-06-02",
            items: "Kemeja Flanel, Celana Chino Slim",
            total: 748000,
            status: "Selesai",
          },
          {
            id: "ORD-8790",
            tanggal: "2026-04-18",
            items: "Jaket Denim Vintage",
            total: 529000,
            status: "Selesai",
          },
        ],
        keranjang: [{ produk: "Celana Cargo Tapered", qty: 1, harga: 399000 }],
        wishlist: [{ produk: "Jas Formal Slimfit Navy", harga: 1299000 }],
        komplain: [
          {
            tanggal: "2026-04-20",
            topik: "Ukuran jaket lebih kecil dari tabel size",
            status: "Selesai",
          },
        ],
      },
      {
        id: 2,
        nama: "Bimo Saputra",
        email: "bimo.saputra@mail.com",
        telepon: "0813-2211-4567",
        segmen: "Reguler",
        bergabung: "2024-08-01",
        alamat: [
          { label: "Rumah", detail: "Jl. Merdeka No. 45, Bandung, 40115" },
        ],
        pesanan: [
          {
            id: "ORD-8801",
            tanggal: "2026-05-11",
            items: "Kemeja Oxford Putih",
            total: 259000,
            status: "Selesai",
          },
        ],
        keranjang: [],
        wishlist: [{ produk: "Hoodie Fleece Oversize", harga: 379000 }],
        komplain: [],
      },
      {
        id: 3,
        nama: "Chandra Putra",
        email: "chandra.putra@mail.com",
        telepon: "0821-9988-1122",
        segmen: "Baru",
        bergabung: "2026-06-20",
        alamat: [
          { label: "Rumah", detail: "Jl. Pandanaran No. 8, Semarang, 50241" },
        ],
        pesanan: [
          {
            id: "ORD-8899",
            tanggal: "2026-06-25",
            items: "Kaos Polo Pique",
            total: 189000,
            status: "Diproses",
          },
        ],
        keranjang: [{ produk: "Celana Chino Regular", qty: 2, harga: 279000 }],
        wishlist: [],
        komplain: [],
      },
      {
        id: 4,
        nama: "Dimas Aditya",
        email: "dimas.aditya@mail.com",
        telepon: "0857-3344-5566",
        segmen: "Berisiko Churn",
        bergabung: "2022-11-09",
        alamat: [
          { label: "Rumah", detail: "Jl. Diponegoro No. 3, Surabaya, 60241" },
        ],
        pesanan: [
          {
            id: "ORD-7011",
            tanggal: "2025-02-14",
            items: "Jaket Bomber Hitam",
            total: 459000,
            status: "Selesai",
          },
        ],
        keranjang: [],
        wishlist: [],
        komplain: [
          {
            tanggal: "2025-02-20",
            topik: "Pengiriman terlambat 5 hari dari estimasi",
            status: "Selesai",
          },
          {
            tanggal: "2025-03-01",
            topik: "Barang datang dengan noda",
            status: "Terbuka",
          },
        ],
      },
    ];

    simpanCustomer();
  }
}

// ===============================
// SIMPAN DATA
// ===============================

function simpanCustomer() {
  localStorage.setItem("customer", JSON.stringify(daftarCustomer));
}

// ===============================
// HELPER
// ===============================

function rupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function totalBelanja(c) {
  return c.pesanan.reduce((s, o) => s + o.total, 0);
}

function initials(namaLengkap) {
  return namaLengkap
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function kelasSegmen(s) {
  return (
    { VIP: "vip", Reguler: "reguler", Baru: "baru", "Berisiko Churn": "churn" }[
      s
    ] || "reguler"
  );
}

function kelasStatus(s) {
  if (s === "Selesai") return "selesai";
  if (s === "Diproses") return "diproses";
  return "terbuka";
}

function generateId() {
  if (daftarCustomer.length === 0) return 1;
  return Math.max(...daftarCustomer.map((c) => c.id)) + 1;
}

function generateNoPesanan(c) {
  const urut = c.pesanan.length + 1;
  return "ORD-" + c.id + "-" + String(urut).padStart(3, "0");
}

// ===============================
// STATISTIK
// ===============================

function renderStatistik() {
  document.getElementById("statTotal").innerText = daftarCustomer.length;
  document.getElementById("statPesanan").innerText = daftarCustomer.reduce(
    (s, c) => s + c.pesanan.length,
    0,
  );
  document.getElementById("statVip").innerText = daftarCustomer.filter(
    (c) => c.segmen === "VIP",
  ).length;
  document.getElementById("statKomplain").innerText = daftarCustomer.reduce(
    (s, c) => s + c.komplain.filter((k) => k.status === "Terbuka").length,
    0,
  );
}

// ===============================
// RENDER TABEL
// ===============================

function renderCustomer(data = daftarCustomer) {
  tableCustomer.innerHTML = "";

  if (data.length === 0) {
    tableCustomer.innerHTML = `
      <tr>
        <td colspan="8"><div class="empty-state">Tidak ada customer.</div></td>
      </tr>
    `;
    return;
  }

  data.forEach((c, index) => {
    tableCustomer.innerHTML += `
<tr>
  <td>${index + 1}</td>
  <td>
    <div class="cust-cell">
      <div class="avatar">${initials(c.nama)}</div>
      <div>
        <div class="cust-name">${c.nama}</div>
        <div class="cust-sub">Bergabung ${c.bergabung}</div>
      </div>
    </div>
  </td>
  <td>
    <div>${c.email}</div>
    <div class="cust-sub">${c.telepon}</div>
  </td>
  <td><span class="segmen ${kelasSegmen(c.segmen)}">${c.segmen}</span></td>
  <td>${c.pesanan.length}</td>
  <td>${rupiah(totalBelanja(c))}</td>
  <td>${c.komplain.length ? `<span class="status terbuka">${c.komplain.length} komplain</span>` : '<span class="cust-sub">—</span>'}</td>
  <td>
    <div class="action-btn">
      <button class="detail-btn" onclick="lihatDetail(${c.id})" title="Detail"><i class="fa-solid fa-eye"></i></button>
      <button class="edit-btn" onclick="editCustomer(${c.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>
      <button class="delete-btn" onclick="hapusCustomer(${c.id})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
    </div>
  </td>
</tr>
`;
  });
}

// ===============================
// MODAL TAMBAH / EDIT
// ===============================

function bukaModal() {
  modalCustomer.classList.add("active");
}

function tutupModal() {
  modalCustomer.classList.remove("active");
  formCustomer.reset();
  idCustomer.value = "";
  modeEdit = false;
  judulModal.innerHTML = "Tambah Customer";
}

function resetForm() {
  formCustomer.reset();
  idCustomer.value = "";
  modeEdit = false;
  judulModal.innerHTML = "Tambah Customer";
}

formCustomer.addEventListener("submit", function (e) {
  e.preventDefault();

  const dataBaru = {
    nama: nama.value.trim(),
    email: email.value.trim(),
    telepon: telepon.value.trim(),
    segmen: segmen.value,
  };

  if (
    dataBaru.nama === "" ||
    dataBaru.email === "" ||
    dataBaru.telepon === ""
  ) {
    Swal.fire({
      icon: "warning",
      title: "Data belum lengkap",
      text: "Semua kolom wajib diisi.",
    });
    return;
  }

  if (modeEdit) {
    const idAktif = Number(idCustomer.value);
    const index = daftarCustomer.findIndex((c) => c.id === idAktif);
    if (index !== -1) {
      Object.assign(daftarCustomer[index], dataBaru);
    }
    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Data customer berhasil diperbarui.",
    });
  } else {
    daftarCustomer.push({
      id: generateId(),
      ...dataBaru,
      bergabung: new Date().toISOString().slice(0, 10),
      alamat: [],
      pesanan: [],
      keranjang: [],
      wishlist: [],
      komplain: [],
    });
    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Customer berhasil ditambahkan.",
    });
  }

  simpanCustomer();
  renderCustomer();
  renderStatistik();
  tutupModal();
});

function editCustomer(id) {
  const c = daftarCustomer.find((x) => x.id === id);
  if (!c) return;

  modeEdit = true;
  judulModal.innerHTML = "Edit Customer";
  idCustomer.value = c.id;
  nama.value = c.nama;
  email.value = c.email;
  telepon.value = c.telepon;
  segmen.value = c.segmen;

  bukaModal();
}

function hapusCustomer(id) {
  const c = daftarCustomer.find((x) => x.id === id);
  if (!c) return;

  Swal.fire({
    title: "Hapus Customer?",
    text: `Semua data ${c.nama} (pesanan, alamat, komplain, dll) akan dihapus permanen.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
  }).then((result) => {
    if (result.isConfirmed) {
      daftarCustomer = daftarCustomer.filter((x) => x.id !== id);
      simpanCustomer();
      renderCustomer();
      renderStatistik();
      Swal.fire({
        icon: "success",
        title: "Terhapus",
        text: "Customer berhasil dihapus.",
      });
    }
  });
}

// ===============================
// SEARCH & FILTER
// ===============================

function terapkanFilter() {
  const keyword = search.value.toLowerCase().trim();
  const segmenDipilih = filterSegmen.value;

  const hasil = daftarCustomer.filter((c) => {
    const cocokKeyword =
      c.nama.toLowerCase().includes(keyword) ||
      c.email.toLowerCase().includes(keyword);
    const cocokSegmen = segmenDipilih === "Semua" || c.segmen === segmenDipilih;
    return cocokKeyword && cocokSegmen;
  });

  renderCustomer(hasil);
}

search.addEventListener("keyup", terapkanFilter);
filterSegmen.addEventListener("change", terapkanFilter);

// ===============================
// DETAIL MODAL + TABS
// ===============================

function lihatDetail(id) {
  idCustomerAktif = id;
  renderDetail(id);

  document
    .querySelectorAll(".dtab")
    .forEach((t) => t.classList.remove("active"));
  document.querySelector('.dtab[data-tab="profil"]').classList.add("active");
  document
    .querySelectorAll(".dsection")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("d-profil").classList.add("active");

  modalDetail.classList.add("active");
}

function renderDetail(id) {
  const c = daftarCustomer.find((x) => x.id === id);
  if (!c) return;

  detailNama.textContent = c.nama;

  // ---- PROFIL ----
  document.getElementById("d-profil").innerHTML = `
    <div class="detail-row"><span>Email</span><span>${c.email}</span></div>
    <div class="detail-row"><span>Telepon</span><span>${c.telepon}</span></div>
    <div class="detail-row"><span>Bergabung</span><span>${c.bergabung}</span></div>
    <div class="detail-row"><span>Segmen</span><span><span class="segmen ${kelasSegmen(c.segmen)}">${c.segmen}</span></span></div>
    <div class="detail-row"><span>Total Belanja</span><span>${rupiah(totalBelanja(c))} (${c.pesanan.length} pesanan)</span></div>
  `;

  // ---- RIWAYAT BELANJA ----
  document.getElementById("d-belanja").innerHTML = `
    <button class="mini-btn" onclick="tambahPesanan(${c.id})">+ Tambah Pesanan</button>
    ${
      c.pesanan.length
        ? c.pesanan
            .map(
              (o) => `
      <div class="list-item">
        <div class="list-item-top"><span class="title">${o.id}</span><span class="status ${kelasStatus(o.status)}">${o.status}</span></div>
        <div class="meta">${o.tanggal}</div>
        <div style="margin:6px 0 4px;font-size:13px;">${o.items}</div>
        <div class="harga">${rupiah(o.total)}</div>
      </div>`,
            )
            .join("")
        : '<div class="empty-state">Belum ada riwayat belanja.</div>'
    }
  `;

  // ---- ALAMAT ----
  document.getElementById("d-alamat").innerHTML = `
    <button class="mini-btn" onclick="tambahAlamat(${c.id})">+ Tambah Alamat</button>
    ${
      c.alamat.length
        ? c.alamat
            .map(
              (a) => `
      <div class="list-item">
        <div class="list-item-top"><span class="title">${a.label}</span></div>
        <div class="meta">${a.detail}</div>
      </div>`,
            )
            .join("")
        : '<div class="empty-state">Belum ada alamat tersimpan.</div>'
    }
  `;

  // ---- KERANJANG ----
  document.getElementById("d-keranjang").innerHTML = `
    <button class="mini-btn" onclick="tambahKeranjang(${c.id})">+ Tambah ke Keranjang</button>
    ${
      c.keranjang.length
        ? c.keranjang
            .map(
              (i) => `
      <div class="list-item">
        <div class="list-item-top"><span class="title">${i.produk}</span><span class="harga">${rupiah(i.harga * i.qty)}</span></div>
        <div class="meta">Jumlah: ${i.qty} × ${rupiah(i.harga)}</div>
      </div>`,
            )
            .join("")
        : '<div class="empty-state">Keranjang kosong.</div>'
    }
  `;

  // ---- WISHLIST ----
  document.getElementById("d-wishlist").innerHTML = `
    <button class="mini-btn" onclick="tambahWishlist(${c.id})">+ Tambah Wishlist</button>
    ${
      c.wishlist.length
        ? c.wishlist
            .map(
              (i) => `
      <div class="list-item">
        <div class="list-item-top"><span class="title">${i.produk}</span><span class="harga">${rupiah(i.harga)}</span></div>
      </div>`,
            )
            .join("")
        : '<div class="empty-state">Wishlist kosong.</div>'
    }
  `;

  // ---- KOMPLAIN ----
  document.getElementById("d-komplain").innerHTML = `
    <button class="mini-btn" onclick="tambahKomplain(${c.id})">+ Catat Komplain</button>
    ${
      c.komplain.length
        ? c.komplain
            .map(
              (k, idx) => `
      <div class="list-item">
        <div class="list-item-top">
          <span class="title">${k.topik}</span>
          <select class="status-select" onchange="ubahStatusKomplain(${c.id}, ${idx}, this.value)">
            <option ${k.status === "Terbuka" ? "selected" : ""}>Terbuka</option>
            <option ${k.status === "Diproses" ? "selected" : ""}>Diproses</option>
            <option ${k.status === "Selesai" ? "selected" : ""}>Selesai</option>
          </select>
        </div>
        <div class="meta">${k.tanggal}</div>
      </div>`,
            )
            .join("")
        : '<div class="empty-state">Belum pernah komplain.</div>'
    }
  `;
}

detailTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".dtab");
  if (!btn) return;
  document
    .querySelectorAll(".dtab")
    .forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  document
    .querySelectorAll(".dsection")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("d-" + btn.dataset.tab).classList.add("active");
});

closeDetail.addEventListener("click", () =>
  modalDetail.classList.remove("active"),
);
window.addEventListener("click", (e) => {
  if (e.target === modalDetail) modalDetail.classList.remove("active");
});

// ===============================
// AKSI TAMBAH DATA (via SweetAlert2 mini form)
// ===============================

function refreshSetelahUbah(id) {
  simpanCustomer();
  renderDetail(id);
  renderCustomer();
  renderStatistik();
}

function tambahPesanan(id) {
  const c = daftarCustomer.find((x) => x.id === id);

  Swal.fire({
    title: "Tambah Pesanan",
    html: `
      <div class="swal-mini-form">
        <label>Tanggal</label>
        <input type="date" id="swalTanggal" value="${new Date().toISOString().slice(0, 10)}">
        <label>Item (pisahkan dengan koma)</label>
        <input type="text" id="swalItems" placeholder="Kemeja Flanel, Celana Chino">
        <label>Total (Rp)</label>
        <input type="number" id="swalTotal" placeholder="259000">
        <label>Status</label>
        <select id="swalStatus">
          <option>Diproses</option>
          <option>Selesai</option>
        </select>
      </div>
    `,
    confirmButtonText: "Simpan",
    showCancelButton: true,
    cancelButtonText: "Batal",
    preConfirm: () => {
      const items = document.getElementById("swalItems").value.trim();
      const total = Number(document.getElementById("swalTotal").value);
      if (!items || !total) {
        Swal.showValidationMessage("Item dan total wajib diisi");
        return false;
      }
      return {
        tanggal: document.getElementById("swalTanggal").value,
        items,
        total,
        status: document.getElementById("swalStatus").value,
      };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      c.pesanan.unshift({ id: generateNoPesanan(c), ...result.value });
      refreshSetelahUbah(id);
      Swal.fire({
        icon: "success",
        title: "Tersimpan",
        text: "Pesanan berhasil ditambahkan.",
        timer: 1400,
        showConfirmButton: false,
      });
    }
  });
}

function tambahAlamat(id) {
  Swal.fire({
    title: "Tambah Alamat",
    html: `
      <div class="swal-mini-form">
        <label>Label</label>
        <input type="text" id="swalLabel" placeholder="Rumah / Kantor / Kos">
        <label>Alamat Lengkap</label>
        <input type="text" id="swalDetail" placeholder="Jl. ..., Kota, Kode Pos">
      </div>
    `,
    confirmButtonText: "Simpan",
    showCancelButton: true,
    cancelButtonText: "Batal",
    preConfirm: () => {
      const label = document.getElementById("swalLabel").value.trim();
      const detail = document.getElementById("swalDetail").value.trim();
      if (!label || !detail) {
        Swal.showValidationMessage("Label dan alamat wajib diisi");
        return false;
      }
      return { label, detail };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const c = daftarCustomer.find((x) => x.id === id);
      c.alamat.push(result.value);
      refreshSetelahUbah(id);
    }
  });
}

function tambahKeranjang(id) {
  Swal.fire({
    title: "Tambah ke Keranjang",
    html: `
      <div class="swal-mini-form">
        <label>Nama Produk</label>
        <input type="text" id="swalProduk" placeholder="Celana Cargo Tapered">
        <label>Jumlah</label>
        <input type="number" id="swalQty" value="1" min="1">
        <label>Harga Satuan (Rp)</label>
        <input type="number" id="swalHarga" placeholder="399000">
      </div>
    `,
    confirmButtonText: "Simpan",
    showCancelButton: true,
    cancelButtonText: "Batal",
    preConfirm: () => {
      const produk = document.getElementById("swalProduk").value.trim();
      const harga = Number(document.getElementById("swalHarga").value);
      if (!produk || !harga) {
        Swal.showValidationMessage("Nama produk dan harga wajib diisi");
        return false;
      }
      return {
        produk,
        qty: Number(document.getElementById("swalQty").value) || 1,
        harga,
      };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const c = daftarCustomer.find((x) => x.id === id);
      c.keranjang.push(result.value);
      refreshSetelahUbah(id);
    }
  });
}

function tambahWishlist(id) {
  Swal.fire({
    title: "Tambah Wishlist",
    html: `
      <div class="swal-mini-form">
        <label>Nama Produk</label>
        <input type="text" id="swalProduk" placeholder="Jam Tangan Chronograph">
        <label>Harga (Rp)</label>
        <input type="number" id="swalHarga" placeholder="1499000">
      </div>
    `,
    confirmButtonText: "Simpan",
    showCancelButton: true,
    cancelButtonText: "Batal",
    preConfirm: () => {
      const produk = document.getElementById("swalProduk").value.trim();
      const harga = Number(document.getElementById("swalHarga").value);
      if (!produk || !harga) {
        Swal.showValidationMessage("Nama produk dan harga wajib diisi");
        return false;
      }
      return { produk, harga };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const c = daftarCustomer.find((x) => x.id === id);
      c.wishlist.push(result.value);
      refreshSetelahUbah(id);
    }
  });
}

function tambahKomplain(id) {
  Swal.fire({
    title: "Catat Komplain",
    html: `
      <div class="swal-mini-form">
        <label>Tanggal</label>
        <input type="date" id="swalTanggal" value="${new Date().toISOString().slice(0, 10)}">
        <label>Topik Komplain</label>
        <input type="text" id="swalTopik" placeholder="Ukuran tidak sesuai">
        <label>Status</label>
        <select id="swalStatus">
          <option>Terbuka</option>
          <option>Diproses</option>
          <option>Selesai</option>
        </select>
      </div>
    `,
    confirmButtonText: "Simpan",
    showCancelButton: true,
    cancelButtonText: "Batal",
    preConfirm: () => {
      const topik = document.getElementById("swalTopik").value.trim();
      if (!topik) {
        Swal.showValidationMessage("Topik komplain wajib diisi");
        return false;
      }
      return {
        tanggal: document.getElementById("swalTanggal").value,
        topik,
        status: document.getElementById("swalStatus").value,
      };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const c = daftarCustomer.find((x) => x.id === id);
      c.komplain.unshift(result.value);
      refreshSetelahUbah(id);
    }
  });
}

function ubahStatusKomplain(id, idx, statusBaru) {
  const c = daftarCustomer.find((x) => x.id === id);
  c.komplain[idx].status = statusBaru;
  refreshSetelahUbah(id);
}

// ===============================
// EVENT MODAL TAMBAH CUSTOMER
// ===============================

btnTambah.addEventListener("click", () => {
  resetForm();
  bukaModal();
});

closeModal.addEventListener("click", () => {
  tutupModal();
});

window.addEventListener("click", (e) => {
  if (e.target === modalCustomer) {
    tutupModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    tutupModal();
    modalDetail.classList.remove("active");
  }
});

formCustomer.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
  }
});

// ===============================
// LOAD PERTAMA
// ===============================

loadCustomer();
renderCustomer();
renderStatistik();

console.log("CRUD Customer Admin Siap Digunakan");
