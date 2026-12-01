import { Question } from '../types/quiz';

export const QUESTIONS_SENI_RUPA: Question[] = [
  // ==========================================
  // PILIHAN GANDA (17 SOAL BERBASIS DOMAIN SENI RUPA KISI-KISI)
  // ==========================================
  {
    id: 'sr-pg-1',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Ragam Hias & Pola (HOTS)',
    prompt:
      'Pada ukiran pintu rumah adat, seniman menyusun deretan motif belah ketupat bersambung di bagian tepi bingkai, lalu di dalam setiap belah ketupat digambarkan kelopak bunga melati yang mekar. Tujuan penggabungan dua pola ragam hias tersebut adalah...',
    options: [
      {
        id: 'a',
        text: 'Menciptakan keseimbangan antara keteraturan pola geometris sebagai bingkai dan keluwesan motif flora sebagai pusat visual',
        isCorrect: true,
      },
      { id: 'b', text: 'Menghilangkan bentuk asli tumbuhan sehingga tampak seperti garis putus-putus saja', isCorrect: false },
      { id: 'c', text: 'Menggantikan fungsi utama pintu dengan lukisan potret wajah manusia', isCorrect: false },
      { id: 'd', text: 'Membuat tampilan ukiran terasa acak tanpa pengulangan bentuk', isCorrect: false },
    ],
    explanation:
      'Kombinasi pola geometris (belah ketupat teratur) dengan ragam hias flora (kelopak melati) menghadirkan harmoni antara struktur rapi dan keindahan organik.',
  },
  {
    id: 'sr-pg-2',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Ragam Hias Flora',
    prompt:
      'Ragam hias yang banyak diterapkan pada ukiran kayu Jepara, batik motif lung-lungan, dan sulaman kain dengan menonjolkan lengkung batang, ranting, serta dedaunan tergolong ragam hias...',
    options: [
      { id: 'a', text: 'Fauna', isCorrect: false },
      { id: 'b', text: 'Flora', isCorrect: true },
      { id: 'c', text: 'Figuratif', isCorrect: false },
      { id: 'd', text: 'Geometris murni', isCorrect: false },
    ],
    explanation:
      'Motif lung-lungan (sulur batang dan daun) merupakan ciri khas ragam hias flora.',
  },
  {
    id: 'sr-pg-3',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Batik Pekalongan (HOTS)',
    prompt:
      'Perhatikan deskripsi kain batik: dasar kain berwarna krem cerah dihiasi karangan bunga mawar bergaya Eropa, kupu-kupu, serta garuda bergaya Tionghoa dengan warna biru safir dan merah karang. Ciri visual tersebut membuktikan bahwa Batik Pekalongan terbentuk melalui proses...',
    options: [
      { id: 'a', text: 'Larangan penggunaan warna terang di wilayah pantai utara Jawa', isCorrect: false },
      { id: 'b', text: 'Peniruan tunggal motif Parang Rusak khusus keluarga raja', isCorrect: false },
      {
        id: 'c',
        text: 'Akulturasi budaya maritim pesisir yang menyerap pengaruh estetika Eropa, Tionghoa, dan Nusantara secara terbuka',
        isCorrect: true,
      },
      { id: 'd', text: 'Penggunaan teknik cetak sablon plastik tanpa canting maupun malam', isCorrect: false },
    ],
    explanation:
      'Batik Pekalongan dikenal sebagai batik pesisir yang kaya akulturasi motif Eropa (buketan bunga) dan Tionghoa (warna cerah & fauna mitologi).',
  },
  {
    id: 'sr-pg-4',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Kota Batik Pesisir',
    prompt:
      'Selain Cirebon di Jawa Barat dan Lasem di Rembang, pusat utama batik pesisir di pesisir utara Jawa Tengah yang dikenal dengan motif Jlamprang dan Buketan adalah...',
    options: [
      { id: 'a', text: 'Klaten', isCorrect: false },
      { id: 'b', text: 'Wonogiri', isCorrect: false },
      { id: 'c', text: 'Temanggung', isCorrect: false },
      { id: 'd', text: 'Pekalongan', isCorrect: true },
    ],
    explanation:
      'Motif Jlamprang dan Buketan merupakan motif ikonik dari Kota Batik Pekalongan di pantai utara Jawa Tengah.',
  },
  {
    id: 'sr-pg-5',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Teknik Stilasi',
    prompt:
      'Seorang siswa mengamati burung cenderawasih lalu menggambarnya di atas kertas batik dengan melengkungkan ekor serta menyederhanakan susunan bulunya menjadi ornamen yang indah namun tetap terlihat sebagai burung cenderawasih. Proses menggambar ini disebut...',
    options: [
      { id: 'a', text: 'Stilasi', isCorrect: true },
      { id: 'b', text: 'Deformasi ekstrem hingga tak dikenali', isCorrect: false },
      { id: 'c', text: 'Fotorealistik', isCorrect: false },
      { id: 'd', text: 'Cetak tinggi', isCorrect: false },
    ],
    explanation:
      'Stilasi adalah penggubahan bentuk objek asli menjadi motif dekoratif yang indah tanpa menghilangkan ciri utama objek aslinya.',
  },
  {
    id: 'sr-pg-6',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Teknik Dusel (HOTS)',
    prompt:
      'Ketika menggambar kendi tanah liat, Budi mengarsir bagian sisi gelap dengan pensil lunak lalu meratakannya memakai gulungan kertas tisu dan ujung jari sehingga transisi bayangan tampak halus seperti permukaan kendi asli. Keunggulan teknik dusel yang diterapkan Budi adalah...',
    options: [
      { id: 'a', text: 'Menghasilkan garis kontur kaku dan kontras tajam seperti komik', isCorrect: false },
      {
        id: 'b',
        text: 'Menciptakan gradasi gelap-terang yang mulus sehingga ilusi bentuk lengkung tiga dimensi benda terasa nyata',
        isCorrect: true,
      },
      { id: 'c', text: 'Menutup permukaan kertas dengan titik-titik tinta hitam berjarak', isCorrect: false },
      { id: 'd', text: 'Membentuk bidang warna datar tanpa efek bayangan sama sekali', isCorrect: false },
    ],
    explanation:
      'Teknik dusel (gosok) unggul dalam menghasilkan gradasi bayangan lembut pada benda berbentuk silindris atau lengkung seperti buah dan kendi.',
  },
  {
    id: 'sr-pg-7',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Teknik Pointilis',
    prompt:
      'Jika kamu diminta menggambar cangkir keramik hanya dengan menggunakan pena gambar (drawing pen) melalui pengulangan ribuan titik kecil, maka semakin rapat titik yang kamu buat pada suatu area akan menghasilkan kesan...',
    options: [
      { id: 'a', text: 'Bagian yang terkena cahaya paling terang', isCorrect: false },
      { id: 'b', text: 'Warna pelangi yang menyilaukan', isCorrect: false },
      { id: 'c', text: 'Bayangan yang lebih gelap atau bagian yang jauh dari sumber cahaya', isCorrect: true },
      { id: 'd', text: 'Bidang kosong yang terputus', isCorrect: false },
    ],
    explanation:
      'Dalam teknik pointilis, titik yang sangat rapat menciptakan nilai nada gelap (bayangan), sedangkan titik yang jarang menampilkan bagian terang.',
  },
  {
    id: 'sr-pg-8',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Tekstur Visual/Semu (HOTS)',
    prompt:
      'Nadia melukis dinding batu bata tua di atas kertas karton halus dengan detail retakan dan bayangan yang sangat realistis. Ketika teman-temannya menyentuh lukisan tersebut, permukaan karton tetap rata dan licin. Karya Nadia termasuk memiliki...',
    options: [
      { id: 'a', text: 'Tekstur nyata karena gambar batu batanya tampak sangat keras', isCorrect: false },
      { id: 'b', text: 'Tekstur asli karena memakai kertas karton tebal', isCorrect: false },
      { id: 'c', text: 'Tekstur kasar murni seperti batu asli', isCorrect: false },
      {
        id: 'd',
        text: 'Tekstur semu (visual), karena kesan kasar hanya ditangkap oleh indra penglihatan dan tidak terasa saat diraba',
        isCorrect: true,
      },
    ],
    explanation:
      'Tekstur visual/semu muncul ketika mata menangkap kesan permukaan kasar/berelief pada bidang gambar yang secara fisik tetap halus.',
  },
  {
    id: 'sr-pg-9',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Tekstur Asli',
    prompt:
      'Berikut ini contoh karya seni rupa yang memiliki tekstur asli (nyata) adalah...',
    options: [
      {
        id: 'a',
        text: 'Karya kolase biji-bijian dan pasir pantai yang terasa kasar serta bervolume ketika diraba',
        isCorrect: true,
      },
      { id: 'b', text: 'Foto cetak pemandangan pantai berpasir di dalam majalah mengilap', isCorrect: false },
      { id: 'c', text: 'Gambar pensil batang kayu pada buku gambar halus', isCorrect: false },
      { id: 'd', text: 'Wallpaper digital bertema bebatuan di layar gawai', isCorrect: false },
    ],
    explanation:
      'Kolase biji-bijian/pasir memiliki permukaan yang benar-benar menonjol dan kasar baik dilihat maupun disentuh, sehingga termasuk tekstur nyata/asli.',
  },
  {
    id: 'sr-pg-10',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Makna & Psikologi Warna (HOTS)',
    prompt:
      'Sebuah poster kampanye pelestarian hutan dan ruang kreatif siswa memadukan dominasi warna hijau zamrud dan ungu lavender. Alasan psikologi warna yang mendukung pilihan dua warna ini adalah...',
    options: [
      { id: 'a', text: 'Hijau menandakan bahaya kebakaran, sedangkan ungu melambangkan kebisingan kota', isCorrect: false },
      {
        id: 'b',
        text: 'Hijau melambangkan kesuburan alam, kesegaran, dan ketenangan, sementara ungu mencerminkan imajinasi, kebijaksanaan, dan kreativitas',
        isCorrect: true,
      },
      { id: 'c', text: 'Hijau dan ungu merupakan dua warna netral tanpa makna psikologis', isCorrect: false },
      { id: 'd', text: 'Kombinasi keduanya membuat pesan poster terasa tergesa-gesa dan agresif', isCorrect: false },
    ],
    explanation:
      'Hijau identik dengan alam, pertumbuhan, dan harmoni; ungu lekat dengan imajinasi kreatif dan kedalaman wawasan.',
  },
  {
    id: 'sr-pg-11',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Pencampuran & Tingkatan Warna',
    prompt:
      'Perhatikan bagan roda warna berikut. Apabila tiga warna dasar murni (Merah, Kuning, Biru) disebut warna primer, maka tiga warna sekunder hasil pencampuran sepasang warna primer adalah...',
    visualType: 'roda-warna',
    options: [
      { id: 'a', text: 'Putih, Abu-abu, dan Hitam', isCorrect: false },
      { id: 'b', text: 'Emas, Perak, dan Perunggu', isCorrect: false },
      { id: 'c', text: 'Jingga (Oranye), Hijau, dan Ungu', isCorrect: true },
      { id: 'd', text: 'Merah muda, Biru tua, dan Krem', isCorrect: false },
    ],
    explanation:
      'Warna sekunder terdiri dari Jingga (Merah+Kuning), Hijau (Kuning+Biru), dan Ungu (Biru+Merah).',
  },
  {
    id: 'sr-pg-12',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Warna Tersier',
    prompt:
      'Ketika seorang ilustrator mencampurkan cat warna primer Biru dengan cat warna sekunder Ungu dalam jumlah sama, hasilnya masuk ke dalam golongan warna...',
    options: [
      { id: 'a', text: 'Primer', isCorrect: false },
      { id: 'b', text: 'Sekunder', isCorrect: false },
      { id: 'c', text: 'Monokrom', isCorrect: false },
      { id: 'd', text: 'Tersier (biru keunguan / indigo)', isCorrect: true },
    ],
    explanation:
      'Campuran antara satu warna primer (Biru) dan satu warna sekunder (Ungu) menghasilkan warna tersier (biru keunguan).',
  },
  {
    id: 'sr-pg-13',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Komposisi Asimetris (HOTS)',
    prompt:
      'Perhatikan skema komposisi bidang gambar di bawah ini. Mengapa susunan objek sebelah kiri yang terdiri atas satu bentuk besar tetap terlihat seimbang dengan dua bentuk kecil yang digeser ke sebelah kanan?',
    visualType: 'komposisi-asimetris',
    options: [
      {
        id: 'a',
        text: 'Karena dalam komposisi asimetris, bobot visual objek besar di satu sisi diimbangi oleh jumlah atau penempatan jarak objek di sisi seberangnya',
        isCorrect: true,
      },
      { id: 'b', text: 'Karena semua objek memiliki ukuran jari-jari dan bentuk yang identik persis', isCorrect: false },
      { id: 'c', text: 'Karena objek diletakkan menumpuk di satu sudut kanan bawah saja', isCorrect: false },
      { id: 'd', text: 'Karena keseimbangan hanya terjadi apabila bidang gambar dibagi dua oleh cermin', isCorrect: false },
    ],
    explanation:
      'Keseimbangan asimetris terjadi secara dinamis: objek besar yang dekat ke pusat diimbangi oleh beberapa objek lebih kecil atau warna mencolok di sisi berlawanan.',
  },
  {
    id: 'sr-pg-14',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Komposisi Simetris',
    prompt:
      'Tata letak ornamen gerbang candi yang menampilkan bentuk arca, pilar, dan ukiran sisi kiri sama persis berhadapan dengan sisi kanan menggunakan prinsip...',
    visualType: 'komposisi-simetris',
    options: [
      { id: 'a', text: 'Komposisi bebas tak beraturan', isCorrect: false },
      { id: 'b', text: 'Komposisi simetris', isCorrect: true },
      { id: 'c', text: 'Komposisi diagonal miring', isCorrect: false },
      { id: 'd', text: 'Komposisi asimetris dinamis', isCorrect: false },
    ],
    explanation:
      'Pencerminan bentuk, ukuran, dan jarak yang sama antara kiri dan kanan sumbu tengah adalah komposisi simetris.',
  },
  {
    id: 'sr-pg-15',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Ragam Hias Geometris',
    prompt:
      'Di antara kelompok motif ragam hias tradisional Indonesia berikut, manakah yang seluruhnya termasuk motif ragam hias geometris?',
    options: [
      { id: 'a', text: 'Motif Teratai, Bunga Bangkai, dan Sulur Pakis', isCorrect: false },
      { id: 'b', text: 'Motif Burung Enggang, Naga, dan Kupu-kupu', isCorrect: false },
      { id: 'c', text: 'Motif Tumpal, Meander, Kawung, dan Ceplokan', isCorrect: true },
      { id: 'd', text: 'Motif Topeng Panji dan Relief Manusia', isCorrect: false },
    ],
    explanation:
      'Tumpal (segitiga berderet), Meander (garis berliku siku), Kawung, dan Ceplokan semuanya tersusun dari pola bentuk geometris teratur.',
  },
  {
    id: 'sr-pg-16',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Batik Keraton',
    prompt:
      'Ciri utama warna tradisional yang digunakan pada kain Batik Keraton dari Yogyakarta dan Surakarta yang berasal dari pewarna kulit kayu alami adalah warna...',
    options: [
      { id: 'a', text: 'Neon stabilo dan merah muda', isCorrect: false },
      { id: 'b', text: 'Biru elektrik dan kuning lemon', isCorrect: false },
      { id: 'c', text: 'Hijau pupus dan ungu metalik', isCorrect: false },
      { id: 'd', text: 'Sogan (cokelat tua, cokelat muda, hitam, dan putih/krem)', isCorrect: true },
    ],
    explanation:
      'Batik keraton pedalaman (Surakarta & Yogyakarta) sangat identik dengan nuansa warna sogan (cokelat keemasan/kehitaman dan putih/krem).',
  },
  {
    id: 'sr-pg-17',
    subjectId: 'seni-rupa',
    type: 'multiple-choice',
    topic: 'Ragam Hias Figuratif',
    prompt:
      'Ukiran topeng kayu tradisional dan motif hias manusia yang disederhanakan pada kain tenun Sumba termasuk kategori ragam hias...',
    options: [
      { id: 'a', text: 'Figuratif', isCorrect: true },
      { id: 'b', text: 'Flora', isCorrect: false },
      { id: 'c', text: 'Geometris', isCorrect: false },
      { id: 'd', text: 'Tekstur semu', isCorrect: false },
    ],
    explanation:
      'Ragam hias yang meniru atau menggayakan sosok tubuh/wajah manusia disebut ragam hias figuratif.',
  },

  // ==========================================
  // ISIAN SINGKAT (6 SOAL)
  // ==========================================
  {
    id: 'sr-is-18',
    subjectId: 'seni-rupa',
    type: 'short-answer',
    topic: 'Ragam Hias Figuratif',
    prompt:
      'Ragam hias yang objek penciptaannya berasal dari bentuk tubuh manusia disebut ragam hias ______.',
    hint: 'Satu kata (F...).',
    acceptedAnswers: ['figuratif'],
    displayAnswer: 'Figuratif',
    explanation: 'Ragam hias figuratif mengambil inspirasi bentuk dari manusia.',
  },
  {
    id: 'sr-is-19',
    subjectId: 'seni-rupa',
    type: 'short-answer',
    topic: 'Teknik Pointilis',
    prompt:
      'Menggambar bayangan buah-buahan hanya memakai susunan titik-titik rapat dan renggang merupakan penerapan teknik ______.',
    hint: 'Satu kata (P...).',
    acceptedAnswers: ['pointilis', 'pointilisme'],
    displayAnswer: 'Pointilis',
    explanation: 'Teknik pointilis memanfaatkan kerapatan titik untuk membentuk gelap-terang objek.',
  },
  {
    id: 'sr-is-20',
    subjectId: 'seni-rupa',
    type: 'short-answer',
    topic: 'Tekstur Semu',
    prompt:
      'Jika mata melihat lukisan kulit pohon tampak bergerigi kasar, namun saat disentuh kanvasnya tetap licin rata, benda itu memiliki tekstur ______.',
    hint: 'Semu atau visual.',
    acceptedAnswers: ['semu', 'visual', 'tekstur semu', 'tekstur visual'],
    displayAnswer: 'Semu',
    explanation: 'Tekstur semu (visual) hanya terlihat berbeda secara mata tanpa dapat dirasakan secara rabaan nyata.',
  },
  {
    id: 'sr-is-21',
    subjectId: 'seni-rupa',
    type: 'short-answer',
    topic: 'Pencampuran Warna',
    prompt:
      'Pencampuran warna primer Merah dan Biru dengan perbandingan sama akan menghasilkan warna sekunder ______.',
    hint: 'Satu kata warna sekunder (U...).',
    acceptedAnswers: ['ungu', 'violet'],
    displayAnswer: 'Ungu',
    explanation: 'Merah + Biru = Ungu; Merah + Kuning = Jingga; Biru + Kuning = Hijau.',
  },
  {
    id: 'sr-is-22',
    subjectId: 'seni-rupa',
    type: 'short-answer',
    topic: 'Makna Warna',
    prompt:
      'Warna merah sering digunakan pada poster penyemangat karena secara psikologis melambangkan sifat ______.',
    hint: 'Satu kata sifat (berani atau semangat).',
    acceptedAnswers: ['berani', 'keberanian', 'semangat', 'energi'],
    displayAnswer: 'Berani / Semangat',
    explanation: 'Warna merah membawa makna psikologis berani, aktif, dan penuh semangat.',
  },
  {
    id: 'sr-is-23',
    subjectId: 'seni-rupa',
    type: 'short-answer',
    topic: 'Komposisi Sentral',
    prompt:
      'Menata objek utama gambar tepat berada di bagian tengah bidang kertas agar menjadi pusat perhatian langsung disebut komposisi ______.',
    hint: 'Satu kata (S...).',
    acceptedAnswers: ['sentral', 'terpusat'],
    displayAnswer: 'Sentral',
    explanation: 'Komposisi sentral memusatkan objek utama di tengah bidang gambar.',
  },

  // ==========================================
  // URAIAN / ESSAY (2 SOAL)
  // ==========================================
  {
    id: 'sr-ur-24',
    subjectId: 'seni-rupa',
    type: 'essay',
    topic: 'Batik Pekalongan vs Keraton (HOTS)',
    prompt:
      'Jelaskan minimal 2 perbedaan utama antara Batik Pekalongan (pesisir) dan Batik Keraton (Surakarta/Yogyakarta) dilihat dari warna dan pengaruh motifnya!',
    hint: 'Sebutkan warna cerah vs sogan/cokelat serta pengaruh budaya luar (pesisir) vs pakem filosofi istana.',
    requiredKeywordGroups: [
      ['cerah', 'pesisir', 'tionghoa', 'eropa', 'arab', 'buketan', 'bebas'],
      ['sogan', 'cokelat', 'keraton', 'pedalaman', 'filosofis', 'pakem', 'klasik'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      '1. Warna: Batik Pekalongan menggunakan warna-warna cerah dan berani, sedangkan Batik Keraton didominasi warna sogan (cokelat, hitam, krem).\n2. Motif & Sejarah: Batik Pekalongan terbuka terhadap akulturasi budaya pesisir (Tionghoa, Eropa, Arab), sedangkan Batik Keraton berakar pada tradisi istana yang sarat makna filosofis dan aturan pakem.',
    explanation:
      'Perbedaan geografis pesisir dan pedalaman keraton sangat memengaruhi pilihan warna dan corak motif batiknya.',
  },
  {
    id: 'sr-ur-25',
    subjectId: 'seni-rupa',
    type: 'essay',
    topic: 'Tingkatan Warna',
    prompt:
      'Jelaskan perbedaan antara warna Primer, warna Sekunder, dan warna Tersier beserta masing-masing contohnya!',
    hint: 'Primer (dasar: merah, kuning, biru), Sekunder (campuran 2 primer), Tersier (campuran primer + sekunder).',
    requiredKeywordGroups: [
      ['primer', 'merah', 'kuning', 'biru'],
      ['sekunder', 'hijau', 'jingga', 'oranye', 'ungu'],
      ['tersier', 'primer', 'sekunder'],
    ],
    minGroupsToPass: 3,
    displayAnswer:
      '1. Warna Primer adalah warna dasar murni yang tidak berasal dari campuran lain (Merah, Kuning, Biru).\n2. Warna Sekunder adalah campuran dua warna primer (Jingga, Hijau, Ungu).\n3. Warna Tersier adalah campuran satu warna primer dengan satu warna sekunder (misalnya kuning kehijauan, merah kejinggaan, biru keunguan).',
    explanation:
      'Ketiga tingkatan warna tersebut membentuk struktur utama dalam lingkaran warna seni rupa.',
  },
];
