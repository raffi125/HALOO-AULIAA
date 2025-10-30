// Atur Tanggal Ulang Tahun Target
// Format: Bulan-Hari-Tahun Jam:Menit:Detik
// Contoh: 11-15-2025 00:00:00 (15 November 2025, jam 12 malam)
const targetDate = new Date("11/06/2025 00:00:00").getTime();

// Fungsi untuk memperbarui countdown setiap 1 detik
const countdown = setInterval(function() {

    // Ambil tanggal dan waktu hari ini
    const now = new Date().getTime();

    // Hitung selisih waktu
    const distance = targetDate - now;

    // Kalkulasi waktu untuk Hari, Jam, Menit, dan Detik
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Tampilkan hasilnya di elemen HTML
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    // Ketika countdown berakhir
    if (distance < 0) {
        clearInterval(countdown); // Hentikan timer
        document.getElementById("countdown-section").classList.add('hidden'); // Sembunyikan timer
        document.getElementById("birthday-message").classList.remove('hidden'); // Tampilkan pesan ultah
        
        // Opsional: Langsung tampilkan galeri foto aib (tergantung desain Anda)
        // document.getElementById("aib-gallery").classList.remove('hidden'); 
        // document.getElementById("aib-gallery").classList.add('visible'); 
    }
}, 1000); // Diperbarui setiap 1000 milidetik (1 detik)

// Fungsi untuk menampilkan foto aib (dipanggil oleh tombol di index.html)
function showAib() {
    document.getElementById("aib-gallery").classList.remove('hidden');
    document.getElementById("aib-gallery").classList.add('visible');
    // Sembunyikan tombol setelah diklik (opsional)
    document.querySelector('#birthday-message button').classList.add('hidden'); 
}