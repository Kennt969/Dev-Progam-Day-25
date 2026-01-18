document.addEventListener('DOMContentLoaded', () => {
    const statusEl = document.getElementById('statustoko');

    const jamsekarang = new Date().getHours();

    if (jamsekarang >= 9 && jamsekarang <= 21) {
        statusEl.textContent = '🟢 Toko Buka';
    } else {
        statusEl.textContent = '🔴 Toko Tutup';
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('orderForm');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const produk = document.getElementById('produk').value.trim();
    const jumlah = document.getElementById('jumlah').value.trim();

    if (nama === '' || produk === '' || jumlah === '') {
      alert('Semua field wajib diisi');
      return;
    }

    const pesan = `Halo, saya ${nama}. Ingin pesan ${produk} sebanyak ${jumlah}.`;

    const nomorWA = '6281234567890'; // ganti nomor kamu
    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

    window.open(url, '_blank');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('orderForm');
  const message = document.getElementById('formMessage');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const produk = document.getElementById('produk').value.trim();
    const jumlah = document.getElementById('jumlah').value.trim();

    if (nama === '' || produk === '' || jumlah === '') {
      message.textContent = 'Semua field wajib diisi!';
      message.className = 'error';
      return;
    }

    message.textContent = 'Mengalihkan ke WhatsApp...';
    message.className = 'success';

    const pesan = `Halo, saya ${nama}. Ingin pesan ${produk} sebanyak ${jumlah}.`;
    const nomorWA = '6281234567890';
    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

    setTimeout(() => {
      window.open(url, '_blank');
    }, 800);
  });
});