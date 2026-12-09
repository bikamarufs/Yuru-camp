
/* ========================================
   CAMPING RENT - LOGIKA SIMULASI BIAYA
======================================== */

// 1. DATABASE PERLENGKAPAN DAN HARGA PER HARI

const equipment = {
    tenda: {
        name: "Tenda Camping",
        price: 50000
    },
    sleeping: {
        name: "Sleeping Bag",
        price: 15000
    },
    matras: {
        name: "Matras Camping",
        price: 10000
    },
    carrier: {
        name: "Carrier",
        price: 20000
    },
    headlamp: {
        name: "Headlamp",
        price: 8000
    },
    kompor: {
        name: "Kompor Portable",
        price: 15000
    },
    nesting: {
        name: "Nesting",
        price: 10000
    },
    trekking: {
        name: "Trekking Pole",
        price: 12000
    },
    jas: {
        name: "Jas Hujan",
        price: 10000
    },
    p3k: {
        name: "Kotak P3K",
        price: 8000
    }
};

// 2. MENGAMBIL ELEMEN HTML

const itemList = document.getElementById("cr-item-list");
const addButton = document.getElementById("cr-add-item");
const daysInput = document.getElementById("cr-days");

const summaryList = document.getElementById("cr-summary-list");
const summaryDays = document.getElementById("cr-summary-days");
const summaryCount = document.getElementById("cr-summary-count");
const totalPrice = document.getElementById("cr-total-price");

// 3. FORMAT RUPIAH

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// 4. MEMBUAT DAFTAR PILIHAN BARANG

function createItemRow() {

    const row = document.createElement("div");

    row.className = "cr-item-row";

    const options = Object.entries(equipment)
        .map(([key, item]) => {
            return `<option value="${key}">
                ${item.name} - ${formatRupiah(item.price)}
            </option>`;
        })
        .join("");

    row.innerHTML = `
        <select class="cr-product">
            ${options}
        </select>

        <input
            type="number"
            class="cr-quantity"
            value="1"
            min="1"
            aria-label="Jumlah barang"
        >

        <button
            type="button"
            class="cr-remove-button"
            aria-label="Hapus barang"
            title="Hapus barang"
        >×</button>
    `;

    itemList.appendChild(row);

    calculateTotal();
}

// 5. MENAMBAHKAN BARANG

addButton.addEventListener("click", function() {
    createItemRow();
});

// 6. MENGHITUNG TOTAL BIAYA

function calculateTotal() {

    let total = 0;
    let totalTypes = 0;

    const days = Math.max(
        1,
        parseInt(daysInput.value) || 1
    );

    // Mengambil seluruh baris barang
    const rows = itemList.querySelectorAll(".cr-item-row");

    let summaryHTML = "";

    rows.forEach(function(row) {

        const product = row.querySelector(".cr-product").value;

        const quantity = Math.max(
            1,
            parseInt(row.querySelector(".cr-quantity").value) || 1
        );

        const selectedItem = equipment[product];

        // Rumus: harga x jumlah x durasi
        const subtotal = selectedItem.price * quantity * days;

        total += subtotal;
        totalTypes++;

        // Menampilkan ringkasan barang
        summaryHTML += `
            <div class="cr-summary-item">
                <span>
                    ${selectedItem.name}
                    <br>
                    ${quantity} unit × ${days} hari
                </span>

                <strong>${formatRupiah(subtotal)}</strong>
            </div>
        `;
    });

    // 7. MEMPERBARUI HASIL PERHITUNGAN

    summaryList.innerHTML = rows.length > 0
        ? summaryHTML
        : '<p class="cr-empty">Belum ada perlengkapan dipilih.</p>';

    summaryDays.textContent = days + " Hari";
    summaryCount.textContent = totalTypes + " Barang";
    totalPrice.textContent = formatRupiah(total);
}

// 8. MENGHAPUS BARANG

itemList.addEventListener("click", function(event) {

    if (event.target.classList.contains("cr-remove-button")) {

        event.target.closest(".cr-item-row").remove();

        calculateTotal();
    }
});

// 9. MEMPERBARUI PERHITUNGAN SAAT BARANG BERUBAH

itemList.addEventListener("input", calculateTotal);
itemList.addEventListener("change", calculateTotal);

daysInput.addEventListener("input", calculateTotal);

// 10. MEMULAI KALKULATOR

createItemRow();
