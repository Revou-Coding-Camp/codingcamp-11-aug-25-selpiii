document.addEventListener("DOMContentLoaded", function () {
    // --- Kodingan untuk Form Pesan ---
    const form = document.getElementById("messageForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Cegah reload halaman

        const nama = document.getElementById("nama").value.trim();
        const tanggal = document.getElementById("tanggal").value;
        const pesan = document.getElementById("pesan").value.trim();
        const jenisKelamin = document.querySelector('input[name="jenis-kelamin"]:checked');
        const gender = jenisKelamin ? jenisKelamin.value : "";

        // Cek jika ada input kosong
        if (!nama || !tanggal || !gender || !pesan) {
            alert("Harap isi semua kolom!");
            return;
        }

        // Validasi nama: hanya huruf (tidak boleh angka atau simbol)
        const hurufSaja = /^[a-zA-Z\s]+$/;
        if (!hurufSaja.test(nama)) {
            alert("Nama hanya boleh berisi huruf dan spasi, tanpa angka atau simbol.");
            return;
        }

        const waktu = new Date().toString();

        // Tampilkan hasil input ke elemen output
        document.getElementById("currentTime").innerHTML = `<b>Current time</b> : ${waktu}`;
        document.getElementById("outputNama").innerHTML = `<b>Nama</b> : ${nama}`;
        document.getElementById("outputTanggal").innerHTML = `<b>Tanggal Lahir</b> : ${tanggal}`;
        document.getElementById("outputGender").innerHTML = `<b>Jenis Kelamin</b> : ${gender}`;
        document.getElementById("outputPesan").innerHTML = `<b>Pesan</b> : ${pesan}`;
    });

    // --- Kodingan untuk Slider ---
    const slider = document.querySelector('.slider');
    const prevButton = document.getElementById('prev-slide');
    const nextButton = document.getElementById('next-slide');
    const images = document.querySelectorAll('.slider img');
    let currentIndex = 0;

    // Pastikan elemen ditemukan sebelum menambahkan event listener
    if (slider && prevButton && nextButton && images.length > 0) {

        function updateSlider() {
            const slideWidth = images[0].clientWidth;
            slider.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
        }

        nextButton.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % images.length;
            updateSlider();
        });

        prevButton.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            updateSlider();
        });

        // Tangani perubahan ukuran layar agar slider tetap berfungsi
        window.addEventListener('resize', updateSlider);
    }
});