import { SubjectInfo } from '../types/quiz';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'bahasa-inggris',
    name: 'Bahasa Inggris',
    shortName: 'B. Inggris',
    subtitle: 'ASAS Kelas VII · Kurikulum Merdeka',
    description:
      'Latihan interaksi harian, pengenalan diri, hobi, kuliner, deskripsi rumah, serta tata bahasa dasar kelas 7 SMP.',
    topics: [
      'Greetings & Leave-taking, Thanking & Apologizing',
      'Self Introduction & Personal Information',
      'Hobbies, Daily Activities, Culinary & Home Sweet Home',
      'Simple Present Tense, Pronouns, To Be (Am, Is, Are) & Vocabulary',
    ],
    accentColor: 'indigo',
  },
  {
    id: 'akidah-akhlak',
    name: 'Akidah Akhlak (AA)',
    shortName: 'Akidah Akhlak',
    subtitle: 'ASAS MTs Kelas VII · Kisi-Kisi Resmi 2026/2027',
    description:
      'Pendalaman dasar akidah Islam, sifat-sifat Allah SWT, akhlak terpuji-tercela, adab salat & zikir, serta keteladanan Nabi.',
    topics: [
      'Dalil, Dasar, Tujuan Akidah Islam & Hubungan Iman, Islam, Ihsan',
      'Sifat Wajib, Mustahil, dan Jaiz Allah SWT (Nafsiyah, Salbiyah, Ma’ani, Ma’nawiyah)',
      'Akhlak Terpuji (Tobat, Taat, Istiqomah, Ikhlas, Khauf) & Tercela (Riya’)',
      'Adab Salat & Zikir, serta Kisah Nabi Sulaiman AS & Nabi Yunus AS',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'seni-budaya',
    name: 'Seni Budaya',
    shortName: 'Seni Budaya',
    subtitle: 'ASAS Kelas VII · Kisi-Kisi 30 PG, 10 Isian, 5 Uraian',
    description:
      'Materi terpadu sesuai kisi-kisi resmi yang mencakup Seni Rupa, Seni Musik vokal-genre, serta Seni Tari Nusantara.',
    topics: [
      'Seni Rupa: Ragam Hias, Batik Pesisir & Keraton, Stilasi, Dusel, Pointilis, Tekstur, Warna, Komposisi',
      'Seni Musik: Jenis Suara (Tenor, Bariton, Kontralto), Pernapasan Diafragma, Artikulasi, Dangdut & Jazz',
      'Seni Tari: Unsur Wiraga-Wirama-Wirasa-Wirupa, Tari Tradisi, Kontemporer & Kreasi Baru',
    ],
    accentColor: 'amber',
  },
  {
    id: 'seni-rupa',
    name: 'Seni Rupa',
    shortName: 'Seni Rupa',
    subtitle: 'Pendalaman Domain Seni Rupa · Kisi-Kisi Kelas VII',
    description:
      'Latihan khusus pendalaman visual Seni Rupa berdasarkan kisi-kisi resmi: motif batik, teknik gambar, tekstur, warna, dan komposisi.',
    topics: [
      'Ragam Hias Flora, Geometris, Figuratif & Kombinasi Pola',
      'Batik Pekalongan vs Batik Keraton Sogan (Surakarta & Yogyakarta)',
      'Teknik Menggambar (Stilasi, Dusel, Pointilis) & Tekstur (Asli vs Semu)',
      'Tingkatan & Makna Warna (Primer, Sekunder, Tersier) serta Komposisi Bidang',
    ],
    accentColor: 'rose',
  },
];
