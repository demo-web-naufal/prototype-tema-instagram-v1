# Wedding Stories — Naufal & Aisyah

Template website undangan pernikahan digital bergaya Instagram Stories. Dibuat dengan HTML, CSS, dan JavaScript vanilla; tidak membutuhkan framework atau proses build.

## Fitur

- Story viewer 6 bagian: Welcome, Our Story, The Day, Location, RSVP, dan Wishes.
- Progress bar, tombol navigasi, klik sisi kiri/kanan, keyboard panah kiri/kanan, dan swipe di layar sentuh.
- Layout responsive untuk desktop, tablet, dan smartphone.
- Countdown menuju tanggal acara.
- Link Google Maps.
- Form RSVP dan ucapan.
- Tombol share menggunakan Web Share API atau clipboard.
- Semua detail pasangan, acara, foto, dan endpoint dapat diubah lewat `config.js`.

## Menjalankan

Cara termudah: buka `index.html` di browser. Untuk hasil terbaik, jalankan lewat server lokal:

### Windows

1. Pasang Python 3 jika belum ada.
2. Klik dua kali `run.bat`.
3. Buka `http://localhost:5173`.

### macOS / Linux

Dari folder proyek:

```bash
python3 -m http.server 5173
```

Buka `http://localhost:5173`.

## Personalisasi

Edit `config.js`:

- `couple.firstName`, `couple.secondName`, `couple.shortLabel`, `couple.story`
- `event.dateTime`, `event.dateLabel`, `event.akadTime`, `event.receptionTime`
- `event.venue`, `event.address`, `event.city`, `event.mapUrl`
- `images.cover`, `images.story`, `images.event`, `images.location`, `images.rsvp`, `images.wishes`

Foto bawaan merupakan gambar demo dari Unsplash dan membutuhkan koneksi internet. Ganti dengan URL foto sendiri, atau unduh foto berlisensi yang sesuai lalu simpan di folder `assets/` dan ubah URL-nya menjadi path lokal seperti `assets/prewedding-1.jpg`.

## RSVP dan ucapan: catatan penting

Secara default, form menyimpan data di `localStorage` browser yang digunakan. Ini hanya mode demo: data tidak otomatis terkirim ke pemilik undangan dan tidak tersinkron antarperangkat.

Untuk produksi, siapkan endpoint backend yang menerima `POST` JSON, lalu isi `rsvpEndpoint` dan `wishesEndpoint` pada `config.js`. Contoh payload RSVP:

```json
{
  "name": "Nama Tamu",
  "attendance": "Hadir",
  "guests": "2",
  "couple": "Naufal & Aisyah",
  "submittedAt": "2027-01-01T10:00:00.000Z"
}
```

Endpoint ucapan menerima `name`, `message`, `couple`, dan `submittedAt`.

## Catatan konten demo

Nama Naufal & Aisyah, tanggal 15 Agustus 2027, dan alamat Sasono Budi Luhur di konfigurasi adalah data contoh dari mockup. Pastikan semua detail sudah benar sebelum website dibagikan kepada tamu.
