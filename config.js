/*
  EDIT DATA UNDANGAN DI FILE INI.
  Semua konten utama dapat diganti tanpa mengubah app.js atau styles.css.
*/
window.WEDDING_CONFIG = {
  couple: {
    firstName: "Naufal",
    secondName: "Anu",
    shortLabel: "Naufal & Anu",
    story: "Berawal dari pertemuan sederhana, tumbuh menjadi cerita yang selalu ingin kami lanjutkan. Kini, kami siap memulai babak baru bersama."
  },
  event: {
    // Gunakan format ISO lokal: YYYY-MM-DDTHH:mm:ss+07:00
    dateTime: "2027-08-15T08:00:00+07:00",
    dateLabel: "Minggu, 15 Agustus 2027",
    dateShort: "15 Aug 2027",
    dateUpper: "SUNDAY, 15 AUGUST 2027",
    akadTime: "08.00 WIB – selesai",
    receptionTime: "11.00 – 15.00 WIB",
    venue: "Sasono Budi Luhur",
    address: "Jl. Taman Melati No. 12, Jakarta Selatan",
    city: "Jakarta Selatan, Indonesia",
    mapUrl: "https://maps.google.com/?q=Sasono+Budi+Luhur+Jakarta+Selatan"
  },
  images: {
    // Foto demo dari Unsplash. Ganti URL ini dengan foto prewedding milik sendiri.
    cover: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=88",
    story: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=88",
    event: "https://images.unsplash.com/photo-1519225421980-888cbf8429f2?auto=format&fit=crop&w=1200&q=88",
    location: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=88",
    rsvp: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=88",
    wishes: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88"
  },
  // Nomor WhatsApp opsional, format internasional tanpa tanda +. Kosongkan jika belum ada.
  whatsappNumber: "",
  // RSVP dan ucapan tersimpan lokal pada browser demo. Isi endpoint backend saat sudah tersedia.
  rsvpEndpoint: "",
  wishesEndpoint: ""
};
