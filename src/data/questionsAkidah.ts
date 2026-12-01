import { Question } from '../types/quiz';

export const QUESTIONS_AKIDAH: Question[] = [
  // ==========================================
  // PILIHAN GANDA (NO. 1 - 30 SESUAI KISI-KISI AA)
  // ==========================================
  {
    id: 'aa-pg-1',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Pengertian Akidah Islam',
    prompt:
      'Secara bahasa, kata "aqidah" berasal dari bahasa Arab "‘aqada – ya‘qidu – ‘aqdan" yang bermakna ikatan atau perjanjian yang kokoh. Adapun menurut istilah, pengertian Akidah Islam adalah...',
    options: [
      {
        id: 'a',
        text: 'Keyakinan hati yang kokoh dan tidak tergoyahkan terhadap kebenaran ajaran Allah SWT tanpa keraguan sedikit pun',
        isCorrect: true,
      },
      {
        id: 'b',
        text: 'Tata cara pelaksanaan ibadah lahiriah seperti tata cara wudu, salat, dan zakat saja',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'Peraturan adat istiadat masyarakat yang diwariskan secara turun-temurun',
        isCorrect: false,
      },
      {
        id: 'd',
        text: 'Kumpulan kisah sejarah peradaban umat Islam pada masa kekhalifahan',
        isCorrect: false,
      },
    ],
    explanation:
      'Akidah Islam secara istilah adalah keyakinan hati yang teguh, kokoh, dan pasti kepada Allah SWT, malaikat, kitab, rasul, hari akhir, serta qadha dan qadar tanpa keraguan.',
  },
  {
    id: 'aa-pg-2',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Perumpamaan Akidah',
    prompt:
      'Jika agama Islam diibaratkan sebagai sebuah bangunan megah atau pohon yang rindang, maka kedudukan Akidah Islam diumpamakan sebagai...',
    options: [
      { id: 'a', text: 'Atap dan jendela yang memperindah tampilan luar', isCorrect: false },
      { id: 'b', text: 'Pondasi bangunan atau akar pohon yang menopang seluruh bagiannya agar tidak roboh', isCorrect: true },
      { id: 'c', text: 'Daun dan bunga yang mudah berguguran tertiup angin', isCorrect: false },
      { id: 'd', text: 'Pagar pembatas halaman yang berdiri terpisah', isCorrect: false },
    ],
    explanation:
      'Akidah adalah pondasi bangunan atau akar pohon: jika pondasi/akarnya kuat, maka amal ibadah (batang dan buahnya) akan berdiri kokoh.',
  },
  {
    id: 'aa-pg-3',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Hubungan Iman, Islam, Ihsan',
    prompt:
      'Iman, Islam, dan Ihsan merupakan tiga serangkai yang saling melengkapi dalam kehidupan seorang muslim. Hubungan ketiganya yang paling tepat adalah...',
    options: [
      { id: 'a', text: 'Seseorang cukup memilih salah satu di antara Iman, Islam, atau Ihsan', isCorrect: false },
      { id: 'b', text: 'Ihsan hanya berlaku saat berdoa, sedangkan Iman tidak berkaitan dengan amal', isCorrect: false },
      {
        id: 'c',
        text: 'Iman sebagai keyakinan batin, Islam sebagai wujud amal lahiriah/syariat, dan Ihsan sebagai penyempurna kualitas ibadah',
        isCorrect: true,
      },
      { id: 'd', text: 'Islam lebih tinggi derajatnya sehingga tidak membutuhkan keyakinan iman', isCorrect: false },
    ],
    explanation:
      'Iman adalah pondasi keyakinan, Islam adalah pelaksanaan rukun dan syariat lahiriah, sedangkan Ihsan adalah kesadaran beribadah seolah-olah melihat Allah sehingga ibadah menjadi berkualitas.',
  },
  {
    id: 'aa-pg-4',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Manfaat Mempelajari Akidah Islam',
    prompt:
      'Berikut ini yang merupakan manfaat utama mempelajari dan mengamalkan Akidah Islam dalam kehidupan sehari-hari adalah...',
    options: [
      { id: 'a', text: 'Membuat seseorang bebas meninggalkan kewajiban salat lima waktu', isCorrect: false },
      { id: 'b', text: 'Menjamin seseorang langsung menjadi kaya tanpa perlu bekerja keras', isCorrect: false },
      { id: 'c', text: 'Menjadikan seseorang mudah merasa lebih suci daripada orang lain', isCorrect: false },
      {
        id: 'd',
        text: 'Memupuk ketenangan jiwa dan membentengi diri dari perbuatan syirik serta kesesatan',
        isCorrect: true,
      },
    ],
    explanation:
      'Mempelajari Akidah Islam memberikan ketenangan hati, memperteguh tauhid, membentengi dari syirik/khurafat, dan mengarahkan hidup menuju rida Allah SWT.',
  },
  {
    id: 'aa-pg-5',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Pengertian Iman',
    prompt:
      'Menurut para ulama Ahlussunnah wal Jamaah, pengertian Iman yang utuh mencakup tiga unsur penting, yaitu...',
    options: [
      {
        id: 'a',
        text: 'Membenarkan dalam hati, mengikrarkan dengan lisan, dan membuktikannya dengan amal perbuatan',
        isCorrect: true,
      },
      { id: 'b', text: 'Membaca buku sejarah, menghafal syair, dan berdiskusi setiap hari', isCorrect: false },
      { id: 'c', text: 'Menyimpan niat dalam hati tanpa pernah diucapkan atau diamalkan', isCorrect: false },
      { id: 'd', text: 'Mengucapkan kalimat ikrar saja meskipun hati tidak meyakininya', isCorrect: false },
    ],
    explanation:
      'Iman mencakup tashdiqun bil qalbi (pembenaran hati), iqrarun bil lisan (pengucapan lisan), dan ‘amalun bil arkan (pengamalan anggota badan).',
  },
  {
    id: 'aa-pg-6',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Dalil tentang Ihsan',
    prompt:
      'Dalam Hadis Jibril yang diriwayatkan Imam Muslim, Rasulullah SAW menjelaskan hakikat Ihsan, yaitu...',
    options: [
      { id: 'a', text: 'Mengucapkan salam setiap bertemu sesama muslim di jalan', isCorrect: false },
      {
        id: 'b',
        text: 'Engkau beribadah kepada Allah seakan-akan engkau melihat-Nya; jika tidak melihat-Nya, yakinlah Dia melihatmu',
        isCorrect: true,
      },
      { id: 'c', text: 'Melaksanakan puasa sunah setiap hari Senin dan Kamis sepanjang tahun', isCorrect: false },
      { id: 'd', text: 'Menunaikan ibadah haji bagi yang mampu melakukan perjalanan ke Baitullah', isCorrect: false },
    ],
    explanation:
      'Bunyi hadis tentang Ihsan adalah: "An ta‘budallaha ka-annaka tarahu, fa-in lam takun tarahu fa-innahu yaraka."',
  },
  {
    id: 'aa-pg-7',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Sifat Mustahil Allah SWT',
    prompt:
      'Yang dimaksud dengan sifat Mustahil bagi Allah SWT dalam ilmu akidah adalah...',
    options: [
      { id: 'a', text: 'Sifat kebebasan Allah untuk melakukan atau meninggalkan sesuatu yang mungkin', isCorrect: false },
      { id: 'b', text: 'Sifat kesempurnaan yang pasti dimiliki oleh seluruh makhluk ciptaan Allah', isCorrect: false },
      {
        id: 'c',
        text: 'Sifat-sifat kekurangan yang tidak mungkin ada pada Dzat Allah Yang Maha Sempurna',
        isCorrect: true,
      },
      { id: 'd', text: 'Sifat-sifat yang kadang ada dan kadang tidak ada pada diri Allah SWT', isCorrect: false },
    ],
    explanation:
      'Sifat mustahil bagi Allah berjumlah 20 sifat yang merupakan kebalikan dari 20 sifat wajib, yakni sifat kekurangan yang mustahil melekat pada Allah SWT.',
  },
  {
    id: 'aa-pg-8',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Sifat Mustahil dari Iradah',
    prompt:
      'Allah SWT memiliki sifat wajib Iradah (Maha Berkehendak atas segala sesuatu). Sifat mustahil yang menjadi lawan dari sifat Iradah adalah...',
    options: [
      { id: 'a', text: 'Jahlun (bodoh)', isCorrect: false },
      { id: 'b', text: '‘Ajzun (lemah)', isCorrect: false },
      { id: 'c', text: 'Fana’ (rusak/binasa)', isCorrect: false },
      { id: 'd', text: 'Karahah (terpaksa)', isCorrect: true },
    ],
    explanation:
      'Lawan sifat wajib Iradah (berkehendak) adalah Karahah (terpaksa/tidak berkehendak). Allah tidak pernah dipaksa oleh siapa pun.',
  },
  {
    id: 'aa-pg-9',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Sifat Mustahil Ma’ani',
    prompt:
      'Manakah pasangan sifat mustahil bagi Allah SWT yang termasuk lawan dari kelompok sifat Ma‘ani?',
    options: [
      {
        id: 'a',
        text: '‘Ajzun (lemah), Jahlun (bodoh), Mautun (mati), Shamam (tuli), ‘Umyun (buta), Bukmun (bisu)',
        isCorrect: true,
      },
      { id: 'b', text: '‘Adam (tiada), Huduts (baru), Fana’ (binasa), Ta‘addud (berbilang)', isCorrect: false },
      { id: 'c', text: 'Mumatsalatu lil hawaditsi (menyerupai makhluk) dan Ihtiyaju lighairihi', isCorrect: false },
      { id: 'd', text: 'Kaunuhu ‘ajizan, Kaunuhu jahilan, dan Kaunuhu mayyitan', isCorrect: false },
    ],
    explanation:
      'Sifat Ma‘ani ada 7 (Qudrah, Iradah, Ilmu, Hayat, Sama‘, Bashar, Kalam), sehingga sifat mustahilnya adalah ‘Ajzun, Karahah, Jahlun, Mautun, Shamam, ‘Umyun, dan Bukmun.',
  },
  {
    id: 'aa-pg-10',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Sifat Jaiz Allah SWT',
    prompt:
      'Allah SWT berkuasa penuh untuk menciptakan alam semesta atau tidak menciptakannya tanpa ada paksaan dari siapa pun. Hal ini merupakan pengertian dari sifat Jaiz Allah SWT, yaitu...',
    options: [
      { id: 'a', text: 'Mukhalafatu lil hawaditsi (berbeda dengan segala makhluk)', isCorrect: false },
      { id: 'b', text: 'Fi‘lu kulli mumkinin au tarkuhu (memperbuat segala sesuatu yang mungkin atau meninggalkannya)', isCorrect: true },
      { id: 'c', text: 'Qiyamuhu binafsihi (berdiri sendiri tanpa butuh bantuan)', isCorrect: false },
      { id: 'd', text: 'Wahdaniyah (Maha Esa dalam dzat, sifat, dan perbuatan)', isCorrect: false },
    ],
    explanation:
      'Sifat Jaiz Allah SWT hanya satu, yaitu "Fi‘lu kulli mumkinin au tarkuhu", kebebasan mutlak Allah untuk berbuat atau tidak berbuat sesuatu yang mungkin.',
  },
  {
    id: 'aa-pg-11',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Dalil Sifat Wajib Bashar',
    prompt:
      'Perhatikan terjemah firman Allah SWT dalam QS. Al-Hujurat ayat 18: "Sesungguhnya Allah mengetahui apa yang gaib di langit dan di bumi. Dan Allah Maha Melihat apa yang kamu kerjakan."\nAyat tersebut merupakan dalil naqli dari sifat wajib Allah SWT yaitu...',
    options: [
      { id: 'a', text: 'Sama‘ (Maha Mendengar)', isCorrect: false },
      { id: 'b', text: 'Kalam (Maha Berfirman)', isCorrect: false },
      { id: 'c', text: 'Bashar (Maha Melihat)', isCorrect: true },
      { id: 'd', text: 'Baqa’ (Maha Kekal)', isCorrect: false },
    ],
    explanation:
      'Kalimat "Wallahu bashirun bima ta‘malun" (Allah Maha Melihat apa yang kamu kerjakan) adalah dalil naqli untuk sifat wajib Bashar.',
  },
  {
    id: 'aa-pg-12',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Pengertian Sifat Salbiyah',
    prompt:
      'Dalam klasifikasi 20 sifat wajib Allah SWT, sifat Salbiyah (Qidam, Baqa’, Mukhalafatu lil hawaditsi, Qiyamuhu binafsihi, Wahdaniyah) berfungsi untuk...',
    options: [
      { id: 'a', text: 'Menunjukkan keberadaan Dzat Allah SWT secara langsung', isCorrect: false },
      { id: 'b', text: 'Menggambarkan sifat yang berhubungan langsung dengan sifat Ma‘ani', isCorrect: false },
      { id: 'c', text: 'Menjelaskan kebebasan Allah dalam memberi rezeki kepada makhluk', isCorrect: false },
      {
        id: 'd',
        text: 'Meniadakan atau menolak segala sifat kekurangan yang tidak layak bagi keagungan Allah SWT',
        isCorrect: true,
      },
    ],
    explanation:
      'Salbiyah berasal dari kata "salaba" (menolak/meniadakan), yaitu sifat yang meniadakan sifat-sifat yang tidak layak bagi kesempurnaan Allah.',
  },
  {
    id: 'aa-pg-13',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Klasifikasi Sifat Wajib Allah SWT',
    prompt:
      'Berdasarkan bukti aqli, segala sesuatu yang baru (alam semesta beserta isinya) pasti memiliki pencipta yang tidak sama dengan ciptaan-Nya dan tidak berawal. Sifat wajib Allah yang berarti "Terdahulu tanpa permulaan" adalah...',
    options: [
      { id: 'a', text: 'Qidam', isCorrect: true },
      { id: 'b', text: 'Wujud', isCorrect: false },
      { id: 'c', text: 'Hayat', isCorrect: false },
      { id: 'd', text: 'Qudrah', isCorrect: false },
    ],
    explanation:
      'Qidam berarti terdahulu (ada sebelum segala sesuatu ada, tanpa permulaan), sedangkan Wujud artinya ada, Hayat artinya hidup, dan Qudrah artinya berkuasa.',
  },
  {
    id: 'aa-pg-14',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Dalil tentang Taat',
    prompt:
      'Firman Allah SWT: "Wahai orang-orang yang beriman! Taatilah Allah dan taatilah Rasul (Muhammad), dan ulil amri (pemegang kekuasaan) di antara kamu..." terdapat dalam...',
    options: [
      { id: 'a', text: 'QS. Al-Ikhlas ayat 1–4', isCorrect: false },
      { id: 'b', text: 'QS. An-Nisa’ ayat 59', isCorrect: true },
      { id: 'c', text: 'QS. Al-Bayyinah ayat 5', isCorrect: false },
      { id: 'd', text: 'QS. At-Tahrim ayat 8', isCorrect: false },
    ],
    explanation:
      'Perintah taat kepada Allah, Rasul-Nya, dan ulil amri termaktub dalam QS. An-Nisa’ ayat 59.',
  },
  {
    id: 'aa-pg-15',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Dalil tentang Taubat',
    prompt:
      'Dalam QS. At-Tahrim ayat 8, Allah SWT menyeru orang-orang yang beriman agar kembali ke jalan yang benar dengan melakukan...',
    options: [
      { id: 'a', text: 'Puasa sunah terus-menerus tanpa berbuka', isCorrect: false },
      { id: 'b', text: 'Membagi seluruh harta hingga jatuh miskin', isCorrect: false },
      { id: 'c', text: 'Taubatan nasuha (taubat yang semurni-murninya)', isCorrect: true },
      { id: 'd', text: 'Mengasingkan diri dari masyarakat selama hidup', isCorrect: false },
    ],
    explanation:
      'QS. At-Tahrim ayat 8 berbunyi "Ya ayyuhalladzina amanu tubu ilallahi taubatan nasuha" yang memerintahkan bertaubat dengan sungguh-sungguh (taubatan nasuha).',
  },
  {
    id: 'aa-pg-16',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Syarat Taubat kepada Sesama Manusia',
    prompt:
      'Apabila seseorang melakukan kesalahan yang merugikan sesama manusia (seperti mengambil barang atau menyakiti hati teman), selain menyesal, berhenti, dan bertekad tidak mengulangi, syarat keempat agar taubatnya diterima adalah...',
    options: [
      { id: 'a', text: 'Menunggu hingga akhir tahun agar kesalahannya terlupakan', isCorrect: false },
      { id: 'b', text: 'Menceritakan keburukan orang tersebut kepada tetangga', isCorrect: false },
      { id: 'c', text: 'Cukup beristighfar diam-diam di kamar tanpa menemui korban', isCorrect: false },
      {
        id: 'd',
        text: 'Meminta maaf secara langsung serta mengembalikan hak atau barang yang pernah diambil',
        isCorrect: true,
      },
    ],
    explanation:
      'Dosa terhadap sesama manusia (haqqul adami) memiliki syarat tambahan yaitu meminta kehalalan/maaf kepada yang bersangkutan dan mengembalikan haknya.',
  },
  {
    id: 'aa-pg-17',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Pengertian Ikhlas',
    prompt:
      'Sikap membersihkan hati dan melakukan suatu amal ibadah atau kebaikan semata-mata hanya mengharap rida Allah SWT tanpa mengharapkan pujian manusia disebut...',
    options: [
      { id: 'a', text: 'Ikhlas', isCorrect: true },
      { id: 'b', text: 'Riya’', isCorrect: false },
      { id: 'c', text: 'Takabur', isCorrect: false },
      { id: 'd', text: 'Sum‘ah', isCorrect: false },
    ],
    explanation:
      'Ikhlas berarti tulus dan murni beribadah hanya karena Allah SWT, bebas dari pamrih duniawi atau ingin dipuji.',
  },
  {
    id: 'aa-pg-18',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Dampak Positif Khauf',
    prompt:
      'Khauf berarti rasa takut terhadap murka dan azab Allah SWT. Dampak positif sifat Khauf yang muncul dalam perilaku seorang siswa adalah...',
    options: [
      { id: 'a', text: 'Merasa putus asa sehingga malas belajar dan malas beribadah', isCorrect: false },
      {
        id: 'b',
        text: 'Selalu berhati-hati dalam bertindak, menjauhi kecurangan/maksiat, dan giat beribadah',
        isCorrect: true,
      },
      { id: 'c', text: 'Menjadi penakut terhadap hal-hal mistis di lingkungan sekolah', isCorrect: false },
      { id: 'd', text: 'Menganggap amal ibadah teman-temannya pasti tidak diterima Allah', isCorrect: false },
    ],
    explanation:
      'Khauf yang benar bukan ketakutan yang melemahkan, melainkan rasa takut kepada murka Allah yang mendorong kehati-hatian, ketaatan, dan menjauhi dosa.',
  },
  {
    id: 'aa-pg-19',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Dalil tentang Ikhlas',
    prompt:
      'Ayat Al-Qur’an yang menegaskan: "Padahal mereka hanya diperintah menyembah Allah dengan ikhlas menaati-Nya semata-mata karena (menjalankan) agama..." terdapat pada...',
    options: [
      { id: 'a', text: 'QS. Al-Ma‘un ayat 1', isCorrect: false },
      { id: 'b', text: 'QS. Al-‘Asr ayat 3', isCorrect: false },
      { id: 'c', text: 'QS. Al-Bayyinah ayat 5', isCorrect: true },
      { id: 'd', text: 'QS. Al-Kafirun ayat 6', isCorrect: false },
    ],
    explanation:
      'QS. Al-Bayyinah ayat 5 ("Wama umiru illa liya‘budullaha mukhlishina lahuddin...") merupakan dalil naqli pokok tentang perintah beribadah dengan ikhlas.',
  },
  {
    id: 'aa-pg-20',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Pengertian Riya’',
    prompt:
      'Farhan rajin membersihkan masjid sekolah hanya ketika ada guru piket yang melihatnya agar dinilai sebagai siswa teladan, namun bermalas-malasan saat sendirian. Perilaku Farhan termasuk akhlak tercela berupa...',
    options: [
      { id: 'a', text: 'Qana‘ah', isCorrect: false },
      { id: 'b', text: 'Istiqomah', isCorrect: false },
      { id: 'c', text: 'Tawaduk', isCorrect: false },
      { id: 'd', text: 'Riya’', isCorrect: true },
    ],
    explanation:
      'Riya’ adalah memperlihatkan amal ibadah atau kebaikan agar dilihat dan dipuji orang lain, bukan semata-mata karena Allah.',
  },
  {
    id: 'aa-pg-21',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Tingkatan Riya’',
    prompt:
      'Dalam kajian akhlak, riya’ dibagi menjadi Riya’ Jali (terang-terangan) dan Riya’ Khafi (tersembunyi). Contoh perilaku yang termasuk Riya’ Khafi adalah...',
    options: [
      {
        id: 'a',
        text: 'Merasa senang dalam hati ketika orang lain menghormati dan memuji ibadah yang diam-diam kita lakukan',
        isCorrect: true,
      },
      { id: 'b', text: 'Mengumumkan jumlah sedekah secara lantang dengan pengeras suara agar dipuji', isCorrect: false },
      { id: 'c', text: 'Memperpanjang sujud hanya ketika kamera menyorot dirinya', isCorrect: false },
      { id: 'd', text: 'Membantu teman karena benar-benar tulus tanpa mengharapkan imbalan apa pun', isCorrect: false },
    ],
    explanation:
      'Riya’ Khafi adalah riya’ yang samar/tersembunyi di dalam hati, misalnya menginginkan penghormatan atau merasa bangga tersembunyi karena orang mengetahui kesalehannya.',
  },
  {
    id: 'aa-pg-22',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Adab dalam Salat',
    prompt:
      'Agar salat yang kita dirikan diterima dan bernilai tinggi di sisi Allah SWT, adab penting yang harus dijaga selama melaksanakan salat adalah...',
    options: [
      { id: 'a', text: 'Menoleh ke kanan dan ke kiri untuk memperhatikan gerakan jemaah lain', isCorrect: false },
      {
        id: 'b',
        text: 'Menjaga kekhusyukan, thuma’ninah (tenang sejenak di tiap gerakan), serta mengarahkan pandangan ke tempat sujud',
        isCorrect: true,
      },
      { id: 'c', text: 'Membaca bacaan salat secepat mungkin agar segera selesai', isCorrect: false },
      { id: 'd', text: 'Mengenakan pakaian seadanya meskipun kotor oleh debu dan noda najis', isCorrect: false },
    ],
    explanation:
      'Adab salat antara lain suci lahir batin, berpakaian rapi & bersih, khusyuk, thuma’ninah, dan memandang tempat sujud.',
  },
  {
    id: 'aa-pg-23',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Hikmah Memahami Bacaan Salat',
    prompt:
      'Salah satu hikmah terbesar ketika seorang muslim memahami arti dan makna setiap bacaan dalam salatnya adalah...',
    options: [
      { id: 'a', text: 'Dapat memamerkan kefasihan bahasa Arab di hadapan teman-teman', isCorrect: false },
      { id: 'b', text: 'Bisa menyingkat jumlah rakaat salat wajib menjadi setengahnya', isCorrect: false },
      {
        id: 'c',
        text: 'Menumbuhkan kekhusyukan hati karena merasakan dialog langsung dengan Allah serta mencegah perbuatan keji dan mungkar',
        isCorrect: true,
      },
      { id: 'd', text: 'Tidak perlu lagi membaca doa zikir setelah salam selesai', isCorrect: false },
    ],
    explanation:
      'Memahami makna bacaan salat membuat pikiran fokus pada munajat kepada Allah sehingga salat menjadi khusyuk dan berdampak mencegah perbuatan mungkar.',
  },
  {
    id: 'aa-pg-24',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Pengertian Zikir',
    prompt:
      'Secara istilah dalam ajaran Islam, pengertian Zikir yang benar adalah...',
    options: [
      { id: 'a', text: 'Menghafal daftar nama tokoh sejarah peradaban Islam klasik', isCorrect: false },
      { id: 'b', text: 'Menahan rasa lapar dan haus sejak terbit fajar hingga matahari terbenam', isCorrect: false },
      { id: 'c', text: 'Mengingat semua tugas pekerjaan rumah agar tidak terlupa', isCorrect: false },
      {
        id: 'd',
        text: 'Mengingat Allah SWT dengan hati dan menyebut asma-Nya melalui lisan berupa pujian, tasbih, dan doa',
        isCorrect: true,
      },
    ],
    explanation:
      'Zikir berarti mengingat dan menyebut nama Allah SWT baik dalam hati (dzikr bil qalbi) maupun dengan ucapan lisan (dzikr bil lisan).',
  },
  {
    id: 'aa-pg-25',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Bacaan dan Lafal Zikir',
    prompt:
      'Pasangan nama bacaan zikir dan lafal Arab/Latinnya berikut ini yang benar adalah...',
    options: [
      { id: 'a', text: 'Tasbih: Subhanallah, Tahmid: Alhamdulillah, Takbir: Allahu Akbar', isCorrect: true },
      { id: 'b', text: 'Tasbih: Astaghfirullah, Tahmid: Allahu Akbar, Tahlil: Subhanallah', isCorrect: false },
      { id: 'c', text: 'Takbir: La ilaha illallah, Tahlil: Alhamdulillah, Istighfar: Subhanallah', isCorrect: false },
      { id: 'd', text: 'Tahmid: La ilaha illallah, Tasbih: Allahu Akbar, Takbir: Astaghfirullah', isCorrect: false },
    ],
    explanation:
      'Tasbih = Subhanallah (Mahasuci Allah), Tahmid = Alhamdulillah (Segala puji bagi Allah), Takbir = Allahu Akbar (Allah Mahabesar).',
  },
  {
    id: 'aa-pg-26',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Mukjizat Nabi Sulaiman AS',
    prompt:
      'Allah SWT menganugerahkan kerajaan yang sangat besar beserta mukjizat luar biasa kepada Nabi Sulaiman AS, di antaranya adalah...',
    options: [
      { id: 'a', text: 'Membelah bulan dan menurunkan hidangan dari langit', isCorrect: false },
      {
        id: 'b',
        text: 'Memahami bahasa burung dan semut serta mampu menundukkan angin dan bangsa jin atas izin Allah',
        isCorrect: true,
      },
      { id: 'c', text: 'Tidak hangus terbakar ketika dilemparkan ke dalam kobaran api besar', isCorrect: false },
      { id: 'd', text: 'Tongkatnya berubah menjadi ular besar dan mampu membelah Laut Merah', isCorrect: false },
    ],
    explanation:
      'Nabi Sulaiman AS diberi mukjizat mengerti bahasa hewan (seperti semut dan burung Hudhud) serta mengendalikan angin dan bangsa jin atas izin Allah.',
  },
  {
    id: 'aa-pg-27',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Keteladanan Nabi Sulaiman AS',
    prompt:
      'Ketika mendengar ucapan raja semut dan menyaksikan karunia kekuasaan yang melimpah, Nabi Sulaiman AS segera tersenyum dan berdoa kepada Allah SWT. Sikap keteladanan Nabi Sulaiman AS tersebut menunjukkan...',
    options: [
      { id: 'a', text: 'Kesombongan karena merasa paling berkuasa di muka bumi', isCorrect: false },
      { id: 'b', text: 'Rasa takut kehilangan takhta apabila rakyatnya membangkang', isCorrect: false },
      {
        id: 'c',
        text: 'Kerendahan hati dan rasa syukur mendalam bahwa segala nikmat berasal dari karunia Allah SWT',
        isCorrect: true,
      },
      { id: 'd', text: 'Keinginan untuk menyembunyikan kekuasaan dari seluruh bala tentaranya', isCorrect: false },
    ],
    explanation:
      'Meski memiliki kerajaan paling megah, Nabi Sulaiman AS selalu rendah hati, menyayangi makhluk kecil seperti semut, dan bersyukur kepada Allah SWT.',
  },
  {
    id: 'aa-pg-28',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Dalil Kisah Nabi Sulaiman AS',
    prompt:
      'Kisah Nabi Sulaiman AS bersama bala tentara dari kalangan jin, manusia, dan burung serta peristiwa lembah semut diceritakan secara rinci dalam Al-Qur’an pada...',
    options: [
      { id: 'a', text: 'QS. Yusuf ayat 4–10', isCorrect: false },
      { id: 'b', text: 'QS. Al-Kahfi ayat 10–15', isCorrect: false },
      { id: 'c', text: 'QS. Al-Fil ayat 1–5', isCorrect: false },
      { id: 'd', text: 'QS. An-Naml ayat 16–19', isCorrect: true },
    ],
    explanation:
      'QS. An-Naml (Semut) ayat 16–19 mengabadikan nikmat Allah kepada Nabi Sulaiman AS, perkataan semut, dan doa syukur Nabi Sulaiman AS.',
  },
  {
    id: 'aa-pg-29',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Kisah dan Julukan Nabi Yunus AS',
    prompt:
      'Nabi Yunus AS dikenal dalam Al-Qur’an dengan sebutan "Dzun Nun" (QS. Al-Anbiya: 87). Arti dari julukan Dzun Nun adalah...',
    options: [
      { id: 'a', text: 'Orang yang berada di dalam perut ikan paus besar (Nun)', isCorrect: true },
      { id: 'b', text: 'Pemimpin kerajaan besar yang menguasai angin', isCorrect: false },
      { id: 'c', text: 'Pembangun bahtera penyelamat saat banjir bandang', isCorrect: false },
      { id: 'd', text: 'Nabi yang mampu menyembuhkan penyakit kulit atas izin Allah', isCorrect: false },
    ],
    explanation:
      'Dalam bahasa Arab, "Nun" berarti ikan besar/ikan paus. Nabi Yunus AS dijuluki Dzun Nun karena pernah berada di dalam perut ikan paus sebelum diselamatkan Allah.',
  },
  {
    id: 'aa-pg-30',
    subjectId: 'akidah-akhlak',
    type: 'multiple-choice',
    topic: 'Keteladanan Nabi Yunus AS',
    prompt:
      'Ketika berada dalam tiga kegelapan (gelapnya malam, dasar laut, dan perut ikan), Nabi Yunus AS membaca doa: "La ilaha illa anta subhanaka inni kuntu minadz-dzalimin". Sikap Nabi Yunus AS yang patut kita teladani adalah...',
    options: [
      { id: 'a', text: 'Menyalahkan orang lain atas musibah yang sedang menimpa diri', isCorrect: false },
      {
        id: 'b',
        text: 'Segera mengakui kekhilafan diri, memohon ampun, dan berserah diri hanya kepada Allah SWT saat tertimpa kesulitan',
        isCorrect: true,
      },
      { id: 'c', text: 'Berhenti berdakwah selamanya apabila ditolak oleh masyarakat', isCorrect: false },
      { id: 'd', text: 'Mengeluh dan berputus asa dari pertolongan Allah SWT', isCorrect: false },
    ],
    explanation:
      'Nabi Yunus AS mengajarkan keteladanan berupa keberanian mengakui kesalahan ("inni kuntu minadz-dzalimin"), memperbanyak tasbih, dan tidak putus asa memohon ampunan Allah.',
  },

  // ==========================================
  // ISIAN SINGKAT (NO. 31 - 40 SESUAI KISI-KISI AA)
  // ==========================================
  {
    id: 'aa-is-31',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Hubungan Iman, Islam, Ihsan',
    prompt:
      'Dalam perumpamaan sebuah pohon yang kokoh, Iman diibaratkan sebagai ______ yang tertanam kuat di dalam tanah.',
    hint: 'Bagian paling dasar dari pohon (satu kata).',
    acceptedAnswers: ['akar', 'akarnya', 'akar pohon'],
    displayAnswer: 'Akar',
    explanation:
      'Iman diumpamakan seperti akar pohon (atau pondasi bangunan) yang menguatkan batang dan buah amal saleh.',
  },
  {
    id: 'aa-is-32',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Dalil tentang Ihsan',
    prompt:
      'Beribadah kepada Allah seakan-akan kita melihat-Nya, dan jika tidak melihat-Nya maka kita yakin Allah melihat kita adalah pengertian dari ______.',
    hint: 'Satu kata selain Iman dan Islam.',
    acceptedAnswers: ['ihsan'],
    displayAnswer: 'Ihsan',
    explanation: 'Pengertian tersebut merupakan sabda Rasulullah SAW dalam Hadis Jibril mengenai Ihsan.',
  },
  {
    id: 'aa-is-33',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Sifat Wajib Allah SWT',
    prompt:
      'Sifat wajib Allah SWT yang berarti Maha Esa (tunggal, tidak berbilang dalam dzat, sifat, maupun perbuatan-Nya) disebut ______.',
    hint: 'Salah satu sifat Salbiyah.',
    acceptedAnswers: ['wahdaniyah', 'wahdaniyat'],
    displayAnswer: 'Wahdaniyah',
    explanation: 'Wahdaniyah artinya Allah Maha Esa; sifat mustahil lawannya adalah Ta‘addud (berbilang).',
  },
  {
    id: 'aa-is-34',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Sifat Salbiyah',
    prompt:
      'Kelompok sifat wajib Allah yang berfungsi menolak atau meniadakan segala sifat yang tidak layak bagi kesempurnaan Allah disebut sifat ______.',
    hint: 'Terdiri dari 5 sifat: Qidam, Baqa’, Mukhalafatu lil hawaditsi, Qiyamuhu binafsihi, Wahdaniyah.',
    acceptedAnswers: ['salbiyah', 'salbiyyah'],
    displayAnswer: 'Salbiyah',
    explanation: 'Sifat Salbiyah berjumlah 5 dan berfungsi meniadakan kekurangan dari Dzat Allah SWT.',
  },
  {
    id: 'aa-is-35',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Akhlak Terpuji: Taubat',
    prompt:
      'Taubat yang dilakukan dengan sungguh-sungguh, penuh penyesalan, dan berjanji tidak mengulangi dosa lagi disebut taubatan ______.',
    hint: 'Terdapat dalam QS. At-Tahrim ayat 8.',
    acceptedAnswers: ['nasuha', 'nashuha'],
    displayAnswer: 'Nasuha',
    explanation: 'Taubatan nasuha adalah taubat yang tulus dan murni kembali kepada ketaatan Allah SWT.',
  },
  {
    id: 'aa-is-36',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Akhlak Terpuji: Taat',
    prompt:
      'Dalam QS. An-Nisa’ ayat 59, selain taat kepada Allah dan Rasul, kita diperintahkan taat kepada Ulil Amri yang berarti ______.',
    hint: 'Orang yang memegang amanah kepemimpinan (satu/dua kata).',
    acceptedAnswers: ['pemimpin', 'para pemimpin', 'pemegang kekuasaan', 'pemerintah'],
    displayAnswer: 'Pemimpin',
    explanation: 'Ulil Amri adalah pemimpin atau pemegang kekuasaan (termasuk orang tua dan guru dalam kebaikan) selama perintahnya tidak melanggar syariat.',
  },
  {
    id: 'aa-is-37',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Akhlak Terpuji: Istiqomah',
    prompt:
      'Sikap teguh pendirian, konsisten, dan terus-menerus berada di jalan ketaatan meskipun menghadapi godaan atau rintangan disebut ______.',
    hint: 'Dimulai dengan huruf I.',
    acceptedAnswers: ['istiqomah', 'istikamah', 'istiqamah'],
    displayAnswer: 'Istiqomah',
    explanation: 'Istiqomah adalah keteguhan hati dan konsistensi dalam menjalankan perintah Allah SWT.',
  },
  {
    id: 'aa-is-38',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Kisah Nabi Sulaiman AS',
    prompt:
      'Burung cerdas yang membawa berita kepada Nabi Sulaiman AS tentang kerajaan Saba’ yang menyembah matahari adalah burung ______.',
    hint: 'Nama burung dalam QS. An-Naml.',
    acceptedAnswers: ['hudhud', 'hud-hud', 'hud hud'],
    displayAnswer: 'Hudhud',
    explanation: 'Burung Hudhud mengabarkan negeri Saba’ yang dipimpin Ratu Balqis kepada Nabi Sulaiman AS.',
  },
  {
    id: 'aa-is-39',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Kisah Nabi Sulaiman AS',
    prompt:
      'Penguasa negeri Saba’ yang akhirnya memeluk Islam dan berserah diri kepada Allah SWT setelah menyaksikan kemuliaan dakwah Nabi Sulaiman AS bernama Ratu ______.',
    hint: 'Satu kata nama ratu.',
    acceptedAnswers: ['balqis', 'bilqis'],
    displayAnswer: 'Balqis',
    explanation: 'Ratu Balqis (Bilqis) menyatakan "Aslamtu ma‘a Sulaimana lillahi Rabbil ‘alamin" dalam QS. An-Naml: 44.',
  },
  {
    id: 'aa-is-40',
    subjectId: 'akidah-akhlak',
    type: 'short-answer',
    topic: 'Dalil Nabi Yunus AS',
    prompt:
      'Doa taubat Nabi Yunus AS di dalam perut ikan ("La ilaha illa anta subhanaka inni kuntu minadz-dzalimin") tercantum dalam Al-Qur’an Surah ______ ayat 87.',
    hint: 'Nama surah yang berarti Para Nabi.',
    acceptedAnswers: ['al anbiya', 'alanbiya', 'al-anbiya', "al-anbiya'"],
    displayAnswer: 'Al-Anbiya’',
    explanation: 'Doa Nabi Yunus AS tersebut diabadikan dalam QS. Al-Anbiya’ ayat 87.',
  },

  // ==========================================
  // URAIAN / ESSAY (NO. 41 - 45 SESUAI KISI-KISI AA)
  // ==========================================
  {
    id: 'aa-ur-41',
    subjectId: 'akidah-akhlak',
    type: 'essay',
    topic: 'Akidah Islam',
    prompt:
      'Jelaskan pengertian Akidah Islam secara bahasa dan secara istilah!',
    hint: 'Sebutkan arti bahasa (ikatan/janji) dan arti istilah (keyakinan hati yang kokoh kepada Allah).',
    requiredKeywordGroups: [
      ['ikatan', 'perjanjian', 'mengikat', 'simpul'],
      ['keyakinan', 'kepercayaan', 'hati', 'kokoh', 'teguh', 'tanpa ragu'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Secara bahasa, akidah berarti ikatan atau janji yang kokoh. Secara istilah, Akidah Islam adalah keyakinan hati yang teguh tanpa keraguan terhadap Allah SWT beserta seluruh rukun iman.',
    explanation:
      'Pengertian Akidah Islam mencakup makna bahasa (ikatan kokoh) dan istilah (keyakinan pasti di dalam hati terhadap pokok-pokok ajaran Islam).',
  },
  {
    id: 'aa-ur-42',
    subjectId: 'akidah-akhlak',
    type: 'essay',
    topic: 'Pengertian Iman',
    prompt:
      'Jelaskan pengertian Iman beserta tiga unsur pokok yang harus terpenuhi dalam diri seorang mukmin!',
    hint: 'Sebutkan unsur hati, lisan, dan perbuatan/amal.',
    requiredKeywordGroups: [
      ['hati', 'qalbu', 'kalbu'],
      ['lisan', 'ucapan', 'mengikrarkan'],
      ['perbuatan', 'amal', 'mengamalkan', 'anggota badan'],
    ],
    minGroupsToPass: 3,
    displayAnswer:
      'Iman berarti percaya/yakin dengan tiga unsur: membenarkan dengan hati, mengikrarkan dengan lisan, dan mengamalkannya dengan perbuatan sehari-hari.',
    explanation:
      'Iman tidak cukup di lisan saja atau di hati saja, melainkan paduan antara keyakinan hati, ucapan lisan, dan amal perbuatan.',
  },
  {
    id: 'aa-ur-43',
    subjectId: 'akidah-akhlak',
    type: 'essay',
    topic: 'Sifat Wajib Allah SWT',
    prompt:
      'Sebutkan 4 kelompok klasifikasi 20 sifat wajib bagi Allah SWT beserta masing-masing minimal 1 contoh sifatnya!',
    hint: 'Nafsiyah, Salbiyah, Ma’ani, dan Ma’nawiyah.',
    requiredKeywordGroups: [
      ['nafsiyah', 'nafsiyyah'],
      ['salbiyah', 'salbiyyah'],
      ['maani', "ma'ani", 'ma’ani'],
      ['manawiyah', "ma'nawiyah", 'ma’nawiyah'],
    ],
    minGroupsToPass: 3,
    displayAnswer:
      '1. Nafsiyah (contoh: Wujud)\n2. Salbiyah (contoh: Qidam, Baqa’, Wahdaniyah)\n3. Ma’ani (contoh: Qudrah, Iradah, Ilmu, Hayat, Sama’, Bashar, Kalam)\n4. Ma’nawiyah (contoh: Kaunuhu Qadiran, Muridan, ‘Aliman, dst.).',
    explanation:
      'Keempat klasifikasi sifat wajib Allah SWT adalah Nafsiyah (1), Salbiyah (5), Ma’ani (7), dan Ma’nawiyah (7).',
  },
  {
    id: 'aa-ur-44',
    subjectId: 'akidah-akhlak',
    type: 'essay',
    topic: 'Adab Salat dan Berzikir',
    prompt:
      'Sebutkan masing-masing minimal 2 adab dalam melaksanakan salat dan 2 adab dalam berzikir kepada Allah SWT!',
    hint: 'Salat: suci, khusyuk, thuma’ninah, menutup aurat. Zikir: ikhlas, suara lembut/pelan, meresapi makna.',
    requiredKeywordGroups: [
      ['khusyuk', 'thumaninah', 'tumaninah', 'suci', 'aurat', 'tempat sujud'],
      ['ikhlas', 'pelan', 'lembut', 'hati', 'meresapi', 'mengingat'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Adab salat: suci dari hadas/najis, menutup aurat, khusyuk, dan thuma’ninah. Adab berzikir: berniat ikhlas, meresapi makna lafal zikir, serta melafalkannya dengan suara lembut dan khidmat.',
    explanation:
      'Menjaga adab salat dan zikir membuat ibadah lebih bermakna, tenang, dan mendekatkan diri kepada Allah SWT.',
  },
  {
    id: 'aa-ur-45',
    subjectId: 'akidah-akhlak',
    type: 'essay',
    topic: 'Keteladanan Nabi Yunus AS',
    prompt:
      'Sebutkan 3 keteladanan utama dari kisah Nabi Yunus AS yang dapat diterapkan oleh seorang pelajar!',
    hint: 'Contoh: mengakui kesalahan, segera bertaubat/berdoa saat sulit, sabar dalam tugas/dakwah, tidak putus asa.',
    requiredKeywordGroups: [
      ['mengakui kesalahan', 'taubat', 'bertobat', 'bertaubat', 'ampun'],
      ['sabar', 'tidak putus asa', 'pantang menyerah'],
      ['doa', 'berdoa', 'zikir', 'bertawakal', 'berserah'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      '1. Berani mengakui kesalahan dan segera bertaubat.\n2. Tidak berputus asa dan senantiasa berdoa memohon pertolongan Allah SWT dalam kesulitan.\n3. Bersikap sabar serta tekun saat menghadapi tantangan.',
    explanation:
      'Keteladanan Nabi Yunus AS mengajarkan tanggung jawab moral, taubat, kesabaran, dan keyakinan penuh kepada pertolongan Allah.',
  },
];
