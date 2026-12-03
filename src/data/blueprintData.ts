import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 6) Mata Pelajaran Koding dan KKA
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Koding dan KKA
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian dekomposisi sebagai langkah memecah tugas besar menjadi bagian-bagian kecil.',
    indikatorSoal:
      'Disajikan cerita pembagian tugas persiapan pentas seni kelas 6, peserta didik dapat memilih istilah berpikir komputasional yang tepat (Dekomposisi).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali dan melanjutkan pola gerakan berulang secara sederhana.',
    indikatorSoal:
      'Disajikan urutan pola gerakan tepuk tangan dan lompat secara berulang, peserta didik dapat menentukan gerakan selanjutnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memahami konsep abstraksi dengan memilih informasi yang penting saja.',
    indikatorSoal:
      'Disajikan cerita menggambar peta jalan sederhana tanpa detail hiasan yang tidak diperlukan, peserta didik dapat mengidentifikasi konsep Abstraksi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat membaca alur diagram alir (flowchart) sederhana.',
    indikatorSoal:
      'Disajikan gambar flowchart kelulusan (syarat nilai >= 60) dengan nilai input 75, peserta didik dapat menentukan hasil yang tampil di layar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Logika Kontrol Lanjutan',
    tujuanPembelajaran:
      'Peserta didik dapat memahami cara kerja percabangan If-Then-Else dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan aturan sederhana If (hujan) Then (bawa payung) Else (pakai topi) saat cuaca cerah, peserta didik dapat menentukan tindakan yang dilakukan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Logika Kontrol Lanjutan',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan hasil dari aturan percabangan bertingkat (Nested If).',
    indikatorSoal:
      'Disajikan aturan hadiah bintang bertingkat berdasarkan skor kuis (90 dan 60), peserta didik dapat menentukan hadiah untuk skor 75.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Logika Kontrol Lanjutan',
    tujuanPembelajaran:
      'Peserta didik dapat memahami syarat operator logika AND pada blok kendali visual.',
    indikatorSoal:
      'Disajikan gambar susunan blok kontrol dengan syarat operator AND, peserta didik dapat menentukan kapan blok aksi biru dijalankan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Logika Kontrol Lanjutan',
    tujuanPembelajaran:
      'Peserta didik dapat menghitung hasil perulangan di dalam perulangan (Nested Loop) sederhana.',
    indikatorSoal:
      'Disajikan perintah lompat kelinci dengan perulangan 3 kali di luar dan 2 kali di dalam, peserta didik dapat menghitung jumlah seluruh lompatan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Variabel & Interaksi',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal fungsi variabel sebagai wadah penyimpan data yang dapat berubah.',
    indikatorSoal:
      'Disajikan deskripsi angka poin dan waktu dalam gim yang terus berubah, peserta didik dapat menyebutkan nama fitur penyimpannya (Variabel).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Variabel & Interaksi',
    tujuanPembelajaran:
      'Peserta didik dapat memilih blok interaksi input pengguna (Ask & Wait) untuk menanyakan nama pemain.',
    indikatorSoal:
      'Disajikan gambar layar gim dengan kotak pertanyaan "Siapa namamu?", peserta didik dapat menentukan blok kode yang digunakan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Variabel & Interaksi',
    tujuanPembelajaran:
      'Peserta didik dapat menghitung perubahan nilai variabel skor dalam sebuah permainan.',
    indikatorSoal:
      'Disajikan aturan tambah skor +10 dan kurang skor -5 pada permainan tangkap bintang, peserta didik dapat menghitung skor akhir pemain.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Variabel & Interaksi',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal fungsi Broadcast untuk mengirim sinyal antar-objek.',
    indikatorSoal:
      'Disajikan kondisi saat tombol MULAI diklik agar karakter dan musik aktif bersama, peserta didik dapat memilih blok Broadcast.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Proyek Mini',
    tujuanPembelajaran:
      'Peserta didik dapat membaca informasi adegan pada gambar storyboard gim kuis.',
    indikatorSoal:
      'Disajikan gambar storyboard 4 adegan kuis pengetahuan, peserta didik dapat menjelaskan kejadian yang tampil pada Adegan 3 (Umpan Balik).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Proyek Mini',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal istilah Storyboard sebagai rancangan visual proyek mini.',
    indikatorSoal:
      'Disajikan cerita kegiatan menggambar urutan tampilan layar sebelum membuat gim kuis, peserta didik dapat menyebutkan istilahnya (Storyboard).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Proyek Mini',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal kegiatan mencari dan memperbaiki kesalahan kode (Debugging).',
    indikatorSoal:
      'Disajikan kasus siswa yang memperbaiki nilai skor salah dari -10 menjadi +10 setelah menguji gim, peserta didik dapat mengidentifikasi proses Debugging.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Dasar AI & Etika Digital',
    tujuanPembelajaran:
      'Peserta didik dapat memahami cara kerja Machine Learning sederhana dari data latih hingga prediksi.',
    indikatorSoal:
      'Disajikan gambar infografis belajar mesin (Data Latih apel & jeruk → Model AI → Prediksi), peserta didik dapat menjelaskan alasan AI dapat menebak gambar apel.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Dasar AI & Etika Digital',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan contoh aplikasi AI berbasis data dengan alat beraturan tetap.',
    indikatorSoal:
      'Disajikan beberapa pilihan alat/aplikasi sehari-hari, peserta didik dapat memilih contoh aplikasi yang memakai AI berbasis data.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Dasar AI & Etika Digital',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali jenis data pribadi rahasia yang wajib dijaga keamanannya.',
    indikatorSoal:
      'Disajikan beberapa contoh informasi diri, peserta didik dapat memilih data sensitif yang tidak boleh dibagikan sembarangan di internet.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memilih contoh penerapan Berpikir Komputasional dalam aktivitas sehari-hari siswa.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kegiatan berangkat sekolah dan piket kelas, peserta didik dapat memilih semua pernyataan Berpikir Komputasional yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Logika Kontrol Lanjutan',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali fungsi blok Repeat Until dan blok Else pada gambar susunan blok kode.',
    indikatorSoal:
      'Disajikan gambar susunan blok kontrol dan tiga pernyataan fungsinya, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Proyek Mini',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan langkah pengujian (debugging) yang tepat sebelum presentasi proyek gim.',
    indikatorSoal:
      'Disajikan tiga pilihan tindakan pengecekan gim sebelum dipresentasikan, peserta didik dapat memilih semua langkah yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memeriksa kebenaran alur keputusan pada gambar flowchart kelulusan.',
    indikatorSoal:
      'Disajikan gambar flowchart kelulusan (syarat >= 60) dan tiga pernyataan uji nilai, peserta didik dapat menentukan Benar atau Salah setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Logika Kontrol Lanjutan',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan cara kerja kata logika AND, OR, dan NOT secara sederhana.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang aturan AND, OR, dan NOT, peserta didik dapat menentukan nilai Benar atau Salah setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Variabel & Interaksi',
    tujuanPembelajaran:
      'Peserta didik dapat membaca nilai variabel dan fitur interaksi input pengguna pada gambar layar gim.',
    indikatorSoal:
      'Disajikan gambar layar gim dengan variabel SKOR, WAKTU, dan kotak ketik nama, peserta didik dapat menilai Benar atau Salah tiga pernyataan terkait.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Variabel & Interaksi',
    tujuanPembelajaran:
      'Peserta didik dapat memahami cara pengiriman dan penerimaan pesan Broadcast antar-objek.',
    indikatorSoal:
      'Disajikan cerita gim balap mobil yang mengirim pesan Broadcast ke piala dan suara, peserta didik dapat menentukan Benar atau Salah tiga pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Proyek Mini',
    tujuanPembelajaran:
      'Peserta didik dapat membaca isi setiap adegan pada gambar Storyboard gim kuis.',
    indikatorSoal:
      'Disajikan gambar Storyboard 4 adegan dan tiga deskripsi isinya, peserta didik dapat menentukan Benar atau Salah setiap deskripsi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Proyek Mini',
    tujuanPembelajaran:
      'Peserta didik dapat menunjukkan sikap yang baik dan sopan saat mempresentasikan karya di depan kelas.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang sikap saat presentasi karya gim di kelas, peserta didik dapat menentukan Benar atau Salah setiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Dasar AI & Etika Digital',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan sifat program aturan tetap dengan AI yang belajar dari data.',
    indikatorSoal:
      'Disajikan tiga pernyataan membandingkan kalkulator/jam weker dan AI berbasis data, peserta didik dapat menentukan Benar atau Salah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Dasar AI & Etika Digital',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan sikap jujur, sopan, dan aman saat menggunakan AI dan internet.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang cek ulang jawaban AI, izin foto teman, dan berkomentar sopan, peserta didik dapat menentukan Benar atau Salah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Dasar AI & Etika Digital',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pentingnya contoh Data Latih yang lengkap dan banyak pada Machine Learning.',
    indikatorSoal:
      'Disajikan gambar cara kerja Machine Learning dan tiga pernyataan tentang Data Latih apel dan jeruk, peserta didik dapat menentukan Benar atau Salah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu menerapkan konsep materi ${q.topic} dalam mata pelajaran Koding dan KKA.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (
    t.includes('dekomposisi') ||
    t.includes('pola') ||
    t.includes('abstraksi') ||
    t.includes('flowchart') ||
    t.includes('komputasional')
  ) {
    return 'Berpikir Komputasional';
  }
  if (
    t.includes('percabangan') ||
    t.includes('perulangan') ||
    t.includes('logika') ||
    t.includes('kontrol') ||
    t.includes('loop') ||
    t.includes('if')
  ) {
    return 'Logika Kontrol Lanjutan';
  }
  if (
    t.includes('variabel') ||
    t.includes('input') ||
    t.includes('ask') ||
    t.includes('broadcast') ||
    t.includes('interaksi')
  ) {
    return 'Variabel & Interaksi';
  }
  if (
    t.includes('storyboard') ||
    t.includes('gim') ||
    t.includes('kuis') ||
    t.includes('debug') ||
    t.includes('presentasi') ||
    t.includes('proyek')
  ) {
    return 'Proyek Mini';
  }
  if (
    t.includes('ai') ||
    t.includes('machine learning') ||
    t.includes('aturan tetap') ||
    t.includes('etika') ||
    t.includes('keamanan')
  ) {
    return 'Dasar AI & Etika Digital';
  }
  return 'Berpikir Komputasional';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
