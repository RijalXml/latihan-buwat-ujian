import { Question } from '../types/quiz';

export const QUESTIONS_SAINS_MATH_TECH: Question[] = [
  // ==========================================
  // IPA (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'ipa-pg-1',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Besaran Pokok & Satuan SI',
    prompt:
      'Kelompok besaran di bawah ini yang seluruhnya merupakan besaran pokok beserta satuan Sistem Internasional (SI) yang benar adalah...',
    options: [
      { id: 'a', text: 'Panjang (meter), massa (kilogram), waktu (sekon), suhu (kelvin)', isCorrect: true },
      { id: 'b', text: 'Luas (m²), kecepatan (m/s), gaya (newton)', isCorrect: false },
      { id: 'c', text: 'Massa jenis (kg/m³), panjang (cm), suhu (celcius)', isCorrect: false },
      { id: 'd', text: 'Volume (liter), berat (kilogram), waktu (jam)', isCorrect: false },
    ],
    explanation:
      'Besaran pokok SI terdiri atas 7 besaran utama: panjang (m), massa (kg), waktu (s), suhu (K), kuat arus listrik (A), intensitas cahaya (cd), dan jumlah zat (mol).',
  },
  {
    id: 'ipa-pg-2',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Alat Ukur Panjang',
    prompt:
      'Seorang siswa ingin mengukur diameter dalam sebuah cincin atau tebal plat logam dengan tingkat ketelitian hingga 0,01 cm (0,1 mm). Alat ukur yang paling tepat digunakan adalah...',
    options: [
      { id: 'a', text: 'Mistar plastik biasa', isCorrect: false },
      { id: 'b', text: 'Jangka sorong', isCorrect: true },
      { id: 'c', text: 'Meteran gulung tukang bangunan', isCorrect: false },
      { id: 'd', text: 'Neraca Ohauss', isCorrect: false },
    ],
    explanation:
      'Jangka sorong memiliki ketelitian 0,1 mm (0,01 cm) dan dilengkapi rahang atas untuk mengukur diameter dalam.',
  },
  {
    id: 'ipa-pg-3',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Wujud Zat & Sifat Partikel',
    prompt:
      'Zat cair seperti air memiliki volume tetap tetapi bentuknya selalu mengikuti bentuk wadah yang ditempatinya. Hal ini disebabkan karena...',
    options: [
      { id: 'a', text: 'Partikelnya sangat rapat dan tidak bisa bergerak sama sekali', isCorrect: false },
      { id: 'b', text: 'Partikelnya tidak memiliki gaya tarik menarik sama sekali', isCorrect: false },
      { id: 'c', text: 'Jarak antarpartikel agak renggang sehingga dapat bergerak bebas namun tetap berkelompok', isCorrect: true },
      { id: 'd', text: 'Partikelnya dapat menyebar bebas mengisi seluruh ruangan seperti gas', isCorrect: false },
    ],
    explanation:
      'Partikel zat cair jaraknya lebih renggang dibanding zat padat sehingga dapat bergeser/mengalir mengikuti wadah, namun gaya tariknya masih cukup kuat menjaga volume tetap.',
  },
  {
    id: 'ipa-pg-4',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Perubahan Fisika vs Kimia',
    prompt:
      'Peristiwa berikut ini yang termasuk ke dalam perubahan kimia karena menghasilkan zat baru adalah...',
    options: [
      { id: 'a', text: 'Es batu mencair di ruang terbuka', isCorrect: false },
      { id: 'b', text: 'Gula dilarutkan ke dalam segelas air hangat', isCorrect: false },
      { id: 'c', text: 'Kertas digunting kecil-kecil menjadi potongan origami', isCorrect: false },
      { id: 'd', text: 'Besi pagar berkarat setelah terkena air hujan dan oksigen', isCorrect: true },
    ],
    explanation:
      'Perkaratan besi (korosi) merupakan reaksi kimia antara besi, air, dan oksigen yang membentuk zat baru (oksida besi/karat) dan tidak bisa kembali seperti semula.',
  },
  {
    id: 'ipa-pg-5',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Massa Jenis (Densitas)',
    prompt:
      'Sebuah balok logam bermassa 400 gram memiliki volume 50 cm³. Massa jenis logam tersebut adalah...',
    options: [
      { id: 'a', text: '8 g/cm³', isCorrect: true },
      { id: 'b', text: '0,125 g/cm³', isCorrect: false },
      { id: 'c', text: '20.000 g/cm³', isCorrect: false },
      { id: 'd', text: '350 g/cm³', isCorrect: false },
    ],
    explanation:
      'Rumus massa jenis ρ = m / V = 400 g / 50 cm³ = 8 g/cm³.',
  },
  {
    id: 'ipa-pg-6',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Konversi Skala Suhu',
    prompt:
      'Termometer Celcius menunjukkan angka 25 °C di dalam ruang kelas. Jika dinyatakan dalam skala Kelvin (K), suhu ruang kelas tersebut adalah...',
    options: [
      { id: 'a', text: '248 K', isCorrect: false },
      { id: 'b', text: '298 K', isCorrect: true },
      { id: 'c', text: '305 K', isCorrect: false },
      { id: 'd', text: '273 K', isCorrect: false },
    ],
    explanation:
      'Rumus konversi Celcius ke Kelvin: T(K) = t(°C) + 273 = 25 + 273 = 298 K.',
  },
  {
    id: 'ipa-pg-7',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Perpindahan Kalor',
    prompt:
      'Ketika kita memasak air di dalam panci logam di atas kompor, air bagian bawah yang panas naik ke atas dan digantikan air dingin di atas yang turun ke bawah. Perpindahan panas pada aliran air ini disebut...',
    options: [
      { id: 'a', text: 'Konduksi', isCorrect: false },
      { id: 'b', text: 'Radiasi', isCorrect: false },
      { id: 'c', text: 'Konveksi', isCorrect: true },
      { id: 'd', text: 'Isolasi', isCorrect: false },
    ],
    explanation:
      'Konveksi adalah perpindahan kalor melalui zat cair atau gas yang disertai perpindahan partikel-partikel zat tersebut.',
  },
  {
    id: 'ipa-pg-8',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Pemuaian dalam Kehidupan',
    prompt:
      'Mengapa sambungan rel kereta api selalu diberi sedikit celah antarbatangnya?',
    options: [
      { id: 'a', text: 'Agar rel lebih hemat biaya pembuatannya', isCorrect: false },
      { id: 'b', text: 'Supaya menghasilkan suara berisik saat kereta melintas', isCorrect: false },
      { id: 'c', text: 'Agar kereta api melaju lebih lambat', isCorrect: false },
      { id: 'd', text: 'Supaya rel tidak bengkok atau melengkung saat memuai di siang hari yang panas', isCorrect: true },
    ],
    explanation:
      'Logam besi rel akan memuai (bertambah panjang) ketika terkena panas matahari. Celah memberi ruang pemuaian agar rel tetap lurus.',
  },
  {
    id: 'ipa-pg-9',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Ciri-Ciri Makhluk Hidup',
    prompt:
      'Daun putri malu akan langsung mengatup ketika disentuh oleh jari tangan. Kejadian ini menunjukkan ciri makhluk hidup berupa...',
    options: [
      { id: 'a', text: 'Peka terhadap rangsangan (iritabilitas)', isCorrect: true },
      { id: 'b', text: 'Bernapas (respirasi)', isCorrect: false },
      { id: 'c', text: 'Mengeluarkan zat sisa (ekskresi)', isCorrect: false },
      { id: 'd', text: 'Berkembang biak (reproduksi)', isCorrect: false },
    ],
    explanation:
      'Iritabilitas adalah kemampuan makhluk hidup menerima dan menanggapi rangsangan dari lingkungan sekitar.',
  },
  {
    id: 'ipa-pg-10',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Klasifikasi · Binomial Nomenklatur',
    prompt:
      'Penulisan nama ilmiah tanaman padi yang tepat sesuai aturan tata nama ganda (Binomial Nomenklatur) adalah...',
    options: [
      { id: 'a', text: 'oryza Sativa', isCorrect: false },
      { id: 'b', text: 'Oryza sativa (dicetak miring atau digarisbawahi terpisah)', isCorrect: true },
      { id: 'c', text: 'ORYZA SATIVA', isCorrect: false },
      { id: 'd', text: 'Oryza Sativa', isCorrect: false },
    ],
    explanation:
      'Dalam Binomial Nomenklatur: kata pertama (Genus) diawali huruf kapital, kata kedua (spesies) huruf kecil semua, dan seluruhnya dicetak miring atau digarisbawahi terpisah.',
  },
  {
    id: 'ipa-pg-11',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Klasifikasi 5 Kingdom',
    prompt:
      'Jamur (Fungi) dipisahkan dari kelompok tumbuhan (Plantae) dalam klasifikasi lima kingdom karena jamur...',
    options: [
      { id: 'a', text: 'Memiliki akar, batang, dan daun sejati serta berfotosintesis', isCorrect: false },
      { id: 'b', text: 'Termasuk makhluk bersel satu tanpa membran inti', isCorrect: false },
      { id: 'c', text: 'Tidak memiliki klorofil sehingga bersifat heterotrof (tidak dapat membuat makanan sendiri)', isCorrect: true },
      { id: 'd', text: 'Dapat bergerak bebas menggunakan kaki dan sayap', isCorrect: false },
    ],
    explanation:
      'Fungi tidak memiliki klorofil sehingga tidak berfotosintesis dan hidup sebagai saprofit atau parasit (heterotrof).',
  },
  {
    id: 'ipa-pg-12',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Asam, Basa & Indikator',
    prompt:
      'Ketika kertas lakmus merah dicelupkan ke dalam larutan air sabun, kertas lakmus berubah warna menjadi biru. Hal tersebut membuktikan bahwa air sabun bersifat...',
    options: [
      { id: 'a', text: 'Asam kuat', isCorrect: false },
      { id: 'b', text: 'Netral seperti air murni', isCorrect: false },
      { id: 'c', text: 'Logam berat', isCorrect: false },
      { id: 'd', text: 'Basa', isCorrect: true },
    ],
    explanation:
      'Larutan basa mengubah lakmus merah menjadi biru (pH > 7), terasa licin di kulit, dan berasa pahit.',
  },
  {
    id: 'ipa-pg-13',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Metode Ilmiah',
    prompt:
      'Dugaan sementara yang dibuat peneliti sebelum melakukan percobaan eksperimen di laboratorium disebut...',
    options: [
      { id: 'a', text: 'Hipotesis', isCorrect: true },
      { id: 'b', text: 'Kesimpulan akhir', isCorrect: false },
      { id: 'c', text: 'Variabel kontrol', isCorrect: false },
      { id: 'd', text: 'Observasi penutup', isCorrect: false },
    ],
    explanation:
      'Hipotesis adalah jawaban atau dugaan sementara atas rumusan masalah yang kebenarannya diuji melalui eksperimen.',
  },
  {
    id: 'ipa-pg-14',
    subjectId: 'ipa',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Perubahan Wujud · Menyublim',
    prompt:
      'Kapur barus (kamper) yang diletakkan di dalam lemari lama-kelamaan mengecil dan habis sambil mengeluarkan aroma wangi. Perubahan wujud yang terjadi adalah...',
    options: [
      { id: 'a', text: 'Menguap (cair menjadi gas)', isCorrect: false },
      { id: 'b', text: 'Menyublim (padat menjadi gas)', isCorrect: true },
      { id: 'c', text: 'Mengkristal (gas menjadi padat)', isCorrect: false },
      { id: 'd', text: 'Mengembun (gas menjadi cair)', isCorrect: false },
    ],
    explanation:
      'Menyublim adalah peristiwa perubahan wujud langsung dari benda padat menjadi gas tanpa melewati fase cair.',
  },
  {
    id: 'ipa-is-1',
    subjectId: 'ipa',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Satuan SI Suhu',
    prompt:
      'Dalam Sistem Internasional (SI), satuan baku yang digunakan untuk besaran pokok suhu adalah...',
    hint: 'Dimulai huruf K.',
    acceptedAnswers: ['kelvin', 'k'],
    displayAnswer: 'Kelvin',
    explanation:
      'Satuan SI untuk suhu adalah Kelvin (K), meskipun dalam kehidupan sehari-hari di Indonesia sering memakai Celcius.',
  },
  {
    id: 'ipa-is-2',
    subjectId: 'ipa',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Perpindahan Kalor Matahari',
    prompt:
      'Panas matahari dapat sampai ke permukaan bumi melewati ruang hampa udara melalui proses perpindahan kalor secara...',
    hint: 'Dimulai huruf R.',
    acceptedAnswers: ['radiasi'],
    displayAnswer: 'Radiasi',
    explanation:
      'Radiasi adalah perpindahan kalor melalui gelombang elektromagnetik tanpa memerlukan medium perantara.',
  },
  {
    id: 'ipa-is-3',
    subjectId: 'ipa',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Taksonomi Makhluk Hidup',
    prompt:
      'Urutan tingkatan takson tertinggi sebelum kerajaan/kingdom atau di bawah kingdom pada klasifikasi hewan adalah...',
    hint: 'Dimulai huruf F.',
    acceptedAnswers: ['filum', 'phylum'],
    displayAnswer: 'Filum',
    explanation:
      'Urutan takson hewan dari tinggi ke rendah: Kingdom – Filum – Kelas – Ordo – Famili – Genus – Spesies.',
  },
  {
    id: 'ipa-is-4',
    subjectId: 'ipa',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Pemisahan Campuran',
    prompt:
      'Teknik pemisahan campuran antara pasir dan air menggunakan kertas saring agar air jernih terpisah dari kotoran padat disebut...',
    hint: 'Istilah IPA: Fil...',
    acceptedAnswers: ['filtrasi', 'penyaringan'],
    displayAnswer: 'Filtrasi',
    explanation:
      'Filtrasi (penyaringan) memisahkan zat padat tidak larut dari zat cair berdasarkan perbedaan ukuran partikel.',
  },
  {
    id: 'ipa-is-5',
    subjectId: 'ipa',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Kalor · Menghitung Kalor',
    prompt:
      'Air bermassa 2 kg dipanaskan sehingga suhunya naik 10 °C. Jika kalor jenis air 4.200 J/kg°C, kalor yang dibutuhkan (Q = m × c × ΔT) adalah ... Joule.',
    hint: 'Hitung 2 × 4200 × 10.',
    acceptedAnswers: ['84000', '84.000', '84000 joule'],
    displayAnswer: '84.000',
    explanation:
      'Q = m × c × ΔT = 2 × 4.200 × 10 = 84.000 Joule.',
  },
  {
    id: 'ipa-is-6',
    subjectId: 'ipa',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Alat Laboratorium',
    prompt:
      'Alat optik yang digunakan di laboratorium IPA untuk mengamati objek berukuran sangat kecil seperti sel tumbuhan dan bakteri adalah...',
    hint: 'Dimulai huruf M.',
    acceptedAnswers: ['mikroskop'],
    displayAnswer: 'Mikroskop',
    explanation:
      'Mikroskop memperbesar bayangan benda mikroskopis hingga ratusan atau ribuan kali agar dapat diamati mata.',
  },

  // ==========================================
  // MATEMATIKA (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'mtk-pg-1',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Operasi Bilangan Bulat',
    prompt:
      'Hasil dari operasi hitung campuran (-12) + 8 × 3 - (-6) adalah...',
    options: [
      { id: 'a', text: '18', isCorrect: true },
      { id: 'b', text: '-6', isCorrect: false },
      { id: 'c', text: '6', isCorrect: false },
      { id: 'd', text: '-18', isCorrect: false },
    ],
    explanation:
      'Kerjakan perkalian dahulu: 8 × 3 = 24. Kemudian (-12) + 24 + 6 = 12 + 6 = 18.',
  },
  {
    id: 'mtk-pg-2',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Aplikasi Bilangan Bulat',
    prompt:
      'Suhu di dalam ruang pendingin daging mula-mula -4 °C. Setelah mesin dimatikan, suhunya naik 3 °C setiap 10 menit. Berapakah suhu ruangan tersebut setelah 40 menit?',
    options: [
      { id: 'a', text: '4 °C', isCorrect: false },
      { id: 'b', text: '8 °C', isCorrect: true },
      { id: 'c', text: '12 °C', isCorrect: false },
      { id: 'd', text: '-16 °C', isCorrect: false },
    ],
    explanation:
      'Dalam 40 menit terjadi 40 / 10 = 4 kali kenaikan suhu. Total kenaikan = 4 × 3 = 12 °C. Suhu akhir = -4 + 12 = 8 °C.',
  },
  {
    id: 'mtk-pg-3',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Operasi Bilangan Pecahan',
    prompt:
      'Hasil paling sederhana dari 2/3 + 3/4 - 1/6 adalah...',
    options: [
      { id: 'a', text: '4/7', isCorrect: false },
      { id: 'b', text: '1 1/2', isCorrect: false },
      { id: 'c', text: '1 1/4', isCorrect: true },
      { id: 'd', text: '5/12', isCorrect: false },
    ],
    explanation:
      'Samakan penyebut menjadi 12: (8/12) + (9/12) - (2/12) = 15/12 = 5/4 = 1 1/4.',
  },
  {
    id: 'mtk-pg-4',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'FPB & KPK',
    prompt:
      'Lampu taman A menyala setiap 6 detik sekali, sedangkan lampu B menyala setiap 8 detik sekali. Jika pada pukul 19.00 keduanya menyala bersamaan, setelah berapa detik keduanya akan menyala bersama lagi?',
    options: [
      { id: 'a', text: '14 detik', isCorrect: false },
      { id: 'b', text: '48 detik', isCorrect: false },
      { id: 'c', text: '12 detik', isCorrect: false },
      { id: 'd', text: '24 detik', isCorrect: true },
    ],
    explanation:
      'KPK dari 6 (2 × 3) dan 8 (2³) adalah 2³ × 3 = 24 detik.',
  },
  {
    id: 'mtk-pg-5',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Bentuk Aljabar · Unsur Aljabar',
    prompt:
      'Diketahui bentuk aljabar 5x² - 3x + 7. Koefisien dari variabel x dan konstantanya secara berturut-turut adalah...',
    options: [
      { id: 'a', text: '-3 dan 7', isCorrect: true },
      { id: 'b', text: '5 dan -3', isCorrect: false },
      { id: 'c', text: '3 dan 7', isCorrect: false },
      { id: 'd', text: '5 dan 7', isCorrect: false },
    ],
    explanation:
      'Koefisien x² adalah 5, koefisien x adalah -3, dan bilangan tetap (konstanta) adalah 7.',
  },
  {
    id: 'mtk-pg-6',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Aljabar · Penyederhanaan',
    prompt:
      'Bentuk sederhana dari (4a - 3b + 5) + (2a + 7b - 9) adalah...',
    options: [
      { id: 'a', text: '6a + 10b - 4', isCorrect: false },
      { id: 'b', text: '6a + 4b - 4', isCorrect: true },
      { id: 'c', text: '2a + 4b + 14', isCorrect: false },
      { id: 'd', text: '6a - 4b - 4', isCorrect: false },
    ],
    explanation:
      'Kelompokkan suku sejenis: (4a + 2a) + (-3b + 7b) + (5 - 9) = 6a + 4b - 4.',
  },
  {
    id: 'mtk-pg-7',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Aljabar · Perkalian Suku Dua',
    prompt:
      'Hasil perkalian aljabar dari 3(2x - 5) - 2(x - 4) adalah...',
    options: [
      { id: 'a', text: '4x - 23', isCorrect: false },
      { id: 'b', text: '8x - 7', isCorrect: false },
      { id: 'c', text: '4x - 7', isCorrect: true },
      { id: 'd', text: '4x + 7', isCorrect: false },
    ],
    explanation:
      '3(2x - 5) - 2(x - 4) = 6x - 15 - 2x + 8 = (6x - 2x) + (-15 + 8) = 4x - 7.',
  },
  {
    id: 'mtk-pg-8',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Persamaan Linear Satu Variabel (PLSV)',
    prompt:
      'Nilai x yang memenuhi persamaan 3x - 7 = 14 adalah...',
    options: [
      { id: 'a', text: 'x = 3', isCorrect: false },
      { id: 'b', text: 'x = 5', isCorrect: false },
      { id: 'c', text: 'x = 9', isCorrect: false },
      { id: 'd', text: 'x = 7', isCorrect: true },
    ],
    explanation:
      '3x - 7 = 14 => 3x = 14 + 7 => 3x = 21 => x = 21 / 3 = 7.',
  },
  {
    id: 'mtk-pg-9',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'PLSV · Soal Cerita',
    prompt:
      'Keliling sebuah taman berbentuk persegi panjang adalah 44 meter. Jika panjangnya lebih 6 meter dari lebarnya (p = l + 6), maka lebar taman tersebut adalah...',
    options: [
      { id: 'a', text: '8 meter', isCorrect: true },
      { id: 'b', text: '14 meter', isCorrect: false },
      { id: 'c', text: '11 meter', isCorrect: false },
      { id: 'd', text: '19 meter', isCorrect: false },
    ],
    explanation:
      'Keliling = 2(p + l) = 44 => p + l = 22. Substitusi p = l + 6 => (l + 6) + l = 22 => 2l = 16 => l = 8 meter.',
  },
  {
    id: 'mtk-pg-10',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Pertidaksamaan Linear (PtLSV)',
    prompt:
      'Penyelesaian dari pertidaksamaan 2x + 5 < 13 untuk x bilangan bulat adalah...',
    options: [
      { id: 'a', text: 'x > 4', isCorrect: false },
      { id: 'b', text: 'x < 4', isCorrect: true },
      { id: 'c', text: 'x < 9', isCorrect: false },
      { id: 'd', text: 'x > 9', isCorrect: false },
    ],
    explanation:
      '2x + 5 < 13 => 2x < 13 - 5 => 2x < 8 => x < 4.',
  },
  {
    id: 'mtk-pg-11',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Perbandingan Senilai',
    prompt:
      'Harga 4 buah buku tulis adalah Rp18.000. Jika Rina ingin membeli 10 buku tulis yang sama, total uang yang harus dibayar adalah...',
    options: [
      { id: 'a', text: 'Rp36.000', isCorrect: false },
      { id: 'b', text: 'Rp40.000', isCorrect: false },
      { id: 'c', text: 'Rp45.000', isCorrect: true },
      { id: 'd', text: 'Rp54.000', isCorrect: false },
    ],
    explanation:
      'Harga 1 buku = Rp18.000 / 4 = Rp4.500. Harga 10 buku = 10 × Rp4.500 = Rp45.000.',
  },
  {
    id: 'mtk-pg-12',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Perbandingan Berbalik Nilai',
    prompt:
      'Pembangunan pos ronda direncanakan selesai dalam 12 hari oleh 6 pekerja. Jika pekerja ditambah sehingga menjadi 9 orang, berapa hari pembangunan pos ronda tersebut akan selesai?',
    options: [
      { id: 'a', text: '18 hari', isCorrect: false },
      { id: 'b', text: '9 hari', isCorrect: false },
      { id: 'c', text: '6 hari', isCorrect: false },
      { id: 'd', text: '8 hari', isCorrect: true },
    ],
    explanation:
      'Perbandingan berbalik nilai: 6 × 12 = 9 × t => 72 = 9t => t = 8 hari.',
  },
  {
    id: 'mtk-pg-13',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Skala Peta',
    prompt:
      'Jarak antara kota A dan kota B pada peta adalah 5 cm. Jika skala peta 1 : 300.000, maka jarak sebenarnya antara kedua kota adalah...',
    options: [
      { id: 'a', text: '15 km', isCorrect: true },
      { id: 'b', text: '1,5 km', isCorrect: false },
      { id: 'c', text: '150 km', isCorrect: false },
      { id: 'd', text: '60 km', isCorrect: false },
    ],
    explanation:
      'Jarak sebenarnya = 5 × 300.000 cm = 1.500.000 cm = 15 km.',
  },
  {
    id: 'mtk-pg-14',
    subjectId: 'matematika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Bilangan Rasional',
    prompt:
      'Bentuk persen dari pecahan biasa 3/5 adalah...',
    options: [
      { id: 'a', text: '35%', isCorrect: false },
      { id: 'b', text: '60%', isCorrect: true },
      { id: 'c', text: '75%', isCorrect: false },
      { id: 'd', text: '40%', isCorrect: false },
    ],
    explanation:
      '3/5 × 100% = 300% / 5 = 60%.',
  },
  {
    id: 'mtk-is-1',
    subjectId: 'matematika',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Bilangan Bulat',
    prompt:
      'Hasil dari (-15) × (-4) adalah...',
    hint: 'Negatif dikali negatif menghasilkan positif.',
    acceptedAnswers: ['60', '+60'],
    displayAnswer: '60',
    explanation:
      'Perkalian dua bilangan negatif menghasilkan bilangan positif: 15 × 4 = 60.',
  },
  {
    id: 'mtk-is-2',
    subjectId: 'matematika',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Persamaan Linear',
    prompt:
      'Jika 4y + 6 = 30, maka nilai y adalah...',
    hint: 'Tuliskan angkanya saja.',
    acceptedAnswers: ['6', 'y=6', 'y = 6'],
    displayAnswer: '6',
    explanation:
      '4y = 30 - 6 => 4y = 24 => y = 6.',
  },
  {
    id: 'mtk-is-3',
    subjectId: 'matematika',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Rasio',
    prompt:
      'Di kelas 7A terdapat 12 siswa laki-laki dan 18 siswa perempuan. Perbandingan paling sederhana jumlah siswa laki-laki terhadap siswa perempuan adalah 2 : ...',
    hint: 'Bagilah kedua bilangan dengan 6.',
    acceptedAnswers: ['3', '2:3', '2 : 3'],
    displayAnswer: '3',
    explanation:
      '12 : 18 disederhanakan dengan dibagi 6 menjadi 2 : 3.',
  },
  {
    id: 'mtk-is-4',
    subjectId: 'matematika',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Aljabar',
    prompt:
      'Pada bentuk aljabar 9m - 4n + 12, banyaknya suku ada ... buah.',
    hint: 'Hitung jumlah suku yang dipisah tanda + atau -.',
    acceptedAnswers: ['3', 'tiga'],
    displayAnswer: '3',
    explanation:
      'Bentuk 9m - 4n + 12 memiliki 3 suku (trinom): 9m, -4n, dan 12.',
  },
  {
    id: 'mtk-is-5',
    subjectId: 'matematika',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Aritmatika Sosial Dasar',
    prompt:
      'Sebuah jaket seharga Rp200.000 mendapat diskon 25%. Harga jaket setelah dipotong diskon adalah Rp...',
    hint: 'Diskon 25% = 50.000.',
    acceptedAnswers: ['150000', '150.000', 'rp150.000', 'rp 150.000'],
    displayAnswer: '150.000',
    explanation:
      'Potongan = 25% × 200.000 = 50.000. Harga bayar = 200.000 - 50.000 = Rp150.000.',
  },
  {
    id: 'mtk-is-6',
    subjectId: 'matematika',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Pecahan & Desimal',
    prompt:
      'Bentuk desimal dari pecahan 3/8 adalah...',
    hint: 'Gunakan koma atau titik (0,375).',
    acceptedAnswers: ['0,375', '0.375'],
    displayAnswer: '0,375',
    explanation:
      '3 dibagi 8 sama dengan 0,375.',
  },

  // ==========================================
  // INFORMATIKA (20 SOAL: 14 PG + 6 ISIAN)
  // ==========================================
  {
    id: 'inf-pg-1',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Berpikir Komputasional · Dekomposisi',
    prompt:
      'Saat merancang acara pentas seni sekolah, panitia memecah masalah besar menjadi tugas-tugas kecil seperti seksi acara, dekorasi, konsumsi, dan dokumentasi agar mudah dikerjakan. Dalam berpikir komputasional, langkah ini disebut...',
    options: [
      { id: 'a', text: 'Dekomposisi (Decomposition)', isCorrect: true },
      { id: 'b', text: 'Abstraksi (Abstraction)', isCorrect: false },
      { id: 'c', text: 'Enkripsi (Encryption)', isCorrect: false },
      { id: 'd', text: 'Kompilasi (Compilation)', isCorrect: false },
    ],
    explanation:
      'Dekomposisi adalah teknik memecah persoalan kompleks menjadi bagian-bagian kecil yang lebih mudah dikelola dan diselesaikan.',
  },
  {
    id: 'inf-pg-2',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Berpikir Komputasional · Abstraksi',
    prompt:
      'Ketika membuat peta rute jalan dari rumah ke sekolah, kita hanya menampilkan jalan utama dan persimpangan penting tanpa menggambar setiap pohon atau warna cat rumah warga. Proses menyaring informasi yang relevan dan mengabaikan detail tidak penting disebut...',
    options: [
      { id: 'a', text: 'Pengenalan pola', isCorrect: false },
      { id: 'b', text: 'Abstraksi', isCorrect: true },
      { id: 'c', text: 'Debugging', isCorrect: false },
      { id: 'd', text: 'Dekomposisi', isCorrect: false },
    ],
    explanation:
      'Abstraksi berfokus pada inti masalah dan mengabaikan detail yang tidak relevan dengan tujuan penyelesaian.',
  },
  {
    id: 'inf-pg-3',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Algoritma',
    prompt:
      'Urutan langkah-langkah logis dan sistematis yang disusun untuk menyelesaikan suatu permasalahan disebut...',
    options: [
      { id: 'a', text: 'Hardware', isCorrect: false },
      { id: 'b', text: 'Topologi', isCorrect: false },
      { id: 'c', text: 'Algoritma', isCorrect: true },
      { id: 'd', text: 'Bandwidth', isCorrect: false },
    ],
    explanation:
      'Algoritma adalah rangkaian instruksi terurut dan jelas untuk mencapai solusi atau output tertentu.',
  },
  {
    id: 'inf-pg-4',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Sistem Komputer · Perangkat Input',
    prompt:
      'Kelompok perangkat keras komputer di bawah ini yang seluruhnya berfungsi sebagai perangkat masukan (Input Device) adalah...',
    options: [
      { id: 'a', text: 'Monitor, printer, dan speaker', isCorrect: false },
      { id: 'b', text: 'Flashdisk, harddisk, dan SSD', isCorrect: false },
      { id: 'c', text: 'Proyektor, plotter, dan headset', isCorrect: false },
      { id: 'd', text: 'Keyboard, mouse, scanner, dan mikrofon', isCorrect: true },
    ],
    explanation:
      'Keyboard, mouse, scanner, dan mikrofon memasukkan data/perintah ke dalam komputer, sedangkan monitor, printer, speaker adalah output device.',
  },
  {
    id: 'inf-pg-5',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Sistem Komputer · Brainware',
    prompt:
      'Tiga komponen utama sistem komputer agar dapat bekerja saling melengkapi adalah Hardware (perangkat keras), Software (perangkat lunak), dan...',
    options: [
      { id: 'a', text: 'Brainware (pengguna/manusia yang mengoperasikan)', isCorrect: true },
      { id: 'b', text: 'Malware', isCorrect: false },
      { id: 'c', text: 'Firmware kosong', isCorrect: false },
      { id: 'd', text: 'Spyware', isCorrect: false },
    ],
    explanation:
      'Komputer membutuhkan Brainware (pengguna/operator/programmer) agar perangkat keras dan perangkat lunak dapat dimanfaatkan.',
  },
  {
    id: 'inf-pg-6',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Memori Komputer · RAM vs ROM',
    prompt:
      'Sifat memori RAM (Random Access Memory) pada komputer yang membedakannya dari harddisk atau SSD adalah...',
    options: [
      { id: 'a', text: 'Menyimpan file video secara permanen meskipun listrik padam', isCorrect: false },
      { id: 'b', text: 'Bersifat sementara (volatile), data hilang saat komputer dimatikan', isCorrect: true },
      { id: 'c', text: 'Merupakan perangkat keras keluaran untuk mencetak dokumen', isCorrect: false },
      { id: 'd', text: 'Hanya digunakan untuk menghubungkan kabel LAN', isCorrect: false },
    ],
    explanation:
      'RAM menyimpan data aplikasi yang sedang aktif sementara; isinya terhapus ketika daya listrik mati (volatile).',
  },
  {
    id: 'inf-pg-7',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Representasi Data · Bilangan Biner',
    prompt:
      'Komputer mengolah seluruh data menggunakan sistem bilangan biner yang hanya terdiri dari angka 0 dan 1. Nilai desimal dari bilangan biner 1010 adalah...',
    options: [
      { id: 'a', text: '8', isCorrect: false },
      { id: 'b', text: '12', isCorrect: false },
      { id: 'c', text: '10', isCorrect: true },
      { id: 'd', text: '14', isCorrect: false },
    ],
    explanation:
      '1010₂ = (1 × 2³) + (0 × 2²) + (1 × 2¹) + (0 × 2⁰) = 8 + 0 + 2 + 0 = 10.',
  },
  {
    id: 'inf-pg-8',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Aplikasi Perkantoran (TIK)',
    prompt:
      'Jika siswa ingin mengolah tabel nilai ujian, menjumlahkan skor otomatis dengan rumus =SUM(), dan membuat grafik batang, aplikasi yang paling tepat digunakan adalah...',
    options: [
      { id: 'a', text: 'Pengolah kata (Microsoft Word / Google Docs)', isCorrect: false },
      { id: 'b', text: 'Pemutar audio', isCorrect: false },
      { id: 'c', text: 'Editor video', isCorrect: false },
      { id: 'd', text: 'Pengolah lembar kerja / spreadsheet (Microsoft Excel / Google Sheets)', isCorrect: true },
    ],
    explanation:
      'Spreadsheet dirancang khusus untuk pengolahan data tabel, rumus perhitungan otomatis, dan visualisasi grafik.',
  },
  {
    id: 'inf-pg-9',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Jaringan Komputer · Internet',
    prompt:
      'Jaringan komputer lokal yang mencakup area terbatas seperti satu ruang laboratorium komputer atau satu gedung sekolah disebut...',
    options: [
      { id: 'a', text: 'LAN (Local Area Network)', isCorrect: true },
      { id: 'b', text: 'WAN (Wide Area Network)', isCorrect: false },
      { id: 'c', text: 'MAN (Metropolitan Area Network)', isCorrect: false },
      { id: 'd', text: 'VPN Global', isCorrect: false },
    ],
    explanation:
      'LAN menghubungkan perangkat dalam cakupan geografis kecil seperti rumah, kantor, atau gedung sekolah.',
  },
  {
    id: 'inf-pg-10',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Keamanan Digital · Phishing',
    prompt:
      'Dina menerima pesan berisi tautan mencurigakan yang mengaku dari bank dan memintanya segera memasukkan PIN serta kode OTP. Jenis serangan kejahatan siber tersebut dikenal sebagai...',
    options: [
      { id: 'a', text: 'Backup', isCorrect: false },
      { id: 'b', text: 'Phishing', isCorrect: true },
      { id: 'c', text: 'Rendering', isCorrect: false },
      { id: 'd', text: 'Defragmentasi', isCorrect: false },
    ],
    explanation:
      'Phishing adalah upaya penipuan dengan menyamar sebagai pihak resmi untuk mencuri data sensitif seperti kata sandi, PIN, atau OTP.',
  },
  {
    id: 'inf-pg-11',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Keamanan Akun & Sandi Kuat',
    prompt:
      'Di antara pilihan berikut, praktik pembuatan password (kata sandi) yang paling aman adalah...',
    options: [
      { id: 'a', text: 'Menggunakan tanggal lahir atau "12345678"', isCorrect: false },
      { id: 'b', text: 'Menggunakan satu kata sandi yang sama di semua akun', isCorrect: false },
      { id: 'c', text: 'Mengombinasikan huruf besar, huruf kecil, angka, simbol, dan mengaktifkan autentikasi dua faktor (2FA)', isCorrect: true },
      { id: 'd', text: 'Menuliskan kata sandi pada bio media sosial agar tidak lupa', isCorrect: false },
    ],
    explanation:
      'Password kuat minimal 8–12 karakter bervariasi huruf besar/kecil, angka, simbol, dan diperkuat verifikasi dua langkah (2FA).',
  },
  {
    id: 'inf-pg-12',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sulit',
    topic: 'Satuan Kapasitas Data',
    prompt:
      'Dalam sistem penyimpanan digital, 1 Byte terdiri atas ... bit.',
    options: [
      { id: 'a', text: '2 bit', isCorrect: false },
      { id: 'b', text: '4 bit', isCorrect: false },
      { id: 'c', text: '16 bit', isCorrect: false },
      { id: 'd', text: '8 bit', isCorrect: true },
    ],
    explanation:
      '1 Byte setara dengan 8 bit (binary digit), sedangkan 1 Kilobyte sekitar 1.024 Byte.',
  },
  {
    id: 'inf-pg-13',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'sedang',
    topic: 'Etika Digital',
    prompt:
      'Contoh penerapan etika digital (netiket) yang bijak ketika menggunakan grup chat kelas adalah...',
    options: [
      { id: 'a', text: 'Memastikan kebenaran berita sebelum meneruskan informasi agar tidak menyebar hoaks', isCorrect: true },
      { id: 'b', text: 'Menggunakan huruf kapital semua (CAPS LOCK) saat marah kepada teman', isCorrect: false },
      { id: 'c', text: 'Mengirim ratusan stiker spam saat guru sedang menjelaskan tugas', isCorrect: false },
      { id: 'd', text: 'Membagikan foto pribadi teman tanpa izin pemiliknya', isCorrect: false },
    ],
    explanation:
      'Saring sebelum sharing, menghormati privasi orang lain, dan berbahasa santun adalah pilar utama kewargaan digital.',
  },
  {
    id: 'inf-pg-14',
    subjectId: 'informatika',
    type: 'multiple-choice',
    difficulty: 'mudah',
    topic: 'Sistem Operasi',
    prompt:
      'Perangkat lunak utama yang mengelola seluruh sumber daya perangkat keras agar aplikasi lain bisa berjalan di komputer atau ponsel (contohnya Windows, Linux, Android) disebut...',
    options: [
      { id: 'a', text: 'Browser', isCorrect: false },
      { id: 'b', text: 'Sistem Operasi (Operating System)', isCorrect: true },
      { id: 'c', text: 'Antivirus', isCorrect: false },
      { id: 'd', text: 'Search Engine', isCorrect: false },
    ],
    explanation:
      'Sistem Operasi (OS) adalah perangkat lunak sistem paling dasar yang menjembatani hardware, aplikasi, dan pengguna.',
  },
  {
    id: 'inf-is-1',
    subjectId: 'informatika',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Sistem Komputer',
    prompt:
      'Komponen komputer utama yang sering dijuluki "otak komputer" karena menjalankan perhitungan dan instruksi program adalah...',
    hint: 'Tiga huruf singkatan Bahasa Inggris.',
    acceptedAnswers: ['cpu', 'processor', 'prosesor', 'central processing unit'],
    displayAnswer: 'CPU',
    explanation:
      'CPU (Central Processing Unit) memproses semua perintah aritmatika, logika, dan kontrol pada komputer.',
  },
  {
    id: 'inf-is-2',
    subjectId: 'informatika',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Bilangan Biner',
    prompt:
      'Sistem bilangan berbasis 2 yang hanya mengenal simbol digit 0 dan 1 disebut bilangan...',
    hint: 'Dimulai huruf B.',
    acceptedAnswers: ['biner', 'binary'],
    displayAnswer: 'Biner',
    explanation:
      'Bilangan biner menggunakan basis 2 (digit 0 dan 1) untuk merepresentasikan sinyal listrik mati/hidup di dalam komputer.',
  },
  {
    id: 'inf-is-3',
    subjectId: 'informatika',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Berpikir Komputasional',
    prompt:
      'Kemampuan mengamati kesamaan ciri, kecenderungan, atau keteraturan pada beberapa data/masalah disebut pengenalan...',
    hint: 'Satu kata.',
    acceptedAnswers: ['pola', 'pengenalan pola', 'pattern recognition'],
    displayAnswer: 'Pola',
    explanation:
      'Pengenalan pola (pattern recognition) membantu menemukan solusi cepat berdasarkan kemiripan masalah sebelumnya.',
  },
  {
    id: 'inf-is-4',
    subjectId: 'informatika',
    type: 'short-answer',
    difficulty: 'mudah',
    topic: 'Perangkat Output',
    prompt:
      'Perangkat keras yang digunakan untuk mencetak dokumen teks atau gambar dari komputer ke media kertas disebut...',
    hint: 'Dimulai huruf P.',
    acceptedAnswers: ['printer', 'mesin cetak'],
    displayAnswer: 'Printer',
    explanation:
      'Printer menghasilkan output fisik (hardcopy) berupa tulisan maupun gambar di atas kertas.',
  },
  {
    id: 'inf-is-5',
    subjectId: 'informatika',
    type: 'short-answer',
    difficulty: 'sulit',
    topic: 'Konversi Biner',
    prompt:
      'Angka desimal 5 apabila diubah menjadi bilangan biner 3-bit adalah...',
    hint: 'Kombinasi 0 dan 1 (contoh: 100).',
    acceptedAnswers: ['101', '0101'],
    displayAnswer: '101',
    explanation:
      '5 = 4 + 0 + 1 = (1 × 2²) + (0 × 2¹) + (1 × 2⁰) = 101₂.',
  },
  {
    id: 'inf-is-6',
    subjectId: 'informatika',
    type: 'short-answer',
    difficulty: 'sedang',
    topic: 'Aplikasi Peramban',
    prompt:
      'Perangkat lunak yang digunakan untuk membuka dan menjelajahi halaman situs web di internet (seperti Chrome, Firefox, Edge) disebut web...',
    hint: 'Dimulai huruf B.',
    acceptedAnswers: ['browser', 'peramban'],
    displayAnswer: 'Browser',
    explanation:
      'Web browser (peramban) bertugas membaca kode HTML/CSS/JS dari server dan menampilkannya sebagai halaman web.',
  },
];
