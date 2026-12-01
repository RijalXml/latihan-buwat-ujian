import { Question } from '../types/quiz';

export const QUESTIONS_SENI_BUDAYA: Question[] = [
  // ==========================================
  // PILIHAN GANDA (NO. 1 - 30 SESUAI PDF KISI-KISI SENI BUDAYA)
  // ==========================================
  {
    id: 'sb-pg-1',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Ragam Hias & Pola (HOTS)',
    prompt:
      'Seorang perajin ukir kayu membuat hiasan dinding berbentuk bingkai segienam berulang yang diisi sulur-sulur daun dan bunga teratai di bagian tengah setiap bidang. Analisis yang tepat terhadap kombinasi pola ragam hias pada karya tersebut adalah...',
    options: [
      {
        id: 'a',
        text: 'Menggabungkan pola ragam hias geometris yang teratur sebagai kerangka dengan ragam hias flora sebagai pengisi yang dinamis',
        isCorrect: true,
      },
      { id: 'b', text: 'Memadukan ragam hias figuratif manusia dan fauna laut secara acak tanpa pola', isCorrect: false },
      { id: 'c', text: 'Menggunakan motif murni kaligrafi tanpa unsur bentuk terukur maupun tumbuhan', isCorrect: false },
      { id: 'd', text: 'Menggunakan pola abstrak tanpa pengulangan bentuk sama sekali', isCorrect: false },
    ],
    explanation:
      'Bingkai segienam berulang merupakan ragam hias geometris yang memberi keteraturan ritmis, sedangkan sulur daun dan bunga teratai merupakan ragam hias flora.',
  },
  {
    id: 'sb-pg-2',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Ragam Hias Flora',
    prompt:
      'Yang dimaksud dengan ragam hias flora (vegetal) dalam karya seni rupa Nusantara adalah...',
    options: [
      { id: 'a', text: 'Motif hiasan yang mengambil bentuk utama dari figur tubuh manusia', isCorrect: false },
      {
        id: 'b',
        text: 'Motif hiasan yang terinspirasi dari bentuk tumbuh-tumbuhan seperti bunga, daun, akar, dan buah',
        isCorrect: true,
      },
      { id: 'c', text: 'Motif hiasan yang tersusun dari garis lurus, lingkaran, dan segitiga berulang', isCorrect: false },
      { id: 'd', text: 'Motif hiasan yang menggambarkan satwa darat, air, maupun udara', isCorrect: false },
    ],
    explanation:
      'Ragam hias flora (vegetal) bersumber dari keindahan objek tumbuh-tumbuhan seperti kelopak bunga, sulur daun, dan buah.',
  },
  {
    id: 'sb-pg-3',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Batik Pekalongan (HOTS)',
    prompt:
      'Sebuah kain Batik Pekalongan menampilkan warna cerah merah muda, hijau toska, dan biru laut dengan motif bunga buketan bergaya Eropa serta burung phoenix pengaruh Tionghoa. Berdasarkan tampilan visual tersebut, dapat dianalisis bahwa Batik Pekalongan sangat dipengaruhi oleh...',
    options: [
      { id: 'a', text: 'Aturan ketat busana bangsawan keraton pedalaman yang hanya memakai warna sogan', isCorrect: false },
      { id: 'b', text: 'Isolasi geografis pegunungan tinggi yang tertutup dari pedagang luar', isCorrect: false },
      {
        id: 'c',
        text: 'Budaya pesisir yang terbuka terhadap akulturasi pedagang mancanegara seperti Tionghoa, Arab, dan Eropa',
        isCorrect: true,
      },
      { id: 'd', text: 'Penggunaan bahan pewarna sintetis modern yang baru ditemukan abad ke-21', isCorrect: false },
    ],
    explanation:
      'Letak geografis Pekalongan di jalur pantai utara (pesisir) membuat masyarakatnya terbuka menerima akulturasi ragam motif dan warna cerah dari berbagai bangsa.',
  },
  {
    id: 'sb-pg-4',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Kota Batik',
    prompt:
      'Kota di pesisir utara Provinsi Jawa Tengah yang terkenal luas sebagai sentra penghasil batik pesisir dengan corak warna cerah serta dijuluki Kota Batik adalah...',
    options: [
      { id: 'a', text: 'Magelang', isCorrect: false },
      { id: 'b', text: 'Salatiga', isCorrect: false },
      { id: 'c', text: 'Purwokerto', isCorrect: false },
      { id: 'd', text: 'Pekalongan', isCorrect: true },
    ],
    explanation:
      'Pekalongan merupakan kota di pesisir utara Jawa Tengah yang dikenal sebagai Kota Batik dan sentra batik pesisir.',
  },
  {
    id: 'sb-pg-5',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Teknik Stilasi',
    prompt:
      'Dalam menggambar ragam hias, teknik menggubah atau menyederhanakan/memperindah bentuk asli objek alam menjadi bentuk dekoratif baru tanpa menghilangkan ciri identitas aslinya disebut...',
    options: [
      { id: 'a', text: 'Stilasi (stilisasi)', isCorrect: true },
      { id: 'b', text: 'Perspektif linear', isCorrect: false },
      { id: 'c', text: 'Proyeksi isometri', isCorrect: false },
      { id: 'd', text: 'Sketsa anatomi', isCorrect: false },
    ],
    explanation:
      'Stilasi adalah teknik penggayaan bentuk objek alam (seperti daun atau burung) menjadi motif hias yang lebih artistik namun ciri aslinya tetap dikenali.',
  },
  {
    id: 'sb-pg-6',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Teknik Dusel (HOTS)',
    prompt:
      'Santi menggambar buah apel menggunakan pensil 4B lalu menggosok-gosok goresan pensil tersebut memakai paper stump (alat gosok kertas) dan kapas hingga menghasilkan gradasi gelap-terang yang sangat halus tanpa garis tepi yang kasar. Evaluasi yang paling tepat terhadap karya Santi adalah...',
    options: [
      { id: 'a', text: 'Karya kurang tepat karena tidak menggunakan titik-titik rapat', isCorrect: false },
      {
        id: 'b',
        text: 'Penggunaan teknik dusel sudah sangat efektif karena alat gosok menyatukan pigmen pensil menjadi transisi volume buah yang lembut',
        isCorrect: true,
      },
      { id: 'c', text: 'Karya termasuk teknik blok karena seluruh bidang ditutup warna hitam pekat rata', isCorrect: false },
      { id: 'd', text: 'Karya menggunakan teknik arsir silang karena tampak garis sejajar menyilang', isCorrect: false },
    ],
    explanation:
      'Teknik dusel (menggosok) memakai jari, kapas, atau paper stump untuk menghaluskan arsiran sehingga menciptakan efek gelap-terang dan kesan tiga dimensi yang lembut.',
  },
  {
    id: 'sb-pg-7',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Teknik Pointilis',
    prompt:
      'Teknik menggambar bentuk alam benda dengan cara menyusun kumpulan titik-titik rapat pada bagian gelap dan titik-titik renggang pada bagian terang disebut teknik...',
    options: [
      { id: 'a', text: 'Arsir sejajar', isCorrect: false },
      { id: 'b', text: 'Aquarel transparan', isCorrect: false },
      { id: 'c', text: 'Pointilis', isCorrect: true },
      { id: 'd', text: 'Plakat tebal', isCorrect: false },
    ],
    explanation:
      'Teknik pointilis membentuk gelap-terang dan volume objek melalui kerapatan dan kerenggangan susunan titik-titik.',
  },
  {
    id: 'sb-pg-8',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Tekstur Visual/Semu (HOTS)',
    prompt:
      'Di ruang pameran terdapat sepotong batang kayu jati asli yang terasa kasar saat diraba, dan di sampingnya tergantung foto cetak resolusi tinggi dari batang kayu tersebut yang terasa licin rata ketika disentuh. Analisis perbedaan tekstur foto kayu dibandingkan kayu asli adalah...',
    options: [
      { id: 'a', text: 'Foto kayu memiliki tekstur nyata karena motif seratnya terlihat jelas oleh mata', isCorrect: false },
      { id: 'b', text: 'Keduanya sama-sama memiliki tekstur asli karena menampilkan pola serat yang identik', isCorrect: false },
      { id: 'c', text: 'Batang kayu asli memiliki tekstur semu karena dibuat oleh alam', isCorrect: false },
      {
        id: 'd',
        text: 'Foto kayu memiliki tekstur semu (visual) karena secara penglihatan tampak kasar, namun ketika diraba permukaannya tetap licin dan rata',
        isCorrect: true,
      },
    ],
    explanation:
      'Tekstur semu/visual adalah kesan permukaan yang berbeda antara hasil penglihatan (tampak kasar/berurat) dan hasil rabaan (sebenarnya rata/halus).',
  },
  {
    id: 'sb-pg-9',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Tekstur Asli',
    prompt:
      'Pengertian tekstur asli (tekstur nyata) pada permukaan sebuah karya seni rupa adalah...',
    options: [
      {
        id: 'a',
        text: 'Nilai raba suatu permukaan yang kondisinya sama persis antara yang dilihat oleh mata dan yang dirasakan oleh indra peraba',
        isCorrect: true,
      },
      { id: 'b', text: 'Kesan kasar pada lukisan cat air yang sebenarnya terasa halus bila disentuh tangan', isCorrect: false },
      { id: 'c', text: 'Permukaan bidang yang selalu mengilap karena dilapisi kaca bening', isCorrect: false },
      { id: 'd', text: 'Efek bayangan buatan yang digambar menggunakan pensil warna', isCorrect: false },
    ],
    explanation:
      'Pada tekstur nyata/asli, benda yang terlihat kasar atau berlekuk juga benar-benar terasa kasar atau berlekuk saat diraba (misalnya batu alam atau kolase pasir).',
  },
  {
    id: 'sb-pg-10',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Makna Warna (HOTS)',
    prompt:
      'Seorang desainer merancang ruang baca perpustakaan sekolah menggunakan perpaduan warna hijau daun lembut pada dinding dan aksen ungu tua pada sudut rak buku. Evaluasi psikologi warna yang paling tepat terhadap rancangan tersebut adalah...',
    options: [
      { id: 'a', text: 'Kombinasi tersebut memicu ketegangan dan emosi marah sehingga tidak cocok untuk membaca', isCorrect: false },
      {
        id: 'b',
        text: 'Hijau menghadirkan ketenangan, kesegaran, dan fokus mata, sedangkan ungu memberi kesan keanggunan, imajinasi, serta kedalaman pikir',
        isCorrect: true,
      },
      { id: 'c', text: 'Ungu melambangkan bahaya darurat sedangkan hijau menandakan peringatan keras', isCorrect: false },
      { id: 'd', text: 'Perpaduan warna dingin tersebut hanya berfungsi sebagai sinyal lalu lintas', isCorrect: false },
    ],
    explanation:
      'Secara psikologi warna, hijau memberi efek sejuk, tenang, dan menyegarkan mata, sedangkan ungu melambangkan kebijaksanaan, kreativitas, dan kemewahan tenang.',
  },
  {
    id: 'sb-pg-11',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Warna Sekunder',
    prompt:
      'Dalam teori warna, kelompok warna sekunder adalah warna yang terbentuk dari...',
    options: [
      { id: 'a', text: 'Warna murni yang tidak dapat dibuat dari campuran warna lain mana pun', isCorrect: false },
      { id: 'b', text: 'Pencampuran antara warna netral hitam dan putih saja', isCorrect: false },
      { id: 'c', text: 'Pencampuran dua warna primer dengan perbandingan seimbang', isCorrect: true },
      { id: 'd', text: 'Pencampuran dua warna tersier dengan tinta emas', isCorrect: false },
    ],
    explanation:
      'Warna sekunder (jingga, hijau, ungu) dihasilkan dari pencampuran dua warna primer (merah, kuning, biru).',
  },
  {
    id: 'sb-pg-12',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Pencampuran Warna',
    prompt:
      'Apabila seorang pelukis mencampurkan cat warna primer Biru dengan cat warna primer Kuning secara merata, maka warna baru yang dihasilkan adalah...',
    options: [
      { id: 'a', text: 'Ungu', isCorrect: false },
      { id: 'b', text: 'Jingga', isCorrect: false },
      { id: 'c', text: 'Cokelat tua', isCorrect: false },
      { id: 'd', text: 'Hijau', isCorrect: true },
    ],
    explanation:
      'Pencampuran warna primer Biru + Kuning menghasilkan warna sekunder Hijau.',
  },
  {
    id: 'sb-pg-13',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Komposisi Asimetris (HOTS)',
    prompt:
      'Pada sebuah kanvas lukisan pemandangan, pelukis menempatkan satu pohon besar tinggi di sisi kiri bidang, sementara di sisi kanan ditempatkan tiga buah batu kali berukuran kecil beserta hamparan riak air yang luas. Analisis komposisi yang digunakan pelukis tersebut adalah...',
    visualType: 'komposisi-asimetris',
    options: [
      {
        id: 'a',
        text: 'Komposisi asimetris, karena objek kiri dan kanan tidak sama bentuk maupun ukurannya tetapi tetap terasa seimbang secara bobot visual',
        isCorrect: true,
      },
      { id: 'b', text: 'Komposisi simetris, karena sisi kiri dan kanan merupakan pencerminan yang persis sama', isCorrect: false },
      { id: 'c', text: 'Komposisi sentral, karena seluruh objek ditumpuk tepat di satu titik tengah', isCorrect: false },
      { id: 'd', text: 'Komposisi tidak berimbang karena tidak boleh ada benda kecil di sisi kanan', isCorrect: false },
    ],
    explanation:
      'Komposisi asimetris menyusun elemen yang berbeda bentuk/ukuran di kiri dan kanan namun tetap mencapai keseimbangan visual yang harmonis dan dinamis.',
  },
  {
    id: 'sb-pg-14',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Komposisi Simetris',
    prompt:
      'Yang dimaksud dengan komposisi simetris dalam seni rupa adalah penataan objek gambar dengan cara...',
    visualType: 'komposisi-simetris',
    options: [
      { id: 'a', text: 'Menempatkan objek besar di sudut kanan bawah dan membiarkan bagian lain kosong', isCorrect: false },
      {
        id: 'b',
        text: 'Menyusun objek pada bagian kiri dan kanan dengan ukuran, bentuk, serta jarak yang sepadan atau sama persis seperti cermin',
        isCorrect: true,
      },
      { id: 'c', text: 'Menyusun garis-garis patah secara acak tanpa memperhatikan poros tengah', isCorrect: false },
      { id: 'd', text: 'Menggambar objek yang hanya terlihat sebagian pada tepi bingkai kanvas', isCorrect: false },
    ],
    explanation:
      'Komposisi simetris membagi bidang seolah memiliki garis sumbu tengah, di mana sisi kiri dan kanan memiliki bentuk/ukuran sepadan.',
  },
  {
    id: 'sb-pg-15',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Ragam Hias Geometris',
    prompt:
      'Motif Batik Kawung (empat bulatan lonjong berporos simetris) dan motif Ceplokan (lingkaran atau belah ketupat berulang teratur) dikelompokkan ke dalam jenis ragam hias...',
    options: [
      { id: 'a', text: 'Figuratif', isCorrect: false },
      { id: 'b', text: 'Fauna', isCorrect: false },
      { id: 'c', text: 'Geometris', isCorrect: true },
      { id: 'd', text: 'Naturalis pemandangan', isCorrect: false },
    ],
    explanation:
      'Kawung dan Ceplokan disusun menggunakan unsur-unsur bidang ukur berulang seperti lingkaran, elips, dan belah ketupat sehingga termasuk ragam hias geometris.',
  },
  {
    id: 'sb-pg-16',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Musik · Jenis Suara Pria (HOTS)',
    prompt:
      'Dalam audisi paduan suara SMP, Dimas mampu menyanyikan nada-nada tinggi yang melengking jernih di atas rentang suara laki-laki pada umumnya dengan warna suara ringan. Berdasarkan jangkauan wilayah nadanya (ambitus), suara Dimas diklasifikasikan sebagai...',
    options: [
      { id: 'a', text: 'Bas', isCorrect: false },
      { id: 'b', text: 'Bariton', isCorrect: false },
      { id: 'c', text: 'Sopran', isCorrect: false },
      { id: 'd', text: 'Tenor', isCorrect: true },
    ],
    explanation:
      'Jenis suara pria dewasa dibagi menjadi Tenor (tinggi), Bariton (sedang), dan Bas (rendah). Nada tinggi pria disebut Tenor.',
  },
  {
    id: 'sb-pg-17',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Musik · Jenis Suara Wanita',
    prompt:
      'Urutan jenis suara wanita dari wilayah nada paling tinggi ke paling rendah adalah Sopran, Mezzo-sopran, dan jenis suara wanita terendah yang disebut...',
    options: [
      { id: 'a', text: 'Kontralto (Alto)', isCorrect: true },
      { id: 'b', text: 'Bariton', isCorrect: false },
      { id: 'c', text: 'Tenor', isCorrect: false },
      { id: 'd', text: 'Falsetto', isCorrect: false },
    ],
    explanation:
      'Suara wanita terendah dalam klasifikasi vokal disebut Kontralto (sering disebut Alto dalam paduan suara).',
  },
  {
    id: 'sb-pg-18',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Musik · Pernapasan Vokal (HOTS)',
    prompt:
      'Seorang solois harus menyanyikan frasa lagu yang panjang dan bertempo lambat tanpa boleh memutus kalimat di tengah kata serta tetap terdengar stabil tanpa ketegangan pada bahu dan leher. Teknik pernapasan yang paling efektif untuk kondisi ini adalah...',
    options: [
      { id: 'a', text: 'Pernapasan dada, karena bahu ikut terangkat tinggi saat mengambil napas', isCorrect: false },
      {
        id: 'b',
        text: 'Pernapasan diafragma, karena rongga perut mengembang sehingga kapasitas udara maksimal dan tekanan suara stabil',
        isCorrect: true,
      },
      { id: 'c', text: 'Pernapasan bahu atas dengan tarikan napas pendek dan cepat di setiap ketukan', isCorrect: false },
      { id: 'd', text: 'Menahan udara hanya di kerongkongan tanpa mengembangkan rongga paru-paru', isCorrect: false },
    ],
    explanation:
      'Pernapasan diafragma memanfaatkan otot sekat rongga dada dan perut sehingga udara tersimpan lebih banyak, suara bulat, dan tenggorokan tetap rileks.',
  },
  {
    id: 'sb-pg-19',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Musik · Artikulasi',
    prompt:
      'Dalam teknik vokal, cara pengucapan kata demi kata dan huruf vokal/konsonan secara jelas dan tepat agar lirik lagu mudah dipahami pendengar disebut...',
    options: [
      { id: 'a', text: 'Intonasi', isCorrect: false },
      { id: 'b', text: 'Resonansi', isCorrect: false },
      { id: 'c', text: 'Artikulasi', isCorrect: true },
      { id: 'd', text: 'Vibrato', isCorrect: false },
    ],
    explanation:
      'Artikulasi adalah kejelasan pengucapan kata dalam bernyanyi. Intonasi adalah ketepatan tinggi rendah nada.',
  },
  {
    id: 'sb-pg-20',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Musik · Genre Musik (HOTS)',
    prompt:
      'Sebuah lagu dimainkan dengan iringan ritme ketukan khas gendang/tabla, petikan bas yang berayun, tiupan seruling bambu yang mendayu, serta vokal penyanyi yang berornamen cengkok. Perpaduan unsur musikal tersebut merupakan ciri khas genre musik...',
    options: [
      { id: 'a', text: 'Rock', isCorrect: false },
      { id: 'b', text: 'Musik Klasik Barok', isCorrect: false },
      { id: 'c', text: 'Reggae', isCorrect: false },
      { id: 'd', text: 'Dangdut', isCorrect: true },
    ],
    explanation:
      'Dangdut memadukan pengaruh musik Melayu, Hindustan (kendang/tabla dan suling), serta ornamentasi cengkok khas.',
  },
  {
    id: 'sb-pg-21',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Musik · Genre Jazz',
    prompt:
      'Salah satu ciri utama genre musik Jazz yang membedakannya dengan musik klasik tertulis adalah kebebasan musisi dalam...',
    options: [
      { id: 'a', text: 'Mengutamakan improvisasi spontan melodi dan harmoni dengan ritme syncopation (sinkopasi)', isCorrect: true },
      { id: 'b', text: 'Menghindari penggunaan alat musik tiup seperti saksofon dan trompet', isCorrect: false },
      { id: 'c', text: 'Mengulang satu nada datar tanpa perubahan akor sama sekali', isCorrect: false },
      { id: 'd', text: 'Melarang pemain musik mengubah tempo atau variasi melodi di atas panggung', isCorrect: false },
    ],
    explanation:
      'Jazz terkenal akan improvisasi musikal spontan, penggunaan akor kaya (extended chords), dan irama ayun (swing/syncopation).',
  },
  {
    id: 'sb-pg-22',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Tari · Unsur Utama Tari (HOTS)',
    prompt:
      'Dalam pertunjukan Tari Saman dari Aceh, para penari tampil kompak tanpa iringan alat musik luar seperti gamelan maupun rekaman audio, melainkan mengandalkan tepukan dada, petikan jari, dan syair vokal penari sendiri. Hubungan unsur Wiraga dan Wirama pada pertunjukan tersebut adalah...',
    options: [
      { id: 'a', text: 'Tari Saman tidak memiliki unsur Wirama karena tidak memakai alat musik modern', isCorrect: false },
      {
        id: 'b',
        text: 'Gerak tubuh penari (Wiraga) sekaligus menghasilkan bunyi ritmis teratur sebagai pengatur tempo (Wirama internal)',
        isCorrect: true,
      },
      { id: 'c', text: 'Wirupa dan Wirasa sepenuhnya dihilangkan agar penari hanya bertepuk tangan', isCorrect: false },
      { id: 'd', text: 'Tempo gerakan menjadi bebas tanpa perlu keseragaman antarpenari', isCorrect: false },
    ],
    explanation:
      'Musik dalam tari bisa berasal dari dalam tubuh penari (musik internal) seperti tepukan tangan, tepuk dada, hentakan kaki, dan nyanyian yang mengatur Wirama gerak.',
  },
  {
    id: 'sb-pg-23',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Tari · Empat Unsur Tari',
    prompt:
      'Empat unsur pokok yang menyusun keutuhan sebuah karya seni tari tradisi Nusantara dikenal dengan istilah...',
    options: [
      { id: 'a', text: 'Sketsa, Arsiran, Perspektif, dan Tekstur', isCorrect: false },
      { id: 'b', text: 'Artikulasi, Resonansi, Intonasi, dan Phrasering', isCorrect: false },
      { id: 'c', text: 'Wiraga, Wirama, Wirasa, dan Wirupa', isCorrect: true },
      { id: 'd', text: 'Primer, Sekunder, Tersier, dan Netral', isCorrect: false },
    ],
    explanation:
      'Empat unsur utama seni tari meliputi Wiraga (raga/gerak), Wirama (irama/tempo), Wirasa (penghayatan rasa), dan Wirupa (wujud/tata rias dan busana).',
  },
  {
    id: 'sb-pg-24',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Tari · Jenis Tari (HOTS)',
    prompt:
      'Sekelompok koreografer muda menciptakan tarian baru yang memadukan jurus pencak silat, gerak teaterikal modern, pencahayaan panggung LED, dan musik elektronik tanpa terikat pakem tari keraton. Berdasarkan bentuk dan perkembangannya, tarian ini diklasifikasikan sebagai...',
    options: [
      { id: 'a', text: 'Tari klasik keraton', isCorrect: false },
      { id: 'b', text: 'Tari ritual suku pedalaman', isCorrect: false },
      { id: 'c', text: 'Tari rakyat turun-temurun', isCorrect: false },
      { id: 'd', text: 'Tari kontemporer / kreasi baru non-tradisi', isCorrect: true },
    ],
    explanation:
      'Tari kontemporer atau kreasi baru bebas mengeksplorasi unsur gerak modern, pencahayaan, dan musik elektronik di luar ikatan pakem tradisi baku.',
  },
  {
    id: 'sb-pg-25',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Tari · Asal Tari Pendet',
    prompt:
      'Tari Pendet yang awalnya merupakan tari pemujaan di pura dan kini berkembang menjadi tari penyambutan tamu berasal dari Provinsi...',
    options: [
      { id: 'a', text: 'Bali', isCorrect: true },
      { id: 'b', text: 'Jawa Timur', isCorrect: false },
      { id: 'c', text: 'Sulawesi Selatan', isCorrect: false },
      { id: 'd', text: 'Kalimantan Timur', isCorrect: false },
    ],
    explanation:
      'Tari Pendet adalah tari tradisional terkenal yang berasal dari Pulau Bali.',
  },
  {
    id: 'sb-pg-26',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Tari · Asal Tari Piring',
    prompt:
      'Tari Piring yang menampilkan kelincahan penari mengayunkan piring di telapak tangan sambil menginjak pecahan piring di akhir pertunjukan berasal dari daerah...',
    options: [
      { id: 'a', text: 'Lampung', isCorrect: false },
      { id: 'b', text: 'Sumatera Barat (Minangkabau)', isCorrect: true },
      { id: 'c', text: 'Nusa Tenggara Timur', isCorrect: false },
      { id: 'd', text: 'Maluku Utara', isCorrect: false },
    ],
    explanation:
      'Tari Piring (Tari Piriang) merupakan tarian tradisional khas masyarakat Minangkabau, Provinsi Sumatera Barat.',
  },
  {
    id: 'sb-pg-27',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Tari · Fungsi Tari Tradisi (HOTS)',
    prompt:
      'Di sebuah desa agraris, masyarakat rutin mementaskan tarian khusus pada awal musim panen padi dengan sesaji dan gerakan penuh kekhidmatan sebagai wujud syukur kepada Tuhan serta doa kesuburan. Fungsi sosial utama seni tari pada peristiwa tersebut adalah sebagai...',
    options: [
      { id: 'a', text: 'Hiburan komersial di pusat perbelanjaan kota', isCorrect: false },
      { id: 'b', text: 'Ajang kompetisi olahraga senam aerobik', isCorrect: false },
      { id: 'c', text: 'Sarana upacara adat dan ritual keagamaan/kepercayaan masyarakat', isCorrect: true },
      { id: 'd', text: 'Media iklan pemasaran produk pertanian modern', isCorrect: false },
    ],
    explanation:
      'Tari upacara panen padi yang dipentaskan secara khidmat dengan aturan adat tertentu berfungsi sebagai sarana upacara/ritual.',
  },
  {
    id: 'sb-pg-28',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Batik Keraton',
    prompt:
      'Batik Keraton atau batik pedalaman yang bercorak klasik, filosofis, serta didominasi warna sogan (cokelat kehitaman dan krem gading) terutama berasal dari daerah...',
    options: [
      { id: 'a', text: 'Cirebon dan Indramayu', isCorrect: false },
      { id: 'b', text: 'Madura dan Banyuwangi', isCorrect: false },
      { id: 'c', text: 'Lasem dan Tuban', isCorrect: false },
      { id: 'd', text: 'Surakarta (Solo) dan Yogyakarta', isCorrect: true },
    ],
    explanation:
      'Surakarta (Solo) dan Yogyakarta merupakan pusat batik keraton/pedalaman yang khas dengan motif filosofis (seperti Parang, Sidomukti) dan warna sogan.',
  },
  {
    id: 'sb-pg-29',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Tari · Unsur Tenaga',
    prompt:
      'Dalam gerak tari, unsur tenaga berkaitan langsung dengan...',
    options: [
      {
        id: 'a',
        text: 'Pengendalian besar-kecilnya energi serta intensitas kuat-lemahnya tekanan yang digunakan penari saat melakukan gerak',
        isCorrect: true,
      },
      { id: 'b', text: 'Luas sempitnya panggung pertunjukan tempat penari berpindah posisi', isCorrect: false },
      { id: 'c', text: 'Pilihan warna kain selendang dan mahkota kepala penari', isCorrect: false },
      { id: 'd', text: 'Lamanya durasi pertunjukan tari dari awal hingga akhir acara', isCorrect: false },
    ],
    explanation:
      'Unsur tenaga mengatur intensitas, aksen, dan kualitas energi (kuat/lemah, tegang/kendur) dalam mewujudkan dinamika gerak tari.',
  },
  {
    id: 'sb-pg-30',
    subjectId: 'seni-budaya',
    type: 'multiple-choice',
    topic: 'Seni Rupa · Warna Tersier',
    prompt:
      'Warna tersier dalam lingkaran warna merupakan jenis warna yang dihasilkan dari pencampuran antara...',
    options: [
      { id: 'a', text: 'Dua warna primer secara langsung tanpa campuran lain', isCorrect: false },
      { id: 'b', text: 'Satu warna primer dan satu warna sekunder yang berdekatan', isCorrect: true },
      { id: 'c', text: 'Warna putih murni dan hitam pekat menjadi abu-abu', isCorrect: false },
      { id: 'd', text: 'Tiga warna primer sekaligus dalam porsi besar', isCorrect: false },
    ],
    explanation:
      'Warna tersier terbentuk dari pencampuran satu warna primer dengan satu warna sekunder (misalnya kuning + hijau menjadi kuning kehijauan / hijau limau).',
  },

  // ==========================================
  // ISIAN SINGKAT (NO. 1 - 10 SESUAI PDF KISI-KISI SENI BUDAYA)
  // ==========================================
  {
    id: 'sb-is-1',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Rupa · Ragam Hias Figuratif',
    prompt:
      'Jenis ragam hias yang mengambil inspirasi bentuk dari objek tubuh atau wajah manusia (misalnya topeng dan wayang) disebut ragam hias ______.',
    hint: 'Satu kata selain flora, fauna, dan geometris.',
    acceptedAnswers: ['figuratif', 'ragam hias figuratif'],
    displayAnswer: 'Figuratif',
    explanation: 'Ragam hias figuratif menggunakan objek manusia yang digayakan/distilasi sebagai motif hias.',
  },
  {
    id: 'sb-is-2',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Rupa · Teknik Pointilis',
    prompt:
      'Teknik menggambar bentuk dan bayangan objek menggunakan rangkaian titik-titik secara rapat maupun renggang disebut teknik ______.',
    hint: 'Dimulai dengan huruf P.',
    acceptedAnswers: ['pointilis', 'pointilisme', 'teknik pointilis'],
    displayAnswer: 'Pointilis',
    explanation: 'Pointilis membentuk dimensi gelap-terang gambar melalui kerapatan titik-titik.',
  },
  {
    id: 'sb-is-3',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Rupa · Tekstur Semu',
    prompt:
      'Jenis tekstur permukaan karya seni yang tampak kasar secara penglihatan mata, tetapi terasa halus atau berbeda ketika diraba tangan disebut tekstur ______.',
    hint: 'Lawan dari tekstur nyata/asli (semu atau visual).',
    acceptedAnswers: ['semu', 'tekstur semu', 'visual', 'tekstur visual', 'buatan'],
    displayAnswer: 'Semu (Visual)',
    explanation: 'Tekstur semu/visual hanya memberikan kesan raba secara optis pada penglihatan mata.',
  },
  {
    id: 'sb-is-4',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Rupa · Pencampuran Warna',
    prompt:
      'Jika warna primer Merah dicampurkan secara seimbang dengan warna primer Kuning, maka akan menghasilkan warna sekunder ______.',
    hint: 'Warna buah jeruk (Jingga atau Oranye).',
    acceptedAnswers: ['jingga', 'oranye', 'orange'],
    displayAnswer: 'Jingga / Oranye',
    explanation: 'Merah + Kuning menghasilkan warna sekunder jingga (oranye).',
  },
  {
    id: 'sb-is-5',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Rupa · Makna Warna Merah',
    prompt:
      'Dalam filosofi dan psikologi warna, warna merah melambangkan sifat ______ (atau semangat yang menyala).',
    hint: 'Satu kata sifat utama makna warna merah (misalnya berani).',
    acceptedAnswers: ['berani', 'keberanian', 'semangat', 'energi', 'kekuatan', 'gairah'],
    displayAnswer: 'Berani / Keberanian (atau Semangat)',
    explanation: 'Warna merah secara luas melambangkan keberanian, semangat, energi, dan kekuatan.',
  },
  {
    id: 'sb-is-6',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Rupa · Komposisi Sentral',
    prompt:
      'Penataan fokus utama objek gambar yang dipusatkan tepat di bagian tengah bidang gambar disebut komposisi ______.',
    hint: 'Berasal dari kata "sentrum / pusat" (satu kata).',
    acceptedAnswers: ['sentral', 'komposisi sentral', 'terpusat'],
    displayAnswer: 'Sentral',
    explanation: 'Komposisi sentral memusatkan objek utama di titik tengah bidang gambar.',
  },
  {
    id: 'sb-is-7',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Musik · Jenis Suara Pria',
    prompt:
      'Jenis suara pria dewasa dengan wilayah nada (ambitus) sedang, berada di antara suara Tenor dan Bas, disebut ______.',
    hint: 'Dimulai dengan huruf B.',
    acceptedAnswers: ['bariton', 'suara bariton'],
    displayAnswer: 'Bariton',
    explanation: 'Ambitus suara pria dari tinggi ke rendah adalah Tenor, Bariton (sedang), dan Bas.',
  },
  {
    id: 'sb-is-8',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Musik · Pernapasan Vokal',
    prompt:
      'Jenis teknik pernapasan yang paling stabil dan dianjurkan untuk bernyanyi karena mampu menampung udara paling banyak disebut pernapasan ______.',
    hint: 'Menggunakan otot sekat antara rongga dada dan rongga perut.',
    acceptedAnswers: ['diafragma', 'pernapasan diafragma'],
    displayAnswer: 'Diafragma',
    explanation: 'Pernapasan diafragma menghasilkan suara bertenaga, stabil, dan tidak cepat lelah.',
  },
  {
    id: 'sb-is-9',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Tari · Unsur Wirupa',
    prompt:
      'Melengkapi empat unsur pokok tari tradisi Nusantara: Wiraga, Wirama, Wirasa, dan ______ (tata rias, kostum, serta wujud visual penari).',
    hint: 'Diawali kata Wi-.',
    acceptedAnswers: ['wirupa'],
    displayAnswer: 'Wirupa',
    explanation: 'Wirupa adalah unsur wujud tampilan visual penari berupa tata rias, busana, dan properti.',
  },
  {
    id: 'sb-is-10',
    subjectId: 'seni-budaya',
    type: 'short-answer',
    topic: 'Seni Tari · Tari Kreasi Baru',
    prompt:
      'Jenis tarian yang diciptakan dengan mengembangkan atau memodifikasi gerak tari tradisi yang sudah ada agar tampil lebih segar dan sesuai perkembangan zaman disebut tari ______.',
    hint: 'Dua kata atau tiga kata: Kreasi Baru.',
    acceptedAnswers: ['kreasi baru', 'tari kreasi baru', 'kreasi'],
    displayAnswer: 'Kreasi Baru',
    explanation: 'Tari kreasi baru merupakan pengembangan dari pola tari tradisi dengan sentuhan kreativitas masa kini.',
  },

  // ==========================================
  // URAIAN / ESSAY (NO. 1 - 5 SESUAI PDF KISI-KISI SENI BUDAYA)
  // ==========================================
  {
    id: 'sb-ur-1',
    subjectId: 'seni-budaya',
    type: 'essay',
    topic: 'Seni Rupa · Batik Pekalongan vs Keraton (HOTS)',
    prompt:
      'Analisislah perbedaan ciri khas Batik Pekalongan dan Batik Keraton (Surakarta/Yogyakarta) ditinjau dari faktor geografis dan latar belakang sejarahnya!',
    hint: 'Bandingkan letak pesisir/terbuka akulturasi warna cerah vs pedalaman keraton warna sogan dan makna filosofis.',
    requiredKeywordGroups: [
      ['pesisir', 'pantai', 'pedagang', 'akulturasi', 'terbuka', 'tionghoa', 'arab', 'eropa', 'cerah'],
      ['keraton', 'pedalaman', 'surakarta', 'yogyakarta', 'solo', 'jogja', 'sogan', 'cokelat', 'filosofis', 'pakem'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Batik Pekalongan berkembang di wilayah pesisir yang terbuka bagi pedagang mancanegara (Tionghoa, Arab, Eropa) sehingga menghasilkan akulturasi motif bebas dan warna cerah. Sebaliknya, Batik Keraton (Surakarta/Yogyakarta) berkembang di lingkungan istana pedalaman dengan aturan pakem filosofis yang kuat serta didominasi warna sogan (cokelat klasik).',
    explanation:
      'Faktor geografis pesisir vs pedalaman dan sejarah akulturasi budaya vs tradisi keraton membentuk perbedaan karakter motif serta warna batik.',
  },
  {
    id: 'sb-ur-2',
    subjectId: 'seni-budaya',
    type: 'essay',
    topic: 'Seni Musik · Keunggulan Pernapasan Diafragma (HOTS)',
    prompt:
      'Jelaskan mekanisme alur udara pada pernapasan diafragma dan sebutkan minimal dua keunggulannya dibandingkan pernapasan dada saat bernyanyi!',
    hint: 'Jelaskan otot diafragma turun/perut mengembang saat menghirup udara, kapasitas lebih besar, dan suara stabil tanpa tegang di leher/bahu.',
    requiredKeywordGroups: [
      ['diafragma', 'perut', 'mengembang', 'sekat', 'paru'],
      ['stabil', 'panjang', 'banyak', 'leher', 'bahu', 'rileks', 'nyaring', 'bulat'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Saat menghirup udara, otot diafragma berkontraksi turun sehingga rongga dada/perut mengembang dan paru-paru terisi udara secara maksimal; saat bernyanyi udara dilepas terkendali. Keunggulannya: napas lebih panjang untuk frasa lagu panjang, produksi suara lebih stabil/bulat, dan bahu/tenggorokan tidak tegang.',
    explanation:
      'Pernapasan diafragma memaksimalkan ruang paru-paru bagian bawah sehingga kontrol hembusan udara sangat stabil.',
  },
  {
    id: 'sb-ur-3',
    subjectId: 'seni-budaya',
    type: 'essay',
    topic: 'Seni Rupa · Tingkatan Warna',
    prompt:
      'Uraikan tiga tingkatan warna (Primer, Sekunder, dan Tersier) beserta masing-masing minimal 2 contoh warnanya!',
    hint: 'Primer (Merah, Kuning, Biru), Sekunder (Jingga, Hijau, Ungu), Tersier (campuran primer + sekunder).',
    requiredKeywordGroups: [
      ['primer', 'merah', 'kuning', 'biru'],
      ['sekunder', 'hijau', 'jingga', 'oranye', 'ungu'],
      ['tersier', 'kehijauan', 'keunguan', 'kejinggaan', 'cokelat', 'primer dan sekunder'],
    ],
    minGroupsToPass: 3,
    displayAnswer:
      '1. Warna Primer (warna dasar murni): Merah, Kuning, Biru.\n2. Warna Sekunder (campuran 2 warna primer): Hijau (biru+kuning), Jingga/Oranye (merah+kuning), Ungu (merah+biru).\n3. Warna Tersier (campuran 1 warna primer + 1 warna sekunder): Kuning kehijauan, Biru keunguan, Merah kejinggaan.',
    explanation:
      'Pemahaman tingkatan warna membantu penataan harmoni warna dalam berkarya seni rupa.',
  },
  {
    id: 'sb-ur-4',
    subjectId: 'seni-budaya',
    type: 'essay',
    topic: 'Seni Tari · Sintesis Unsur Tari (HOTS)',
    prompt:
      'Sebuah kelompok penari tampil di atas panggung tanpa alat musik luar sama sekali. Analisislah bagaimana keterkaitan antara unsur Wiraga, Wirama, Wirasa, Ruang, dan Waktu agar pertunjukan tersebut tetap hidup dan harmonis!',
    hint: 'Jelaskan gerak tubuh (Wiraga) membentuk ritme internal (Wirama), penghayatan ekspresi (Wirasa), pemanfaatan Ruang gerak, dan pengaturan tempo/durasi (Waktu).',
    requiredKeywordGroups: [
      ['wiraga', 'gerak', 'tubuh'],
      ['wirama', 'irama', 'ritme', 'tepuk', 'suara', 'internal'],
      ['wirasa', 'ekspresi', 'penghayatan', 'emosi'],
      ['ruang', 'waktu', 'tempo', 'pola lantai', 'durasi'],
    ],
    minGroupsToPass: 3,
    displayAnswer:
      'Walaupun tanpa alat musik luar, gerak tubuh penari (Wiraga) seperti tepukan atau hentakan menjadi sumber ketukan ritmis (Wirama internal) yang mengatur cepat-lambatnya tempo (Waktu). Gerakan tersebut diekspresikan melalui penghayatan jiwa (Wirasa) sambil menata formasi dan jangkauan gerak pada panggung (Ruang) sehingga membentuk pertunjukan yang utuh.',
    explanation:
      'Seluruh unsur tari saling mengikat: Wiraga bekerja dalam Ruang dan Waktu sambil membangun Wirama internal dan memancarkan Wirasa.',
  },
  {
    id: 'sb-ur-5',
    subjectId: 'seni-budaya',
    type: 'essay',
    topic: 'Seni Tari · Pengelompokan Tari Nusantara',
    prompt:
      'Uraikan tiga jenis tari Nusantara berdasarkan perkembangannya beserta masing-masing minimal 1 contoh tariannya!',
    hint: '1. Tari Tradisional Klasik (Bedhaya/Serimpi/Legong), 2. Tari Tradisional Kerakyatan (Jaipong/Tari Piring/Tari Lilin), 3. Tari Kreasi Baru / Kontemporer.',
    requiredKeywordGroups: [
      ['klasik', 'keraton', 'tradisional', 'bedhaya', 'serimpi', 'legong', 'pendet', 'saman'],
      ['rakyat', 'kerakyatan', 'jaipong', 'piring', 'reog', 'kecak', 'tor-tor'],
      ['kreasi', 'kontemporer', 'modern', 'merak', 'yapong', 'manuk rawa'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      '1. Tari Tradisional Klasik (berkembang di lingkungan istana/keraton dengan pakem baku, contoh: Tari Serimpi, Bedhaya, Legong).\n2. Tari Tradisional Kerakyatan (berkembang di tengah masyarakat umum dengan gerak spontan penuh keakraban, contoh: Tari Piring, Jaipong, Tari Saman).\n3. Tari Kreasi Baru / Kontemporer (hasil pengembangan atau pembaruan masa kini, contoh: Tari Merak, Tari Yapong, Tari Kontemporer).',
    explanation:
      'Berdasarkan sejarah perkembangannya, tari Nusantara dikelompokkan menjadi tari klasik, tari rakyat/kerakyatan, dan tari kreasi baru/kontemporer.',
  },
];
