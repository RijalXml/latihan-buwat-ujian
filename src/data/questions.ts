import { Question, SubjectInfo } from '../types/quiz';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'quran-hadits',
    name: "Al-Qur'an Hadits",
    shortName: 'QH',
    subtitle: 'Asesmen Sumatif Akhir Semester · Kelas VII',
    topics: [
      "Kedudukan & Fungsi Al-Qur'an dan Hadits",
      'Mencintai Al-Qur’an dan Hadits',
      'Kekuasaan & Rahmat Allah (QS. Asy-Syams & Ali Imran)',
      'Dermawan & Menjauhi Kikir (QS. Al-Lail & Hadits)',
      'Tajwid: Mad Thabi’i & Qalqalah',
    ],
    mcCount: 15,
    shortCount: 5,
    accentColor: 'blue',
  },
  {
    id: 'bahasa-indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'BINDO',
    subtitle: 'Asesmen Sumatif Akhir Semester · Kelas VII',
    topics: [
      'Teks Deskripsi & Kaidah Kebahasaan',
      'Puisi Rakyat (Pantun, Syair, Gurindam)',
      'Cerita Fantasi & Unsur Intrinsik',
      'Teks Prosedur & Kalimat Imperatif',
    ],
    mcCount: 15,
    shortCount: 5,
    accentColor: 'red',
  },
];

