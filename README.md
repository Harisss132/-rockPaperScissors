# Rock Paper Scissors

Proyek latihan dari The Odin Project: permainan sederhana Rock, Paper, Scissors.

Proyek ini awalnya berbasis console (log ke console), lalu telah direfaktor agar berjalan menggunakan DOM — sehingga pengguna dapat berinteraksi melalui tombol di halaman dan melihat hasil langsung di browser.

**Fitur utama**

- Antarmuka DOM sederhana (tombol untuk `Rock`, `Paper`, `Scissors`).
- Menampilkan hasil setiap ronde dan memperbarui skor pemain vs komputer.
- Reset/refresh permainan dapat dilakukan dengan memuat ulang halaman.
- Struktur kode terpisah: `index.html`, `index.js`, dan file test (`test.js`).

**Cara menjalankan (lokal)**

1. Buka file `index.html` langsung di browser (double-click) untuk menjalankan permainan.
2. Atau jalankan server statis sederhana dari folder proyek dan buka `http://localhost:8000`:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000 di browser
```

**Kontrol & penggunaan**

- Klik salah satu tombol pilihan: Rock, Paper, atau Scissors.
- Hasil ronde akan tampil di layar beserta pilihan komputer.
- Skor akan bertambah otomatis berdasarkan pemenang ronde.

Catatan: permainan sekarang menggunakan DOM untuk menampilkan dan mengatur state — bukan lagi console.log.

**Struktur file**

- `index.html` — markup dan elemen UI.
- `index.js` — logika permainan, penanganan event DOM, dan update interface.
- `README.md` — dokumentasi proyek (file ini).

**Kontribusi**

Silakan fork proyek ini, buat perubahan yang Anda inginkan, dan ajukan pull request. Untuk perubahan besar, buka issue dulu agar pembahasan bisa dilakukan.

**Lisensi**

Gunakan bebas untuk tujuan pembelajaran dan latihan.
