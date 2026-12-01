import { Question } from '../types/quiz';

export const QUESTIONS_SOSIAL_BAHASA: Question[] = [
  // ==========================================
  // BAHASA INDONESIA (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'bi-pg-1',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Teks Deskripsi',
    prompt:
      'Bacalah kutipan berikut: "Pantai Parangtritis memiliki hamparan pasir hitam halus yang berkilau diterpa cahaya senja, diiringi deburan ombak Samudra Hindia." Tujuan utama teks deskripsi tersebut adalah...',
    options: [
      { id: 'a', text: 'Menggambarkan objek pantai secara rinci seolah pembaca ikut melihat dan merasakannya', isCorrect: true },
      { id: 'b', text: 'Menjelaskan langkah-langkah cara berenang di laut lepas', isCorrect: false },
      { id: 'c', text: 'Menceritakan kisah legenda fiksi tentang penunggu lautan', isCorrect: false },
      { id: 'd', text: 'Mengajak pembaca membeli tiket wisata dengan harga promo', isCorrect: false },
    ],
    explanation:
      'Teks deskripsi bertujuan melukiskan objek secara jelas dan melibatkan pancaindra pembaca agar seakan menyaksikan objek secara langsung.',
  },
  {
    id: 'bi-pg-2',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Majas dalam Teks Deskripsi',
    prompt:
      'Kalimat: "Angin pagi berbisik lembut menyapa dedaunan di halaman madrasah." Kalimat tersebut menggunakan majas...',
    options: [
      { id: 'a', text: 'Hiperbola', isCorrect: false },
      { id: 'b', text: 'Personifikasi', isCorrect: true },
      { id: 'c', text: 'Metafora', isCorrect: false },
      { id: 'd', text: 'Ironi', isCorrect: false },
    ],
    explanation:
      'Majas personifikasi memberikan sifat atau perilaku manusia (berbisik, menyapa) kepada benda mati atau alam (angin pagi).',
  },
  {
    id: 'bi-pg-3',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Puisi Rakyat · Pantun',
    prompt:
      'Ciri-ciri pantun yang benar dalam sastra puisi rakyat Melayu adalah...',
    options: [
      { id: 'a', text: 'Satu bait terdiri dari 2 baris dengan rima a-a', isCorrect: false },
      { id: 'b', text: 'Keempat barisnya seluruhnya merupakan isi tanpa sampiran', isCorrect: false },
      { id: 'c', text: 'Satu bait terdiri dari 4 baris, bersajak a-b-a-b, baris 1–2 sampiran dan baris 3–4 isi', isCorrect: true },
      { id: 'd', text: 'Tidak terikat jumlah suku kata maupun rima akhir', isCorrect: false },
    ],
    explanation:
      'Pantun memiliki 4 baris tiap bait (8–12 suku kata), rima silang a-b-a-b, dua baris awal sampiran, dan dua baris akhir isi.',
  },
  {
    id: 'bi-pg-4',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Puisi Rakyat · Gurindam',
    prompt:
      'Perhatikan puisi rakyat berikut:\n"Barang siapa tiada memegang agama,\nSekali-kali tiada boleh dibilangkan nama."\nJenis puisi rakyat di atas adalah...',
    options: [
      { id: 'a', text: 'Pantun nasihat', isCorrect: false },
      { id: 'b', text: 'Syair sejarah', isCorrect: false },
      { id: 'c', text: 'Karmina kilat', isCorrect: false },
      { id: 'd', text: 'Gurindam', isCorrect: true },
    ],
    explanation:
      'Gurindam terdiri dari dua baris tiap bait, bersajak a-a, serta membentuk hubungan sebab-akibat berisi nasihat moral.',
  },
  {
    id: 'bi-pg-5',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Cerita Fantasi',
    prompt:
      'Salah satu ciri khas utama yang membedakan teks cerita fantasi dengan cerita realis biasa adalah...',
    options: [
      { id: 'a', text: 'Adanya keajaiban, keanehan, atau kemisteriusan yang melampaui hukum dunia nyata', isCorrect: true },
      { id: 'b', text: 'Selalu memuat tabel data statistik penduduk', isCorrect: false },
      { id: 'c', text: 'Ditulis khusus dalam bentuk langkah-langkah resep makanan', isCorrect: false },
      { id: 'd', text: 'Menggunakan bahasa baku ilmiah tanpa alur cerita', isCorrect: false },
    ],
    explanation:
      'Cerita fantasi menonjolkan unsur imajinasi bebas seperti sihir, lorong waktu, makhluk mitologi, atau dunia paralel.',
  },
  {
    id: 'bi-pg-6',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Struktur Teks Fantasi',
    prompt:
      'Tahap pemunculan masalah hingga puncak ketegangan yang dialami tokoh dalam struktur teks cerita fantasi disebut...',
    options: [
      { id: 'a', text: 'Orientasi', isCorrect: false },
      { id: 'b', text: 'Komplikasi', isCorrect: true },
      { id: 'c', text: 'Resolusi', isCorrect: false },
      { id: 'd', text: 'Judul', isCorrect: false },
    ],
    explanation:
      'Struktur cerita fantasi: Orientasi (pengenalan), Komplikasi (konflik hingga klimaks), dan Resolusi (penyelesaian masalah).',
  },
  {
    id: 'bi-pg-7',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Teks Prosedur · Kalimat Perintah',
    prompt:
      'Dalam teks prosedur membuat wedang jahe, kalimat manakah yang merupakan kalimat imperatif (perintah/larangan)?',
    options: [
      { id: 'a', text: 'Jahe merupakan tanaman rimpang penghangat tubuh.', isCorrect: false },
      { id: 'b', text: 'Apakah kamu suka minum wedang jahe di malam hari?', isCorrect: false },
      { id: 'c', text: 'Cuci bersih dua ruas jahe lalu geprek hingga memar!', isCorrect: true },
      { id: 'd', text: 'Minuman tradisional ini banyak dijual di angkringan.', isCorrect: false },
    ],
    explanation:
      'Kalimat imperatif berfungsi memberi instruksi atau perintah agar pembaca melakukan tindakan langsung.',
  },
  {
    id: 'bi-pg-8',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Kaidah Ejaan · Huruf Kapital & Kata Depan',
    prompt:
      'Penulisan kalimat di bawah ini yang paling sesuai dengan kaidah ejaan bahasa Indonesia (EYD V) adalah...',
    options: [
      { id: 'a', text: 'Siswa kelas VII sedang belajar diperpustakaan MTsN 7 Klaten.', isCorrect: false },
      { id: 'b', text: 'Siswa Kelas tujuh sedang belajar di perpustakaan mtsn 7 klaten.', isCorrect: false },
      { id: 'c', text: 'Siswa kelas VII sedang belajar di Perpustakaan mTsN 7 Klaten.', isCorrect: false },
      { id: 'd', text: 'Siswa kelas VII sedang belajar di perpustakaan MTsN 7 Klaten.', isCorrect: true },
    ],
    explanation:
      'Kata depan "di" yang menunjukkan tempat ditulis terpisah ("di perpustakaan"), nama lembaga ("MTsN 7 Klaten") diawali kapital, dan kata umum "perpustakaan" huruf kecil.',
  },
  {
    id: 'bi-pg-9',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Imbuhan meN-',
    prompt:
      'Kata dasar "sapu" jika mendapat awalan meN- akan luluh menjadi...',
    options: [
      { id: 'a', text: 'Menyapu', isCorrect: true },
      { id: 'b', text: 'Mensapu', isCorrect: false },
      { id: 'c', text: 'Mesapu', isCorrect: false },
      { id: 'd', text: 'Mengsapu', isCorrect: false },
    ],
    explanation:
      'Hukum K-T-S-P: kata dasar berawalan huruf K, T, S, atau P yang diikuti vokal akan luluh ketika mendapat imbuhan meN- (meN- + sapu = menyapu).',
  },
  {
    id: 'bi-pg-10',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Teks Prosedur · Kata Keterangan Cara',
    prompt:
      'Kalimat "Aduk adonan secara perlahan menggunakan spatula kayu hingga tercampur rata" mengandung keterangan...',
    options: [
      { id: 'a', text: 'Keterangan tempat dan waktu', isCorrect: false },
      { id: 'b', text: 'Keterangan cara dan alat', isCorrect: true },
      { id: 'c', text: 'Keterangan tujuan dan sebab', isCorrect: false },
      { id: 'd', text: 'Keterangan syarat', isCorrect: false },
    ],
    explanation:
      '"secara perlahan" adalah keterangan cara, sedangkan "menggunakan spatula kayu" adalah keterangan alat.',
  },
  {
    id: 'bi-pg-11',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Kalimat Perincian',
    prompt:
      'Kalimat perincian yang paling tepat untuk menjelaskan kalimat umum "Kucing peliharaanku sangat lincah" adalah...',
    options: [
      { id: 'a', text: 'Kucing adalah hewan mamalia berkaki empat.', isCorrect: false },
      { id: 'b', text: 'Aku memeliharanya sejak dua tahun lalu.', isCorrect: false },
      { id: 'c', text: 'Ia gemar melompat ke atas lemari, mengejar bola benang, dan berlari mengelilingi taman.', isCorrect: true },
      { id: 'd', text: 'Bulunya berwarna putih bersih seperti kapas.', isCorrect: false },
    ],
    explanation:
      'Kalimat perincian memberikan bukti atau detail konkret yang menjelaskan sifat "lincah".',
  },
  {
    id: 'bi-pg-12',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Sinonim & Antonim',
    prompt:
      'Dalam kalimat "Peserta didik dituntut menjaga kebersihan ruang kelas secara konsisten", sinonim paling tepat untuk kata "konsisten" adalah...',
    options: [
      { id: 'a', text: 'Berubah-ubah', isCorrect: false },
      { id: 'b', text: 'Terputus-putus', isCorrect: false },
      { id: 'c', text: 'Sementara', isCorrect: false },
      { id: 'd', text: 'Ajeg / terus-menerus', isCorrect: true },
    ],
    explanation:
      'Konsisten berarti tetap, ajeg, selaras, atau berkelanjutan tanpa berubah-ubah.',
  },
  {
    id: 'bi-pg-13',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Unsur Intrinsik · Latar',
    prompt:
      'Kutipan cerita: "Pukul lima sore, hujan deras masih mengguyur halaman sekolah yang mulai sepi." Unsur intrinsik yang paling menonjol dalam kutipan tersebut adalah...',
    options: [
      { id: 'a', text: 'Latar waktu dan latar tempat', isCorrect: true },
      { id: 'b', text: 'Watak antagonis', isCorrect: false },
      { id: 'c', text: 'Sudut pandang orang pertama', isCorrect: false },
      { id: 'd', text: 'Amanat cerita', isCorrect: false },
    ],
    explanation:
      '"Pukul lima sore" menunjukkan latar waktu, "halaman sekolah" latar tempat, dan "hujan deras, sepi" latar suasana.',
  },
  {
    id: 'bi-pg-14',
    subjectId: 'bahasa-indonesia',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Syair',
    prompt:
      'Puisi lama yang terdiri atas 4 baris per bait dengan rima a-a-a-a serta seluruh barisnya merupakan isi cerita atau nasihat disebut...',
    options: [
      { id: 'a', text: 'Pantun', isCorrect: false },
      { id: 'b', text: 'Syair', isCorrect: true },
      { id: 'c', text: 'Gurindam', isCorrect: false },
      { id: 'd', text: 'Talibun', isCorrect: false },
    ],
    explanation:
      'Syair memiliki pola rima akhir seragam (a-a-a-a) dan tidak memiliki sampiran seperti pantun.',
  },
  {
    id: 'bi-is-1',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Pantun',
    prompt:
      'Bagian baris kesatu dan kedua pada sebuah pantun disebut...',
    hint: 'Dimulai huruf S.',
    acceptedAnswers: ['sampiran'],
    displayAnswer: 'Sampiran',
    explanation:
      'Baris 1–2 pantun berfungsi sebagai sampiran (pembuka rima), sedangkan baris 3–4 adalah isi.',
  },
  {
    id: 'bi-is-2',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Struktur Teks Deskripsi',
    prompt:
      'Bagian awal teks deskripsi yang berisi nama objek, lokasi, dan gambaran umum tentang objek yang dideskripsikan disebut...',
    hint: 'Dimulai huruf I.',
    acceptedAnswers: ['identifikasi', 'gambaran umum'],
    displayAnswer: 'Identifikasi',
    explanation:
      'Struktur teks deskripsi: Identifikasi (gambaran umum), Deskripsi Bagian, dan Simpulan/Kesan.',
  },
  {
    id: 'bi-is-3',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Teks Prosedur',
    prompt:
      'Kalimat yang berisi perintah atau larangan dalam teks prosedur disebut kalimat...',
    hint: 'Istilah kebahasaan: Im...',
    acceptedAnswers: ['imperatif', 'kalimat imperatif', 'perintah'],
    displayAnswer: 'Imperatif',
    explanation:
      'Kalimat imperatif menyatakan perintah, ajakan, atau larangan langkah kerja.',
  },
  {
    id: 'bi-is-4',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Unsur Intrinsik',
    prompt:
      'Pesan moral atau pelajaran baik yang ingin disampaikan pengarang kepada pembaca melalui sebuah cerita disebut...',
    hint: 'Dimulai huruf A.',
    acceptedAnswers: ['amanat'],
    displayAnswer: 'Amanat',
    explanation:
      'Amanat adalah pesan kebaikan yang tersirat maupun tersurat dalam karya sastra.',
  },
  {
    id: 'bi-is-5',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Kata Baku',
    prompt:
      'Bentuk kata baku yang tepat dari kata tidak baku "apotik" dan "praktek" secara berturut-turut untuk "praktek" adalah...',
    hint: 'Ganti ejaan tidak baku dengan a.',
    acceptedAnswers: ['praktik'],
    displayAnswer: 'Praktik',
    explanation:
      'Menurut KBBI, kata bakunya adalah "apotek" dan "praktik" (bukan apotik atau praktek).',
  },
  {
    id: 'bi-is-6',
    subjectId: 'bahasa-indonesia',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Majas',
    prompt:
      'Majas yang melebih-lebihkan kenyataan dari keadaan yang sebenarnya (contoh: "Suaranya menggelegar membelah langit") adalah majas...',
    hint: 'Dimulai huruf H.',
    acceptedAnswers: ['hiperbola'],
    displayAnswer: 'Hiperbola',
    explanation:
      'Hiperbola adalah gaya bahasa yang mengandung pernyataan berlebihan untuk memberi kesan dramatis.',
  },

  // ==========================================
  // PJOK (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'pjok-pg-1',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Sepak Bola · Teknik Dasar',
    prompt:
      'Teknik dasar menendang bola jarak pendek ke arah teman satu tim dengan akurasi paling stabil dalam permainan sepak bola menggunakan...',
    options: [
      { id: 'a', text: 'Kaki bagian dalam', isCorrect: true },
      { id: 'b', text: 'Ujung jari kaki', isCorrect: false },
      { id: 'c', text: 'Tumit bagian belakang', isCorrect: false },
      { id: 'd', text: 'Lutut kaki tumpu', isCorrect: false },
    ],
    explanation:
      'Mengumpan (passing) jarak pendek paling akurat menggunakan kaki bagian dalam karena bidang kontaknya lebar dan rata.',
  },
  {
    id: 'pjok-pg-2',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Bola Voli · Servis & Passing',
    prompt:
      'Gerakan mengumpan bola voli kepada pengumpan (tosser) atau menerima bola servis keras dari lawan dengan posisi kedua lengan lurus rapat di depan badan disebut...',
    options: [
      { id: 'a', text: 'Smash', isCorrect: false },
      { id: 'b', text: 'Passing bawah', isCorrect: true },
      { id: 'c', text: 'Blocking', isCorrect: false },
      { id: 'd', text: 'Passing atas', isCorrect: false },
    ],
    explanation:
      'Passing bawah dipakai saat bola berada di bawah kepala/dada, terutama saat menerima servis atau serangan lawan.',
  },
  {
    id: 'pjok-pg-3',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Bola Basket · Teknik Dribbling',
    prompt:
      'Tujuan utama teknik menggiring bola (dribbling) dalam permainan bola basket adalah...',
    options: [
      { id: 'a', text: 'Menghentikan pertandingan sementara', isCorrect: false },
      { id: 'b', text: 'Menghindari garis lemparan bebas', isCorrect: false },
      { id: 'c', text: 'Membawa bola mendekati ring lawan dan mencari ruang terbuka untuk mengoper atau menembak', isCorrect: true },
      { id: 'd', text: 'Menendang bola melewati garis tengah lapangan', isCorrect: false },
    ],
    explanation:
      'Pemain basket dilarang berlari sambil memegang bola tanpa memantulkannya; dribbling memungkinkan pergerakan mencari posisi mencetak angka.',
  },
  {
    id: 'pjok-pg-4',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Bulutangkis · Pegangan Raket',
    prompt:
      'Cara memegang raket bulutangkis yang posisinya mirip seperti orang sedang berjabat tangan disebut teknik pegangan...',
    options: [
      { id: 'a', text: 'Backhand grip', isCorrect: false },
      { id: 'b', text: 'Frying pan grip', isCorrect: false },
      { id: 'c', text: 'American grip', isCorrect: false },
      { id: 'd', text: 'Forehand grip', isCorrect: true },
    ],
    explanation:
      'Forehand grip dilakukan seperti berjabat tangan, membentuk huruf V antara ibu jari dan jari telunjuk di sisi pegangan raket.',
  },
  {
    id: 'pjok-pg-5',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Atletik · Lari Jarak Pendek',
    prompt:
      'Pada nomor lari jarak pendek (sprint 100 meter), jenis start yang wajib digunakan oleh pelari adalah...',
    options: [
      { id: 'a', text: 'Start jongkok (crouching start)', isCorrect: true },
      { id: 'b', text: 'Start berdiri (standing start)', isCorrect: false },
      { id: 'c', text: 'Start melayang (flying start)', isCorrect: false },
      { id: 'd', text: 'Start duduk bebas', isCorrect: false },
    ],
    explanation:
      'Start jongkok memberi tolakan awal paling eksplosif pada nomor lari jarak pendek (100 m, 200 m, 400 m).',
  },
  {
    id: 'pjok-pg-6',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Atletik · Lompat Jauh',
    prompt:
      'Saat melakukan tolakan pada papan tumpu lompat jauh agar menghasilkan jarak lompatan maksimal tanpa diskualifikasi, kaki tumpu harus...',
    options: [
      { id: 'a', text: 'Mendarat dengan kedua tumit secara bersamaan sebelum melompat', isCorrect: false },
      { id: 'b', text: 'Menolak kuat tepat pada papan tumpuan dengan satu kaki terkuat tanpa melewati batas papan', isCorrect: true },
      { id: 'c', text: 'Melompat menggunakan dua kaki bersamaan dari luar lintasan', isCorrect: false },
      { id: 'd', text: 'Menginjak garis pasir di depan papan tumpu', isCorrect: false },
    ],
    explanation:
      'Tolakan lompat jauh dilakukan menggunakan satu kaki terkuat tepat di papan tumpu (tidak boleh melebihi batas tepi depan papan).',
  },
  {
    id: 'pjok-pg-7',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Kebugaran Jasmani',
    prompt:
      'Latihan push-up yang dilakukan secara teratur berfungsi terutama untuk melatih kekuatan dan daya tahan otot bagian...',
    options: [
      { id: 'a', text: 'Tungkai kaki dan betis', isCorrect: false },
      { id: 'b', text: 'Otot perut bawah saja', isCorrect: false },
      { id: 'c', text: 'Lengan, bahu, dan dada', isCorrect: true },
      { id: 'd', text: 'Leher dan punggung bawah', isCorrect: false },
    ],
    explanation:
      'Push-up melatih otot lengan (trisep), bahu (deltoid), dan dada (pektoralis). Sit-up melatih otot perut.',
  },
  {
    id: 'pjok-pg-8',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Kebugaran Jasmani · Komponen',
    prompt:
      'Kemampuan tubuh melakukan aktivitas fisik dalam jangka waktu lama tanpa mengalami kelelahan yang berarti (dilatih dengan lari joging 12 menit) disebut...',
    options: [
      { id: 'a', text: 'Kelincahan (agility)', isCorrect: false },
      { id: 'b', text: 'Keseimbangan (balance)', isCorrect: false },
      { id: 'c', text: 'Kelentukan (flexibility)', isCorrect: false },
      { id: 'd', text: 'Daya tahan jantung dan paru-paru (cardiorespiratory endurance)', isCorrect: true },
    ],
    explanation:
      'Daya tahan aerobik/jantung-paru dilatih melalui aktivitas ritmis berkelanjutan seperti lari jarak menengah, bersepeda, atau berenang.',
  },
  {
    id: 'pjok-pg-9',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Senam Lantai · Guling Depan',
    prompt:
      'Saat melakukan gerakan guling depan (forward roll) di atas matras, bagian tubuh yang pertama kali menyentuh matras setelah kedua telapak tangan bertumpu adalah...',
    options: [
      { id: 'a', text: 'Tengkuk atau punggung bagian atas dengan dagu dirapatkan ke dada', isCorrect: true },
      { id: 'b', text: 'Ubun-ubun kepala bagian tengah', isCorrect: false },
      { id: 'c', text: 'Dahi bagian depan', isCorrect: false },
      { id: 'd', text: 'Pinggang bagian bawah', isCorrect: false },
    ],
    explanation:
      'Menempelkan dagu ke dada dan menumpukan tengkuk (bukan ubun-ubun) mencegah cedera leher saat berguling ke depan.',
  },
  {
    id: 'pjok-pg-10',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Kesehatan · Gizi Seimbang',
    prompt:
      'Zat gizi yang berfungsi sebagai sumber energi utama bagi aktivitas fisik dan otak pelajar adalah...',
    options: [
      { id: 'a', text: 'Vitamin dan mineral', isCorrect: false },
      { id: 'b', text: 'Karbohidrat', isCorrect: true },
      { id: 'c', text: 'Air mineral saja', isCorrect: false },
      { id: 'd', text: 'Serat selulosa', isCorrect: false },
    ],
    explanation:
      'Karbohidrat (nasi, roti, jagung, kentang, ubi) adalah sumber energi utama tubuh, sedangkan protein berperan sebagai zat pembangun sel.',
  },
  {
    id: 'pjok-pg-11',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Pencak Silat · Kuda-Kuda',
    prompt:
      'Sikap dasar dalam bela diri pencak silat yang berfungsi memperkokoh posisi kaki agar tidak mudah dijatuhkan saat menyerang maupun bertahan disebut...',
    options: [
      { id: 'a', text: 'Pukulan lurus', isCorrect: false },
      { id: 'b', text: 'Tendangan sabit', isCorrect: false },
      { id: 'c', text: 'Sikap kuda-kuda', isCorrect: true },
      { id: 'd', text: 'Tangkisan luar', isCorrect: false },
    ],
    explanation:
      'Kuda-kuda adalah posisi menapakkan kaki untuk memperkokoh keseimbangan tubuh dalam pencak silat.',
  },
  {
    id: 'pjok-pg-12',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Prinsip Pemanasan',
    prompt:
      'Mengapa setiap siswa wajib melakukan pemanasan (warming up) sebelum olahraga inti?',
    options: [
      { id: 'a', text: 'Agar cepat kehabisan tenaga sebelum bertanding', isCorrect: false },
      { id: 'b', text: 'Untuk menurunkan suhu otot dan menghentikan detak jantung', isCorrect: false },
      { id: 'c', text: 'Agar seragam olahraga tidak kusut', isCorrect: false },
      { id: 'd', text: 'Menaikkan suhu tubuh secara bertahap, melancarkan aliran darah ke otot, dan mengurangi risiko cedera', isCorrect: true },
    ],
    explanation:
      'Pemanasan mempersiapkan sendi, otot, dan sistem peredaran darah agar siap menerima beban latihan sehingga terhindar dari kram atau terkilir.',
  },
  {
    id: 'pjok-pg-13',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Renang · Gaya Dada',
    prompt:
      'Gerakan kaki pada renang gaya dada (gaya katak) meniru gerakan...',
    options: [
      { id: 'a', text: 'Tendangan katak secara simetris membuka lalu mendorong ke belakang', isCorrect: true },
      { id: 'b', text: 'Tendangan naik-turun bergantian lurus seperti gunting', isCorrect: false },
      { id: 'c', text: 'Gerakan kedua kaki terikat menyatu seperti ekor lumba-lumba', isCorrect: false },
      { id: 'd', text: 'Berjalan tegak lurus di dasar kolam', isCorrect: false },
    ],
    explanation:
      'Renang gaya dada menggerakkan kedua kaki serentak menekuk, membuka ke samping, dan mendorong air ke belakang seperti katak.',
  },
  {
    id: 'pjok-pg-14',
    subjectId: 'pjok',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Pertolongan Pertama (P3K)',
    prompt:
      'Tindakan pertama yang paling tepat (prinsip RICE) ketika pergelangan kaki teman terkilir saat bermain basket adalah...',
    options: [
      { id: 'a', text: 'Dipaksa terus berlari agar sendinya kembali panas', isCorrect: false },
      { id: 'b', text: 'Mengistirahatkan kaki, mengompres es, membalut elastis, dan meninggikan posisi kaki', isCorrect: true },
      { id: 'c', text: 'Dipijat keras langsung di bagian yang bengkak', isCorrect: false },
      { id: 'd', text: 'Direndam dalam air panas mendidih', isCorrect: false },
    ],
    explanation:
      'Prinsip RICE: Rest (istirahatkan), Ice (kompres es untuk meredakan bengkak), Compression (balut lembut), Elevation (tinggikan).',
  },
  {
    id: 'pjok-is-1',
    subjectId: 'pjok',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Sepak Bola',
    prompt:
      'Jumlah pemain inti dalam satu tim permainan sepak bola di lapangan adalah ... orang.',
    hint: 'Angka dua digit.',
    acceptedAnswers: ['11', 'sebelas'],
    displayAnswer: '11',
    explanation:
      'Satu regu sepak bola terdiri dari 11 pemain inti di lapangan (10 pemain + 1 penjaga gawang).',
  },
  {
    id: 'pjok-is-2',
    subjectId: 'pjok',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Kebugaran Jasmani',
    prompt:
      'Latihan jasmani dengan posisi tidur telentang, lutut ditekuk, lalu mengangkat tubuh bagian atas menuju lutut untuk melatih otot perut disebut...',
    hint: 'Dua kata Bahasa Inggris: S... u...',
    acceptedAnswers: ['sit up', 'sit-up', 'situp'],
    displayAnswer: 'Sit up',
    explanation:
      'Sit up melatih kekuatan dan daya tahan otot perut (abdominal).',
  },
  {
    id: 'pjok-is-3',
    subjectId: 'pjok',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Bola Voli',
    prompt:
      'Pukulan pembuka sekaligus tanda dimulainya reli pertandingan dalam permainan bola voli dari belakang garis lapangan disebut...',
    hint: 'Dimulai huruf S.',
    acceptedAnswers: ['servis', 'service'],
    displayAnswer: 'Servis',
    explanation:
      'Servis adalah pukulan awal untuk menyeberangkan bola ke area lawan dari belakang garis akhir.',
  },
  {
    id: 'pjok-is-4',
    subjectId: 'pjok',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Atletik · Aba-Aba Start',
    prompt:
      'Tiga urutan aba-aba pada start jongkok lari jarak pendek adalah: Bersedia, ..., dan Ya (atau bunyi pistol)!',
    hint: 'Satu kata sebelum Ya.',
    acceptedAnswers: ['siap'],
    displayAnswer: 'Siap',
    explanation:
      'Urutan aba-aba start jongkok resmi adalah "Bersedia" – "Siap" – "Ya".',
  },
  {
    id: 'pjok-is-5',
    subjectId: 'pjok',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Senam Lantai',
    prompt:
      'Alas busa tebal yang wajib digunakan untuk melindungi tubuh saat melakukan gerakan senam lantai disebut...',
    hint: 'Dimulai huruf M.',
    acceptedAnswers: ['matras'],
    displayAnswer: 'Matras',
    explanation:
      'Matras meredam benturan tubuh dengan lantai pada senam guling depan, guling belakang, maupun kayang.',
  },
  {
    id: 'pjok-is-6',
    subjectId: 'pjok',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Gizi Seimbang',
    prompt:
      'Zat gizi yang berperan utama sebagai zat pembangun sel dan memperbaiki jaringan otot tubuh (banyak terdapat pada telur, ikan, tempe) adalah...',
    hint: 'Dimulai huruf P.',
    acceptedAnswers: ['protein'],
    displayAnswer: 'Protein',
    explanation:
      'Protein hewani dan nabati berfungsi membangun sel baru, hormon, enzim, serta memperbaiki otot.',
  },

  // ==========================================
  // IPS (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'ips-pg-1',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Letak Astronomis Indonesia',
    prompt:
      'Berdasarkan garis lintang dan garis bujurnya, letak astronomis wilayah Indonesia berada pada...',
    options: [
      { id: 'a', text: '6° LU – 11° LS dan 95° BT – 141° BT', isCorrect: true },
      { id: 'b', text: '23° LU – 66° LU dan 10° BB – 40° BT', isCorrect: false },
      { id: 'c', text: '6° LS – 20° LS dan 100° BB – 141° BB', isCorrect: false },
      { id: 'd', text: '0° LU – 30° LU dan 50° BT – 90° BT', isCorrect: false },
    ],
    explanation:
      'Letak astronomis Indonesia 6° LU–11° LS membuat Indonesia beriklim tropis, dan 95° BT–141° BT membagi Indonesia ke dalam 3 zona waktu (WIB, WITA, WIT).',
  },
  {
    id: 'ips-pg-2',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Pembagian Waktu Indonesia',
    prompt:
      'Jika di Yogyakarta (WIB) menunjukkan pukul 08.00 pagi, maka waktu yang ditunjukkan di Kota Makassar (WITA) dan Jayapura (WIT) secara berturut-turut adalah...',
    options: [
      { id: 'a', text: '07.00 WITA dan 06.00 WIT', isCorrect: false },
      { id: 'b', text: '09.00 WITA dan 10.00 WIT', isCorrect: true },
      { id: 'c', text: '09.00 WITA dan 09.00 WIT', isCorrect: false },
      { id: 'd', text: '10.00 WITA dan 11.00 WIT', isCorrect: false },
    ],
    explanation:
      'Setiap bergeser ke timur satu zona waktu bertambah 1 jam: WITA = WIB + 1 jam (09.00), WIT = WIB + 2 jam (10.00).',
  },
  {
    id: 'ips-pg-3',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Letak Geografis Indonesia',
    prompt:
      'Secara geografis, wilayah Indonesia terletak di posisi silang yang strategis karena diapit oleh dua benua dan dua samudra, yaitu...',
    options: [
      { id: 'a', text: 'Benua Eropa & Afrika serta Samudra Atlantik & Arktik', isCorrect: false },
      { id: 'b', text: 'Benua Amerika & Eropa serta Samudra Pasifik & Atlantik', isCorrect: false },
      { id: 'c', text: 'Benua Asia & Australia serta Samudra Hindia & Pasifik', isCorrect: true },
      { id: 'd', text: 'Benua Asia & Afrika serta Samudra Hindia & Atlantik', isCorrect: false },
    ],
    explanation:
      'Indonesia terletak di antara Benua Asia di utara dan Australia di selatan, serta Samudra Hindia dan Samudra Pasifik.',
  },
  {
    id: 'ips-pg-4',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Syarat Interaksi Sosial',
    prompt:
      'Dua syarat mutlak agar dapat terjadi interaksi sosial di masyarakat adalah adanya...',
    options: [
      { id: 'a', text: 'Uang dan kekuasaan', isCorrect: false },
      { id: 'b', text: 'Persaingan dan konflik', isCorrect: false },
      { id: 'c', text: 'Teknologi internet dan gawai', isCorrect: false },
      { id: 'd', text: 'Kontak sosial dan komunikasi', isCorrect: true },
    ],
    explanation:
      'Interaksi sosial hanya dapat berlangsung jika ada kontak sosial (baik langsung maupun lewat media) dan komunikasi (saling menafsirkan pesan).',
  },
  {
    id: 'ips-pg-5',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Bentuk Interaksi Asosiatif',
    prompt:
      'Warga desa bergotong royong membersihkan saluran irigasi menjelang musim hujan. Bentuk interaksi sosial yang mengarah pada persatuan seperti contoh tersebut bersifat...',
    options: [
      { id: 'a', text: 'Asosiatif (kerja sama)', isCorrect: true },
      { id: 'b', text: 'Disosiatif (pertentangan)', isCorrect: false },
      { id: 'c', text: 'Kontravensi terselubung', isCorrect: false },
      { id: 'd', text: 'Persaingan tidak sehat', isCorrect: false },
    ],
    explanation:
      'Proses sosial asosiatif mencakup kerja sama, akomodasi, asimilasi, dan akulturasi yang mempererat persatuan.',
  },
  {
    id: 'ips-pg-6',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Lembaga Sosial · Keluarga',
    prompt:
      'Lembaga sosial terkecil dan pertama kali dikenal seorang anak sejak lahir yang mengajarkan kasih sayang, sopan santun, serta nilai dasar kehidupan adalah lembaga...',
    options: [
      { id: 'a', text: 'Ekonomi', isCorrect: false },
      { id: 'b', text: 'Keluarga', isCorrect: true },
      { id: 'c', text: 'Politik', isCorrect: false },
      { id: 'd', text: 'Hukum', isCorrect: false },
    ],
    explanation:
      'Keluarga merupakan lembaga sosial primer yang menjalankan fungsi sosialisasi pertama, afeksi (kasih sayang), reproduksi, dan perlindungan anak.',
  },
  {
    id: 'ips-pg-7',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Kelangkaan Ekonomi',
    prompt:
      'Inti masalah ekonomi yang dihadapi manusia (kelangkaan/scarcity) terjadi karena...',
    options: [
      { id: 'a', text: 'Semua barang tersedia gratis tanpa batas', isCorrect: false },
      { id: 'b', text: 'Manusia tidak lagi memiliki keinginan membeli barang', isCorrect: false },
      { id: 'c', text: 'Alat pemuas kebutuhan (sumber daya) jumlahnya terbatas, sedangkan kebutuhan manusia tidak terbatas', isCorrect: true },
      { id: 'd', text: 'Harga barang selalu turun setiap tahun', isCorrect: false },
    ],
    explanation:
      'Kelangkaan muncul akibat ketidakseimbangan antara kebutuhan manusia yang terus berkembang dengan ketersediaan sumber daya yang terbatas.',
  },
  {
    id: 'ips-pg-8',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Skala Prioritas & Kebutuhan Primer',
    prompt:
      'Di antara kebutuhan seorang siswa berikut ini, manakah yang termasuk kebutuhan primer yang harus dipenuhi paling utama?',
    options: [
      { id: 'a', text: 'Konsol gim terbaru', isCorrect: false },
      { id: 'b', text: 'Jam tangan mewah bermerek', isCorrect: false },
      { id: 'c', text: 'Liburan ke luar negeri setiap bulan', isCorrect: false },
      { id: 'd', text: 'Makanan bergizi, pakaian layak, dan tempat tinggal', isCorrect: true },
    ],
    explanation:
      'Kebutuhan primer adalah kebutuhan pokok demi kelangsungan hidup layak (sandang, pangan, papan).',
  },
  {
    id: 'ips-pg-9',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Kegiatan Ekonomi · Distribusi',
    prompt:
      'Pedagang sayur membeli hasil panen langsung dari petani di lereng gunung lalu mengangkut dan menjualnya di pasar kota agar sampai ke konsumen. Kegiatan pedagang tersebut dinamakan...',
    options: [
      { id: 'a', text: 'Distribusi', isCorrect: true },
      { id: 'b', text: 'Produksi', isCorrect: false },
      { id: 'c', text: 'Konsumsi', isCorrect: false },
      { id: 'd', text: 'Eksplorasi', isCorrect: false },
    ],
    explanation:
      'Distribusi adalah kegiatan menyalurkan barang dan jasa dari pihak produsen hingga ke tangan konsumen.',
  },
  {
    id: 'ips-pg-10',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Barang Substitusi vs Komplementer',
    prompt:
      'Sepatu sekolah dengan kaus kaki atau kompor gas dengan tabung elpiji dalam ilmu ekonomi termasuk pasangan barang...',
    options: [
      { id: 'a', text: 'Substitusi (saling menggantikan)', isCorrect: false },
      { id: 'b', text: 'Komplementer (saling melengkapi)', isCorrect: true },
      { id: 'c', text: 'Bebas tanpa harga', isCorrect: false },
      { id: 'd', text: 'Illith (berlebihan)', isCorrect: false },
    ],
    explanation:
      'Barang komplementer adalah barang yang kegunaannya saling melengkapi satu sama lain saat dipakai bersamaan.',
  },
  {
    id: 'ips-pg-11',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Sejarah Awal · Masa Praaksara',
    prompt:
      'Zaman ketika manusia purba belum mengenal tulisan sehingga jejak kehidupannya dipelajari dari fosil dan artefak batu disebut masa...',
    options: [
      { id: 'a', text: 'Masa aksara modern', isCorrect: false },
      { id: 'b', text: 'Era revolusi industri', isCorrect: false },
      { id: 'c', text: 'Masa praaksara (prasejarah)', isCorrect: true },
      { id: 'd', text: 'Zaman informasi digital', isCorrect: false },
    ],
    explanation:
      'Praaksara berasal dari "pra" (sebelum) dan "aksara" (tulisan), yaitu periode sebelum manusia mengenal tulisan.',
  },
  {
    id: 'ips-pg-12',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Pelestarian Lingkungan',
    prompt:
      'Penanaman kembali hutan yang gundul untuk mencegah tanah longsor dan menjaga cadangan air tanah disebut...',
    options: [
      { id: 'a', text: 'Urbanisasi', isCorrect: false },
      { id: 'b', text: 'Deforestasi', isCorrect: false },
      { id: 'c', text: 'Abrasi', isCorrect: false },
      { id: 'd', text: 'Reboisasi', isCorrect: true },
    ],
    explanation:
      'Reboisasi adalah penghijauan kembali lahan hutan yang rusak agar ekosistem tetap lestari.',
  },
  {
    id: 'ips-pg-13',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Faktor Interaksi · Simpati & Empati',
    prompt:
      'Ketika terjadi bencana alam, siswa SMP ikut merasakan kesedihan mendalam hingga langsung menggalang donasi sembako dan pakaian layak pakai untuk membantu korban. Tindakan nyata ikut merasakan dan membantu penderitaan orang lain disebut...',
    options: [
      { id: 'a', text: 'Empati', isCorrect: true },
      { id: 'b', text: 'Imitasi', isCorrect: false },
      { id: 'c', text: 'Sugesti', isCorrect: false },
      { id: 'd', text: 'Konflik', isCorrect: false },
    ],
    explanation:
      'Empati merupakan simpati mendalam yang disertai aksi nyata ikut merasakan kondisi pihak lain.',
  },
  {
    id: 'ips-pg-14',
    subjectId: 'ips',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Unsur Peta',
    prompt:
      'Keterangan yang menjelaskan arti seluruh simbol warna, garis, maupun ikon yang tergambar pada sebuah peta disebut...',
    options: [
      { id: 'a', text: 'Garis astronomis', isCorrect: false },
      { id: 'b', text: 'Legenda', isCorrect: true },
      { id: 'c', text: 'Inset peta', isCorrect: false },
      { id: 'd', text: 'Orientasi arah', isCorrect: false },
    ],
    explanation:
      'Legenda berisi daftar keterangan simbol-simbol pada peta agar pembaca memahami isi peta dengan benar.',
  },
  {
    id: 'ips-is-1',
    subjectId: 'ips',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Kegiatan Ekonomi',
    prompt:
      'Kegiatan menghabiskan atau menggunakan nilai guna suatu barang maupun jasa untuk memenuhi kebutuhan disebut...',
    hint: 'Dimulai huruf K.',
    acceptedAnswers: ['konsumsi'],
    displayAnswer: 'Konsumsi',
    explanation:
      'Konsumsi adalah pemakaian barang/jasa oleh konsumen, seperti makan nasi atau memakai seragam sekolah.',
  },
  {
    id: 'ips-is-2',
    subjectId: 'ips',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Zona Waktu',
    prompt:
      'Provinsi Jawa Tengah dan wilayah Pulau Jawa lainnya termasuk dalam daerah pembagian waktu...',
    hint: 'Singkatan tiga huruf.',
    acceptedAnswers: ['wib', 'waktu indonesia barat'],
    displayAnswer: 'WIB',
    explanation:
      'Pulau Jawa, Sumatra, Kalimantan Barat, dan Kalimantan Tengah termasuk Zona Waktu Indonesia Barat (WIB / UTC+7).',
  },
  {
    id: 'ips-is-3',
    subjectId: 'ips',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Lembaga Sosial',
    prompt:
      'Sekolah dan madrasah tempat peserta didik menuntut ilmu pengetahuan dan budi pekerti termasuk ke dalam lembaga...',
    hint: 'Satu kata: Pen...',
    acceptedAnswers: ['pendidikan', 'lembaga pendidikan'],
    displayAnswer: 'Pendidikan',
    explanation:
      'Lembaga pendidikan bertugas mewariskan ilmu pengetahuan, keterampilan, dan karakter kepada generasi muda.',
  },
  {
    id: 'ips-is-4',
    subjectId: 'ips',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Barang Pengganti',
    prompt:
      'Jika harga beras mahal, masyarakat dapat menggantinya dengan singkong atau jagung. Barang yang fungsinya dapat saling menggantikan disebut barang...',
    hint: 'Dimulai huruf S.',
    acceptedAnswers: ['substitusi', 'subtitusi', 'barang substitusi'],
    displayAnswer: 'Substitusi',
    explanation:
      'Barang substitusi adalah barang pengganti yang memiliki fungsi serupa.',
  },
  {
    id: 'ips-is-5',
    subjectId: 'ips',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Bentuk Interaksi',
    prompt:
      'Proses meniru gaya berbicara, cara berpakaian, atau kebiasaan seseorang karena kekaguman dalam interaksi sosial disebut...',
    hint: 'Dimulai huruf I.',
    acceptedAnswers: ['imitasi'],
    displayAnswer: 'Imitasi',
    explanation:
      'Imitasi adalah tindakan meniru perilaku atau penampilan orang lain.',
  },
  {
    id: 'ips-is-6',
    subjectId: 'ips',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Pencemaran',
    prompt:
      'Garis khayal melingkar yang membagi bumi menjadi belahan bumi utara dan belahan bumi selatan (0° lintang) disebut garis...',
    hint: 'Dimulai huruf K atau E.',
    acceptedAnswers: ['khatulistiwa', 'ekuator', 'equator'],
    displayAnswer: 'Khatulistiwa',
    explanation:
      'Garis khatulistiwa (ekuator) adalah garis lintang 0° yang melintasi Indonesia (antara lain Pontianak).',
  },

  // ==========================================
  // PKn (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'pkn-pg-1',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Sejarah BPUPKI',
    prompt:
      'Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI / Dokuritsu Junbi Cosakai) diketuai oleh...',
    options: [
      { id: 'a', text: 'dr. K.R.T. Radjiman Wedyodiningrat', isCorrect: true },
      { id: 'b', text: 'Ir. Soekarno', isCorrect: false },
      { id: 'c', text: 'Drs. Mohammad Hatta', isCorrect: false },
      { id: 'd', text: 'Mr. Soepomo', isCorrect: false },
    ],
    explanation:
      'BPUPKI diketuai oleh dr. K.R.T. Radjiman Wedyodiningrat dengan wakil R.P. Soeroso dan Ichibangase Yosio.',
  },
  {
    id: 'pkn-pg-2',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Tokoh Perumus Dasar Negara',
    prompt:
      'Tiga tokoh nasional yang menyampaikan gagasan rumusan dasar negara dalam sidang pertama BPUPKI (29 Mei – 1 Juni 1945) adalah...',
    options: [
      { id: 'a', text: 'Ki Hajar Dewantara, Sutomo, dan Tan Malaka', isCorrect: false },
      { id: 'b', text: 'Mr. Muhammad Yamin, Mr. Soepomo, dan Ir. Soekarno', isCorrect: true },
      { id: 'c', text: 'Moh. Hatta, Agus Salim, dan Ahmad Soebardjo', isCorrect: false },
      { id: 'd', text: 'Sudirman, Diponegoro, dan Imam Bonjol', isCorrect: false },
    ],
    explanation:
      'Tiga perumus dasar negara pada sidang BPUPKI I secara berurutan adalah Mr. Muhammad Yamin (29 Mei), Mr. Soepomo (31 Mei), dan Ir. Soekarno (1 Juni 1945).',
  },
  {
    id: 'pkn-pg-3',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Hari Lahir Pancasila',
    prompt:
      'Pada tanggal 1 Juni 1945, Ir. Soekarno untuk pertama kalinya memperkenalkan istilah "Pancasila" dalam pidatonya. Oleh karena itu, tanggal 1 Juni diperingati sebagai...',
    options: [
      { id: 'a', text: 'Hari Kebangkitan Nasional', isCorrect: false },
      { id: 'b', text: 'Hari Pahlawan', isCorrect: false },
      { id: 'c', text: 'Hari Lahir Pancasila', isCorrect: true },
      { id: 'd', text: 'Hari Konstitusi', isCorrect: false },
    ],
    explanation:
      'Tanggal 1 Juni 1945 ditetapkan sebagai Hari Lahir Pancasila karena pada hari itu nama Pancasila pertama kali dicetuskan Ir. Soekarno di sidang BPUPKI.',
  },
  {
    id: 'pkn-pg-4',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Piagam Jakarta & Semangat Persatuan',
    prompt:
      'Perubahan tujuh kata pada sila pertama Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa" pada 18 Agustus 1945 mencerminkan sikap luhur para pendiri bangsa, yaitu...',
    options: [
      { id: 'a', text: 'Memaksakan kehendak kelompok sendiri', isCorrect: false },
      { id: 'b', text: 'Menunda kemerdekaan bangsa Indonesia', isCorrect: false },
      { id: 'c', text: 'Mengutamakan ego daerah tertentu', isCorrect: false },
      { id: 'd', text: 'Toleransi dan mengutamakan persatuan serta keutuhan bangsa Indonesia di atas kepentingan golongan', isCorrect: true },
    ],
    explanation:
      'Para tokoh Islam dan kebangsaan berjiwa besar menyepakati rumusan "Ketuhanan Yang Maha Esa" demi menjaga persatuan bangsa Indonesia yang majemuk.',
  },
  {
    id: 'pkn-pg-5',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Hasil Sidang PPKI 18 Agustus 1945',
    prompt:
      'Berikut ini yang merupakan salah satu keputusan penting sidang PPKI pada tanggal 18 Agustus 1945 adalah...',
    options: [
      { id: 'a', text: 'Mengesahkan UUD Negara Republik Indonesia Tahun 1945 serta memilih Soekarno-Hatta sebagai Presiden dan Wakil Presiden', isCorrect: true },
      { id: 'b', text: 'Membentuk BPUPKI dan Panitia Sembilan', isCorrect: false },
      { id: 'c', text: 'Membacakan teks Proklamasi Kemerdekaan untuk pertama kali', isCorrect: false },
      { id: 'd', text: 'Membentuk 12 kementerian negara pada sidang ketiga', isCorrect: false },
    ],
    explanation:
      'Sidang PPKI I (18 Agustus 1945) menetapkan tiga hasil utama: mengesahkan UUD 1945, memilih Presiden & Wapres, dan membentuk KNIP sementara.',
  },
  {
    id: 'pkn-pg-6',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Norma Agama',
    prompt:
      'Kaidah hidup yang bersumber dari wahyu Tuhan Yang Maha Esa dengan sanksi berupa dosa dan balasan di akhirat adalah norma...',
    options: [
      { id: 'a', text: 'Norma kesopanan', isCorrect: false },
      { id: 'b', text: 'Norma agama', isCorrect: true },
      { id: 'c', text: 'Norma hukum', isCorrect: false },
      { id: 'd', text: 'Norma kesusilaan', isCorrect: false },
    ],
    explanation:
      'Norma agama bersumber dari kitab suci Tuhan Yang Maha Esa yang mengatur ibadah serta hubungan baik dengan Tuhan dan sesama.',
  },
  {
    id: 'pkn-pg-7',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Norma Hukum',
    prompt:
      'Keistimewaan norma hukum yang membedakannya dari norma kesusilaan, kesopanan, dan agama di lingkungan negara adalah...',
    options: [
      { id: 'a', text: 'Sanksinya hanya berupa perasaan menyesal dalam hati', isCorrect: false },
      { id: 'b', text: 'Tidak tertulis dan hanya berlaku di dalam rumah', isCorrect: false },
      { id: 'c', text: 'Bersifat memaksa, tegas, tertulis, dan sanksinya dijatuhkan langsung oleh aparat penegak hukum negara', isCorrect: true },
      { id: 'd', text: 'Boleh ditaati atau dilanggar sesuai suasana hati', isCorrect: false },
    ],
    explanation:
      'Norma hukum dibuat lembaga berwenang negara dengan sanksi tegas dan nyata (denda maupun kurungan/penjara).',
  },
  {
    id: 'pkn-pg-8',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Norma Kesusilaan & Kesopanan',
    prompt:
      'Seorang siswa selalu mengucapkan "permisi" sambil menunduk sopan ketika berjalan melewati barisan guru yang sedang berbincang. Perilaku tersebut sesuai dengan pelaksanaan norma...',
    options: [
      { id: 'a', text: 'Norma teknologi', isCorrect: false },
      { id: 'b', text: 'Norma ekonomi pasar', isCorrect: false },
      { id: 'c', text: 'Norma lalu lintas', isCorrect: false },
      { id: 'd', text: 'Norma kesopanan', isCorrect: true },
    ],
    explanation:
      'Norma kesopanan bersumber dari tata pergaulan masyarakat setempat seperti bertutur kata halus dan menghormati orang yang lebih tua.',
  },
  {
    id: 'pkn-pg-9',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Pembukaan UUD 1945',
    prompt:
      'Rumusan dasar negara Pancasila yang resmi dan sah secara konstitusional hingga saat ini tercantum di dalam...',
    options: [
      { id: 'a', text: 'Alinea keempat Pembukaan UUD NRI Tahun 1945', isCorrect: true },
      { id: 'b', text: 'Pasal 1 ayat 1 batang tubuh UUD 1945', isCorrect: false },
      { id: 'c', text: 'Teks Sumpah Pemuda 1928', isCorrect: false },
      { id: 'd', text: 'Alinea pertama Pembukaan UUD 1945', isCorrect: false },
    ],
    explanation:
      'Alinea ke-4 Pembukaan UUD NRI Tahun 1945 memuat tujuan negara sekaligus rumusan sah kelima sila Pancasila.',
  },
  {
    id: 'pkn-pg-10',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Nilai Sila Ke-3 · Persatuan',
    prompt:
      'Meskipun berasal dari latar belakang daerah yang berbeda-beda, seluruh siswa MTsN 7 Klaten bekerja sama membersihkan kelas saat piket tanpa membeda-bedakan teman. Sikap ini mencerminkan pengamalan sila...',
    options: [
      { id: 'a', text: 'Sila pertama', isCorrect: false },
      { id: 'b', text: 'Sila ketiga (Persatuan Indonesia)', isCorrect: true },
      { id: 'c', text: 'Sila keempat', isCorrect: false },
      { id: 'd', text: 'Sila kedua saja', isCorrect: false },
    ],
    explanation:
      'Kerja sama gotong royong menjaga kerukunan dan persatuan antarwarga merupakan pengamalan nilai Persatuan Indonesia.',
  },
  {
    id: 'pkn-pg-11',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Musyawarah · Sila Ke-4',
    prompt:
      'Apabila dalam rapat pemilihan ketua kelas terjadi perbedaan pendapat antaranggota kelas, penyelesaian terbaik yang sesuai nilai Pancasila adalah...',
    options: [
      { id: 'a', text: 'Membiarkan suara kelompok yang paling keras menang', isCorrect: false },
      { id: 'b', text: 'Membubarkan kelas tanpa keputusan', isCorrect: false },
      { id: 'c', text: 'Bermusyawarah secara kekeluargaan untuk mencapai mufakat bersama', isCorrect: true },
      { id: 'd', text: 'Menghindari diskusi dan saling bermusuhan', isCorrect: false },
    ],
    explanation:
      'Sila ke-4 Pancasila menekankan penyelesaian masalah bersama melalui musyawarah mufakat yang diliputi semangat hikmat kebijaksanaan.',
  },
  {
    id: 'pkn-pg-12',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'BPUPKI · Panitia Sembilan',
    prompt:
      'Dokumen rancangan pembukaan hukum dasar negara yang dihasilkan oleh Panitia Sembilan pada tanggal 22 Juni 1945 dikenal dengan nama...',
    options: [
      { id: 'a', text: 'Dekrit Presiden', isCorrect: false },
      { id: 'b', text: 'Traktat Linggarjati', isCorrect: false },
      { id: 'c', text: 'Risalah Sidang Kedua', isCorrect: false },
      { id: 'd', text: 'Piagam Jakarta (Jakarta Charter)', isCorrect: true },
    ],
    explanation:
      'Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945 yang menjadi cikal bakal Pembukaan UUD 1945.',
  },
  {
    id: 'pkn-pg-13',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Keadilan Hukum',
    prompt:
      'Contoh nyata pelaksanaan norma hukum yang berlaku bagi pelajar di jalan raya adalah...',
    options: [
      { id: 'a', text: 'Mematuhi rambu lalu lintas serta memakai helm standar saat dibonceng sepeda motor', isCorrect: true },
      { id: 'b', text: 'Menyeberang jalan di tengah kemacetan sambil bermain ponsel', isCorrect: false },
      { id: 'c', text: 'Mengendarai sepeda motor ke sekolah sebelum memiliki SIM dan cukup umur', isCorrect: false },
      { id: 'd', text: 'Melepas pelat nomor kendaraan agar tidak terlihat petugas', isCorrect: false },
    ],
    explanation:
      'Mematuhi aturan lalu lintas melindungi keselamatan diri sendiri dan pengguna jalan lain sesuai UU Lalu Lintas.',
  },
  {
    id: 'pkn-pg-14',
    subjectId: 'pkn',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Bhinneka Tunggal Ika',
    prompt:
      'Semboyan negara Indonesia "Bhinneka Tunggal Ika" yang terdapat pada pita cengkeraman Garuda Pancasila bermakna...',
    options: [
      { id: 'a', text: 'Semua warga wajib menyeragamkan bahasa daerahnya', isCorrect: false },
      { id: 'b', text: 'Berbeda-beda suku, budaya, dan agama, tetapi tetap satu jua dalam persatuan Indonesia', isCorrect: true },
      { id: 'c', text: 'Satu pulau lebih tinggi kedudukannya dari pulau lain', isCorrect: false },
      { id: 'd', text: 'Kekayaan alam hanya dinikmati kelompok mayoritas', isCorrect: false },
    ],
    explanation:
      'Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular, bermakna keberagaman justru memperkaya persatuan bangsa.',
  },
  {
    id: 'pkn-is-1',
    subjectId: 'pkn',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Dasar Negara',
    prompt:
      'Dasar negara sekaligus pandangan hidup bangsa Indonesia yang memiliki lima sila adalah...',
    hint: 'Satu kata.',
    acceptedAnswers: ['pancasila'],
    displayAnswer: 'Pancasila',
    explanation:
      'Pancasila adalah dasar falsafah negara Republik Indonesia.',
  },
  {
    id: 'pkn-is-2',
    subjectId: 'pkn',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Norma Kesusilaan',
    prompt:
      'Norma yang bersumber dari suara hati nurani manusia sehingga pelanggarannya menimbulkan rasa penyesalan batin adalah norma...',
    hint: 'Dimulai huruf K.',
    acceptedAnswers: ['kesusilaan', 'norma kesusilaan'],
    displayAnswer: 'Kesusilaan',
    explanation:
      'Norma kesusilaan bersumber dari hati nurani manusia untuk berbuat jujur dan menjauhi kejahatan.',
  },
  {
    id: 'pkn-is-3',
    subjectId: 'pkn',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Ketua PPKI',
    prompt:
      'Panitia Persiapan Kemerdekaan Indonesia (PPKI) yang dibentuk pada 7 Agustus 1945 diketuai oleh...',
    hint: 'Proklamator dan Presiden pertama RI.',
    acceptedAnswers: ['soekarno', 'ir soekarno', 'sukarno', 'ir. soekarno'],
    displayAnswer: 'Ir. Soekarno',
    explanation:
      'Ir. Soekarno menjabat Ketua PPKI dan Drs. Mohammad Hatta sebagai Wakil Ketuanya.',
  },
  {
    id: 'pkn-is-4',
    subjectId: 'pkn',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Lambang Sila Keempat',
    prompt:
      'Pada perisai Garuda Pancasila, sila keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan...) dilambangkan dengan gambar kepala...',
    hint: 'Nama hewan.',
    acceptedAnswers: ['banteng', 'kepala banteng'],
    displayAnswer: 'Kepala banteng',
    explanation:
      'Bintang (sila 1), Rantai (sila 2), Pohon Beringin (sila 3), Kepala Banteng (sila 4), Padi & Kapas (sila 5).',
  },
  {
    id: 'pkn-is-5',
    subjectId: 'pkn',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Pengarang Sutasoma',
    prompt:
      'Kalimat semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma yang ditulis oleh pujangga kerajaan Majapahit bernama Mpu...',
    hint: 'Dimulai huruf T.',
    acceptedAnswers: ['tantular', 'mpu tantular'],
    displayAnswer: 'Mpu Tantular',
    explanation:
      'Mpu Tantular menulis kitab Kakawin Sutasoma pada masa kejayaan Majapahit abad ke-14.',
  },
  {
    id: 'pkn-is-6',
    subjectId: 'pkn',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Konstitusi RI',
    prompt:
      'Hukum dasar tertulis tertinggi yang menjadi pedoman penyelenggaraan negara di Indonesia sejak 18 Agustus 1945 adalah...',
    hint: 'Singkatan empat huruf dan angka.',
    acceptedAnswers: ['uud 1945', 'uud nri 1945', 'undang-undang dasar 1945', 'uud'],
    displayAnswer: 'UUD 1945',
    explanation:
      'UUD NRI Tahun 1945 merupakan konstitusi tertulis tertinggi di Indonesia.',
  },

  // ==========================================
  // BAHASA JAWA (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'bj-pg-1',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Unggah-Ungguh Basa Jawa',
    prompt:
      'Yen siswa kelas 7 matur utawa ngendikan karo bapak/ibu guru ing sekolah, unggah-ungguh basa kang paling trep lan sopan digunakake yaiku...',
    options: [
      { id: 'a', text: 'Basa Krama Alus / Krama Inggil', isCorrect: true },
      { id: 'b', text: 'Basa Ngoko Lugu', isCorrect: false },
      { id: 'c', text: 'Basa Ngoko Andhap kasar', isCorrect: false },
      { id: 'd', text: 'Basa gaul tanpa paugeran', isCorrect: false },
    ],
    explanation:
      'Basa Krama Alus digunakake wong enom marang wong tuwa utawa murid marang guru kanggo ngajeni (ngurmati).',
  },
  {
    id: 'bj-pg-2',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Tembung Krama Inggil',
    prompt:
      'Ukara ing ngisor iki kang paling bener unggah-ungguhe nalika matur marang simbah: "Simbah lagi mangan sega goreng", yen diowahi dadi Krama Alus yaiku...',
    options: [
      { id: 'a', text: 'Simbah nembe nedha sekul goreng', isCorrect: false },
      { id: 'b', text: 'Simbah saweg dhahar sekul goreng', isCorrect: true },
      { id: 'c', text: 'Simbah lagi dhahar sega goreng', isCorrect: false },
      { id: 'd', text: 'Kula nembe dhahar sekul goreng', isCorrect: false },
    ],
    explanation:
      'Kanggo wong tuwa/simbah nggunakake Krama Inggil: lagi -> saweg, mangan -> dhahar, sega -> sekul. ("Nedha" kanggo awake dhewe/krama lugu).',
  },
  {
    id: 'bj-pg-3',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Tembung Krama · Turu & Mulih',
    prompt:
      'Basa krama inggile tembung "turu" kanggo wong tuwa lan basa kramane "mulih" kanggo awake dhewe yaiku...',
    options: [
      { id: 'a', text: 'Mlampah lan tindak', isCorrect: false },
      { id: 'b', text: 'Sare lan kondur', isCorrect: false },
      { id: 'c', text: 'Sare (kanggo wong tuwa) lan wangsul (kanggo awake dhewe)', isCorrect: true },
      { id: 'd', text: 'Tilem lan siram', isCorrect: false },
    ],
    explanation:
      'Turu krama inggile "sare", dene mulih krama lugune kanggo awake dhewe "wangsul" (yen kanggo wong tuwa "kondur").',
  },
  {
    id: 'bj-pg-4',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Tembang Macapat · Paugeran',
    prompt:
      'Cacahing gatra (larik/baris) saben sapada (sabait) ing sajroning tembang macapat diarani...',
    options: [
      { id: 'a', text: 'Guru wilangan', isCorrect: false },
      { id: 'b', text: 'Guru lagu', isCorrect: false },
      { id: 'c', text: 'Pupuh', isCorrect: false },
      { id: 'd', text: 'Guru gatra', isCorrect: true },
    ],
    explanation:
      'Paugeran macapat ana telu: Guru gatra (cacahe larik saben bait), Guru wilangan (cacahe wanda/suku kata saben larik), lan Guru lagu (tibaning swara vokal ing pungkasan larik).',
  },
  {
    id: 'bj-pg-5',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Tembang Macapat · Pocung',
    prompt:
      'Gatekna tembang Pocung iki:\n"Ngelmu iku kalakone kanthi laku,\nLekase lawan kas,\nTegese kas nyantosani,\nSetya budya pangekese dur angkara."\nGuru wilangan lan guru lagu gatra sepisan (baris ke-1) tembang kasebut yaiku...',
    options: [
      { id: 'a', text: '12u', isCorrect: true },
      { id: 'b', text: '6a', isCorrect: false },
      { id: 'c', text: '8i', isCorrect: false },
      { id: 'd', text: '12a', isCorrect: false },
    ],
    explanation:
      'Ngel-mu i-ku ka-la-ko-ne kan-thi la-ku = 12 wanda (suku kata) lan pungkasane vokal "u", mula dadi 12u. Watak paugeran Pocung: 12u, 6a, 8i, 12a.',
  },
  {
    id: 'bj-pg-6',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Cerita Rakyat / Legenda',
    prompt:
      'Cerita rakyat Jawa kang nyritakake asal-usul dumadine sawijining panggonan utawa papan kaya ta Candi Prambanan utawa Rawa Pening diarani...',
    options: [
      { id: 'a', text: 'Fabel', isCorrect: false },
      { id: 'b', text: 'Legenda', isCorrect: true },
      { id: 'c', text: 'Mite', isCorrect: false },
      { id: 'd', text: 'Geguritan', isCorrect: false },
    ],
    explanation:
      'Legenda yaiku dongeng rakyat sing ana gegayutane karo asal-usul dumadine panggonan utawa tokoh sejarah lokal.',
  },
  {
    id: 'bj-pg-7',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Aksara Jawa · Carakan',
    prompt:
      'Urutan limang aksara Jawa (dentawyanjana/carakan) baris kaloro sawise Ha-Na-Ca-Ra-Ka yaiku...',
    options: [
      { id: 'a', text: 'Pa - Dha - Ja - Ya - Nya', isCorrect: false },
      { id: 'b', text: 'Ma - Ga - Ba - Tha - Nga', isCorrect: false },
      { id: 'c', text: 'Da - Ta - Sa - Wa - La', isCorrect: true },
      { id: 'd', text: 'Ka - Ga - Ca - Ja - Nya', isCorrect: false },
    ],
    explanation:
      'Urutan 20 Aksara Jawa: Ha Na Ca Ra Ka | Da Ta Sa Wa La | Pa Dha Ja Ya Nya | Ma Ga Ba Tha Nga.',
  },
  {
    id: 'bj-pg-8',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Aksara Jawa · Sandhangan Swara',
    prompt:
      'Ing panulisan aksara Jawa, sandhangan swara kanggo ngowahi swara /a/ dadi swara /i/ (kaya ing tembung "siji") diarani...',
    options: [
      { id: 'a', text: 'Suku', isCorrect: false },
      { id: 'b', text: 'Taling', isCorrect: false },
      { id: 'c', text: 'Pepet', isCorrect: false },
      { id: 'd', text: 'Wulu', isCorrect: true },
    ],
    explanation:
      'Wulu = swara i, Suku = swara u, Pepet = swara e (pepet, kaya sega), Taling = swara e/é (kaya lele), Taling tarung = swara o.',
  },
  {
    id: 'bj-pg-9',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Paribasan / Pepatah Jawa',
    prompt:
      'Tegese paribasan Jawa "Jer basuki mawa beya" kang cocog kanggo siswa sing lagi sinau yaiku...',
    options: [
      { id: 'a', text: 'Kabeh gegayuhan utawa kesuksesan mbutuhake pangorbanan lan usaha tenanan', isCorrect: true },
      { id: 'b', text: 'Wong sing males ora usah sinau tetep bakal pinter', isCorrect: false },
      { id: 'c', text: 'Kudu seneng pamer bandha marang kanca', isCorrect: false },
      { id: 'd', text: 'Aja gelem tetulung marang tangga teparo', isCorrect: false },
    ],
    explanation:
      '"Jer basuki mawa beya" ngemot piwulang yen kanggo nggayuh kabegjan utawa kasuksesan kudu gelem ngorbanake tenaga, wektu, lan perjuangan.',
  },
  {
    id: 'bj-pg-10',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Teks Narasi · Paraga',
    prompt:
      'Paraga ing sajroning cerita kang duwe watak ala lan seneng ngganggu paraga utama (protagonis) diarani paraga...',
    options: [
      { id: 'a', text: 'Tritagonis', isCorrect: false },
      { id: 'b', text: 'Antagonis', isCorrect: true },
      { id: 'c', text: 'Figuran', isCorrect: false },
      { id: 'd', text: 'Narrator', isCorrect: false },
    ],
    explanation:
      'Protagonis (paraga utama apik), Antagonis (paraga kang dadi mungsuh/konflik), Tritagonis (paraga penengah).',
  },
  {
    id: 'bj-pg-11',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Tembung Kosok Balen (Antonim)',
    prompt:
      'Kosok balene (lawan kata) tembung "rame" lan "pinter" ing basa Jawa yaiku...',
    options: [
      { id: 'a', text: 'Panas lan adhem', isCorrect: false },
      { id: 'b', text: 'Dhuwur lan cendhek', isCorrect: false },
      { id: 'c', text: 'Sepi lan bodho', isCorrect: true },
      { id: 'd', text: 'Akeh lan jembar', isCorrect: false },
    ],
    explanation:
      'Kosok balen tegese lawan kata: rame >< sepi, pinter >< bodho.',
  },
  {
    id: 'bj-pg-12',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Ngoko Alus',
    prompt:
      'Basa Ngoko Alus biasa digunakake antarane wong tuwa padha wong tuwa kang wis akrab nanging tetep ngajeni. Ciri khas ukara Ngoko Alus yaiku...',
    options: [
      { id: 'a', text: 'Kabeh tembunge nggunakake ngoko lugu tanpa campuran', isCorrect: false },
      { id: 'b', text: 'Kabeh tembung ater-ater lan panambange nganggo krama', isCorrect: false },
      { id: 'c', text: 'Nggunakake basa Indonesia campur basa Jawa', isCorrect: false },
      { id: 'd', text: 'Tetembungane ngoko kecampuran tembung krama inggil tumrap tembung kriya utawa barang duweke wong liya', isCorrect: true },
    ],
    explanation:
      'Conto Ngoko Alus: "Panjenengan mengko arep tindak jam pira?" (ater-ater lan ukara ngoko, nanging "tindak" lan "panjenengan" krama inggil).',
  },
  {
    id: 'bj-pg-13',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Pandawa Lima',
    prompt:
      'Ing crita pewayangan Jawa, satriya Pandawa sing paling pinter manah lan dadi panengahe Pandawa yaiku...',
    options: [
      { id: 'a', text: 'Raden Arjuna (Janaka)', isCorrect: true },
      { id: 'b', text: 'Prabu Puntadewa', isCorrect: false },
      { id: 'c', text: 'Raden Werkudara (Bima)', isCorrect: false },
      { id: 'd', text: 'Raden Sadewa', isCorrect: false },
    ],
    explanation:
      'Urutan Pandawa lima saka mbarep tekan ragil: Yudhistira (Puntadewa), Bima (Werkudara), Arjuna (Janaka), Nakula, lan Sadewa.',
  },
  {
    id: 'bj-pg-14',
    subjectId: 'bahasa-jawa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Tembang Macapat · Gambuh',
    prompt:
      'Tembang Macapat kang nduweni watak grapyak, sumanak, lan cocog kanggo menehi pitutur marang kanca utawa anak yaiku tembang...',
    options: [
      { id: 'a', text: 'Durma', isCorrect: false },
      { id: 'b', text: 'Gambuh', isCorrect: true },
      { id: 'c', text: 'Maskumambang', isCorrect: false },
      { id: 'd', text: 'Megatruh', isCorrect: false },
    ],
    explanation:
      'Gambuh duweni watak kulina, sumanak, lan grapyak; cocog kanggo piwulang akrab.',
  },
  {
    id: 'bj-is-1',
    subjectId: 'bahasa-jawa',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Krama Inggil',
    prompt:
      'Basa krama inggile tembung "lunga" (pergi) kanggo bapak utawa ibu yaiku...',
    hint: 'Dimulai huruf T.',
    acceptedAnswers: ['tindak'],
    displayAnswer: 'Tindak',
    explanation:
      'Tembung ngoko "lunga" -> krama lugu "kesah" -> krama inggil "tindak".',
  },
  {
    id: 'bj-is-2',
    subjectId: 'bahasa-jawa',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Paugeran Macapat',
    prompt:
      'Tibaning swara vokal (a, i, u, e, o) ing pungkasaning saben larik tembang macapat diarani guru...',
    hint: 'Satu kata.',
    acceptedAnswers: ['lagu', 'guru lagu'],
    displayAnswer: 'Guru lagu',
    explanation:
      'Guru lagu (dhong-dhing) nuduhake vokal pungkasan ing saben gatra tembang macapat.',
  },
  {
    id: 'bj-is-3',
    subjectId: 'bahasa-jawa',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Sandhangan Aksara Jawa',
    prompt:
      'Sandhangan swara ing aksara Jawa kanggo ngasilake swara vokal /u/ (kayata ing tembung "buku") yaiku...',
    hint: 'Dimulai huruf S.',
    acceptedAnswers: ['suku'],
    displayAnswer: 'Suku',
    explanation:
      'Sandhangan "suku" dipasang ing sangisore aksara Jawa kanggo menehi swara /u/.',
  },
  {
    id: 'bj-is-4',
    subjectId: 'bahasa-jawa',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Krama Inggil',
    prompt:
      'Yen wong tuwa lagi "adus" (mandi), basa krama inggile tembung adus yaiku...',
    hint: 'Dimulai huruf S.',
    acceptedAnswers: ['siram'],
    displayAnswer: 'Siram',
    explanation:
      'Ngoko "adus" -> krama inggil "siram" (dene krama lugu kanggo awake dhewe tetep "adus").',
  },
  {
    id: 'bj-is-5',
    subjectId: 'bahasa-jawa',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Cacahe Aksara Jawa',
    prompt:
      'Cacahing aksara Jawa carakan (dentawyanjana) saka "Ha" nganti "Nga" ana ... huruf.',
    hint: 'Angka kelipatan 10.',
    acceptedAnswers: ['20', 'rong puluh', 'dua puluh'],
    displayAnswer: '20',
    explanation:
      'Aksara carakan Jawa cacahe ana 20 huruf (4 larik × 5 aksara).',
  },
  {
    id: 'bj-is-6',
    subjectId: 'bahasa-jawa',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Dasar Krama',
    prompt:
      'Tembung "aku" yen diowahi dadi basa krama sing sopan kanggo awake dhewe yaiku...',
    hint: 'Dimulai huruf K.',
    acceptedAnswers: ['kula', 'dalem'],
    displayAnswer: 'Kula',
    explanation:
      'Aku (ngoko) -> Kula (krama) kanggo nyebut awake dhewe kanthi sopan.',
  },
];
