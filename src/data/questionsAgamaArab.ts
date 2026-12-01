import { Question } from '../types/quiz';

export const QUESTIONS_AGAMA_ARAB: Question[] = [
  // ==========================================
  // AL-QUR'AN HADITS (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'qh-pg-1',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: "Kedudukan Al-Qur'an & Hadits",
    prompt:
      "Sumber hukum Islam yang paling utama dan pertama yang berisi wahyu Allah SWT yang diturunkan kepada Nabi Muhammad SAW melalui Malaikat Jibril adalah...",
    options: [
      { id: 'a', text: "Al-Qur'an", isCorrect: true },
      { id: 'b', text: 'Ijma’ ulama', isCorrect: false },
      { id: 'c', text: 'Qiyas', isCorrect: false },
      { id: 'd', text: 'Kitab tafsir kontemporer', isCorrect: false },
    ],
    explanation:
      "Al-Qur'an adalah kalamullah (wahyu Allah SWT) yang menjadi sumber hukum dan pedoman hidup utama umat Islam, disusul oleh Hadits/Sunnah.",
  },
  {
    id: 'qh-pg-2',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: "Fungsi Hadits terhadap Al-Qur'an",
    prompt:
      "Al-Qur'an memerintahkan umat Islam mendirikan sholat secara umum, sedangkan tata cara gerakan dan bilangan rakaatnya dijelaskan secara rinci dalam Hadits. Fungsi Hadits tersebut disebut...",
    options: [
      { id: 'a', text: 'Menghapus kewajiban ibadah', isCorrect: false },
      { id: 'b', text: "Menjelaskan dan merinci ayat Al-Qur'an yang masih bersifat global", isCorrect: true },
      { id: 'c', text: "Menggantikan posisi Al-Qur'an sepenuhnya", isCorrect: false },
      { id: 'd', text: 'Membatasi hak umat untuk beribadah', isCorrect: false },
    ],
    explanation:
      "Salah satu fungsi utama Hadits adalah bayan at-tafsir, yaitu menafsirkan dan memerinci hukum dalam Al-Qur'an yang masih bersifat umum (mujmal).",
  },
  {
    id: 'qh-pg-3',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'QS. Al-Fatihah',
    prompt:
      'Dalam QS. Al-Fatihah ayat 5 terdapat kalimat "Iyyaka na’budu wa iyyaka nasta’in" yang mengajarkan prinsip ketauhidan kepada seorang mukmin berupa...',
    options: [
      { id: 'a', text: 'Memohon bantuan kepada benda-benda keramat', isCorrect: false },
      { id: 'b', text: 'Mengandalkan kekuatan diri sendiri tanpa berdoa', isCorrect: false },
      { id: 'c', text: 'Hanya kepada Allah tempat beribadah dan memohon pertolongan', isCorrect: true },
      { id: 'd', text: 'Menyerahkan urusan dunia tanpa mau berusaha', isCorrect: false },
    ],
    explanation:
      'Ayat "Iyyaka na’budu wa iyyaka nasta’in" menegaskan tauhid uluhiyah: hanya kepada Allah kita menyembah dan hanya kepada-Nya kita memohon pertolongan.',
  },
  {
    id: 'qh-pg-4',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Al-Mu’awwidzatain (An-Nas & Al-Falaq)',
    prompt:
      'Surah An-Nas dan Surah Al-Falaq sering disebut sebagai Al-Mu’awwidzatain karena keduanya berisi tuntunan untuk...',
    options: [
      { id: 'a', text: 'Menghitung harta warisan secara adil', isCorrect: false },
      { id: 'b', text: 'Mencatat transaksi jual beli', isCorrect: false },
      { id: 'c', text: 'Menceritakan kemenangan pasukan Badar', isCorrect: false },
      { id: 'd', text: 'Memohon perlindungan kepada Allah SWT dari kejahatan makhluk dan bisikan setan', isCorrect: true },
    ],
    explanation:
      'Al-Mu’awwidzatain artinya dua surah perlindungan (Al-Falaq dan An-Nas) yang dibaca untuk memohon perlindungan Allah dari kejahatan lahir maupun batin.',
  },
  {
    id: 'qh-pg-5',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'QS. Al-Ikhlas',
    prompt:
      'Kata "Ash-Shamad" dalam QS. Al-Ikhlas ayat 2 mengandung makna bahwa Allah SWT adalah...',
    options: [
      { id: 'a', text: 'Dzat Yang Maha Bergantung kepada-Nya segala sesuatu dan tempat meminta', isCorrect: true },
      { id: 'b', text: 'Dzat Yang memiliki permulaan dan akhir', isCorrect: false },
      { id: 'c', text: 'Dzat Yang membutuhkan bantuan para malaikat', isCorrect: false },
      { id: 'd', text: 'Dzat Yang serupa dengan makhluk ciptaan-Nya', isCorrect: false },
    ],
    explanation:
      'Allahu Ash-Shamad berarti Allah adalah Tuhan tempat bergantungnya seluruh makhluk dan segala kebutuhan mereka.',
  },
  {
    id: 'qh-pg-6',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Tajwid · Mad Thabi’i',
    prompt:
      'Hukum bacaan Mad Thabi’i (Mad Asli) terjadi apabila ada huruf berharakat fathah bertemu alif sukun, kasrah bertemu ya’ sukun, atau dhammah bertemu wawu sukun. Panjang bacaan Mad Thabi’i adalah...',
    options: [
      { id: 'a', text: '1 harakat (setengah alif)', isCorrect: false },
      { id: 'b', text: '2 harakat (1 alif)', isCorrect: true },
      { id: 'c', text: '5 harakat (2,5 alif)', isCorrect: false },
      { id: 'd', text: '6 harakat (3 alif)', isCorrect: false },
    ],
    explanation:
      'Mad Thabi’i dibaca panjang tepat 2 harakat (1 alif) tanpa adanya sebab hamzah atau sukun setelahnya.',
  },
  {
    id: 'qh-pg-7',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Tajwid · Huruf Qalqalah',
    prompt:
      'Lima huruf hijaiyah yang apabila berharakat sukun dibaca memantul (Qalqalah) dapat disingkat menjadi kalimat...',
    options: [
      { id: 'a', text: 'Yanmu (ي ن م و)', isCorrect: false },
      { id: 'b', text: 'Ikhfa (ت ث ج د)', isCorrect: false },
      { id: 'c', text: 'Quthubujadin (ق ط ب ج د)', isCorrect: true },
      { id: 'd', text: 'Halqi (ء ه ع ح غ خ)', isCorrect: false },
    ],
    explanation:
      'Huruf Qalqalah ada lima: Qaf (ق), Tha’ (ط), Ba’ (ب), Jim (ج), dan Dal (د), yang disingkat Quthubujadin.',
  },
  {
    id: 'qh-pg-8',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Tajwid · Qalqalah Kubra',
    prompt:
      'Pada ayat "Qul huwallahu ahad" (QS. Al-Ikhlas: 1), huruf Dal (د) berada di akhir ayat sehingga diwaqafkan (dimatikan). Hukum bacaan pantulan yang kuat pada huruf Dal tersebut disebut...',
    options: [
      { id: 'a', text: 'Qalqalah Sugra', isCorrect: false },
      { id: 'b', text: 'Idgham Bilaghunnah', isCorrect: false },
      { id: 'c', text: 'Iqlab', isCorrect: false },
      { id: 'd', text: 'Qalqalah Kubra', isCorrect: true },
    ],
    explanation:
      'Qalqalah Kubra terjadi apabila huruf qalqalah berada di akhir bacaan/waqaf sehingga pantulannya terdengar lebih kuat dan jelas.',
  },
  {
    id: 'qh-pg-9',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Hadits Kekuasaan & Rahmat Allah',
    prompt:
      'Menurut hadits yang diriwayatkan Imam Bukhari, rahmat (kasih sayang) Allah SWT mengalahkan kemurkaan-Nya. Sikap yang tepat bagi seorang siswa kelas 7 dalam meneladani hal ini adalah...',
    options: [
      { id: 'a', text: 'Menjadi pribadi pemaaf, menyayangi sesama, dan tidak mudah berputus asa dari rahmat Allah', isCorrect: true },
      { id: 'b', text: 'Berbuat salah terus-menerus karena menganggap tidak akan dihukum', isCorrect: false },
      { id: 'c', text: 'Bersikap keras dan mudah membenci teman yang berbeda pendapat', isCorrect: false },
      { id: 'd', text: 'Menghindari ibadah wajib karena merasa sudah cukup', isCorrect: false },
    ],
    explanation:
      'Meneladani kasih sayang Allah berarti menumbuhkan empati, mudah memaafkan, sekaligus optimis bertaubat dan berbuat baik.',
  },
  {
    id: 'qh-pg-10',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Unsur-Unsur Hadits',
    prompt:
      'Dalam ilmu hadits, mata rantai perawi (orang-orang yang meriwayatkan hadits dari Nabi Muhammad SAW hingga penulis kitab hadits) disebut...',
    options: [
      { id: 'a', text: 'Matan', isCorrect: false },
      { id: 'b', text: 'Sanad', isCorrect: true },
      { id: 'c', text: 'Mukharrij', isCorrect: false },
      { id: 'd', text: 'Rijal', isCorrect: false },
    ],
    explanation:
      'Hadits memiliki tiga unsur utama: Sanad (rantai perawi), Matan (isi teks sabda Nabi), dan Rawi/Mukharrij (pencatat hadits seperti Bukhari atau Muslim).',
  },
  {
    id: 'qh-pg-11',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Pembagian Hadits',
    prompt:
      'Hadits yang berupa ucapan atau sabda yang langsung diucapkan oleh Nabi Muhammad SAW disebut hadits...',
    options: [
      { id: 'a', text: 'Fi’liyah', isCorrect: false },
      { id: 'b', text: 'Taqririyah', isCorrect: false },
      { id: 'c', text: 'Qauliyah', isCorrect: true },
      { id: 'd', text: 'Qudsiyah', isCorrect: false },
    ],
    explanation:
      'Hadits Qauliyah berasal dari kata qaul (ucapan), yakni perkataan Nabi; Fi’liyah adalah perbuatan Nabi; Taqririyah adalah ketetapan/persetujuan Nabi.',
  },
  {
    id: 'qh-pg-12',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'QS. Asy-Syams · Kekuasaan Allah',
    prompt:
      'Dalam QS. Asy-Syams ayat 1–4, Allah bersumpah dengan matahari, bulan, siang, dan malam. Hikmah penciptaan pergantian siang dan malam bagi manusia adalah...',
    options: [
      { id: 'a', text: 'Agar manusia tidur sepanjang hari tanpa bekerja', isCorrect: false },
      { id: 'b', text: 'Membuat manusia merasa takut untuk keluar rumah', isCorrect: false },
      { id: 'c', text: 'Menghilangkan pergantian musim di seluruh bumi', isCorrect: false },
      { id: 'd', text: 'Menyeimbangkan waktu manusia untuk bekerja mencari ilmu di siang hari dan beristirahat di malam hari', isCorrect: true },
    ],
    explanation:
      'Pergantian siang dan malam adalah bukti keteraturan ciptaan Allah agar manusia dapat beraktivitas di siang hari dan beristirahat memulihkan tenaga di malam hari.',
  },
  {
    id: 'qh-pg-13',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Tajwid · Mad Wajib Muttashil',
    prompt:
      'Apabila huruf Mad Thabi’i bertemu dengan huruf Hamzah (ء) dalam satu kata yang sama (seperti pada lafaz "As-Sama’"), maka hukum bacaannya adalah Mad Wajib Muttashil yang dibaca panjang...',
    options: [
      { id: 'a', text: '4 hingga 5 harakat', isCorrect: true },
      { id: 'b', text: '1 harakat saja', isCorrect: false },
      { id: 'c', text: '2 harakat tanpa pengecualian', isCorrect: false },
      { id: 'd', text: 'Dibaca pendek dan memantul', isCorrect: false },
    ],
    explanation:
      'Mad Wajib Muttashil terjadi saat mad bertemu hamzah dalam satu kata, dibaca wajib panjang 4 sampai 5 harakat.',
  },
  {
    id: 'qh-pg-14',
    subjectId: 'quran-hadits',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: "Adab Membaca Al-Qur'an",
    prompt:
      "Sebelum mulai membaca Al-Qur'an, umat Islam disunnahkan menyucikan diri terlebih dahulu serta mengawali bacaan dengan...",
    options: [
      { id: 'a', text: 'Membaca Hamdalah dan langsung menutup mushaf', isCorrect: false },
      { id: 'b', text: 'Membaca Ta’awudz (A’udzubillahi minasy-syaithanir-rajim) dan Basmalah', isCorrect: true },
      { id: 'c', text: 'Membaca dengan suara sangat cepat tanpa memperhatikan tajwid', isCorrect: false },
      { id: 'd', text: 'Meletakkan mushaf di lantai tanpa alas yang pantas', isCorrect: false },
    ],
    explanation:
      "Sesuai QS. An-Nahl: 98, apabila hendak membaca Al-Qur'an hendaknya memohon perlindungan kepada Allah dengan membaca ta’awudz, lalu basmalah dan membacanya secara tartil.",
  },
  {
    id: 'qh-is-1',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: "Fungsi Al-Qur'an",
    prompt:
      "Salah satu nama lain Al-Qur'an adalah Al-Huda yang artinya...",
    hint: 'Satu atau dua kata bahasa Indonesia.',
    acceptedAnswers: ['petunjuk', 'pedoman'],
    displayAnswer: 'Petunjuk',
    explanation:
      "Al-Huda berarti petunjuk hidup bagi seluruh manusia, terutama orang-orang yang bertakwa.",
  },
  {
    id: 'qh-is-2',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Isi Teks Hadits',
    prompt:
      'Isi atau redaksi sabda Nabi Muhammad SAW yang terdapat di dalam sebuah hadits disebut...',
    hint: 'Dimulai huruf M.',
    acceptedAnswers: ['matan', 'matan hadits'],
    displayAnswer: 'Matan',
    explanation:
      'Matan adalah isi atau redaksi berita/sabda Nabi yang terletak setelah rangkaian sanad.',
  },
  {
    id: 'qh-is-3',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Tajwid · Qalqalah Sugra',
    prompt:
      'Apabila huruf qalqalah berharakat sukun asli terletak di tengah-tengah kata atau kalimat, hukum bacaannya adalah qalqalah...',
    hint: 'Pilih: sugra atau kubra.',
    acceptedAnswers: ['sugra', 'sughra', 'qalqalah sugra', 'qalqalah sughra'],
    displayAnswer: 'Sugra',
    explanation:
      'Qalqalah Sugra (kecil) terjadi bila huruf qalqalah bersukun asli di tengah kalimat, dengan pantulan ringan.',
  },
  {
    id: 'qh-is-4',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'QS. Al-Fatihah',
    prompt:
      'Surah Al-Fatihah terdiri atas tujuh ayat yang wajib dibaca dalam sholat sehingga sering dijuluki As-Sab’ul...',
    hint: 'Satu kata: Mats...',
    acceptedAnswers: ['matsani', 'masani', 'al matsani'],
    displayAnswer: 'Matsani',
    explanation:
      'As-Sab’ul Matsani berarti tujuh ayat yang dibaca berulang-ulang dalam setiap rakaat sholat.',
  },
  {
    id: 'qh-is-5',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Hadits Taqririyah',
    prompt:
      'Hadits yang berupa sikap diam atau persetujuan Nabi Muhammad SAW ketika melihat perbuatan para sahabatnya disebut hadits...',
    hint: 'Dimulai huruf T.',
    acceptedAnswers: ['taqririyah', 'takririyah', 'hadits taqririyah'],
    displayAnswer: 'Taqririyah',
    explanation:
      'Hadits Taqririyah adalah pengakuan atau persetujuan Rasulullah SAW terhadap tindakan sahabat yang dilakukan di hadapan beliau.',
  },
  {
    id: 'qh-is-6',
    subjectId: 'quran-hadits',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Surat Makkiyah',
    prompt:
      "Surah-surah pendek di Juz 30 seperti Al-Ikhlas dan Al-Falaq yang turun sebelum peristiwa hijrah Nabi ke Madinah termasuk golongan surah...",
    hint: 'Dimulai huruf M.',
    acceptedAnswers: ['makkiyah', 'makiyah'],
    displayAnswer: 'Makkiyah',
    explanation:
      'Surah Makkiyah adalah surah yang turun sebelum Nabi hijrah ke Madinah, umumnya pendek dan bertema ketauhidan serta akhlak.',
  },

  // ==========================================
  // SKI (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'ski-pg-1',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Arab Pra-Islam',
    prompt:
      'Kondisi masyarakat Makkah sebelum kedatangan Islam disebut zaman Jahiliyah karena mereka...',
    options: [
      { id: 'a', text: 'Menyembah berhala, suka bermusuhan antarsuku, dan merendahkan derajat perempuan', isCorrect: true },
      { id: 'b', text: 'Tidak mampu berdagang dan membuat syair sastra', isCorrect: false },
      { id: 'c', text: 'Belum mengenal mata uang dan bangunan tempat tinggal', isCorrect: false },
      { id: 'd', text: 'Sudah memiliki pemerintahan kerajaan demokratis modern', isCorrect: false },
    ],
    explanation:
      'Istilah Jahiliyah merujuk pada kebodohan moral dan akidah (penyembahan berhala, perjudian, perbudakan kejam, dan peperangan antarkabilah), bukan karena tidak pandai berdagang atau bersastra.',
  },
  {
    id: 'ski-pg-2',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Dakwah Sembunyi-sembunyi',
    prompt:
      'Pada tiga tahun pertama kenabian di Makkah, Nabi Muhammad SAW berdakwah secara sembunyi-sembunyi (sirriyah) dengan menjadikan rumah seorang sahabat sebagai pusat pembinaan, yaitu rumah...',
    options: [
      { id: 'a', text: 'Abu Sufyan bin Harb', isCorrect: false },
      { id: 'b', text: 'Al-Arqam bin Abil Arqam', isCorrect: true },
      { id: 'c', text: 'Khalid bin Walid', isCorrect: false },
      { id: 'd', text: 'Umayyah bin Khalaf', isCorrect: false },
    ],
    explanation:
      'Darul Arqam (rumah Arqam bin Abil Arqam) dekat Bukit Shafa menjadi pusat pembinaan iman dan pengajaran Al-Qur’an bagi generasi awal Islam.',
  },
  {
    id: 'ski-pg-3',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Assabiqunal Awwalun',
    prompt:
      'Orang-orang yang paling pertama menerima dakwah Islam di Makkah dikenal dengan sebutan Assabiqunal Awwalun. Dari kalangan anak-anak, yang pertama kali masuk Islam adalah...',
    options: [
      { id: 'a', text: 'Utsman bin Affan', isCorrect: false },
      { id: 'b', text: 'Bilal bin Rabah', isCorrect: false },
      { id: 'c', text: 'Ali bin Abi Thalib', isCorrect: true },
      { id: 'd', text: 'Zaid bin Tsabit', isCorrect: false },
    ],
    explanation:
      'Empat orang pertama masuk Islam dari berbagai kalangan adalah Khadijah binti Khuwailid (perempuan), Abu Bakar Ash-Shiddiq (laki-laki dewasa), Ali bin Abi Thalib (anak-anak), dan Zaid bin Haritsah (hamba sahaya).',
  },
  {
    id: 'ski-pg-4',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Dakwah Terang-terangan',
    prompt:
      'Perintah Allah SWT agar Nabi Muhammad SAW mulai berdakwah secara terang-terangan (jahriyah) kepada penduduk Makkah tercantum dalam wahyu...',
    options: [
      { id: 'a', text: 'QS. Al-Alaq ayat 1–5', isCorrect: false },
      { id: 'b', text: 'QS. Al-Kautsar ayat 1–3', isCorrect: false },
      { id: 'c', text: 'QS. An-Nasr ayat 1–3', isCorrect: false },
      { id: 'd', text: 'QS. Al-Hijr ayat 94', isCorrect: true },
    ],
    explanation:
      'QS. Al-Hijr ayat 94 memerintahkan "Fashda’ bima tu’mar" (sampaikan secara terang-terangan apa yang diperintahkan kepadamu).',
  },
  {
    id: 'ski-pg-5',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Hijrah ke Habasyah',
    prompt:
      'Ketika penyiksaan kaum kafir Quraisy makin berat, Nabi Muhammad SAW mengizinkan sebagian sahabat berhijrah ke Habasyah (Ethiopia) karena wilayah tersebut dipimpin oleh seorang raja yang adil bernama...',
    options: [
      { id: 'a', text: 'Raja Najasyi (Ashamah)', isCorrect: true },
      { id: 'b', text: 'Raja Kisra Persia', isCorrect: false },
      { id: 'c', text: 'Raja Heraklius Romawi', isCorrect: false },
      { id: 'd', text: 'Raja Abrahah', isCorrect: false },
    ],
    explanation:
      'Raja Najasyi di Habasyah terkenal bijaksana dan tidak pernah menzalimi siapa pun sehingga melindungi kaum muslimin yang mengungsi.',
  },
  {
    id: 'ski-pg-6',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Tahun Kesedihan (‘Amul Huzni)',
    prompt:
      'Peristiwa wafatnya dua sosok pelindung utama dakwah Nabi Muhammad SAW pada tahun ke-10 kenabian disebut ‘Amul Huzni. Kedua sosok tersebut adalah...',
    options: [
      { id: 'a', text: 'Abu Bakar Ash-Shiddiq dan Umar bin Khattab', isCorrect: false },
      { id: 'b', text: 'Khadijah binti Khuwailid dan paman Nabi Abu Thalib', isCorrect: true },
      { id: 'c', text: 'Hamzah bin Abdul Muthalib dan Ja’far bin Abi Thalib', isCorrect: false },
      { id: 'd', text: 'Aminah binti Wahb dan Abdul Muthalib', isCorrect: false },
    ],
    explanation:
      'Pada tahun ke-10 kenabian, Khadijah (istri tercinta dan pendukung utama) dan Abu Thalib (paman pelindung Nabi dari gangguan Quraisy) wafat berdekatan.',
  },
  {
    id: 'ski-pg-7',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Perjanjian Aqabah',
    prompt:
      'Sebelum Nabi Muhammad SAW berhijrah ke Yatsrib (Madinah), penduduk Yatsrib menyatakan janji setia membela dakwah Islam di Bukit Aqabah melalui peristiwa...',
    options: [
      { id: 'a', text: 'Perjanjian Hudaibiyah', isCorrect: false },
      { id: 'b', text: 'Fathu Makkah', isCorrect: false },
      { id: 'c', text: 'Bai’at Aqabah I dan II', isCorrect: true },
      { id: 'd', text: 'Perang Khandaq', isCorrect: false },
    ],
    explanation:
      'Bai’at Aqabah I dan II menjadi fondasi kesediaan penduduk Yatsrib (suku Aus dan Khazraj) menerima dan melindungi Nabi Muhammad SAW di Madinah.',
  },
  {
    id: 'ski-pg-8',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Peristiwa Hijrah ke Madinah',
    prompt:
      'Selama perjalanan hijrah dari Makkah menuju Madinah, Nabi Muhammad SAW ditemani oleh sahabat setianya Abu Bakar Ash-Shiddiq dan sempat bersembunyi selama tiga hari di...',
    options: [
      { id: 'a', text: 'Gua Hira', isCorrect: false },
      { id: 'b', text: 'Bukit Uhud', isCorrect: false },
      { id: 'c', text: 'Lembah Hunain', isCorrect: false },
      { id: 'd', text: 'Gua Tsur', isCorrect: true },
    ],
    explanation:
      'Gua Tsur berada di sebelah selatan Makkah sebagai tempat persembunyian Nabi SAW dan Abu Bakar untuk mengecoh pengejaran kaum Quraisy sebelum berangkat ke Madinah.',
  },
  {
    id: 'ski-pg-9',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Muhajirin dan Anshar',
    prompt:
      'Penduduk asli kota Madinah yang menyambut dengan hangat dan menolong kaum muslimin yang berhijrah dari Makkah mendapat gelar terhormat sebagai kaum...',
    options: [
      { id: 'a', text: 'Anshar', isCorrect: true },
      { id: 'b', text: 'Muhajirin', isCorrect: false },
      { id: 'c', text: 'Quraisy', isCorrect: false },
      { id: 'd', text: 'Khawarij', isCorrect: false },
    ],
    explanation:
      'Kaum Anshar berarti golongan penolong (penduduk asli Madinah), sedangkan kaum Muhajirin adalah umat Islam yang berhijrah dari Makkah ke Madinah.',
  },
  {
    id: 'ski-pg-10',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Membangun Masyarakat Madinah',
    prompt:
      'Langkah pertama yang dilakukan Rasulullah SAW setibanya di Madinah untuk menyatukan pembinaan ibadah, pendidikan, dan musyawarah umat adalah...',
    options: [
      { id: 'a', text: 'Membangun benteng istana kerajaan', isCorrect: false },
      { id: 'b', text: 'Membangun Masjid Nabawi', isCorrect: true },
      { id: 'c', text: 'Menutup pasar milik penduduk', isCorrect: false },
      { id: 'd', text: 'Memungut pajak tinggi bagi pedagang', isCorrect: false },
    ],
    explanation:
      'Masjid Nabawi menjadi pusat kegiatan spiritual, pendidikan, sosial, serta musyawarah pemerintahan masyarakat Madinah.',
  },
  {
    id: 'ski-pg-11',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Piagam Madinah',
    prompt:
      'Konstitusi tertulis pertama di dunia yang disusun Nabi Muhammad SAW untuk mengatur kerukunan hak dan kewajiban antara kaum Muslimin, Yahudi, serta kabilah lain di Madinah disebut...',
    options: [
      { id: 'a', text: 'Piagam Jakarta', isCorrect: false },
      { id: 'b', text: 'Surat Al-Hujurat', isCorrect: false },
      { id: 'c', text: 'Piagam Madinah (Shahifah Madinah)', isCorrect: true },
      { id: 'd', text: 'Perjanjian Thaif', isCorrect: false },
    ],
    explanation:
      'Piagam Madinah mengatur kebebasan beragama, persatuan membela kota Madinah dari serangan luar, dan keadilan hukum bagi seluruh warga.',
  },
  {
    id: 'ski-pg-12',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Strategi Ekonomi Madinah',
    prompt:
      'Selain mempersaudarakan Muhajirin dan Anshar, Nabi Muhammad SAW juga memajukan kemandirian ekonomi umat Islam di Madinah dengan cara...',
    options: [
      { id: 'a', text: 'Meminta Muhajirin bergantung seumur hidup pada sumbangan Anshar', isCorrect: false },
      { id: 'b', text: 'Menghalalkan sistem riba dalam perdagangan', isCorrect: false },
      { id: 'c', text: 'Melarang kaum muslimin berdagang di pasar', isCorrect: false },
      { id: 'd', text: 'Mendirikan pasar Islam yang jujur tanpa riba dan mendorong usaha pertanian serta perdagangan', isCorrect: true },
    ],
    explanation:
      'Rasulullah SAW mendirikan pasar Madinah yang bebas dari kecurangan takaran dan riba serta memberi contoh semangat kemandirian usaha seperti Abdurrahman bin Auf.',
  },
  {
    id: 'ski-pg-13',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Dakwah di Thaif',
    prompt:
      'Saat dakwah Nabi Muhammad SAW ditolak dan dilempari batu oleh penduduk Thaif hingga kaki beliau berdarah, sikap mulia yang ditunjukkan Nabi ketika Malaikat Jibril menawarkan untuk menimpakan gunung kepada mereka adalah...',
    options: [
      { id: 'a', text: 'Menolak tawaran tersebut dan justru mendoakan agar kelak keturunan mereka beriman kepada Allah', isCorrect: true },
      { id: 'b', text: 'Meminta gunung langsung ditimpakan saat itu juga', isCorrect: false },
      { id: 'c', text: 'Menghimpun pasukan besar untuk membalas dendam', isCorrect: false },
      { id: 'd', text: 'Berhenti berdakwah selamanya setelah pulang ke Makkah', isCorrect: false },
    ],
    explanation:
      'Keteladanan kasih sayang Nabi SAW sangat luar biasa: beliau tidak membalas kejahatan dengan dendam, melainkan mendoakan kebaikan bagi generasi penerus penduduk Thaif.',
  },
  {
    id: 'ski-pg-14',
    subjectId: 'ski',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Pemboikotan Bani Hasyim',
    prompt:
      'Kaum kafir Quraisy pernah melakukan pemboikotan ekonomi dan sosial selama tiga tahun terhadap Bani Hasyim dan Bani Muthalib di lembah Syi’ib Abi Thalib. Hikmah terbesar yang dapat diteladani pelajar dari peristiwa tersebut adalah...',
    options: [
      { id: 'a', text: 'Mudah menyerah bila menghadapi rintangan belajar', isCorrect: false },
      { id: 'b', text: 'Kesabaran, solidaritas keluarga, dan keteguhan memegang prinsip kebenaran', isCorrect: true },
      { id: 'c', text: 'Menjauhi teman yang sedang mengalami kesulitan hidup', isCorrect: false },
      { id: 'd', text: 'Mengutamakan kepentingan harta di atas keyakinan iman', isCorrect: false },
    ],
    explanation:
      'Pemboikotan selama tiga tahun tidak menggoyahkan iman Nabi dan para sahabat berkat kesabaran, solidaritas, serta pertolongan Allah SWT.',
  },
  {
    id: 'ski-is-1',
    subjectId: 'ski',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Kota Tujuan Hijrah',
    prompt:
      'Sebelum diganti namanya menjadi Madinah al-Munawwarah, kota tujuan hijrah Nabi Muhammad SAW tersebut bernama...',
    hint: 'Dimulai huruf Y.',
    acceptedAnswers: ['yatsrib', 'yasrib'],
    displayAnswer: 'Yatsrib',
    explanation:
      'Nama lama kota Madinah sebelum hijrah Nabi adalah Yatsrib.',
  },
  {
    id: 'ski-is-2',
    subjectId: 'ski',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Sahabat Pengganti Tidur',
    prompt:
      'Pada malam keberangkatan hijrah ke Madinah, sahabat muda yang rela menggantikan posisi tidur di ranjang Nabi Muhammad SAW untuk mengelabui pengepungan Quraisy adalah...',
    hint: 'Sepupu sekaligus menantu Nabi.',
    acceptedAnswers: ['ali', 'ali bin abi thalib', 'ali bin abi talib', 'sayyidina ali'],
    displayAnswer: 'Ali bin Abi Thalib',
    explanation:
      'Ali bin Abi Thalib rela mempertaruhkan nyawa menggantikan posisi tidur Nabi sekaligus mengembalikan barang titipan penduduk Makkah.',
  },
  {
    id: 'ski-is-3',
    subjectId: 'ski',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Gua Tempat Wahyu Pertama',
    prompt:
      'Wahyu pertama QS. Al-Alaq ayat 1–5 diterima Nabi Muhammad SAW dari Malaikat Jibril di...',
    hint: 'Dua kata: Gua ...',
    acceptedAnswers: ['gua hira', 'goa hira', 'hira'],
    displayAnswer: 'Gua Hira',
    explanation:
      'Gua Hira berada di Jabal Nur, tempat Nabi Muhammad SAW ber-tahannuts sebelum menerima wahyu pertama.',
  },
  {
    id: 'ski-is-4',
    subjectId: 'ski',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Masjid Pertama',
    prompt:
      'Masjid pertama yang dibangun oleh Nabi Muhammad SAW saat singgah beberapa hari sebelum memasuki pusat kota Madinah adalah Masjid...',
    hint: 'Satu kata: Qu...',
    acceptedAnswers: ['quba', 'kuba', 'masjid quba'],
    displayAnswer: 'Masjid Quba',
    explanation:
      'Masjid Quba adalah masjid pertama yang didirikan Nabi Muhammad SAW dalam sejarah Islam saat singgah di Desa Quba.',
  },
  {
    id: 'ski-is-5',
    subjectId: 'ski',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Golongan Hijrah',
    prompt:
      'Umat Islam Makkah yang ikut berpindah bersama Nabi Muhammad SAW ke Madinah demi mempertahankan keimanan disebut kaum...',
    hint: 'Dimulai huruf M.',
    acceptedAnswers: ['muhajirin', 'kaum muhajirin'],
    displayAnswer: 'Muhajirin',
    explanation:
      'Kaum Muhajirin adalah para sahabat yang berhijrah dari Makkah ke Madinah.',
  },
  {
    id: 'ski-is-6',
    subjectId: 'ski',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Gelar Kejujuran Nabi',
    prompt:
      'Sejak masa muda sebelum diangkat menjadi rasul, penduduk Makkah memberi gelar kepada Muhammad SAW karena kejujurannya menjaga amanah, yaitu...',
    hint: 'Dua kata: Al-...',
    acceptedAnswers: ['al amin', 'alamin', 'al-amin'],
    displayAnswer: 'Al-Amin',
    explanation:
      'Al-Amin artinya orang yang sangat dapat dipercaya, gelar kehormatan masyarakat Makkah kepada Nabi Muhammad SAW.',
  },

  // ==========================================
  // BAHASA ARAB (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'ba-pg-1',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'At-Ta’aruf · Sapaan Pagi',
    prompt:
      'Ketika Ahmad bertemu gurunya di pagi hari, ia mengucapkan "Shabahul khair". Jawaban yang tepat diucapkan oleh gurunya adalah...',
    arabicText: 'صَبَاحُ الْخَيْرِ',
    options: [
      { id: 'a', text: 'Shabahun-nur (صَبَاحُ النُّوْرِ)', isCorrect: true },
      { id: 'b', text: 'Masa’ul khair (مَسَاءُ الْخَيْرِ)', isCorrect: false },
      { id: 'c', text: 'Ma’as-salamah (مَعَ السَّلَامَةِ)', isCorrect: false },
      { id: 'd', text: 'Ilal-liqa’ (إِلَى اللِّقَاءِ)', isCorrect: false },
    ],
    explanation:
      '"Shabahul khair" (selamat pagi) dibalas dengan "Shabahun-nur" (selamat pagi juga).',
  },
  {
    id: 'ba-pg-2',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'At-Ta’aruf · Menanyakan Kabar',
    prompt:
      'Arti dari ungkapan "Kaifa haluka?" dalam percakapan perkenalan bahasa Arab adalah...',
    arabicText: 'كَيْفَ حَالُكَ؟',
    options: [
      { id: 'a', text: 'Di mana rumahmu?', isCorrect: false },
      { id: 'b', text: 'Bagaimana kabarmu (untuk laki-laki)?', isCorrect: true },
      { id: 'c', text: 'Siapa nama ayahmu?', isCorrect: false },
      { id: 'd', text: 'Dari kota mana kamu berasal?', isCorrect: false },
    ],
    explanation:
      '"Kaifa haluka?" artinya "Bagaimana kabarmu?" ditujukan kepada lawan bicara laki-laki (-ka), sedangkan untuk perempuan menggunakan "Kaifa haluki?".',
  },
  {
    id: 'ba-pg-3',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Dhamir Munfashil',
    prompt:
      'Kata ganti (dhamir) dalam bahasa Arab yang tepat untuk menunjuk "dia (perempuan)" adalah...',
    options: [
      { id: 'a', text: 'Huwa (هُوَ)', isCorrect: false },
      { id: 'b', text: 'Anta (أَنْتَ)', isCorrect: false },
      { id: 'c', text: 'Hiya (هِيَ)', isCorrect: true },
      { id: 'd', text: 'Ana (أَنَا)', isCorrect: false },
    ],
    explanation:
      'Ana = saya, Anta = kamu (lk), Anti = kamu (pr), Huwa = dia (lk), dan Hiya = dia (pr).',
  },
  {
    id: 'ba-pg-4',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Isim Isyarah (Kata Tunjuk)',
    prompt:
      'Lengkapilah kalimat berikut dengan isim isyarah yang sesuai untuk benda mudzakkar (laki-laki): "______ qalamun" (Ini sebuah pulpen).',
    options: [
      { id: 'a', text: 'Hadzihi (هٰذِهِ)', isCorrect: false },
      { id: 'b', text: 'Tilka (تِلْكَ)', isCorrect: false },
      { id: 'c', text: 'Hiya (هِيَ)', isCorrect: false },
      { id: 'd', text: 'Hadza (هٰذَا)', isCorrect: true },
    ],
    explanation:
      'Kata "qalamun" tidak bertamarbuthah sehingga termasuk mudzakkar. Kata tunjuk dekat untuk mudzakkar adalah "Hadza" (هٰذَا).',
  },
  {
    id: 'ba-pg-5',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Isim Isyarah Mu’annats',
    prompt:
      'Kata "madrasatun" (مَدْرَسَةٌ) berakhiran ta’ marbuthah sehingga termasuk isim mu’annats. Kata tunjuk jauh yang artinya "itu sekolah" adalah...',
    options: [
      { id: 'a', text: 'Tilka madrasatun (تِلْكَ مَدْرَسَةٌ)', isCorrect: true },
      { id: 'b', text: 'Dzalika madrasatun (ذٰلِكَ مَدْرَسَةٌ)', isCorrect: false },
      { id: 'c', text: 'Hadza madrasatun (هٰذَا مَدْرَسَةٌ)', isCorrect: false },
      { id: 'd', text: 'Huwa madrasatun (هُوَ مَدْرَسَةٌ)', isCorrect: false },
    ],
    explanation:
      'Untuk isim mu’annats, kata tunjuk dekatnya "Hadzihi" (ini) dan kata tunjuk jauhnya "Tilka" (itu).',
  },
  {
    id: 'ba-pg-6',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Al-Marafiq Al-Madrasiyyah',
    prompt:
      'Arti kosakata "Maktabatun" (مَكْتَبَةٌ) pada lingkungan fasilitas madrasah adalah...',
    options: [
      { id: 'a', text: 'Kantin sekolah', isCorrect: false },
      { id: 'b', text: 'Perpustakaan', isCorrect: true },
      { id: 'c', text: 'Lapangan olahraga', isCorrect: false },
      { id: 'd', text: 'Laboratorium komputer', isCorrect: false },
    ],
    explanation:
      'Maktabatun artinya perpustakaan, Maqshafun = kantin, Mal’abun = lapangan, Fashlun = ruang kelas.',
  },
  {
    id: 'ba-pg-7',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Al-Adawat Al-Madrasiyyah',
    prompt:
      'Kosakata bahasa Arab untuk benda yang digunakan untuk menghapus tulisan papan tulis atau pensil ("Mimhatun" / مِمْحَاةٌ) adalah...',
    options: [
      { id: 'a', text: 'Penggaris', isCorrect: false },
      { id: 'b', text: 'Papan tulis', isCorrect: false },
      { id: 'c', text: 'Penghapus', isCorrect: true },
      { id: 'd', text: 'Tas sekolah', isCorrect: false },
    ],
    explanation:
      'Mimhatun artinya penghapus, Mistharatun = penggaris, Sabburatun = papan tulis, Haqibatun = tas.',
  },
  {
    id: 'ba-pg-8',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Kata Tanya (Adawatul Istifham)',
    prompt:
      'Untuk menanyakan asal daerah teman barumu dengan kalimat "Dari mana kamu berasal?", kata tanya bahasa Arab yang tepat untuk melengkapi "Min ______ anta?" adalah...',
    options: [
      { id: 'a', text: 'Mata (مَتَى)', isCorrect: false },
      { id: 'b', text: 'Man (مَنْ)', isCorrect: false },
      { id: 'c', text: 'Hal (هَلْ)', isCorrect: false },
      { id: 'd', text: 'Aina (أَيْنَ)', isCorrect: true },
    ],
    explanation:
      '"Min aina anta?" artinya "Dari mana kamu berasal?". Aina = di mana / mana.',
  },
  {
    id: 'ba-pg-9',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Kosakata Profesi Sekolah',
    prompt:
      'Fatimah adalah seorang siswi kelas 7 MTs. Terjemahan bahasa Arab untuk "siswi (murid perempuan)" adalah...',
    options: [
      { id: 'a', text: 'Thalibatun / Tilmidzatun (طَالِبَةٌ / تِلْمِيْذَةٌ)', isCorrect: true },
      { id: 'b', text: 'Mudarrisun (مُدَرِّسٌ)', isCorrect: false },
      { id: 'c', text: 'Mudirun (مُدِيْرٌ)', isCorrect: false },
      { id: 'd', text: 'Muwadzdzafun (مُوَظَّفٌ)', isCorrect: false },
    ],
    explanation:
      'Thalibun/Tilmidzun untuk siswa laki-laki, sedangkan dengan ta’ marbuthah (Thalibatun/Tilmidzatun) untuk siswi perempuan.',
  },
  {
    id: 'ba-pg-10',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Susunan Mubtada’ Khabar',
    prompt:
      'Perhatikan kalimat: "Al-fashlu ______" (Kelas itu bersih). Kata sifat (khabar) yang tepat secara kaidah mudzakkar adalah...',
    options: [
      { id: 'a', text: 'Nazhifatun (نَظِيْفَةٌ)', isCorrect: false },
      { id: 'b', text: 'Nazhifun (نَظِيْفٌ)', isCorrect: true },
      { id: 'c', text: 'Kabiratun (كَبِيْرَةٌ)', isCorrect: false },
      { id: 'd', text: 'Jamilatun (جَمِيْلَةٌ)', isCorrect: false },
    ],
    explanation:
      'Mubtada’ "Al-fashlu" berbentuk mudzakkar sehingga khabarnya juga harus mudzakkar, yaitu "Nazhifun" (bersih).',
  },
  {
    id: 'ba-pg-11',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Warna (Al-Alwan)',
    prompt:
      'Warna bendera Indonesia adalah merah dan putih. Dalam bahasa Arab, kata "Putih" (mudzakkar) adalah...',
    options: [
      { id: 'a', text: 'Ahmar (أَحْمَرُ)', isCorrect: false },
      { id: 'b', text: 'Akhdhar (أَخْضَرُ)', isCorrect: false },
      { id: 'c', text: 'Abyadh (أَبْيَضُ)', isCorrect: true },
      { id: 'd', text: 'Azraq (أَزْرَقُ)', isCorrect: false },
    ],
    explanation:
      'Abyadh = putih, Ahmar = merah, Akhdhar = hijau, Azraq = biru, Aswad = hitam.',
  },
  {
    id: 'ba-pg-12',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Angka Bahasa Arab',
    prompt:
      'Kita sedang mempersiapkan ujian untuk kelas 7 (As-Sabi’). Angka Arab untuk bilangan tujuh adalah...',
    options: [
      { id: 'a', text: 'Khamsatun (خَمْسَةٌ)', isCorrect: false },
      { id: 'b', text: 'Sittatun (سِتَّةٌ)', isCorrect: false },
      { id: 'c', text: 'Tis’atun (تِسْعَةٌ)', isCorrect: false },
      { id: 'd', text: 'Sab’atun (سَبْعَةٌ)', isCorrect: true },
    ],
    explanation:
      'Khamsatun = 5, Sittatun = 6, Sab’atun = 7, Tsamaniyatun = 8, Tis’atun = 9, ‘Asyaratun = 10.',
  },
  {
    id: 'ba-pg-13',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Dharaf Makan (Kata Keterangan Tempat)',
    prompt:
      'Kalimat "Al-kitabu ‘alal-maktabi" (الْكِتَابُ عَلَى الْمَكْتَبِ) memiliki arti...',
    options: [
      { id: 'a', text: 'Buku itu di atas meja', isCorrect: true },
      { id: 'b', text: 'Buku itu di bawah kursi', isCorrect: false },
      { id: 'c', text: 'Buku itu di belakang papan tulis', isCorrect: false },
      { id: 'd', text: 'Buku itu di dalam tas', isCorrect: false },
    ],
    explanation:
      'Huruf jar "‘ala" (عَلَى) bermakna di atas (menempel permukaan), dan "al-maktabi" artinya meja.',
  },
  {
    id: 'ba-pg-14',
    subjectId: 'bahasa-arab',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Menanyakan Nama',
    prompt:
      'Apabila seseorang bertanya kepada murid perempuan: "Mas-muki?" (مَا اسْمُكِ؟), maka jawaban yang paling tepat adalah...',
    options: [
      { id: 'a', text: 'Ana min Klaten', isCorrect: false },
      { id: 'b', text: 'Ismi Fatimah (اِسْمِيْ فَاطِمَةُ)', isCorrect: true },
      { id: 'c', text: 'Alhamdulillah bi khair', isCorrect: false },
      { id: 'd', text: 'Hadza kitabi', isCorrect: false },
    ],
    explanation:
      '"Mas-muki?" artinya "Siapa namamu?", dijawab dengan "Ismi ..." (Nama saya adalah ...).',
  },
  {
    id: 'ba-is-1',
    subjectId: 'bahasa-arab',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'At-Ta’aruf · Ucapan Terima Kasih',
    prompt:
      'Ungkapan terima kasih "Syukran" (شُكْرًا) dalam bahasa Arab biasanya dijawab dengan kata "Sama-sama", yaitu...',
    hint: 'Dimulai huruf A.',
    acceptedAnswers: ['afwan', 'afwaan'],
    displayAnswer: 'Afwan',
    explanation:
      '"Syukran" (terima kasih) dibalas dengan "Afwan" (sama-sama / kembali).',
  },
  {
    id: 'ba-is-2',
    subjectId: 'bahasa-arab',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Dhamir',
    prompt:
      'Kata ganti dalam bahasa Arab yang bermakna "saya" (أَنَا) dibaca...',
    hint: 'Tiga huruf.',
    acceptedAnswers: ['ana'],
    displayAnswer: 'Ana',
    explanation:
      'Dhamir "Ana" (أَنَا) berarti saya, digunakan baik oleh laki-laki maupun perempuan.',
  },
  {
    id: 'ba-is-3',
    subjectId: 'bahasa-arab',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Peralatan Sekolah',
    prompt:
      'Kata "Sabburatun" (سَبُّوْرَةٌ) yang sering ada di depan ruang kelas artinya adalah...',
    hint: 'Dua kata dalam bahasa Indonesia.',
    acceptedAnswers: ['papan tulis', 'papantulis'],
    displayAnswer: 'Papan tulis',
    explanation:
      'Sabburatun berarti papan tulis.',
  },
  {
    id: 'ba-is-4',
    subjectId: 'bahasa-arab',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Kata Tanya Ya/Tidak',
    prompt:
      'Jika seseorang bertanya "Hal hadza kitabun?" (Apakah ini sebuah buku?), jawaban "Ya" dalam bahasa Arab adalah...',
    hint: 'Dimulai huruf N.',
    acceptedAnswers: ['naam', "na'am"],
    displayAnswer: "Na'am",
    explanation:
      '"Na’am" (نَعَمْ) artinya "Ya", sedangkan "La" (لَا) artinya "Tidak/Bukan".',
  },
  {
    id: 'ba-is-5',
    subjectId: 'bahasa-arab',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Fasilitas Madrasah',
    prompt:
      'Ruangan tempat siswa-siswi belajar di sekolah dalam bahasa Arab disebut "Fashlun" yang berarti ruang...',
    hint: 'Satu kata.',
    acceptedAnswers: ['kelas', 'ruang kelas'],
    displayAnswer: 'Kelas',
    explanation:
      'Fashlun (فَصْلٌ) artinya kelas atau ruang kelas.',
  },
  {
    id: 'ba-is-6',
    subjectId: 'bahasa-arab',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Peralatan Sekolah',
    prompt:
      'Dalam bahasa Arab, "Haqibatun" (حَقِيْبَةٌ) yang dipakai siswa membawa buku ke madrasah artinya adalah...',
    hint: 'Satu kata.',
    acceptedAnswers: ['tas', 'tas sekolah'],
    displayAnswer: 'Tas',
    explanation:
      'Haqibatun berarti tas (ransel/tas sekolah).',
  },
];
