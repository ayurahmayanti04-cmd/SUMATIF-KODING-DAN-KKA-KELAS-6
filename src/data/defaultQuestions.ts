import { Question } from '../types';
import imgFlowchart from '../assets/images/flowchart_algoritma_1796317911882.jpg';
import imgBlokKontrol from '../assets/images/blok_kontrol_koding_1796317913160.jpg';
import imgVariabelGim from '../assets/images/variabel_skor_gim_1796317914339.jpg';
import imgStoryboard from '../assets/images/storyboard_gim_edukasi_1796317915354.jpg';
import imgMachineLearning from '../assets/images/konsep_machine_learning_1796317915805.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (18 SOAL: ID 1 - 18)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Dekomposisi Masalah',
    elemen: 'Berpikir Komputasional',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Ibu guru meminta kelas 6 membuat acara pentas seni. Agar pekerjaan terasa ringan, Sinta membagi tugas besar itu menjadi bagian-bagian kecil: ada yang menyiapkan tari, ada yang menghias panggung, dan ada yang mengatur suara. Memecah tugas besar menjadi bagian kecil agar mudah dikerjakan disebut...',
    options: [
      { id: 'A', text: 'Dekomposisi' },
      { id: 'B', text: 'Abstraksi' },
      { id: 'C', text: 'Perulangan' },
      { id: 'D', text: 'Variabel' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dekomposisi artinya memecah masalah atau tugas yang besar menjadi bagian-bagian kecil supaya lebih mudah dikerjakan satu per satu.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Pengenalan Pola',
    elemen: 'Berpikir Komputasional',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Perhatikan urutan gerakan tepuk tangan anak-anak berikut ini:\nTepuk 1 kali → Lompat → Tepuk 1 kali → Lompat → Tepuk 1 kali → ...\nJika gerakan itu diteruskan, gerakan tepat setelah "Tepuk 1 kali" adalah...',
    options: [
      { id: 'A', text: 'Duduk diam' },
      { id: 'B', text: 'Lompat' },
      { id: 'C', text: 'Tepuk 2 kali' },
      { id: 'D', text: 'Berbalik arah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pola yang terus berulang adalah "Tepuk 1 kali" lalu "Lompat". Jadi, setelah "Tepuk 1 kali" pasti dilanjutkan dengan "Lompat".',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Abstraksi',
    elemen: 'Berpikir Komputasional',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    text: 'Bayu ingin menggambar peta jalan menuju rumah nenek agar temannya tidak tersesat. Bayu hanya menggambar jalan raya, belokan, dan nama sekolah di pinggir jalan. Ia tidak menggambar warna bunga atau kucing di halaman rumah orang. Cara Bayu memilih hal yang penting saja disebut...',
    options: [
      { id: 'A', text: 'Abstraksi' },
      { id: 'B', text: 'Dekomposisi' },
      { id: 'C', text: 'Pengulangan' },
      { id: 'D', text: 'Presentasi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Abstraksi adalah mengambil informasi yang penting saja dan membuang hal-hal kecil yang tidak perlu agar masalah lebih mudah dipahami.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Flowchart Algoritma',
    elemen: 'Berpikir Komputasional',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgFlowchart,
    imageAlt: 'Diagram alir (flowchart) kelulusan dengan syarat nilai >= 60',
    imageCaption: 'Gambar 1. Flowchart (Diagram Alir) Menentukan Kelulusan',
    text: 'Perhatikan Gambar 1! Jika Edo mendapat nilai 75 saat dimasukkan ke kotak INPUT NILAI, apakah hasil yang muncul di layar?',
    options: [
      { id: 'A', text: 'REMEDIAL' },
      { id: 'B', text: 'LULUS' },
      { id: 'C', text: 'START' },
      { id: 'D', text: 'INPUT NILAI' },
    ],
    correctAnswer: 'B',
    explanation:
      'Di kotak belah ketupat tertulis syarat "NILAI >= 60?". Karena 75 lebih besar dari 60, jawabannya YA, sehingga panah menuju ke kotak LULUS.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Percabangan If-Then-Else',
    elemen: 'Logika Kontrol Lanjutan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Perhatikan aturan permainan berikut:\n• JIKA (If) hari hujan, MAKA (Then) bawa payung.\n• JIKA TIDAK (Else), pakai topi saja.\nHari ini cuaca sangat cerah dan tidak hujan. Apa yang harus dilakukan?',
    options: [
      { id: 'A', text: 'Membawa payung' },
      { id: 'B', text: 'Memakai topi saja' },
      { id: 'C', text: 'Memakai payung dan topi' },
      { id: 'D', text: 'Tidak keluar rumah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada aturan If-Then-Else, bagian Else (Jika Tidak) dijalankan kalau syarat tidak terpenuhi. Karena tidak hujan, maka yang dijalankan adalah "pakai topi saja".',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Percabangan Bersarang (Nested If)',
    elemen: 'Logika Kontrol Lanjutan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Sebuah mesin kuis memiliki aturan hadiah bertingkat (Nested If) seperti ini:\n• Jika skor minimal 90, dapat Bintang Emas.\n• Jika tidak, cek lagi: jika skor minimal 60, dapat Bintang Perak.\n• Jika kurang dari 60, dapat Semangat Lagi.\nLani mendapat skor 75. Hadiah apa yang diterima Lani?',
    options: [
      { id: 'A', text: 'Bintang Emas' },
      { id: 'B', text: 'Bintang Perak' },
      { id: 'C', text: 'Semangat Lagi' },
      { id: 'D', text: 'Tidak dapat apa-apa' },
    ],
    correctAnswer: 'B',
    explanation:
      'Skor 75 belum mencapai 90 (bukan Bintang Emas), lalu dicek ke syarat kedua: 75 sudah minimal 60. Jadi Lani mendapat Bintang Perak.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Blok Kontrol & Operator Logika',
    elemen: 'Logika Kontrol Lanjutan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgBlokKontrol,
    imageAlt: 'Blok Repeat Until dengan If-Then-Else dan operator AND',
    imageCaption: 'Gambar 2. Susunan Blok Kode Repeat Until, If-Then-Else, dan AND',
    text: 'Perhatikan Gambar 2! Pada kotak hijau tertulis "value1 AND value2" (syarat 1 DAN syarat 2). Kapan karakter akan menjalankan blok biru (move 10 steps dan turn 15 degrees)?',
    options: [
      { id: 'A', text: 'Hanya jika syarat 1 dan syarat 2 KEDUANYA benar' },
      { id: 'B', text: 'Jika kedua syarat salah semua' },
      { id: 'C', text: 'Setiap kali tombol matikan komputer ditekan' },
      { id: 'D', text: 'Blok biru tidak pernah bisa berjalan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kata "AND" berarti DAN. Supaya syarat dengan AND bernilai benar, kedua syarat di kiri dan kanannya harus sama-sama benar.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Perulangan Bersarang (Nested Loop)',
    elemen: 'Logika Kontrol Lanjutan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Riko membuat perintah perulangan di dalam perulangan (Nested Loop) untuk karakter kelinci:\nUlangi 3 kali:\n   Ulangi 2 kali:\n      Lompat ke depan!\nBerapa kali kelinci itu melompat semuanya?',
    options: [
      { id: 'A', text: '2 kali' },
      { id: 'B', text: '3 kali' },
      { id: 'C', text: '5 kali' },
      { id: 'D', text: '6 kali' },
    ],
    correctAnswer: 'D',
    explanation:
      'Dalam 1 kali ulangan luar, kelinci melompat 2 kali. Karena diulang sebanyak 3 kali, maka total lompatannya adalah 3 × 2 = 6 kali.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Penggunaan Variabel',
    elemen: 'Variabel & Interaksi',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Saat bermain gim di komputer, angka poin kita bisa bertambah dan sisa waktu bisa berkurang setiap detik. Tempat di dalam program untuk menyimpan angka yang bisa berubah-ubah itu disebut...',
    options: [
      { id: 'A', text: 'Variabel' },
      { id: 'B', text: 'Gambar latar' },
      { id: 'C', text: 'Suara musik' },
      { id: 'D', text: 'Mouse' },
    ],
    correctAnswer: 'A',
    explanation:
      'Variabel adalah kotak penyimpan data (seperti angka skor atau sisa waktu) yang nilainya bisa berubah selama permainan berlangsung.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Variabel & Input Pengguna (Ask & Wait)',
    elemen: 'Variabel & Interaksi',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgVariabelGim,
    imageAlt: 'Layar gim robot dengan SKOR 25, WAKTU 45, dan kotak ketik Siapa namamu?',
    imageCaption: 'Gambar 3. Layar Gim dengan Variabel Skor, Waktu, dan Kotak Ketik Nama',
    text: 'Lihat Gambar 3! Di layar ada robot bertanya "Siapa namamu?" dan muncul kotak di bawah untuk mengetik nama. Blok kode apa yang dipakai untuk bertanya dan menunggu pemain mengetik jawaban?',
    options: [
      { id: 'A', text: 'Ask "Siapa namamu?" and wait (Tanya dan tunggu)' },
      { id: 'B', text: 'Play sound (Putar suara)' },
      { id: 'C', text: 'Hide sprite (Sembunyikan karakter)' },
      { id: 'D', text: 'Turn 15 degrees (Putar 15 derajat)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Blok "Ask ... and wait" digunakan agar karakter mengajukan pertanyaan di layar dan menunggu sampai pemain selesai mengetik lalu menekan Kirim/Enter.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Perubahan Nilai Variabel',
    elemen: 'Variabel & Interaksi',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    text: 'Di awal permainan, variabel "Skor" bernilai 0. Jika menangkap bintang, Skor bertambah +10. Jika menyentuh batu, Skor berkurang -5. Ani berhasil menangkap 2 bintang dan menyentuh 1 batu. Berapa Skor Ani sekarang?',
    options: [
      { id: 'A', text: '10' },
      { id: 'B', text: '15' },
      { id: 'C', text: '20' },
      { id: 'D', text: '25' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menangkap 2 bintang = 10 + 10 = 20. Menyentuh 1 batu = 20 - 5 = 15. Jadi nilai variabel Skor Ani adalah 15.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Broadcast Antar-Objek',
    elemen: 'Variabel & Interaksi',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Dalam sebuah gim, ketika tombol "MULAI" diklik, kita ingin karakter kucing langsung muncul dan musik langsung berbunyi. Cara karakter tombol mengirim sinyal pesan ke karakter kucing dan musik adalah memakai blok...',
    options: [
      { id: 'A', text: 'Broadcast (Kirim pesan)' },
      { id: 'B', text: 'Delete variable (Hapus variabel)' },
      { id: 'C', text: 'Stop all (Hentikan semua)' },
      { id: 'D', text: 'Switch costume (Ganti baju)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Blok Broadcast (kirim pesan) berguna untuk memberi sinyal kepada objek lain agar melakukan tugasnya saat pesan tersebut diterima.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Perancangan Storyboard',
    elemen: 'Proyek Mini',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgStoryboard,
    imageAlt: 'Storyboard 4 adegan rancangan kuis pengetahuan',
    imageCaption: 'Gambar 4. Storyboard (Papan Cerita) Gim Kuis Edukasi',
    text: 'Perhatikan Gambar 4! Pada "ADEGAN 3: UMPAN BALIK", apa yang terjadi ketika pemain berhasil menjawab soal kuis dengan tepat?',
    options: [
      { id: 'A', text: 'Permainan langsung keluar dan mati' },
      { id: 'B', text: 'Muncul tanda centang hijau "Benar!" dan skor bertambah +10' },
      { id: 'C', text: 'Pemain disuruh mengetik ulang namanya' },
      { id: 'D', text: 'Trofi juara langsung hilang dari layar' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada kotak Adegan 3 di Gambar 4 terlihat jelas gambar centang hijau bertuliskan "Benar!" dan "+10 SKOR" sebagai umpan balik atas jawaban pemain.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Pembuatan Gim/Kuis Edukasi',
    elemen: 'Proyek Mini',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Sebelum membuat gim kuis di komputer, Dika menggambar urutan tampilan layar dari halaman pembuka, halaman soal, sampai halaman skor akhir seperti pada Gambar 4. Rancangan urutan adegan bergambar itu disebut...',
    options: [
      { id: 'A', text: 'Storyboard' },
      { id: 'B', text: 'Debugging' },
      { id: 'C', text: 'Operator NOT' },
      { id: 'D', text: 'Machine Learning' },
    ],
    correctAnswer: 'A',
    explanation:
      'Storyboard (papan cerita) adalah sketsa gambar berurutan yang dipakai untuk merencanakan tampilan dan alur cerita sebelum membuat program.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Debugging Proyek',
    elemen: 'Proyek Mini',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Tino mencoba memainkan gim buatannya sendiri. Ternyata saat menjawab benar, angkanya malah berkurang, bukan bertambah! Lalu Tino mengecek blok kodenya dan mengganti "-10" menjadi "+10". Kegiatan mencari dan memperbaiki kesalahan pada program seperti yang dilakukan Tino disebut...',
    options: [
      { id: 'A', text: 'Debugging' },
      { id: 'B', text: 'Presentasi' },
      { id: 'C', text: 'Broadcast' },
      { id: 'D', text: 'Abstraksi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Bug adalah kesalahan pada program, sedangkan Debugging adalah kegiatan mencari dan memperbaiki kesalahan tersebut supaya program berjalan benar.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Pengenalan Machine Learning',
    elemen: 'Dasar AI & Etika Digital',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgMachineLearning,
    imageAlt: 'Alur kerja Machine Learning dari Data Latih apel dan jeruk ke Model AI lalu Prediksi',
    imageCaption: 'Gambar 5. Cara Kerja Machine Learning Sederhana',
    text: 'Perhatikan Gambar 5! Mengapa komputer AI bisa menebak gambar buah di sebelah kanan adalah "APEL 96%"?',
    options: [
      { id: 'A', text: 'Karena Model AI sudah belajar mengenali ciri apel dan jeruk dari kotak DATA LATIH' },
      { id: 'B', text: 'Karena gambarnya dicetak di kertas terlebih dahulu' },
      { id: 'C', text: 'Karena ada orang di dalam layar komputer yang mengetikkan jawabannya' },
      { id: 'D', text: 'Karena semua buah di dunia warnanya selalu merah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dalam Machine Learning (Pembelajaran Mesin), Model AI belajar pola bentuk dan warna dari contoh-contoh di Data Latih sehingga bisa menebak gambar baru.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Program Aturan Tetap vs AI Berbasis Data',
    elemen: 'Dasar AI & Etika Digital',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Mana contoh alat atau program yang merupakan Kecerdasan Artifisial (AI) yang belajar dari banyak data, bukan sekadar hitungan aturan tetap?',
    options: [
      { id: 'A', text: 'Aplikasi kamera yang bisa mengenali wajah pemilik ponsel' },
      { id: 'B', text: 'Kalkulator biasa yang hanya menghitung 2 + 3 = 5' },
      { id: 'C', text: 'Jam dinding baterai yang berputar tiap detik' },
      { id: 'D', text: 'Sakelar lampu kamar saat ditekan menyala atau mati' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pengenal wajah belajar dari data foto wajah agar bisa mengenali pemilik ponsel. Kalkulator, jam dinding, dan sakelar hanya mengikuti aturan tetap yang sederhana.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Keamanan Data & Etika Digital',
    elemen: 'Dasar AI & Etika Digital',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Ketika menggunakan internet atau aplikasi AI di komputer, data mana yang TIDAK BOLEH sembarangan dibagikan kepada orang asing atau situs yang tidak dikenal?',
    options: [
      { id: 'A', text: 'Warna kesukaan kita (misalnya biru)' },
      { id: 'B', text: 'Kata sandi (password), alamat rumah, dan nomor telepon orang tua' },
      { id: 'C', text: 'Nama hewan favorit seperti kucing' },
      { id: 'D', text: 'Judul buku cerita yang paling disukai' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kata sandi, alamat rumah, dan nomor telepon adalah data pribadi rahasia. Menjaga kerahasiaan data pribadi membuat kita tetap aman di dunia digital.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL: ID 19 - 21)
  // Setiap soal punya 3 pilihan jawaban, bisa lebih dari 1 jawaban benar
  // =========================================================================
  {
    id: 19,
    type: 'pgk',
    topic: 'Pilar Berpikir Komputasional',
    elemen: 'Berpikir Komputasional',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Pagi ini Mira bersiap berangkat ke sekolah. Pilihlah pernyataan yang BENAR tentang contoh Berpikir Komputasional yang dilakukan Mira! (Boleh pilih lebih dari 1 jawaban)',
    options: [
      {
        id: 'A',
        text: 'Mengikuti urutan langkah yang rapi: bangun, mandi, sarapan, lalu memakai seragam (Algoritma).',
      },
      {
        id: 'B',
        text: 'Membagi tugas piket kelas menjadi menyapu lantai, menghapus papan, dan merapikan meja (Dekomposisi).',
      },
      {
        id: 'C',
        text: 'Berangkat ke sekolah tanpa membawa buku pelajaran sama sekali agar tas ringan.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'A benar karena menyusun langkah berurutan adalah Algoritma.\nB benar karena membagi tugas besar menjadi tugas-tugas kecil adalah Dekomposisi.\nC salah karena melupakan buku pelajaran bukan tindakan yang tepat.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Analisis Blok Kontrol & Operator Logika',
    elemen: 'Logika Kontrol Lanjutan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgBlokKontrol,
    imageAlt: 'Blok Repeat Until dengan If-Then-Else dan operator AND',
    imageCaption: 'Gambar 2. Susunan Blok Kode Repeat Until, If-Then-Else, dan AND',
    text: 'Perhatikan kembali susunan blok warna-warni pada Gambar 2! Pilihlah pernyataan yang BENAR mengenai fungsi blok-blok tersebut! (Boleh pilih lebih dari 1 jawaban)',
    options: [
      {
        id: 'A',
        text: 'Blok oranye "Repeat Until" berguna untuk mengulang perintah terus-menerus sampai syarat berhenti tercapai.',
      },
      {
        id: 'B',
        text: 'Jika syarat di blok "If" tidak terpenuhi, karakter akan menjalankan perintah di bagian "Else" (blok ungu: say Hello!).',
      },
      {
        id: 'C',
        text: 'Blok ungu "say Hello! for 2 secs" berfungsi untuk mematikan layar komputer.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'A benar: Repeat Until mengulang blok di dalamnya sampai kondisi terpenuhi.\nB benar: Jika syarat If salah, program otomatis menjalankan bagian Else (blok ungu).\nC salah: "say Hello! for 2 secs" hanya menampilkan balon bicara "Hello!" selama 2 detik.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Debugging & Pengujian Proyek Mini',
    elemen: 'Proyek Mini',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Setelah selesai membuat gim kuis di sekolah, kelompok Nia ingin mengecek apakah gimnya sudah bagus sebelum dipresentasikan. Pilihlah tindakan yang TEPAT untuk mengecek gim (debugging)! (Boleh pilih lebih dari 1 jawaban)',
    options: [
      {
        id: 'A',
        text: 'Mencoba menekan semua tombol yang ada untuk memastikan tidak ada tombol yang macet.',
      },
      {
        id: 'B',
        text: 'Mencoba menjawab benar dan menjawab salah untuk melihat apakah skornya berubah dengan tepat.',
      },
      {
        id: 'C',
        text: 'Langsung menutup komputer tanpa mencoba gimnya sama sekali.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'A dan B benar karena menguji tombol dan menguji skor membantu kita menemukan kesalahan (bug) lebih awal. C salah karena gim harus diuji terlebih dahulu.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL: ID 22 - 30)
  // Setiap soal memiliki 3 pernyataan Benar / Salah
  // =========================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Analisis Flowchart Algoritma',
    elemen: 'Berpikir Komputasional',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    imageUrl: imgFlowchart,
    imageAlt: 'Flowchart kelulusan dengan syarat nilai >= 60',
    imageCaption: 'Gambar 1. Flowchart (Diagram Alir) Menentukan Kelulusan',
    text: 'Lihat Gambar 1 (Flowchart Kelulusan)! Tentukan apakah pernyataan berikut Benar atau Salah:',
    statements: [
      {
        id: 's1',
        text: 'Kotak oval hijau bertuliskan START adalah tanda dimulainya program.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika siswa mendapat nilai 40, maka hasilnya adalah LULUS.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Jika siswa mendapat nilai tepat 60, maka cabang yang dipilih adalah YA (LULUS).',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. START menandakan awal program dimulai (BENAR).\n2. Nilai 40 kurang dari 60, sehingga masuk cabang TIDAK yaitu REMEDIAL (SALAH).\n3. Tanda >= artinya lebih besar atau sama dengan, jadi nilai 60 sudah lulus (BENAR).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Perulangan & Operator Logika',
    elemen: 'Logika Kontrol Lanjutan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Dalam koding ada tiga kata bantu logika: AND (Dan), OR (Atau), dan NOT (Bukan). Tentukan apakah pernyataan berikut Benar atau Salah:',
    statements: [
      {
        id: 's1',
        text: 'Pada syarat OR (Atau), hadiah tetap diberikan jika minimal salah satu syaratnya terpenuhi.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kata NOT (Bukan) berguna untuk membalik arti syarat, misalnya "bukan hujan" berarti cuaca tidak hujan.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Pada syarat AND (Dan), kalau satu syarat benar dan satu lagi salah, hasilnya tetap dianggap benar semua.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. OR cukup salah satu syarat saja yang benar (BENAR).\n2. NOT membalikkan arti pernyataan (BENAR).\n3. AND mewajibkan kedua syarat benar semua, kalau ada satu salah maka hasilnya salah (SALAH).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Variabel & Interaksi Input (Ask & Wait)',
    elemen: 'Variabel & Interaksi',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgVariabelGim,
    imageAlt: 'Layar gim robot dengan SKOR 25, WAKTU 45, dan kotak ketik Siapa namamu?',
    imageCaption: 'Gambar 3. Layar Gim dengan Variabel Skor, Waktu, dan Kotak Ketik Nama',
    text: 'Perhatikan kembali Gambar 3! Tentukan Benar atau Salah pernyataan mengenai variabel dan input pada layar gim tersebut:',
    statements: [
      {
        id: 's1',
        text: 'Di sudut kiri atas terdapat variabel SKOR yang saat ini bernilai 25.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Di sudut kanan atas terdapat variabel WAKTU yang saat ini bernilai 45.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Pemain tidak bisa mengetikkan namanya sama sekali pada kotak di bagian bawah layar.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Lencana oranye di kiri atas menunjukkan SKOR: 25 (BENAR).\n2. Lencana biru di kanan atas menunjukkan WAKTU: 45 (BENAR).\n3. Di bawah layar terdapat kolom "Ketik nama di sini..." dan tombol Kirim agar pemain bisa mengetik namanya (SALAH).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Broadcast Antar-Objek',
    elemen: 'Variabel & Interaksi',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Dalam gim balap mobil, ketika bendera finis disentuh, mobil mengirim pesan Broadcast "menang" ke layar piala dan pengeras suara. Tentukan Benar atau Salah pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Pesan Broadcast "menang" bisa diterima oleh layar piala dan pengeras suara secara bersamaan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Supaya layar piala mau muncul saat menerima pesan, kita pasang blok "When I receive [menang]" (Saat saya menerima menang).',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Broadcast hanya bisa dipakai untuk mematikan komputer dan tidak bisa menghubungkan dua gambar/karakter.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Satu pesan Broadcast bisa didengar oleh banyak objek sekaligus (BENAR).\n2. Blok "When I receive" dipakai objek penerima untuk merespons pesan (BENAR).\n3. Broadcast memang dirancang khusus untuk menghubungkan komunikasi antar-objek dalam gim (SALAH).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Perancangan Proyek Mini & Storyboard',
    elemen: 'Proyek Mini',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgStoryboard,
    imageAlt: 'Storyboard 4 adegan rancangan kuis pengetahuan',
    imageCaption: 'Gambar 4. Storyboard (Papan Cerita) Gim Kuis Edukasi',
    text: 'Lihat kembali Gambar 4 (Storyboard Kuis Pengetahuan)! Tentukan Benar atau Salah untuk setiap pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Pada Adegan 1 (Layar Pembuka), terdapat tombol MULAI untuk memulai permainan kuis.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Pada Adegan 2 (Soal Kuis), terdapat karakter siswa yang mengajukan pertanyaan dengan pilihan A, B, dan C.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Pada Adegan 4 (Skor Akhir), pemain hanya melihat layar kosong tanpa tulisan skor sama sekali.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Adegan 1 menampilkan judul kuis dan tombol MULAI (BENAR).\n2. Adegan 2 menampilkan anak bertanya "Apa ibu kota Indonesia?" dengan tombol A, B, C (BENAR).\n3. Adegan 4 justru menampilkan gambar piala dan tulisan "Selamat! Skor Kamu: 90" serta tombol Main Lagi (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Presentasi Karya Proyek Mini',
    elemen: 'Proyek Mini',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Kelompok Rara akan maju ke depan kelas untuk mempresentasikan karya gim edukasi buatan mereka. Tentukan Benar atau Salah sikap yang baik saat presentasi:',
    statements: [
      {
        id: 's1',
        text: 'Menjelaskan nama gim, cara memainkannya, dan pesan belajar yang ada di dalam gim dengan suara yang jelas.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mendengarkan saran dari teman dan ibu guru dengan ramah supaya gimnya bisa dibuat lebih bagus lagi.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Marah-marah kepada teman jika ada yang memberikan saran perbaikan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Saat presentasi, penting menjelaskan tujuan dan cara main karya kita dengan jelas (BENAR).\n2. Saran dari teman dan guru membantu karya kita makin baik (BENAR).\n3. Kita harus bersikap sopan dan tidak marah saat menerima masukan (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Program Aturan Tetap vs AI Berbasis Data',
    elemen: 'Dasar AI & Etika Digital',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Tentukan Benar atau Salah mengenai perbedaan program komputer biasa (aturan tetap) dengan Kecerdasan Artifisial (AI) yang belajar dari data:',
    statements: [
      {
        id: 's1',
        text: 'Program aturan tetap (seperti kalkulator) hanya bekerja sesuai rumus pasti yang sudah ditulis oleh pembuatnya.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'AI berbasis data bisa belajar mengenali gambar atau suara setelah dilatih dengan banyak contoh data.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jam weker biasa di meja belajar bisa belajar sendiri mengenali wajah kita tanpa kamera dan tanpa data.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Program aturan tetap menjalankan perintah yang sudah ditentukan secara pasti (BENAR).\n2. AI belajar menemukan pola dari ribuan contoh data (BENAR).\n3. Jam weker biasa tidak memiliki sensor maupun kemampuan AI belajar dari data (SALAH).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Etika Digital & Keamanan Data',
    elemen: 'Dasar AI & Etika Digital',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Kita harus selalu bersikap jujur, sopan, dan aman saat memakai internet maupun AI. Tentukan Benar atau Salah sikap berikut:',
    statements: [
      {
        id: 's1',
        text: 'Selalu mengecek ulang jawaban dari AI dengan buku pelajaran atau bertanya kepada guru karena AI kadang bisa salah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Meminta izin terlebih dahulu sebelum mengambil atau memajang foto teman di internet.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Menulis kata-kata kasar atau mengejek teman saat memberi komentar di internet itu boleh saja.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. AI tidak selalu 100% benar, jadi kita perlu memeriksa kembali jawabannya (BENAR).\n2. Meminta izin sebelum mengunggah foto orang lain adalah bentuk menghargai privasi (BENAR).\n3. Di dunia digital kita tetap wajib berkata sopan dan tidak mengejek orang lain (SALAH).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Latihan Data pada Machine Learning',
    elemen: 'Dasar AI & Etika Digital',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgMachineLearning,
    imageAlt: 'Alur kerja Machine Learning dari Data Latih apel dan jeruk ke Model AI lalu Prediksi',
    imageCaption: 'Gambar 5. Cara Kerja Machine Learning Sederhana',
    text: 'Perhatikan lagi Gambar 5 tentang belajar mesin (Machine Learning)! Tentukan Benar atau Salah untuk pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Di kotak DATA LATIH terdapat contoh gambar buah APEL dan buah JERUK agar Model AI bisa belajar membedakannya.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika kita hanya memasukkan gambar APEL saja tanpa gambar JERUK, maka Model AI tidak akan mengenal buah JERUK.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Semakin sedikit contoh gambar yang diberikan saat latihan, maka tebakan AI akan selalu menjadi paling pintar.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Kotak Data Latih memang berisi gambar Apel dan Jeruk sebagai bahan belajar AI (BENAR).\n2. AI hanya mengenal benda yang pernah dicontohkan di Data Latih (BENAR).\n3. Justru semakin banyak dan beragam contoh Data Latih yang baik, tebakan AI menjadi semakin pintar dan tepat (SALAH).',
  },
];
