/* ==========================================================================
   1. DATA PERALATAN CAMPING (HARGA SEWA PER 1 HARI)
   Cara mengubah:
   - Edit 'nama', 'harga' (dalam angka tanpa titik), atau 'gambar' di bawah ini.
   - Untuk menambah alat baru, cukup salin satu blok { ... }, lalu ganti id-nya.
   ========================================================================== */
const daftarAlat = [
    {
        id: 1,
        nama: "Zempire Pronto 5 Tent",
        kategori: "Tenda",
        harga: 200000,
        gambar: "images/image1.jpg"
    },
    {
        id: 2,
        nama: "Sleep Sack 1000 2.0",
        kategori: "Tidur",
        harga: 50000,
        gambar: "images/image2.jpg"
    },
    {
        id: 3,
        nama: "Tas Carrier Zulu-45",
        kategori: "Tas",
        harga: 75000,
        gambar: "images/image3.jpg"
    },
    {
        id: 4,
        nama: "Garuda Outdoor Shoes",
        kategori: "Alas Kaki",
        harga: 50000,
        gambar: "images/image4.jpg"
    },
    {
        id: 5,
        nama: "Head Lamp Eiger",
        kategori: "Penerangan",
        harga: 25000,
        gambar: "images/image5.jpg"
    },
    {
        id: 6,
        nama: "Tracking Pole Eiger",
        kategori: "Aksesoris",
        harga: 35000,
        gambar: "images/image6.jpg"
    },
    {
        id: 7,
        nama: "Jaket Gorpcore Consina",
        kategori: "Pakaian",
        harga: 40000,
        gambar: "images/image7.jpg"
    },
    {
        id: 8,
        nama: "Nesting (Alat Masak)",
        kategori: "Masak",
        harga: 20000,
        gambar: "images/image8.jpg"
    },
    {
        id: 9,
        nama: "Licuala Lantern 400LM",
        kategori: "Penerangan",
        harga: 30000,
        gambar: "images/image9.jpg"
    },
    {
        id: 10,
        nama: "Strato Lightweight Cot",
        kategori: "Tidur",
        harga: 40000,
        gambar: "images/image10.jpg"
    },
    {
        id: 11,
        nama: "Matras Cacing",
        kategori: "Tidur",
        harga: 30000,
        gambar: "images/image11.jpg"
    },
    {
        id: 12,
        nama: "Emergency Sleeping Bag",
        kategori: "Tidur",
        harga: 20000,
        gambar: "images/image12.jpg"
    }
];

// Nomor WhatsApp admin untuk tombol pemesanan (Ganti dengan nomor WA kamu, awali dengan 62)
const NOMOR_WHATSAPP = "62895413752231";

// Menyimpan jumlah barang yang dipilih customer. Format: { idAlat: jumlah }
let keranjangSewa = {};

/* ==========================================================================
   2. FUNGSI FORMAT RUPIAH
   Mengubah angka 200000 menjadi "Rp 200.000"
   ========================================================================== */
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

/* ==========================================================================
   3. MENAMPILKAN KARTU ALAT KE HALAMAN HTML
   ========================================================================== */
