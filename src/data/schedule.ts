import { ExamDaySchedule } from '../types/quiz';

/**
 * Jadwal Resmi ASAS MTsN 7 Klaten Tahun Ajaran 2026/2027.
 * Disusun berurutan sesuai daftar resmi 15 mata pelajaran, dengan jadwal Rabu 2 Des 2026:
 * 1. Bahasa Inggris (07.00–09.00)
 * 2. Akidah Akhlak (09.15–10.30)
 * 3. Seni Budaya (10.45–12.00)
 */
export const ASAS_SCHEDULE_2026: ExamDaySchedule[] = [
  {
    dateIso: '2026-11-30',
    dayLabel: 'Senin, 30 November 2026',
    items: [
      {
        subjectId: 'bahasa-indonesia',
        startTime: '07.00',
        endTime: '09.00',
        durationMinutes: 120,
        recommendedMaterials: [
          'Teks Deskripsi & Majas Personifikasi/Simile',
          'Teks Puisi Rakyat (Pantun, Gurindam, Syair) & Teks Fantasi',
          'Teks Prosedur, Kalimat Imperatif & Ejaan PUEBI',
        ],
      },
      {
        subjectId: 'quran-hadits',
        startTime: '09.15',
        endTime: '10.30',
        durationMinutes: 75,
        recommendedMaterials: [
          'Kedudukan Al-Qur’an & Hadits sebagai Pedoman Hidup',
          'QS. Al-Fatihah, An-Nas, Al-Falaq, Al-Ikhlas & Kandungan Pokok',
          'Hukum Bacaan Mad Thabi’i dan Qalqalah',
        ],
      },
    ],
  },
  {
    dateIso: '2026-12-01',
    dayLabel: 'Selasa, 1 Desember 2026',
    items: [
      {
        subjectId: 'ipa',
        startTime: '07.00',
        endTime: '09.00',
        durationMinutes: 120,
        recommendedMaterials: [
          'Besaran Pokok, Turunan & Alat Ukur (SI)',
          'Zat, Wujud Materi, Perubahan Fisika & Kimia',
          'Suhu, Kalor, Pemuaian & Klasifikasi Makhluk Hidup',
        ],
      },
      {
        subjectId: 'fikih',
        startTime: '09.15',
        endTime: '10.30',
        durationMinutes: 75,
        recommendedMaterials: [
          'Alat Thaharah: 7 Air Mutlak, Air Musta’mal, 2 Qullah & Istinja',
          'Hadats Kecil/Besar, Rukun Wudhu/Tayamum & Najis (Mukhaffafah, Mutawassithah, Mughalladhah)',
          'Syarat Wajib/Sah Sholat, Rukun-Sunnah Sholat & Sholat Berjamaah (Masbuq & Muwafiq)',
        ],
      },
    ],
  },
  {
    dateIso: '2026-12-02',
    dayLabel: 'Rabu, 2 Desember 2026',
    items: [
      {
        subjectId: 'bahasa-inggris',
        startTime: '07.00',
        endTime: '09.00',
        durationMinutes: 120,
        recommendedMaterials: [
          'Greetings, Leave-taking, Thanking & Apologizing',
          'Self Introduction, Personal Information, Hobbies & Daily Activities',
          'Culinary and Me, Home Sweet Home, Simple Present Tense, Pronouns & To Be',
        ],
      },
      {
        subjectId: 'akidah-akhlak',
        startTime: '09.15',
        endTime: '10.30',
        durationMinutes: 75,
        recommendedMaterials: [
          'Dalil, Dasar, Tujuan Akidah Islam & Hubungan Iman, Islam, Ihsan',
          'Sifat Wajib (Nafsiyah, Salbiyah, Ma’ani, Ma’nawiyah), Mustahil & Jaiz Allah',
          'Akhlak Terpuji (Tobat, Taat, Istiqomah, Ikhlas, Khauf), Riya’, Adab Salat/Zikir & Kisah Nabi Sulaiman/Yunus AS',
        ],
      },
      {
        subjectId: 'seni-budaya',
        startTime: '10.45',
        endTime: '12.00',
        durationMinutes: 75,
        recommendedMaterials: [
          'Seni Rupa: Ragam Hias Flora/Geometris/Figuratif, Batik Pesisir Pekalongan & Sogan, Stilasi, Dusel, Pointilis, Tekstur & Warna',
          'Seni Musik: Jenis Suara (Tenor, Bariton, Kontralto), Pernapasan Diafragma, Artikulasi, Tempo & Genre',
          'Seni Tari: Unsur Wiraga, Wirama, Wirasa, Wirupa, Tari Tradisi, Kontemporer & Kreasi Baru',
        ],
      },
    ],
  },
  {
    dateIso: '2026-12-03',
    dayLabel: 'Kamis, 3 Desember 2026',
    items: [
      {
        subjectId: 'matematika',
        startTime: '07.00',
        endTime: '09.00',
        durationMinutes: 120,
        recommendedMaterials: [
          'Bilangan Bulat, Pecahan & Operasi Hitung Campuran',
          'Bentuk Aljabar: Koefisien, Variabel, Konstanta & Penyederhanaan',
          'Persamaan & Pertidaksamaan Linear Satu Variabel (PLSV) serta Perbandingan',
        ],
      },
      {
        subjectId: 'ski',
        startTime: '09.15',
        endTime: '10.30',
        durationMinutes: 75,
        recommendedMaterials: [
          'Kondisi Masyarakat Arab Pra-Islam (Jahiliyah)',
          'Strategi Dakwah Nabi Muhammad SAW secara Sembunyi & Terang-terangan di Makkah',
          'Hijrah ke Madinah, Piagam Madinah & Pembinaan Masyarakat',
        ],
      },
      {
        subjectId: 'pjok',
        startTime: '10.45',
        endTime: '12.00',
        durationMinutes: 75,
        recommendedMaterials: [
          'Permainan Bola Besar (Sepak Bola, Bola Voli, Bola Basket)',
          'Permainan Bola Kecil & Atletik (Lari Jarak Pendek, Lompat Jauh)',
          'Kebugaran Jasmani, Senam Lantai & Pola Hidup Sehat',
        ],
      },
    ],
  },
  {
    dateIso: '2026-12-04',
    dayLabel: 'Jumat, 4 Desember 2026',
    items: [
      {
        subjectId: 'bahasa-arab',
        startTime: '07.00',
        endTime: '08.30',
        durationMinutes: 90,
        recommendedMaterials: [
          'At-Ta’aruf (Perkenalan) & Kata Ganti (Dhamir Munfashil)',
          'Al-Marafiq Al-Madrasiyyah (Fasilitas Madrasah) & Isim Isyarah',
          'Al-Adawat Al-Madrasiyyah & Kata Tanya Dasar (Ma, Man, Aina, Hal)',
        ],
      },
      {
        subjectId: 'ips',
        startTime: '08.45',
        endTime: '10.15',
        durationMinutes: 90,
        recommendedMaterials: [
          'Kondisi Geografis Indonesia, Letak Astronomis & Pembagian Waktu',
          'Interaksi Sosial, Lembaga Sosial & Perubahan Sosial Budaya',
          'Kegiatan Ekonomi (Produksi, Distribusi, Konsumsi) & Nilai Barang',
        ],
      },
    ],
  },
  {
    dateIso: '2026-12-05',
    dayLabel: 'Sabtu, 5 Desember 2026',
    items: [
      {
        subjectId: 'pkn',
        startTime: '07.00',
        endTime: '08.30',
        durationMinutes: 90,
        recommendedMaterials: [
          'Sejarah Perumusan & Penetapan Pancasila (BPUPKI & PPKI)',
          'Norma dan Keadilan dalam Kehidupan Bermasyarakat',
          'Perumusan & Pengesahan UUD NRI Tahun 1945 serta Semangat Kebangsaan',
        ],
      },
      {
        subjectId: 'bahasa-jawa',
        startTime: '08.45',
        endTime: '10.00',
        durationMinutes: 75,
        recommendedMaterials: [
          'Unggah-Ungguh Basa (Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Inggil)',
          'Teks Narasi, Cerita Rakyat Jawa & Tembang Macapat (Pangkur / Pocung)',
          'Aksara Jawa Dasar (Carakan 20 Huruf & Sandhangan)',
        ],
      },
      {
        subjectId: 'informatika',
        startTime: '10.15',
        endTime: '11.30',
        durationMinutes: 75,
        recommendedMaterials: [
          'Berpikir Komputasional (Dekomposisi, Pengenalan Pola, Abstraksi, Algoritma)',
          'Sistem Komputer (Hardware, Software, Brainware) & Bilangan Biner',
          'Teknologi Informasi & Komunikasi, Jaringan Internet & Keamanan Digital',
        ],
      },
    ],
  },
];

function toLocalDateIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setDate(next.getDate() + days);
  return next;
}

export interface ResolvedTomorrowExam {
  schedule: ExamDaySchedule;
  targetStartDate: Date;
  isAfterAllExams: boolean;
  dayIndex: number;
}

/**
 * Menentukan jadwal "Ujian Untuk Besok" secara otomatis berdasarkan tanggal lokal saat ini.
 * Contoh: pada Selasa 1 Des 2026 -> Rabu, 2 Desember 2026 (B. Inggris, Akidah Akhlak, Seni Budaya).
 * Ketika tanggal berubah ke 2 Des 2026 -> otomatis pindah ke Kamis, 3 Desember 2026.
 */
export function getTomorrowExamSchedule(now: Date = new Date()): ResolvedTomorrowExam {
  const tomorrowIso = toLocalDateIso(addDays(now, 1));

  // Cari hari ujian pertama yang >= tanggal besok
  let matchIndex = ASAS_SCHEDULE_2026.findIndex((day) => day.dateIso >= tomorrowIso);
  let isAfterAllExams = false;

  if (matchIndex === -1) {
    // Jika seluruh pekan ujian telah lewat, tampilkan hari ujian berikutnya secara siklis atau hari pertama untuk simulasi
    matchIndex = 2; // Fallback ke Rabu, 2 Des 2026 sebagai simulasi utama
    isAfterAllExams = true;
  }

  const schedule = ASAS_SCHEDULE_2026[matchIndex];
  const firstStart = schedule.items[0]?.startTime || '07.00';
  const [hh, mm] = firstStart.split('.').map(Number);
  const [yr, mo, dy] = schedule.dateIso.split('-').map(Number);

  const targetStartDate = new Date(yr, mo - 1, dy, hh || 7, mm || 0, 0, 0);

  return {
    schedule,
    targetStartDate,
    isAfterAllExams,
    dayIndex: matchIndex,
  };
}
