import { Question } from '../types/quiz';

export const QUESTIONS_FIKIH: Question[] = [
  // ==========================================
  // PILIHAN GANDA (20 SOAL SESUAI KISI-KISI FIKIH 7 2026)
  // Static isCorrect indices distributed evenly across 0, 1, 2, 3
  // ==========================================
  {
    id: 'fik-pg-1',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Alat Thaharah · Jenis-Jenis Air',
    prompt:
      'Air yang turun dari langit atau keluar dari bumi yang masih murni, tidak tercampur benda najis, serta sah digunakan untuk bersuci disebut...',
    options: [
      { id: 'a', text: 'Air mutlak (thahir muthahhir)', isCorrect: true },
      { id: 'b', text: 'Air musta’mal', isCorrect: false },
      { id: 'c', text: 'Air mutanajjis', isCorrect: false },
      { id: 'd', text: 'Air musyammas', isCorrect: false },
    ],
    explanation:
      'Air mutlak (thahir muthahhir) adalah air suci dan dapat menyucikan, seperti air hujan, air laut, air sungai, air sumur, air mata air, air salju, dan air embun.',
  },
  {
    id: 'fik-pg-2',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Alat Thaharah · 7 Air Mutlak',
    prompt:
      'Manakah di bawah ini yang termasuk kelompok air suci dan menyucikan (air mutlak) yang sah dipakai berwudhu?',
    options: [
      { id: 'a', text: 'Air kelapa muda dan air teh manis', isCorrect: false },
      { id: 'b', text: 'Air sumur, air hujan, air laut, dan air mata air', isCorrect: true },
      { id: 'c', text: 'Air sirup yang jernih dan air perasan tebu', isCorrect: false },
      { id: 'd', text: 'Air kopi tanpa gula dan air kuah sayur', isCorrect: false },
    ],
    explanation:
      'Tujuh macam air mutlak adalah air hujan, air laut, air sungai, air sumur, air mata air, air salju, dan air embun. Air buah/minuman seperti air kelapa atau teh termasuk suci namun tidak menyucikan.',
  },
  {
    id: 'fik-pg-3',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Alat Thaharah · Air Musta’mal',
    prompt:
      'Air bekas pakai yang menetes dari anggota wudhu untuk menghilangkan hadats kecil dan jumlahnya kurang dari dua qullah disebut air musta’mal. Hukum menggunakan air musta’mal untuk berwudhu lagi adalah...',
    options: [
      { id: 'a', text: 'Suci dan sangat dianjurkan untuk dipakai ulang', isCorrect: false },
      { id: 'b', text: 'Haram diminum karena berubah menjadi najis berat', isCorrect: false },
      { id: 'c', text: 'Suci zatnya tetapi tidak dapat menyucikan hadats atau najis', isCorrect: true },
      { id: 'd', text: 'Sah untuk mandi wajib namun tidak sah untuk wudhu', isCorrect: false },
    ],
    explanation:
      'Air musta’mal berstatus suci pada dirinya (thahir), tetapi tidak lagi memiliki kemampuan menyucikan (ghairu muthahhir) sehingga tidak sah dipakai berwudhu atau mandi wajib.',
  },
  {
    id: 'fik-pg-4',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Alat Thaharah · Dua Qullah & Air Mutanajjis',
    prompt:
      'Sebuah ember kecil berisi air sekitar 15 liter (kurang dari 2 qullah) kemasukan setetes air kencing tikus, meskipun warna, bau, dan rasanya tidak berubah. Status air di dalam ember tersebut adalah...',
    options: [
      { id: 'a', text: 'Tetap suci menyucikan karena tidak berubah bau dan warnanya', isCorrect: false },
      { id: 'b', text: 'Air musta’mal yang boleh dipakai bersuci', isCorrect: false },
      { id: 'c', text: 'Air makruh yang sebaiknya dihangatkan terlebih dahulu', isCorrect: false },
      { id: 'd', text: 'Air mutanajjis (terkena najis) dan tidak sah untuk bersuci', isCorrect: true },
    ],
    explanation:
      'Air yang volumenya kurang dari dua qullah (±216–270 liter) langsung menjadi mutanajjis apabila kejatuhan najis meskipun sifat warna, bau, dan rasanya tidak berubah.',
  },
  {
    id: 'fik-pg-5',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Alat Thaharah · Ukuran Dua Qullah',
    prompt:
      'Sebuah bak mandi besar menampung air lebih dari dua qullah (±270 liter). Jika bak tersebut kemasukan najis ringan namun warna, bau, dan rasa airnya sama sekali tidak berubah, maka hukum air tersebut adalah...',
    options: [
      { id: 'a', text: 'Tetap suci dan menyucikan', isCorrect: true },
      { id: 'b', text: 'Langsung menjadi najis mughalladhah', isCorrect: false },
      { id: 'c', text: 'Wajib dikuras meskipun najisnya sudah diangkat', isCorrect: false },
      { id: 'd', text: 'Hanya boleh dipakai menyiram tanaman', isCorrect: false },
    ],
    explanation:
      'Air yang mencapai 2 qullah atau lebih tidak menjadi najis hanya karena kejatuhan najis, selama sifat air (bau, rasa, dan warna) tidak mengalami perubahan.',
  },
  {
    id: 'fik-pg-6',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Alat Thaharah · Istinja Selain Air',
    prompt:
      'Apabila seseorang buang air di tempat yang tidak tersedia air sama sekali, ia boleh melakukan istinja menggunakan benda padat yang suci dan kesat seperti...',
    options: [
      { id: 'a', text: 'Tulang belulang dan kotoran hewan kering', isCorrect: false },
      { id: 'b', text: 'Batu bersih atau tisu kering yang kesat', isCorrect: true },
      { id: 'c', text: 'Kertas bertuliskan ayat Al-Qur’an', isCorrect: false },
      { id: 'd', text: 'Plastik licin atau kaca yang mengkilap', isCorrect: false },
    ],
    explanation:
      'Istinja selain air dapat memakai benda padat yang suci, kesat, dapat menyerap kotoran, dan tidak terhormat, seperti batu atau tisu kering. Tulang, kotoran kering, benda licin, serta makanan dilarang dipakai istinja.',
  },
  {
    id: 'fik-pg-7',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Alat Thaharah · Syarat Istinja Batu',
    prompt:
      'Salah satu syarat sah beristinja menggunakan batu menurut ketentuan fikih adalah...',
    options: [
      { id: 'a', text: 'Menggunakan minimal satu batu dengan sekali usap saja', isCorrect: false },
      { id: 'b', text: 'Kotoran yang keluar harus sudah kering dan menyebar ke paha', isCorrect: false },
      { id: 'c', text: 'Minimal menggunakan tiga buah batu (atau tiga sisi batu berbeda) hingga bersih', isCorrect: true },
      { id: 'd', text: 'Batu harus direndam dalam air hangat terlebih dahulu', isCorrect: false },
    ],
    explanation:
      'Syarat istinja dengan batu antara lain: memakai minimal tiga batu/usapan sampai bersih, najis belum mengering, belum berpindah dari tempat keluarnya, dan tidak terkena najis lain.',
  },
  {
    id: 'fik-pg-8',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Thaharah · Perbedaan Hadats & Najis',
    prompt:
      'Perbedaan paling mendasar antara hadats dan najis dalam ajaran fikih Islam adalah...',
    options: [
      { id: 'a', text: 'Hadats hanya ada pada pakaian, sedangkan najis hanya ada di dalam hati', isCorrect: false },
      { id: 'b', text: 'Hadats selalu berwujud kotoran fisik, sedangkan najis bersifat maknawi', isCorrect: false },
      { id: 'c', text: 'Hadats disucikan dengan sabun, sedangkan najis cukup dengan berwudhu', isCorrect: false },
      {
        id: 'd',
        text: 'Hadats merupakan keadaan tidak suci pada diri seseorang yang disucikan lewat wudhu/mandi/tayamum, sedangkan najis adalah kotoran konkret yang menghalangi sahnya ibadah',
        isCorrect: true,
      },
    ],
    explanation:
      'Hadats bersifat maknawi (keadaan tidak suci pada manusia), dihilangkan dengan wudhu, mandi wajib, atau tayamum. Najis bersifat konkret/fisik pada badan, pakaian, atau tempat.',
  },
  {
    id: 'fik-pg-9',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Thaharah · Hadats Kecil',
    prompt:
      'Keadaan seseorang setelah buang angin (kentut), buang air kecil, atau tidur pulas dalam posisi berbaring termasuk dalam kategori...',
    options: [
      { id: 'a', text: 'Hadats kecil yang disucikan dengan wudhu', isCorrect: true },
      { id: 'b', text: 'Hadats besar yang wajib mandi janabah', isCorrect: false },
      { id: 'c', text: 'Najis mughalladhah yang dicuci tujuh kali', isCorrect: false },
      { id: 'd', text: 'Najis mukhaffafah yang cukup dipercikkan air', isCorrect: false },
    ],
    explanation:
      'Keluar sesuatu dari qubul/dubur, hilang akal, dan tidur nyenyak berbaring merupakan penyebab hadats kecil yang cara menyucikannya adalah dengan berwudhu.',
  },
  {
    id: 'fik-pg-10',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Thaharah · Rukun Wudhu',
    prompt:
      'Berikut ini yang merupakan urutan awal rukun wudhu yang benar sebelum membasuh kedua tangan sampai siku adalah...',
    options: [
      { id: 'a', text: 'Membasuh telinga lalu berkumur-kumur', isCorrect: false },
      { id: 'b', text: 'Niat saat membasuh wajah, kemudian membasuh kedua tangan hingga siku', isCorrect: true },
      { id: 'c', text: 'Membaca doa setelah wudhu lalu mengusap kepala', isCorrect: false },
      { id: 'd', text: 'Membasuh kedua kaki baru kemudian berniat', isCorrect: false },
    ],
    explanation:
      'Enam rukun wudhu berurutan: (1) Niat, (2) Membasuh wajah, (3) Membasuh kedua tangan hingga siku, (4) Mengusap sebagian kepala, (5) Membasuh kedua kaki hingga mata kaki, (6) Tertib.',
  },
  {
    id: 'fik-pg-11',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Thaharah · Pembatal Wudhu',
    prompt:
      'Di antara kejadian berikut yang menyebabkan wudhu seseorang menjadi batal adalah...',
    options: [
      { id: 'a', text: 'Berbicara sopan dengan teman sebelum masuk masjid', isCorrect: false },
      { id: 'b', text: 'Makan makanan ringan yang halal dan suci', isCorrect: false },
      { id: 'c', text: 'Keluarnya angin atau cairan dari salah satu dua jalan (qubul/dubur)', isCorrect: true },
      { id: 'd', text: 'Berjalan menginjak rumput yang kering', isCorrect: false },
    ],
    explanation:
      'Pembatal wudhu meliputi: keluar sesuatu dari qubul atau dubur, tidur nyenyak hingga tidak sadar (kecuali duduk mantap), hilang akal, dan menyentuh kemaluan tanpa penghalang menurut mazhab Syafi’i.',
  },
  {
    id: 'fik-pg-12',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Thaharah · Tayamum',
    prompt:
      'Anggota tubuh yang wajib diusap dengan debu suci ketika melaksanakan tayamum sebagai pengganti wudhu adalah...',
    options: [
      { id: 'a', text: 'Wajah, kedua kaki, dan ubun-ubun', isCorrect: false },
      { id: 'b', text: 'Seluruh badan mulai dari kepala hingga kaki', isCorrect: false },
      { id: 'c', text: 'Wajah, telinga, dan leher saja', isCorrect: false },
      { id: 'd', text: 'Wajah dan kedua tangan sampai pergelangan atau siku', isCorrect: true },
    ],
    explanation:
      'Rukun tayamum meliputi: niat, mengusap wajah dengan debu suci, mengusap kedua tangan dengan debu suci, dan tertib.',
  },
  {
    id: 'fik-pg-13',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Thaharah · Klasifikasi Najis',
    prompt:
      'Air kencing bayi laki-laki yang belum berumur dua tahun dan hanya mengonsumsi ASI (Air Susu Ibu) termasuk kategori...',
    options: [
      { id: 'a', text: 'Najis mukhaffafah (najis ringan)', isCorrect: true },
      { id: 'b', text: 'Najis mutawassithah (najis sedang)', isCorrect: false },
      { id: 'c', text: 'Najis mughalladhah (najis berat)', isCorrect: false },
      { id: 'd', text: 'Hadats besar', isCorrect: false },
    ],
    explanation:
      'Najis mukhaffafah hanya terdiri atas air kencing bayi laki-laki yang usianya di bawah 2 tahun dan belum makan/minum selain ASI.',
  },
  {
    id: 'fik-pg-14',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Thaharah · Menyucikan Najis Berat',
    prompt:
      'Sepatu Ahmad tidak sengaja terjilat anjing saat berjalan melewati halaman rumah. Cara menyucikan sepatu tersebut agar kembali suci adalah...',
    options: [
      { id: 'a', text: 'Cukup dilap dengan tisu basah lalu dijemur', isCorrect: false },
      { id: 'b', text: 'Dicuci sebanyak tujuh kali dengan air mutlak dan salah satunya dicampur tanah/debu suci', isCorrect: true },
      { id: 'c', text: 'Dipercikkan air suci satu kali saja tanpa digosok', isCorrect: false },
      { id: 'd', text: 'Direndam dalam sabun wangi selama lima menit', isCorrect: false },
    ],
    explanation:
      'Air liur anjing dan babi termasuk najis mughalladhah (berat). Cara menyucikannya adalah dibasuh 7 kali dengan air suci dan salah satunya dicampur dengan tanah/debu yang suci.',
  },
  {
    id: 'fik-pg-15',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Ibadah Sholat · Syarat Sah Sholat',
    prompt:
      'Di bawah ini yang termasuk syarat sah pelaksanaan sholat fardhu adalah...',
    options: [
      { id: 'a', text: 'Sudah baligh dan berakal sehat', isCorrect: false },
      { id: 'b', text: 'Beragama Islam dan telah masuk dakwah Islam', isCorrect: false },
      { id: 'c', text: 'Suci dari hadats dan najis, menutup aurat, menghadap kiblat, serta telah masuk waktu sholat', isCorrect: true },
      { id: 'd', text: 'Membaca doa qunut dan memanjangkan bacaan surah', isCorrect: false },
    ],
    explanation:
      'Baligh, berakal, dan beragama Islam adalah syarat WAJIB sholat. Sedangkan suci dari hadats/najis, menutup aurat, masuk waktu, dan menghadap kiblat adalah syarat SAH sholat.',
  },
  {
    id: 'fik-pg-16',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Ibadah Sholat · Rukun vs Sunnah Sholat',
    prompt:
      'Perhatikan amalan sholat berikut: (1) Takbiratul ihram, (2) Membaca doa iftitah, (3) Membaca Surah Al-Fatihah, (4) Rukuk dengan tuma’ninah. Yang termasuk rukun sholat yang tidak boleh ditinggalkan adalah nomor...',
    options: [
      { id: 'a', text: '(1), (2), dan (3)', isCorrect: false },
      { id: 'b', text: '(2), (3), dan (4)', isCorrect: false },
      { id: 'c', text: '(1), (2), dan (4)', isCorrect: false },
      { id: 'd', text: '(1), (3), dan (4)', isCorrect: true },
    ],
    explanation:
      'Takbiratul ihram, membaca Al-Fatihah, dan rukuk dengan tuma’ninah merupakan rukun sholat. Jika ditinggalkan sengaja, sholat batal. Membaca doa iftitah hukumnya sunnah hai’at.',
  },
  {
    id: 'fik-pg-17',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Ibadah Sholat · Sunnah Sholat',
    prompt:
      'Membaca tasyahud awal pada sholat Zuhur, Asar, Maghrib, dan Isya serta membaca doa qunut pada sholat Subuh (menurut mazhab Syafi’i) termasuk golongan sunnah ab’adh yang apabila terlupa dianjurkan untuk menggantinya dengan...',
    options: [
      { id: 'a', text: 'Sujud sahwi sebelum salam', isCorrect: true },
      { id: 'b', text: 'Mengulang wudhu dari awal', isCorrect: false },
      { id: 'c', text: 'Membaca istighfar setelah keluar masjid', isCorrect: false },
      { id: 'd', text: 'Menambah dua rakaat lagi setelah salam', isCorrect: false },
    ],
    explanation:
      'Sunnah ab’adh adalah sunnah sholat yang sangat dianjurkan; jika terlewat tidak membatalkan sholat, tetapi disunnahkan melakukan sujud sahwi.',
  },
  {
    id: 'fik-pg-18',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Sholat Berjamaah · Keutamaan',
    prompt:
      'Berdasarkan hadits riwayat Bukhari dan Muslim, pahala sholat berjamaah dibandingkan sholat sendirian (munfarid) dilipatgandakan oleh Allah SWT sebesar...',
    options: [
      { id: 'a', text: '10 derajat', isCorrect: false },
      { id: 'b', text: '27 derajat', isCorrect: true },
      { id: 'c', text: '50 derajat', isCorrect: false },
      { id: 'd', text: '7 derajat', isCorrect: false },
    ],
    explanation:
      'Rasulullah SAW bersabda bahwa sholat berjamaah lebih utama daripada sholat sendirian sebanyak 27 derajat.',
  },
  {
    id: 'fik-pg-19',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Sholat Berjamaah · Syarat Imam',
    prompt:
      'Berikut ini merupakan kriteria paling utama seorang laki-laki yang paling berhak ditunjuk menjadi imam sholat berjamaah adalah...',
    options: [
      { id: 'a', text: 'Memiliki suara paling nyaring meskipun bacaan Al-Fatihahnya salah', isCorrect: false },
      { id: 'b', text: 'Paling kaya dan tinggi jabatannya di lingkungan sekitar', isCorrect: false },
      { id: 'c', text: 'Fasih dan benar bacaan Al-Qur’annya serta paling memahami hukum fikih sholat', isCorrect: true },
      { id: 'd', text: 'Memakai pakaian baru berwarna putih', isCorrect: false },
    ],
    explanation:
      'Syarat dan prioritas imam sholat berjamaah adalah fasih bacaan Al-Qur’annya, memahami hukum sholat, berakal sehat, baligh, dan bukan makmum kepada orang lain.',
  },
  {
    id: 'fik-pg-20',
    subjectId: 'fikih',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Sholat Berjamaah · Makmum Masbuq & Muwafiq',
    prompt:
      'Siti datang terlambat mengikuti sholat Isya berjamaah; saat ia bertakbiratul ihram, imam sudah dalam posisi bangkit dari rukuk (i’tidal) pada rakaat kedua. Status Siti dan tindakan yang benar setelah imam salam adalah...',
    options: [
      { id: 'a', text: 'Makmum muwafiq; langsung ikut salam bersama imam', isCorrect: false },
      { id: 'b', text: 'Makmum muwafiq; menambah satu rakaat lagi', isCorrect: false },
      { id: 'c', text: 'Makmum masbuq; tetap mendapat hitungan rakaat kedua', isCorrect: false },
      {
        id: 'd',
        text: 'Makmum masbuq; tidak terhitung rakaat kedua sehingga harus menambah 2 rakaat lagi setelah imam salam',
        isCorrect: true,
      },
    ],
    explanation:
      'Seorang makmum baru terhitung mendapat rakaat apabila sempat rukuk tuma’ninah bersama imam. Karena Siti masuk saat imam sudah i’tidal pada rakaat kedua, ia baru mendapat rakaat ke-3 dan ke-4 (2 rakaat), sehingga wajib menambah 2 rakaat setelah imam salam.',
  },

  // ==========================================
  // ISIAN SINGKAT (6 SOAL)
  // ==========================================
  {
    id: 'fik-is-1',
    subjectId: 'fikih',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Alat Thaharah · Istinja',
    prompt:
      'Membersihkan kotoran atau najis yang keluar dari qubul maupun dubur menggunakan air atau benda padat seperti batu dan tisu disebut...',
    hint: 'Satu kata istilah fikih thaharah.',
    acceptedAnswers: ['istinja', 'istinjaa', 'beristinja'],
    displayAnswer: 'Istinja',
    explanation:
      'Istinja adalah bersuci dengan membersihkan kotoran yang keluar dari qubul atau dubur memakai air suci maupun benda padat kesat seperti batu atau tisu.',
  },
  {
    id: 'fik-is-2',
    subjectId: 'fikih',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Thaharah · Hadats Besar',
    prompt:
      'Seseorang yang mengalami haid, nifas, atau keluar mani berarti berada dalam keadaan hadats...',
    hint: 'Pilih: kecil atau besar.',
    acceptedAnswers: ['besar', 'hadats besar', 'hadas besar'],
    displayAnswer: 'Besar',
    explanation:
      'Haid, nifas, melahirkan, junub, dan keluar mani merupakan penyebab hadats besar yang hanya dapat disucikan dengan mandi wajib (janabah).',
  },
  {
    id: 'fik-is-3',
    subjectId: 'fikih',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Thaharah · Pengganti Wudhu',
    prompt:
      'Apabila seorang muslim sakit dan dilarang dokter terkena air atau benar-benar tidak ada air saat masuk waktu sholat, ia bersuci dengan debu suci yang disebut...',
    hint: 'Dimulai huruf T.',
    acceptedAnswers: ['tayamum', 'tayammum'],
    displayAnswer: 'Tayamum',
    explanation:
      'Tayamum adalah keringanan (rukhsah) bersuci menggunakan tanah/debu suci sebagai pengganti wudhu atau mandi wajib ketika uzur.',
  },
  {
    id: 'fik-is-4',
    subjectId: 'fikih',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Thaharah · Klasifikasi Najis',
    prompt:
      'Najis tingkat sedang seperti darah, nanah, bangkai, serta kotoran manusia dan hewan termasuk jenis najis...',
    hint: 'Istilah Arab: Mu...',
    acceptedAnswers: ['mutawassithah', 'mutawasitah', 'mutawasithah', 'najis mutawassithah'],
    displayAnswer: 'Mutawassithah',
    explanation:
      'Najis mutawassithah adalah najis sedang (darah, bangkai, kotoran, minuman keras) yang dibersihkan hingga hilang bau, warna, dan rasanya.',
  },
  {
    id: 'fik-is-5',
    subjectId: 'fikih',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Ibadah Sholat · Hukum Sunnah',
    prompt:
      'Amalan sholat sunnah yang sangat dianjurkan oleh Rasulullah SAW sehingga hampir tidak pernah ditinggalkan (seperti sholat rawatib atau id) disebut...',
    hint: 'Dua kata: Sunnah Mu...',
    acceptedAnswers: ['sunnah muakkadah', 'sunnah muakkad', 'sunah muakkadah', 'sunah muakkad'],
    displayAnswer: 'Sunnah Muakkadah',
    explanation:
      'Sunnah muakkadah adalah ibadah sunnah yang sangat ditekankan oleh Nabi Muhammad SAW dan hampir selalu beliau kerjakan.',
  },
  {
    id: 'fik-is-6',
    subjectId: 'fikih',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Sholat Berjamaah · Jenis Makmum',
    prompt:
      'Makmum yang datang terlambat sehingga tidak sempat membaca Surah Al-Fatihah bersama imam sebelum imam rukuk pada rakaat pertama disebut makmum...',
    hint: 'Istilah Arab: Mas...',
    acceptedAnswers: ['masbuq', 'masbuk', 'makmum masbuq', 'makmum masbuk'],
    displayAnswer: 'Masbuq',
    explanation:
      'Makmum masbuq adalah makmum yang tertinggal sebagian rakaat imam, sedangkan makmum muwafiq adalah makmum yang mengikuti imam sejak awal rakaat pertama.',
  },

  // ==========================================
  // URAIAN (4 SOAL SESUAI KISI-KISI FIKIH)
  // ==========================================
  {
    id: 'fik-ur-1',
    subjectId: 'fikih',
    type: 'essay',
    difficulty: 'sulit',
    topic: 'Alat Thaharah · 7 Macam Air Mutlak',
    prompt:
      'Sebutkan minimal 5 dari 7 jenis air mutlak (air yang suci lagi menyucikan) beserta contohnya!',
    hint: 'Sebutkan sumber air alami dari langit dan bumi.',
    requiredKeywordGroups: [
      ['hujan'],
      ['laut'],
      ['sungai'],
      ['sumur'],
      ['mata air', 'salju', 'embun'],
    ],
    minGroupsToPass: 3,
    displayAnswer:
      '7 jenis air mutlak: air hujan, air laut, air sungai, air sumur, air mata air, air salju, dan air embun.',
    explanation:
      'Seluruh tujuh jenis air alami tersebut suci pada zatnya dan sah dipakai bersuci (wudhu, mandi wajib, dan menyucikan najis).',
  },
  {
    id: 'fik-ur-2',
    subjectId: 'fikih',
    type: 'essay',
    difficulty: 'sedang',
    topic: 'Thaharah · Urutan Rukun Wudhu',
    prompt:
      'Tuliskan 6 rukun wudhu secara berurutan dari awal hingga akhir!',
    hint: 'Mulai dari niat hingga tertib.',
    requiredKeywordGroups: [
      ['niat'],
      ['wajah', 'muka'],
      ['tangan', 'siku'],
      ['kepala', 'rambut'],
      ['kaki', 'mata kaki'],
      ['tertib', 'urut', 'berurutan'],
    ],
    minGroupsToPass: 4,
    displayAnswer:
      '1. Niat; 2. Membasuh wajah; 3. Membasuh kedua tangan hingga siku; 4. Mengusap sebagian kepala; 5. Membasuh kedua kaki hingga mata kaki; 6. Tertib.',
    explanation:
      'Rukun wudhu wajib dilakukan berurutan (tertib) karena apabila satu rukun tertinggal maka wudhu tidak sah.',
  },
  {
    id: 'fik-ur-3',
    subjectId: 'fikih',
    type: 'essay',
    difficulty: 'sedang',
    topic: 'Thaharah · Menyucikan Najis Mutawassithah',
    prompt:
      'Baju seragam terkena kotoran cicak (najis mutawassithah hukmiyah/ainiyah). Jelaskan langkah cara menyucikannya dengan benar!',
    hint: 'Sebutkan membuang wujud kotoran dan membasuh air mengalir.',
    requiredKeywordGroups: [
      ['buang', 'hilang', 'bersihkan'],
      ['air', 'basuh', 'cuci', 'mengalir'],
      ['bau', 'warna', 'rasa'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Pertama hilangkan wujud fisik kotorannya terlebih dahulu, kemudian basuh bagian yang terkena najis menggunakan air mutlak yang mengalir hingga hilang bau, warna, dan rasanya.',
    explanation:
      'Najis mutawassithah ainiyah (yang tampak wujud, bau, atau warnanya) disucikan dengan menghilangkan wujud najisnya lalu menyiram air suci hingga tiga sifatnya hilang.',
  },
  {
    id: 'fik-ur-4',
    subjectId: 'fikih',
    type: 'essay',
    difficulty: 'sedang',
    topic: 'Sholat Berjamaah · Ketentuan Masbuq',
    prompt:
      'Jelaskan perbedaan antara makmum muwafiq dan makmum masbuq dalam sholat berjamaah!',
    hint: 'Fokus pada waktu datang dan kecukupan waktu membaca Al-Fatihah.',
    requiredKeywordGroups: [
      ['muwafiq', 'awal', 'cukup', 'alfatihah', 'fatihah'],
      ['masbuq', 'terlambat', 'tertinggal', 'menambah', 'tambah'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Makmum muwafiq adalah makmum yang mengikuti imam sejak awal dan punya cukup waktu membaca Al-Fatihah bersama imam. Makmum masbuq adalah makmum yang datang terlambat sehingga tertinggal rakaat dan wajib menyempurnakan kekurangan rakaat setelah imam salam.',
    explanation:
      'Pemahaman status masbuq dan muwafiq membantu makmum menghitung rakaat yang sah ketika sholat berjamaah.',
  },
];