function renderDaftarAlat(kataKunci = "") {
    const container = document.getElementById("daftar-alat-container");
    container.innerHTML = "";

    // Filter alat berdasarkan pencarian
    const alatTersaring = daftarAlat.filter(item =>
        item.nama.toLowerCase().includes(kataKunci.toLowerCase()) ||
        item.kategori.toLowerCase().includes(kataKunci.toLowerCase())
    );

    if (alatTersaring.length === 0) {
        container.innerHTML = `<div class="col-12 text-center py-4 text-muted">Alat "${kataKunci}" tidak ditemukan.</div>`;
        return;
    }

    alatTersaring.forEach(item => {
        const jumlahSaatIni = keranjangSewa[item.id] || 0;
        const classAktif = jumlahSaatIni > 0 ? "is-selected" : "";

        const cardHTML = `
            <div class="col-sm-6 col-md-4">
                <div class="gear-card d-flex flex-column ${classAktif}" id="card-${item.id}">
                    <img src="${item.gambar}" alt="${item.nama}" class="gear-img">
                    <div class="p-3 d-flex flex-column flex-grow-1">
                        <span class="badge bg-light text-secondary border align-self-start mb-1" style="font-size: 0.7rem;">
                            ${item.kategori}
                        </span>
                        <h3 class="h6 fw-bold mb-1 text-dark">${item.nama}</h3>
                        <p class="gear-price mb-3">${formatRupiah(item.harga)} <span class="text-muted fw-normal small">/hari</span></p>
                        
                        <!-- Kontrol Tambah / Kurang Jumlah -->
                        <div class="mt-auto d-flex justify-content-between align-items-center">
                            <span class="small text-muted">Jumlah:</span>
                            <div class="qty-control">
                                <button type="button" class="btn-qty" onclick="ubahJumlah(${item.id}, -1)">-</button>
                                <span class="qty-number" id="qty-${item.id}">${jumlahSaatIni}</span>
                                <button type="button" class="btn-qty" onclick="ubahJumlah(${item.id}, 1)">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML("beforeend", cardHTML);
    });
}

/* ==========================================================================
   4. MENGUBAH JUMLAH SEWA & MENGHITUNG ULANG TOTAL BIAYA
   ========================================================================== */
function ubahJumlah(idAlat, perubahan) {
    const jumlahLama = keranjangSewa[idAlat] || 0;
    const jumlahBaru = jumlahLama + perubahan;

    // Cegah angka minus
    if (jumlahBaru <= 0) {
        delete keranjangSewa[idAlat];
    } else {
        keranjangSewa[idAlat] = jumlahBaru;
    }

    // Update tampilan angka & border kartu
    const elemenQty = document.getElementById(`qty-${idAlat}`);
    const elemenCard = document.getElementById(`card-${idAlat}`);
    if (elemenQty) elemenQty.textContent = keranjangSewa[idAlat] || 0;
    if (elemenCard) {
        if (keranjangSewa[idAlat] > 0) {
            elemenCard.classList.add("is-selected");
        } else {
            elemenCard.classList.remove("is-selected");
        }
    }

    updateRingkasanBiaya();
}

/* ==========================================================================
   5. MEMPERBARUI KOTAK RINCIAN BIAYA DI SEBELAH KANAN
   ========================================================================== */
function updateRingkasanBiaya() {
    const listContainer = document.getElementById("selected-items-list");
    const totalUnitEl = document.getElementById("total-unit");
    const totalHargaEl = document.getElementById("total-harga");
    const btnPesanWa = document.getElementById("btn-pesan-wa");

    let totalUnit = 0;
    let totalHarga = 0;
    let htmlRincian = "";

    // Hitung setiap barang yang ada di keranjangSewa
    for (const [idStr, qty] of Object.entries(keranjangSewa)) {
        const id = parseInt(idStr);
        const alat = daftarAlat.find(item => item.id === id);

        if (alat && qty > 0) {
            const subtotal = alat.harga * qty;
            totalUnit += qty;
            totalHarga += subtotal;

            htmlRincian += `
                <div class="selected-item-row">
                    <div>
                        <div class="fw-semibold text-dark">${alat.nama}</div>
                        <div class="text-muted small">${qty}x @ ${formatRupiah(alat.harga)}</div>
                    </div>
                    <div class="fw-bold text-dark">${formatRupiah(subtotal)}</div>
                </div>
            `;
        }
    }

    // Jika kosong, tampilkan pesan default
    if (totalUnit === 0) {
        listContainer.innerHTML = `
            <p class="text-muted text-center small my-4">
                Belum ada alat yang dipilih.<br>Klik tombol <strong>+</strong> pada alat di samping.
            </p>
        `;
        btnPesanWa.disabled = true;
    } else {
        listContainer.innerHTML = htmlRincian;
        btnPesanWa.disabled = false;
    }

    totalUnitEl.textContent = `${totalUnit} Unit`;
    totalHargaEl.textContent = formatRupiah(totalHarga);
}

/* ==========================================================================
   6. EVENT LISTENER (PENCARIAN, RESET, & KIRIM WHATSAPP)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Tampilkan semua alat saat halaman pertama kali dibuka
    renderDaftarAlat();

    // Fitur pencarian real-time
    document.getElementById("search-alat").addEventListener("input", (e) => {
        renderDaftarAlat(e.target.value);
    });

    // Tombol Reset pilihan
    document.getElementById("btn-reset").addEventListener("click", () => {
        keranjangSewa = {};
        renderDaftarAlat(document.getElementById("search-alat").value);
        updateRingkasanBiaya();
    });

    // Tombol Kirim Simulasi ke WhatsApp
    document.getElementById("btn-pesan-wa").addEventListener("click", () => {
        let pesan = "Halo Yuru Camp! Saya ingin menanyakan ketersediaan sewa alat untuk *1 Hari* dengan rincian:\n\n";
        let total = 0;

        for (const [idStr, qty] of Object.entries(keranjangSewa)) {
            const alat = daftarAlat.find(item => item.id === parseInt(idStr));
            if (alat && qty > 0) {
                const subtotal = alat.harga * qty;
                total += subtotal;
                pesan += `- ${alat.nama} (${qty} unit) : ${formatRupiah(subtotal)}\n`;
            }
        }

        pesan += `\n*Estimasi Total (1 Hari): ${formatRupiah(total)}*\nApakah alat tersebut tersedia?`;

        const urlWA = `https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(pesan)}`;
        window.open(urlWA, "_blank");
    });
});