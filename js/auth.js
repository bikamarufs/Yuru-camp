/* ==========================================================================
   VALIDASI FORM DAFTAR & MASUK - YURU CAMP
   ========================================================================== */

// Fungsi pembantu untuk menampilkan kotak peringatan (Bootstrap Alert)
function tampilkanAlert(elemenAlert, tipe, pesan) {
    elemenAlert.className = `alert alert-${tipe} mb-4`;
    elemenAlert.style.fontSize = "1.4rem";
    elemenAlert.style.borderRadius = "1.2rem";
    elemenAlert.innerHTML = pesan;
    elemenAlert.classList.remove("d-none");
}

// ==========================================================================
// 1. LOGIKA HALAMAN DAFTAR (daftar.html)
// ==========================================================================
const formDaftar = document.getElementById("formDaftar");

if (formDaftar) {
    formDaftar.addEventListener("submit", function (e) {
        e.preventDefault(); // Mencegah halaman reload otomatis

        const nama = document.getElementById("regNama").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const wa = document.getElementById("regWa").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("regConfirmPassword").value;
        const agreeTerms = document.getElementById("agreeTerms").checked;
        const alertBox = document.getElementById("regAlert");

        // Validasi 1: Nama tidak boleh kosong atau terlalu pendek
        if (nama.length < 3) {
            tampilkanAlert(alertBox, "danger", "<strong>Gagal!</strong> Nama lengkap minimal harus 3 karakter.");
            return;
        }

        // Validasi 2: Format email
        const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!polaEmail.test(email)) {
            tampilkanAlert(alertBox, "danger", "<strong>Gagal!</strong> Format alamat email tidak valid.");
            return;
        }

        // Validasi 3: Nomor WhatsApp harus angka dan minimal 10 digit
        const polaWa = /^[0-9]{10,15}$/;
        if (!polaWa.test(wa)) {
            tampilkanAlert(alertBox, "danger", "<strong>Gagal!</strong> Nomor WhatsApp harus berupa angka (10–15 digit).");
            return;
        }

        // Validasi 4: Panjang kata sandi minimal 8 karakter
        if (password.length < 8) {
            tampilkanAlert(alertBox, "danger", "<strong>Gagal!</strong> Kata sandi minimal harus 8 karakter.");
            return;
        }

        // Validasi 5: Kecocokan kata sandi dan konfirmasi
        if (password !== confirmPassword) {
            tampilkanAlert(alertBox, "danger", "<strong>Gagal!</strong> Konfirmasi kata sandi tidak cocok dengan kata sandi.");
            return;
        }

        // Validasi 6: Centang syarat & ketentuan
        if (!agreeTerms) {
            tampilkanAlert(alertBox, "danger", "<strong>Gagal!</strong> Kamu harus menyetujui syarat & ketentuan penyewaan.");
            return;
        }

        // Cek apakah email sudah pernah didaftarkan di localStorage
        const daftarAkun = JSON.parse(localStorage.getItem("yuruCampUsers")) || [];
        const emailSudahAda = daftarAkun.some(user => user.email === email);

        if (emailSudahAda) {
            tampilkanAlert(alertBox, "warning", "<strong>Perhatian!</strong> Email ini sudah terdaftar. Silakan langsung masuk.");
            return;
        }

        // Simpan data akun baru ke localStorage
        daftarAkun.push({ nama, email, wa, password });
        localStorage.setItem("yuruCampUsers", JSON.stringify(daftarAkun));

        // Tampilkan pesan sukses & arahkan ke halaman masuk
        tampilkanAlert(alertBox, "success", "<strong>Berhasil!</strong> Akun kamu telah dibuat. Mengalihkan ke halaman masuk...");
        formDaftar.reset();

        setTimeout(() => {
            window.location.href = "masuk.html";
        }, 1800);
    });
}

// ==========================================================================
// 2. LOGIKA HALAMAN MASUK (masuk.html)
// ==========================================================================
const formMasuk = document.getElementById("formMasuk");

if (formMasuk) {
    formMasuk.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const alertBox = document.getElementById("loginAlert");

        // Validasi input kosong
        if (!email || !password) {
            tampilkanAlert(alertBox, "danger", "<strong>Gagal!</strong> Email dan kata sandi wajib diisi.");
            return;
        }

        // Ambil data akun yang tersimpan di browser
        const daftarAkun = JSON.parse(localStorage.getItem("yuruCampUsers")) || [];
        const akunDitemukan = daftarAkun.find(user => user.email === email);

        // Jika email belum terdaftar
        if (!akunDitemukan) {
            tampilkanAlert(alertBox, "danger", "<strong>Login Gagal!</strong> Email tidak ditemukan. Silakan daftar akun terlebih dahulu.");
            return;
        }

        // Jika kata sandi salah
        if (akunDitemukan.password !== password) {
            tampilkanAlert(alertBox, "danger", "<strong>Login Gagal!</strong> Kata sandi yang kamu masukkan salah.");
            return;
        }

        // Jika login berhasil
        localStorage.setItem("yuruCampCurrentUser", JSON.stringify(akunDitemukan));
        tampilkanAlert(alertBox, "success", `<strong>Selamat datang, ${akunDitemukan.nama}!</strong> Mengalihkan ke beranda...`);

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
    });
}