export const QUESTIONS: Question[] = [
  // ==========================================
  // AL-QUR'AN HADITS (15 Pilihan Ganda — posisi jawaban bervariasi + tetap diacak runtime)
  // ==========================================
  {
    id: 'qh-pg-1',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: "Kedudukan Al-Qur'an",
    prompt: "Secara bahasa (etimologi), kata Al-Qur'an berasal dari kata 'qara'a' yang berarti...",
    options: [
      { id: 'opt1', text: 'Jalan yang lurus', isCorrect: false },
      { id: 'opt2', text: 'Bacaan atau yang dibaca', isCorrect: true },
      { id: 'opt3', text: 'Peringatan bagi manusia', isCorrect: false },
      { id: 'opt4', text: 'Kumpulan cerita terdahulu', isCorrect: false },
    ],
    explanation:
      "Kata Al-Qur'an adalah bentuk mashdar dari fi'il 'qara'a - yaqra'u - qur'anan' yang secara bahasa berarti bacaan atau yang dibaca.",
  },
  {
    id: 'qh-pg-2',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: "Nama Lain Al-Qur'an",
    prompt: "Al-Qur'an berfungsi sebagai pembeda antara yang hak (benar) dan yang batil (salah). Nama lain Al-Qur'an yang sesuai dengan fungsi tersebut adalah...",
    options: [
      { id: 'opt1', text: 'Asy-Syifa', isCorrect: false },
      { id: 'opt2', text: 'Adz-Dzikr', isCorrect: false },
      { id: 'opt3', text: 'Al-Furqan', isCorrect: true },
      { id: 'opt4', text: 'Al-Huda', isCorrect: false },
    ],
    explanation:
      'Al-Furqan berarti pembeda antara kebenaran dan kebatilan, sedangkan Al-Huda (petunjuk), Asy-Syifa (obat/penawar), dan Adz-Dzikr (peringatan).',
  },
  {
    id: 'qh-pg-3',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'Pengertian Hadits',
    prompt: 'Segala perkataan, perbuatan, dan ketetapan (persetujuan) Nabi Muhammad SAW yang dijadikan sumber hukum Islam kedua disebut...',
    options: [
      { id: 'opt1', text: 'Hadits', isCorrect: true },
      { id: 'opt2', text: 'Ijma', isCorrect: false },
      { id: 'opt3', text: 'Qiyas', isCorrect: false },
      { id: 'opt4', text: 'Fatwa', isCorrect: false },
    ],
    explanation:
      'Hadits atau Sunnah meliputi ucapan (qauliyah), perbuatan (fi’liyah), dan ketetapan (taqririyah) Nabi Muhammad SAW sebagai sumber hukum kedua setelah Al-Qur’an.',
  },
  {
    id: 'qh-pg-4',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'Macam-Macam Hadits',
    prompt: 'Ketika seorang sahabat melakukan suatu perbuatan di hadapan Nabi Muhammad SAW, lalu beliau mendiamkannya dan tidak melarangnya, hal itu termasuk jenis Hadits...',
    options: [
      { id: 'opt1', text: 'Qauliyah', isCorrect: false },
      { id: 'opt2', text: "Fi'liyah", isCorrect: false },
      { id: 'opt3', text: 'Qudsiyah', isCorrect: false },
      { id: 'opt4', text: 'Taqririyah', isCorrect: true },
    ],
    explanation:
      "Hadits Taqririyah adalah ketetapan/persetujuan Nabi Muhammad SAW berupa diam atau membenarkan perbuatan sahabat. Qauliyah berupa ucapan, dan Fi'liyah berupa perbuatan Nabi.",
  },
  {
    id: 'qh-pg-5',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: "Fungsi Hadits terhadap Al-Qur'an",
    prompt: "Al-Qur'an memerintahkan shalat secara umum, lalu Hadits menjelaskan tata cara, syarat, rukun, dan jumlah rakaatnya. Fungsi Hadits terhadap Al-Qur'an pada contoh ini adalah...",
    options: [
      { id: 'opt1', text: 'Bayan at-Taqrir (menguatkan hukum yang sudah jelas)', isCorrect: false },
      { id: 'opt2', text: 'Bayan at-Tafsir (memerinci ayat yang masih global)', isCorrect: true },
      { id: 'opt3', text: 'Bayan an-Naskh (mengganti hukum terdahulu)', isCorrect: false },
      { id: 'opt4', text: 'Sumber hukum yang terpisah', isCorrect: false },
    ],
    explanation:
      "Bayan at-Tafsir berarti Hadits berfungsi menjelaskan dan memerinci ayat Al-Qur'an yang masih bersifat umum/mujmal, seperti tata cara shalat dan zakat.",
  },
  {
    id: 'qh-pg-6',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'Dalil Pedoman Hidup',
    prompt: "Dalam hadits riwayat Hakim dan Malik, Rasulullah SAW bersabda: 'Aku tinggalkan untuk kalian dua perkara yang jika kalian berpegang teguh kepadanya, kalian tidak akan tersesat selama-lamanya.' Dua perkara tersebut adalah...",
    options: [
      { id: 'opt1', text: 'Harta benda dan keturunan yang saleh', isCorrect: false },
      { id: 'opt2', text: 'Masjid dan kitab para ulama terdahulu', isCorrect: false },
      { id: 'opt3', text: "Kitabullah (Al-Qur'an) dan Sunnah Nabi-Nya", isCorrect: true },
      { id: 'opt4', text: 'Puasa sunnah dan shalat berjamaah', isCorrect: false },
    ],
    explanation:
      "Hadits 'Taraktu fiikum amraini...' menegaskan bahwa berpegang teguh kepada Kitabullah (Al-Qur'an) dan Sunnah Rasulullah SAW menjaga umat dari kesesatan.",
  },
  {
    id: 'qh-pg-7',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'QS. Asy-Syams [91]: 1-10',
    prompt: "Perhatikan potongan ayat pertama surah Asy-Syams: 'Wasy-syamsi wa dhuhaahaa'. Arti kata 'wa dhuhaahaa' adalah...",
    arabicText: 'وَالشَّمْسِ وَضُحَاهَا',
    options: [
      { id: 'opt1', text: 'Dan cahayanya di pagi hari', isCorrect: true },
      { id: 'opt2', text: 'Dan malam apabila menutupinya', isCorrect: false },
      { id: 'opt3', text: 'Dan bulan apabila mengiringinya', isCorrect: false },
      { id: 'opt4', text: 'Dan bumi serta penghamparannya', isCorrect: false },
    ],
    explanation:
      "QS. Asy-Syams ayat 1 berbunyi 'Wasy-syamsi wa dhuhaahaa' yang artinya: 'Demi matahari dan cahayanya di pagi hari.'",
  },
  {
    id: 'qh-pg-8',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'QS. Asy-Syams [91]: 9-10',
    prompt: 'Berdasarkan QS. Asy-Syams ayat 9, orang yang beruntung dan sukses di sisi Allah SWT adalah orang yang...',
    arabicText: 'قَدْ أَفْلَحَ مَنْ زَكَّاهَا',
    options: [
      { id: 'opt1', text: 'Mengumpulkan harta sebanyak-banyaknya', isCorrect: false },
      { id: 'opt2', text: 'Menguasai ilmu pengetahuan dunia semata', isCorrect: false },
      { id: 'opt3', text: 'Menyembunyikan kekurangannya dari manusia', isCorrect: false },
      { id: 'opt4', text: 'Menyucikan jiwanya dengan iman dan amal saleh', isCorrect: true },
    ],
    explanation:
      "Ayat 'Qad aflaha man zakkaahaa' berarti sungguh beruntung orang yang menyucikan jiwanya (dari syirik dan akhlak tercela), dan rugi orang yang mengotorinya.",
  },
  {
    id: 'qh-pg-9',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: "QS. Ali 'Imran [3]: 190",
    prompt: "Pada QS. Ali 'Imran ayat 190, penciptaan langit dan bumi serta pergantian malam dan siang menjadi tanda-tanda kekuasaan Allah bagi 'ulul albab'. Arti 'ulul albab' adalah...",
    arabicText: 'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ',
    options: [
      { id: 'opt1', text: 'Orang-orang yang berharta melimpah', isCorrect: false },
      { id: 'opt2', text: 'Orang-orang yang berakal sehat', isCorrect: true },
      { id: 'opt3', text: 'Orang-orang yang bepergian jauh', isCorrect: false },
      { id: 'opt4', text: 'Orang-orang yang berkuasa di bumi', isCorrect: false },
    ],
    explanation:
      "Ulul albab adalah orang-orang yang berakal sehat, mau berpikir, merenungkan ciptaan Allah, serta senantiasa berzikir kepada-Nya.",
  },
  {
    id: 'qh-pg-10',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'Hadits Rahmat Allah',
    prompt: "Dalam Hadits Riwayat Bukhari dari Abu Hurairah, Allah SWT menuliskan di sisi-Nya di atas 'Arsy sebuah ketetapan yang berbunyi: 'Inna rahmatii taghlibu ghadhabii'. Maknanya adalah...",
    options: [
      { id: 'opt1', text: 'Sesungguhnya azab-Ku lebih cepat daripada ampunan-Ku', isCorrect: false },
      { id: 'opt2', text: 'Sesungguhnya rezeki hanya diberikan kepada orang kaya', isCorrect: false },
      { id: 'opt3', text: 'Sesungguhnya rahmat-Ku mengalahkan murka-Ku', isCorrect: true },
      { id: 'opt4', text: 'Sesungguhnya doa hanya diterima pada malam hari', isCorrect: false },
    ],
    explanation:
      "Hadits Qudsi ini mengajarkan bahwa kasih sayang (rahmat) Allah jauh lebih luas dan mengalahkan murka-Nya, sehingga seorang muslim tidak boleh berputus asa dari rahmat Allah.",
  },
  {
    id: 'qh-pg-11',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'QS. Al-Lail [92]: 5-7',
    prompt: "Balasan Allah bagi orang yang gemar memberi (dermawan), bertakwa, dan membenarkan adanya pahala terbaik (surga) dalam QS. Al-Lail ayat 7 adalah...",
    arabicText: 'فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ',
    options: [
      { id: 'opt1', text: 'Diberikan kesulitan dalam segala urusannya', isCorrect: false },
      { id: 'opt2', text: 'Ditunda seluruh rezekinya hingga akhir hayat', isCorrect: false },
      { id: 'opt3', text: 'Dibebaskan dari kewajiban shalat lima waktu', isCorrect: false },
      { id: 'opt4', text: 'Dimudahkan jalannya menuju kebahagiaan/kemudahan (al-yusra)', isCorrect: true },
    ],
    explanation:
      "Pada QS. Al-Lail ayat 5-7, Allah berjanji akan memudahkan jalan menuju kemudahan/kebaikan (al-yusra) bagi orang yang dermawan dan bertakwa.",
  },
  {
    id: 'qh-pg-12',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'QS. Al-Lail [92]: 8-10',
    prompt: 'Sebaliknya, dalam QS. Al-Lail ayat 8-10, orang yang bakhil (kikir), merasa dirinya cukup (sombong), serta mendustakan pahala terbaik akan dimudahkan jalannya menuju...',
    options: [
      { id: 'opt1', text: 'Kesukaran dan kesengsaraan (al-‘usra)', isCorrect: true },
      { id: 'opt2', text: 'Kemuliaan di tengah masyarakat', isCorrect: false },
      { id: 'opt3', text: 'Ketenangan hati sepanjang waktu', isCorrect: false },
      { id: 'opt4', text: 'Pertolongan malaikat setiap pagi', isCorrect: false },
    ],
    explanation:
      "Ayat 'fasanuyassiruhu lil-‘usra' menegaskan bahwa sifat kikir dan sombong justru menuntun pelakunya menuju jalan kesukaran dan kebinasaan.",
  },
  {
    id: 'qh-pg-13',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'Hadits tentang Berinfak',
    prompt: 'Dalam hadits HR. Muslim dari Abu Hurairah, setiap pagi turun dua malaikat. Malaikat pertama berdoa untuk orang yang berinfak agar Allah memberikan...',
    options: [
      { id: 'opt1', text: 'Kebangkrutan bagi pesaing usahanya', isCorrect: false },
      { id: 'opt2', text: 'Ganti yang lebih baik bagi hartanya', isCorrect: true },
      { id: 'opt3', text: 'Pujian dari seluruh penduduk negeri', isCorrect: false },
      { id: 'opt4', text: 'Pembebasan dari menuntut ilmu', isCorrect: false },
    ],
    explanation:
      "Malaikat pertama berdoa: 'Ya Allah, berikanlah ganti kepada orang yang berinfak.' Sedangkan malaikat kedua berdoa agar orang yang menahan hartanya (kikir) ditimpa kehancuran harta.",
  },
  {
    id: 'qh-pg-14',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'Tajwid: Mad Thabi’i',
    prompt: 'Hukum bacaan Mad Thabi’i (Mad Asli) terjadi apabila ada huruf berharakat kasrah bertemu dengan huruf...',
    options: [
      { id: 'opt1', text: 'Wawu sukun (وْ)', isCorrect: false },
      { id: 'opt2', text: 'Alif mati (ا)', isCorrect: false },
      { id: 'opt3', text: 'Ya sukun (يْ)', isCorrect: true },
      { id: 'opt4', text: 'Hamzah bertasydid (ءّ)', isCorrect: false },
    ],
    explanation:
      'Syarat Mad Thabi’i ada tiga: fathah diikuti alif, kasrah diikuti ya sukun, dan dhammah diikuti wawu sukun (tanpa bertemu hamzah atau sukun setelahnya).',
  },
  {
    id: 'qh-pg-15',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    topic: 'Tajwid: Qalqalah',
    prompt: "Manakah di bawah ini yang seluruhnya merupakan huruf Qalqalah?",
    options: [
      { id: 'opt1', text: 'ي ر م ل و ن', isCorrect: false },
      { id: 'opt2', text: 'أ ح خ ع غ هـ', isCorrect: false },
      { id: 'opt3', text: 'س ش ص ض ط', isCorrect: false },
      { id: 'opt4', text: 'ق ط ب ج د', isCorrect: true },
    ],
    explanation:
      'Huruf Qalqalah berjumlah 5, biasa disingkat menjadi قُطْبُ جَدٍ (Qaf, Tha, Ba, Jim, Dal). Jika bertanda sukun atau diwaqafkan, bacaannya memantul.',
  },

  // ==========================================
  // AL-QUR'AN HADITS (5 Isian Singkat)
  // ==========================================
  {
    id: 'qh-is-1',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    topic: 'Tajwid: Panjang Mad Thabi’i',
    prompt: 'Berapa harakat panjang bacaan hukum Mad Thabi’i (Mad Asli)?',
    hint: 'Tuliskan angka dan satuannya, misalnya: 2 harakat',
    acceptedAnswers: ['2 harakat', 'dua harakat', '2', '1 alif', 'satu alif'],
    displayAnswer: '2 harakat (1 alif)',
    explanation:
      'Mad Thabi’i dibaca panjang tepat 2 harakat atau setara dengan 1 alif.',
  },
  {
    id: 'qh-is-2',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    topic: 'Macam Hadits',
    prompt: 'Hadits yang bersumber dari perkataan atau sabda Nabi Muhammad SAW disebut hadits...',
    hint: 'Satu kata (misal: ...iyah)',
    acceptedAnswers: ['qauliyah', 'qauliyyah', 'hadits qauliyah', 'hadis qauliyah', 'qouliyah'],
    displayAnswer: 'Qauliyah',
    explanation:
      'Hadits Qauliyah adalah hadits yang berasal dari perkataan/ucapan Nabi Muhammad SAW.',
  },
  {
    id: 'qh-is-3',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    topic: 'Arti Surah Al-Lail',
    prompt: "Nama surah Al-Lail diambil dari ayat pertama yang memiliki arti...",
    hint: 'Satu kata dalam bahasa Indonesia',
    acceptedAnswers: ['malam', 'waktu malam'],
    displayAnswer: 'Malam',
    explanation:
      "Al-Lail (الليل) artinya malam, sebagaimana awal ayatnya 'Wal-laili idza yaghsya' (Demi malam apabila menutupi cahaya siang).",
  },
  {
    id: 'qh-is-4',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    topic: "Nama Lain Al-Qur'an",
    prompt: "Nama lain Al-Qur'an yang artinya 'petunjuk' adalah...",
    hint: 'Diawali Al-...',
    acceptedAnswers: ['al-huda', 'al huda', 'alhuda', 'huda'],
    displayAnswer: 'Al-Huda',
    explanation:
      "Al-Huda berarti petunjuk bagi seluruh manusia dan orang-orang yang bertakwa.",
  },
  {
    id: 'qh-is-5',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    topic: 'Tajwid: Qalqalah',
    prompt: 'Apabila huruf qalqalah berharakat sukun asli di tengah kata, maka hukum bacaannya disebut Qalqalah...',
    hint: 'Sugra atau Kubra?',
    acceptedAnswers: ['sugra', 'sughra', 'qalqalah sugra', 'qalqalah sughra', 'shugra'],
    displayAnswer: 'Sugra (Sughra)',
    explanation:
      'Qalqalah Sugra (kecil) terjadi saat huruf qalqalah bersukun asli di tengah kalimat atau kata, sedangkan Qalqalah Kubra terjadi saat huruf qalqalah mati karena waqaf di akhir ayat/bacaan.',
  },

  // ==========================================
  // BAHASA INDONESIA (15 Pilihan Ganda — posisi jawaban bervariasi + tetap diacak runtime)
  // ==========================================
  {
    id: 'bi-pg-1',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Teks Deskripsi: Tujuan',
    prompt: 'Tujuan utama penulisan teks deskripsi adalah...',
    options: [
      {
        id: 'opt1',
        text: 'Menceritakan urutan peristiwa imajinatif dari awal hingga akhir cerita',
        isCorrect: false,
      },
      {
        id: 'opt2',
        text: 'Menggambarkan suatu objek secara rinci sehingga pembaca seolah-olah melihat, mendengar, dan merasakannya sendiri',
        isCorrect: true,
      },
      {
        id: 'opt3',
        text: 'Memberikan langkah-langkah berurutan untuk membuat sesuatu',
        isCorrect: false,
      },
      {
        id: 'opt4',
        text: 'Memengaruhi pembaca agar menyetujui pendapat penulis tentang isu tertentu',
        isCorrect: false,
      },
    ],
    explanation:
      'Teks deskripsi bertujuan melukiskan objek (tempat, orang, benda, suasana) sejelas-jelasnya dengan melibatkan pancaindra pembaca.',
  },
  {
    id: 'bi-pg-2',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Teks Deskripsi: Struktur',
    prompt: 'Bagian awal teks deskripsi yang berisi nama objek yang dideskripsikan, lokasi, sejarah lahirnya, atau gambaran umum disebut...',
    options: [
      { id: 'opt1', text: 'Deskripsi bagian', isCorrect: false },
      { id: 'opt2', text: 'Komplikasi', isCorrect: false },
      { id: 'opt3', text: 'Identifikasi', isCorrect: true },
      { id: 'opt4', text: 'Resolusi', isCorrect: false },
    ],
    explanation:
      'Struktur teks deskripsi terdiri atas: (1) Identifikasi/gambaran umum, (2) Deskripsi bagian (perincian objek), dan (3) Simpulan/kesan.',
  },
  {
    id: 'bi-pg-3',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Teks Deskripsi: Pancaindra',
    prompt: "Kalimat berikut: 'Semilir angin pantai membelai lembut wajahku, membawa aroma asin air laut yang menyegarkan.' Cerapan pancaindra yang paling dominan pada kalimat tersebut adalah...",
    options: [
      { id: 'opt1', text: 'Peraba dan penciuman', isCorrect: true },
      { id: 'opt2', text: 'Penglihatan dan pendengaran', isCorrect: false },
      { id: 'opt3', text: 'Pengecapan dan penglihatan', isCorrect: false },
      { id: 'opt4', text: 'Pendengaran dan pengecapan', isCorrect: false },
    ],
    explanation:
      "'Angin membelai lembut wajahku' mengaktifkan indra peraba, sedangkan 'aroma asin air laut' mengaktifkan indra penciuman.",
  },
  {
    id: 'bi-pg-4',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Kaidah Ejaan: Kata Depan vs Imbuhan',
    prompt: "Penulisan kata 'di' sebagai kata depan yang PALING TEPAT terdapat pada kalimat...",
    options: [
      { id: 'opt1', text: 'Surat undangan itu sudah di kirim kemarin sore.', isCorrect: false },
      { id: 'opt2', text: 'Kami berkumpul disekitar lapangan upacara.', isCorrect: false },
      { id: 'opt3', text: 'Sepeda baru itu di parkir tepat di depan rumah.', isCorrect: false },
      { id: 'opt4', text: 'Adik membaca buku cerita di perpustakaan sekolah.', isCorrect: true },
    ],
    explanation:
      "Kata depan 'di' (menunjukkan tempat) ditulis terpisah seperti 'di perpustakaan' dan 'di depan', sedangkan imbuhan kata kerja pasif 'di-' ditulis serangkai ('dikirim', 'diparkir').",
  },
  {
    id: 'bi-pg-5',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Majas Personifikasi',
    prompt: 'Manakah kalimat di bawah ini yang menggunakan majas personifikasi?',
    options: [
      { id: 'opt1', text: 'Pasir di pantai itu putih bersih bagaikan tepung terigu.', isCorrect: false },
      { id: 'opt2', text: 'Ombak laut berkejar-kejaran menyapa bibir pantai saat senja.', isCorrect: true },
      { id: 'opt3', text: 'Suasana taman kota pagi ini sangat ramai oleh pengunjung.', isCorrect: false },
      { id: 'opt4', text: 'Ayah membawa dua buah tas ransel berwarna cokelat tua.', isCorrect: false },
    ],
    explanation:
      "Personifikasi memberikan sifat manusia kepada benda mati ('ombak berkejar-kejaran menyapa'). Sedangkan 'bagaikan tepung terigu' adalah majas asosiasi/simile.",
  },
  {
    id: 'bi-pg-6',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Puisi Rakyat: Pantun',
    prompt: 'Berikut ini yang BUKAN merupakan ciri-ciri pantun adalah...',
    options: [
      { id: 'opt1', text: 'Satu bait terdiri atas empat baris', isCorrect: false },
      { id: 'opt2', text: 'Memiliki pola rima akhir a-b-a-b', isCorrect: false },
      { id: 'opt3', text: 'Semua barisnya (baris 1 sampai 4) merupakan isi', isCorrect: true },
      { id: 'opt4', text: 'Setiap baris terdiri atas 8 sampai 12 suku kata', isCorrect: false },
    ],
    explanation:
      'Pada pantun, baris 1–2 adalah sampiran dan baris 3–4 adalah isi. Semua baris berupa isi merupakan ciri khas syair, bukan pantun.',
  },
  {
    id: 'bi-pg-7',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Puisi Rakyat: Gurindam',
    prompt: "Perhatikan kutipan puisi rakyat berikut:\n'Barang siapa tiada memegang agama,\nsekali-kali tiada boleh dibilangkan nama.'\nJenis puisi rakyat tersebut adalah...",
    options: [
      { id: 'opt1', text: 'Gurindam', isCorrect: true },
      { id: 'opt2', text: 'Pantun nasihat', isCorrect: false },
      { id: 'opt3', text: 'Syair agama', isCorrect: false },
      { id: 'opt4', text: 'Karmina', isCorrect: false },
    ],
    explanation:
      'Gurindam terdiri atas 2 baris dalam satu bait, bersajak a-a, dan berisi hubungan sebab-akibat (baris 1 syarat/sebab, baris 2 jawaban/akibat).',
  },
  {
    id: 'bi-pg-8',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Puisi Rakyat: Syair',
    prompt: 'Pola rima akhir yang benar pada satu bait syair klasik adalah...',
    options: [
      { id: 'opt1', text: 'a-b-a-b', isCorrect: false },
      { id: 'opt2', text: 'a-b-b-a', isCorrect: false },
      { id: 'opt3', text: 'a-a-b-b', isCorrect: false },
      { id: 'opt4', text: 'a-a-a-a', isCorrect: true },
    ],
    explanation:
      'Syair memiliki 4 baris per bait, seluruh baris merupakan isi (tanpa sampiran), dan berpola rima sama di setiap baris yaitu a-a-a-a.',
  },
  {
    id: 'bi-pg-9',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Cerita Fantasi: Ciri Umum',
    prompt: 'Ciri khas utama yang membedakan cerita fantasi dengan cerita realistis sehari-hari adalah...',
    options: [
      { id: 'opt1', text: 'Selalu ditulis dalam bentuk dialog drama tanpa narasi', isCorrect: false },
      { id: 'opt2', text: 'Mengandung keajaiban, keanehan, atau kemisteriusan yang tidak terjadi di dunia nyata', isCorrect: true },
      { id: 'opt3', text: 'Hanya menceritakan kisah sejarah kerajaan Nusantara', isCorrect: false },
      { id: 'opt4', text: 'Tidak memiliki konflik maupun penyelesaian masalah', isCorrect: false },
    ],
    explanation:
      'Cerita fantasi menonjolkan unsur keajaiban/imajinasi penulis yang melampaui batas logika dunia nyata, seperti sihir, dimensi lain, atau benda ajaib.',
  },
  {
    id: 'bi-pg-10',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Cerita Fantasi: Struktur',
    prompt: 'Dalam struktur teks cerita fantasi, bagian ketika tokoh utama menghadapi masalah puncak hingga pertentangan semakin memanas disebut...',
    options: [
      { id: 'opt1', text: 'Orientasi', isCorrect: false },
      { id: 'opt2', text: 'Resolusi', isCorrect: false },
      { id: 'opt3', text: 'Komplikasi', isCorrect: true },
      { id: 'opt4', text: 'Koda', isCorrect: false },
    ],
    explanation:
      'Struktur cerita fantasi terdiri dari Orientasi (pengenalan tokoh/latar), Komplikasi (munculnya masalah hingga klimaks), dan Resolusi (penyelesaian masalah).',
  },
  {
    id: 'bi-pg-11',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Cerita Fantasi: Unsur Intrinsik',
    prompt: 'Sudut pandang yang digunakan pengarang apabila tokoh utama dalam cerita diceritakan dengan kata ganti "aku" atau "saya" adalah...',
    options: [
      { id: 'opt1', text: 'Sudut pandang orang pertama', isCorrect: true },
      { id: 'opt2', text: 'Sudut pandang orang ketiga serba tahu', isCorrect: false },
      { id: 'opt3', text: 'Sudut pandang orang ketiga pengamat', isCorrect: false },
      { id: 'opt4', text: 'Sudut pandang campuran', isCorrect: false },
    ],
    explanation:
      'Kata ganti "aku/saya" menandakan sudut pandang orang pertama (pengarang seolah terlibat langsung sebagai tokoh), sedangkan "ia/dia/nama tokoh" adalah orang ketiga.',
  },
  {
    id: 'bi-pg-12',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Cerita Fantasi: Kalimat Langsung',
    prompt: 'Penulisan kalimat langsung yang sesuai dengan Pedoman Umum Ejaan Bahasa Indonesia (EYD V) adalah...',
    options: [
      { id: 'opt1', text: 'Nata berkata, "jangan buka pintu gerbang itu sekarang!"', isCorrect: false },
      { id: 'opt2', text: '"Jangan buka pintu gerbang itu sekarang"! seru Nata.', isCorrect: false },
      { id: 'opt3', text: 'Nata berseru "Jangan buka pintu gerbang itu sekarang!"', isCorrect: false },
      { id: 'opt4', text: '"Jangan buka pintu gerbang itu sekarang!" seru Nata.', isCorrect: true },
    ],
    explanation:
      'Kalimat langsung diawali huruf kapital di dalam tanda petik, tanda seru/tanya/koma berada di dalam tanda petik penutup, dan jika pengiring di depan maka dipisah tanda koma.',
  },
  {
    id: 'bi-pg-13',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Teks Prosedur: Tujuan & Jenis',
    prompt: 'Berikut ini merupakan contoh judul teks prosedur cara melakukan atau menggunakan sesuatu, KECUALI...',
    options: [
      { id: 'opt1', text: 'Cara Memainkan Angklung dengan Teknik Kurulung', isCorrect: false },
      { id: 'opt2', text: 'Keindahan Terumbu Karang di Taman Laut Bunaken', isCorrect: true },
      { id: 'opt3', text: 'Langkah-Langkah Membuat Obat Herbal Jahe Merah', isCorrect: false },
      { id: 'opt4', text: 'Panduan Mengoperasikan Mikroskop Cahaya dengan Benar', isCorrect: false },
    ],
    explanation:
      "'Keindahan Terumbu Karang di Taman Laut Bunaken' adalah judul teks deskripsi, bukan teks prosedur yang berisi panduan langkah membuat/melakukan/menggunakan sesuatu.",
  },
  {
    id: 'bi-pg-14',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Teks Prosedur: Kebahasaan',
    prompt: "Perhatikan kalimat prosedur berikut: 'Rebuslah air bersih hingga mendidih, lalu masukkan daun pandan!' Kata 'rebuslah' dan 'masukkan' termasuk jenis kata...",
    options: [
      { id: 'opt1', text: 'Kata keterangan alat', isCorrect: false },
      { id: 'opt2', text: 'Kata hubung syarat', isCorrect: false },
      { id: 'opt3', text: 'Kata kerja imperatif (perintah)', isCorrect: true },
      { id: 'opt4', text: 'Kata sifat konkret', isCorrect: false },
    ],
    explanation:
      'Ciri utama teks prosedur adalah penggunaan kalimat perintah yang ditandai kata kerja imperatif (akhiran -kan, -i, atau partikel -lah seperti rebuslah, masukkan, aduklah).',
  },
  {
    id: 'bi-pg-15',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    topic: 'Teks Prosedur: Keterangan Cara & Alat',
    prompt: "Dalam kalimat 'Potong wortel berbentuk dadu kecil menggunakan pisau tajam secara perlahan', frasa 'menggunakan pisau tajam' merupakan...",
    options: [
      { id: 'opt1', text: 'Keterangan alat', isCorrect: true },
      { id: 'opt2', text: 'Keterangan tujuan', isCorrect: false },
      { id: 'opt3', text: 'Keterangan waktu', isCorrect: false },
      { id: 'opt4', text: 'Konjungsi temporal', isCorrect: false },
    ],
    explanation:
      "Frasa yang didahului kata 'dengan' atau 'menggunakan' diikuti benda/perkakas ('menggunakan pisau tajam') merupakan keterangan alat, sedangkan 'secara perlahan' adalah keterangan cara.",
  },

  // ==========================================
  // BAHASA INDONESIA (5 Isian Singkat)
  // ==========================================
  {
    id: 'bi-is-1',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    topic: 'Puisi Rakyat: Pantun',
    prompt: 'Dua baris pertama pada sebuah pantun yang berfungsi sebagai pengantar rima dan bunyi disebut...',
    hint: 'Satu kata',
    acceptedAnswers: ['sampiran'],
    displayAnswer: 'Sampiran',
    explanation:
      'Baris ke-1 dan ke-2 pada pantun disebut sampiran, sedangkan baris ke-3 dan ke-4 disebut isi.',
  },
  {
    id: 'bi-is-2',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    topic: 'Struktur Teks Prosedur',
    prompt: 'Bagian struktur teks prosedur yang berisi daftar benda, perkakas, dan bahan-bahan yang diperlukan beserta takarannya disebut...',
    hint: 'Dua kata dihubungkan "dan"',
    acceptedAnswers: [
      'alat dan bahan',
      'bahan dan alat',
      'alat bahan',
      'perlengkapan',
    ],
    displayAnswer: 'Alat dan bahan',
    explanation:
      'Struktur teks prosedur membuat sesuatu terdiri dari: Tujuan, Alat dan Bahan, Langkah-langkah, serta Penutup.',
  },
  {
    id: 'bi-is-3',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    topic: 'Unsur Intrinsik Cerita',
    prompt: 'Pesan moral atau ajaran kebaikan yang ingin disampaikan pengarang kepada pembaca melalui sebuah cerita disebut...',
    hint: 'Satu kata',
    acceptedAnswers: ['amanat', 'pesan moral'],
    displayAnswer: 'Amanat',
    explanation:
      'Amanat adalah pesan atau nilai moral yang disampaikan pengarang, baik secara tersurat maupun tersirat.',
  },
  {
    id: 'bi-is-4',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    topic: 'Struktur Cerita Fantasi',
    prompt: 'Bagian penutup pada struktur cerita fantasi yang berisi penyelesaian konflik atau masalah disebut...',
    hint: 'Satu kata',
    acceptedAnswers: ['resolusi', 'penyelesaian'],
    displayAnswer: 'Resolusi',
    explanation:
      'Resolusi merupakan tahap akhir konflik terselesaikan, baik berakhir bahagia (happy ending) maupun menyedihkan (sad ending).',
  },
  {
    id: 'bi-is-5',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    topic: 'Kaidah Kebahasaan Teks Prosedur',
    prompt: "Kata penghubung yang menyatakan urutan waktu, seperti 'kemudian', 'selanjutnya', dan 'setelah itu', disebut konjungsi...",
    hint: 'Konjungsi ... (kata serapan)',
    acceptedAnswers: [
      'temporal',
      'konjungsi temporal',
      'urutan',
      'konjungsi urutan',
      'kronologis',
    ],
    displayAnswer: 'Temporal',
    explanation:
      'Konjungsi temporal adalah kata penghubung yang menjelaskan urutan waktu pelaksanaan langkah, seperti kemudian, lalu, selanjutnya, dan setelah itu.',
  },
];
