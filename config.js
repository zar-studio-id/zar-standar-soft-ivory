/* =================================================================
   ZAR STUDIO — PAKET STANDAR (TEMA BASIC v4) • 2.5D MINIMALIS MODERN
   TEMA: SOFT IVORY (AQIQAH & TASMIYAH)
   - Auto-detect file .mp3 apa saja di folder assets/ (nama bebas!)
   - Live RSVP Google Apps Script (3 opsi: Hadir / Belum Pasti / Tidak Hadir)
   - Mode Tanpa Foto: ubah noPhotoMode menjadi true (animasi 2.5D tetap sama)
   ================================================================= */
window.ZAR_CONFIG = {
  brand: {
    name: "ZAR STUDIO",
    theme: "Soft Ivory",
    instagram: "https://instagram.com/zar.studio.id"
  },

  // true = sembunyikan semua foto, bingkai foto, latar foto Countdown, dan Galeri
  noPhotoMode: false,

  // ID unik pemisah data klien dalam 1 Google Sheet (misal K001-SI untuk klien baru)
  clientId: "DEMO-SI",

  eventMeta: {
    eventType: "Aqiqah & Tasmiyah",
    babyNick: "Nama Bayi",
    babyFullName: "Nama Lengkap Anak",
    babyOrder: "Putra / Putri dari",
    parents: "Bapak Nama Ayah & Ibu Nama Ibu",
    dateDisplay: "18 . 07 . 2027",
    fullDateDisplay: "Minggu, 18 Juli 2027",
    targetDateISO: "2027-07-18T09:00:00+07:00",
    babyPhoto: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
    countdownPhoto: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=80"
  },

  quote: {
    // Kosongkan arabic: "" jika acara non-Islami / ingin kutipan umum saja
    arabic: "وَٱلَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَٰجِنَا وَذُرِّيَّٰتِنَا قُرَّةَ أَعْيُنٍ وَٱجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    text: "“Dan orang-orang yang berkata: ‘Ya Tuhan kami, anugerahkanlah kepada kami pasangan kami dan keturunan kami sebagai penyenang hati (kami), dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.’”",
    source: "QS. Al-Furqan (25) : 74"
  },

  // Kosongkan audioUrl & audioRepo agar otomatis mendeteksi repo GitHub Pages + MP3 apa saja di assets/
  audioUrl: "",
  audioRepo: "",

  // Aset lokal bawaan (taruh di folder assets/)
  backgroundUrl: "assets/bg.webp",
  layerLeafUrl: "assets/layer-leaf.webp",


  events: [
    {
      title: "Tasyakuran Aqiqah & Tasmiyah",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "09.00 - 12.00 WIB",
      venue: "Kediaman Keluarga",
      address: "Contoh Alamat Lengkap Acara, Kota Anda",
      mapUrl: "https://maps.google.com/?q=-5.3971,105.2668"
    }
  ],

  gallery: [
    { src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80", caption: "Senyum Pertama" },
    { src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80", caption: "Momen Hangat" },
    { src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=80", caption: "Doa Terbaik" },
    { src: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80", caption: "Buah Hati" }
  ],

  // Amplop Digital & Kirim Kado (HANYA nama penerima & alamat, TANPA nomor WA klien)
  gifts: [
    { bank: "BCA", number: "1234567890", owner: "Nama Penerima (Contoh)" }
  ],
  physicalGift: {
    recipient: "Nama Penerima Kado",
    address: "Contoh Alamat Lengkap Pengiriman Kado"
  },

  initialWishes: [
    {
      name: "Keluarga Besar",
      attendance: "Hadir",
      message: "Semoga tumbuh menjadi anak yang sehat, shalih/shalihah, dan membawa berkah bagi keluarga.",
      time: "Contoh"
    }
  ],

  // Live Google Apps Script RSVP (gratis, tanpa demoMode)
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbz-vRib6-cqWgEWKE8Yvfmn7QEUSpSkvpJMlz8kthMFfcUM7hfAkYCxQtaSwpuqv9Jm/exec"
};
