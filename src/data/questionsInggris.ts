import { Question } from '../types/quiz';

export const QUESTIONS_INGGRIS: Question[] = [
  // ==========================================
  // PILIHAN GANDA (30 SOAL)
  // Static isCorrect indices evenly distributed across 0,1,2,3
  // ==========================================
  {
    id: 'ing-pg-1',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Greetings and Leave-taking',
    prompt:
      'Raka meets his English teacher, Mr. Hendra, at 07.15 a.m. in front of the school gate. What is the best greeting Raka should say?',
    options: [
      { id: 'a', text: 'Good morning, Sir. How are you?', isCorrect: true },
      { id: 'b', text: 'Good night, Sir. See you later.', isCorrect: false },
      { id: 'c', text: 'Good evening, Sir. Have a nice sleep.', isCorrect: false },
      { id: 'd', text: 'Goodbye, Sir. Nice to meet you.', isCorrect: false },
    ],
    explanation:
      'Pada pukul 07.15 pagi, sapaan yang tepat dan sopan kepada guru adalah "Good morning, Sir. How are you?". "Good night" dipakai untuk salam perpisahan sebelum tidur.',
  },
  {
    id: 'ing-pg-2',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Greetings and Leave-taking',
    prompt:
      'Nadia: "The school bus is arriving. I have to go home now. ______, Dita!"\nDita: "Take care! See you tomorrow."',
    options: [
      { id: 'a', text: 'How do you do', isCorrect: false },
      { id: 'b', text: 'See you tomorrow', isCorrect: true },
      { id: 'c', text: 'Good morning', isCorrect: false },
      { id: 'd', text: 'Nice to meet you too', isCorrect: false },
    ],
    explanation:
      'Karena Nadia hendak pulang dan Dita membalas "See you tomorrow", ungkapan leave-taking yang paling sesuai adalah "See you tomorrow".',
  },
  {
    id: 'ing-pg-3',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Greetings and Leave-taking',
    prompt:
      'Lina: "Hello, Bayu. How is everything going?"\nBayu: "______, thanks. And you?"',
    options: [
      { id: 'a', text: 'I am going to the library', isCorrect: false },
      { id: 'b', text: 'Never mind', isCorrect: false },
      { id: 'c', text: 'Pretty good', isCorrect: true },
      { id: 'd', text: 'Yes, please', isCorrect: false },
    ],
    explanation:
      '"How is everything going?" menanyakan kabar, sehingga jawaban yang alami adalah "Pretty good, thanks."',
  },
  {
    id: 'ing-pg-4',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Thanking and Apologizing',
    prompt:
      'Fajar accidentally drops Sinta’s pencil case on the floor. What should Fajar say to Sinta?',
    options: [
      { id: 'a', text: 'Thank you very much for lending me this.', isCorrect: false },
      { id: 'b', text: 'You are welcome, Sinta.', isCorrect: false },
      { id: 'c', text: 'Congratulation on your new pencil case.', isCorrect: false },
      { id: 'd', text: 'I am really sorry for dropping your pencil case.', isCorrect: true },
    ],
    explanation:
      'Saat melakukan kesalahan tidak sengaja (menjatuhkan kotak pensil), ungkapan permintaan maaf yang tepat adalah "I am really sorry...".',
  },
  {
    id: 'ing-pg-5',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Thanking and Apologizing',
    prompt:
      'Tari: "Thanks a lot for helping me carry these books, Dani."\nDani: "______."',
    options: [
      { id: 'a', text: 'My pleasure, Tari', isCorrect: true },
      { id: 'b', text: 'Please forgive me', isCorrect: false },
      { id: 'c', text: 'Good afternoon', isCorrect: false },
      { id: 'd', text: 'I apologize for that', isCorrect: false },
    ],
    explanation:
      '"My pleasure" (dengan senang hati) adalah respons sopan untuk membalas ucapan terima kasih ("Thanks a lot").',
  },
  {
    id: 'ing-pg-6',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Thanking and Apologizing',
    prompt:
      'Bima: "I apologize for coming late to our study group."\nReno: "______ Let’s start reviewing the notes together."',
    options: [
      { id: 'a', text: 'Thank you so much.', isCorrect: false },
      { id: 'b', text: 'No problem at all.', isCorrect: true },
      { id: 'c', text: 'See you next week.', isCorrect: false },
      { id: 'd', text: 'I am sorry too.', isCorrect: false },
    ],
    explanation:
      'Untuk menerima permintaan maaf seseorang secara ramah, gunakan ungkapan seperti "No problem at all" atau "It’s okay".',
  },
  {
    id: 'ing-pg-7',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Self Introduction',
    prompt:
      'Read the text:\n"Hello, everyone. Let me introduce myself. My name is Aulia Putri. You can call me Aulia. I am a seventh-grade student at SMP Harapan."\nWhat is the purpose of Aulia’s monologue?',
    options: [
      { id: 'a', text: 'To describe her favorite dish', isCorrect: false },
      { id: 'b', text: 'To invite friends to her house', isCorrect: false },
      { id: 'c', text: 'To introduce herself to others', isCorrect: true },
      { id: 'd', text: 'To apologize to her teacher', isCorrect: false },
    ],
    explanation:
      'Kalimat "Let me introduce myself" dan penyebutan nama serta kelas menunjukkan tujuan teks tersebut adalah memperkenalkan diri (self introduction).',
  },
  {
    id: 'ing-pg-8',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Self Introduction',
    prompt:
      'Galang: "Hi, I am Galang from Class 7B. ______?"\nMonita: "Hi, Galang. I am Monita from Class 7A."',
    options: [
      { id: 'a', text: 'Where is the canteen', isCorrect: false },
      { id: 'b', text: 'What is your favorite drink', isCorrect: false },
      { id: 'c', text: 'How old is your brother', isCorrect: false },
      { id: 'd', text: 'What is your name', isCorrect: true },
    ],
    explanation:
      'Karena Monita menjawab dengan menyebutkan namanya ("I am Monita..."), pertanyaan yang tepat adalah "What is your name?".',
  },
  {
    id: 'ing-pg-9',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Self Introduction',
    prompt:
      'When introducing a new friend named Kevin to your cousin Rani, which expression is correct?',
    options: [
      { id: 'a', text: 'Rani, this is my friend, Kevin.', isCorrect: true },
      { id: 'b', text: 'Kevin, I am your cousin Rani.', isCorrect: false },
      { id: 'c', text: 'Rani, thank you for meeting Kevin.', isCorrect: false },
      { id: 'd', text: 'Kevin, goodbye to Rani.', isCorrect: false },
    ],
    explanation:
      'Untuk memperkenalkan orang lain kepada kenalan, gunakan pola "Rani, this is my friend, Kevin."',
  },
  {
    id: 'ing-pg-10',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Personal Information',
    prompt:
      'Read the identity card:\nName: Andre Wijaya\nAge: 13 years old\nOrigin: Bandung, West Java\nAddress: Jalan Anggrek No. 12\n\nWhere does Andre come from?',
    options: [
      { id: 'a', text: 'He is thirteen years old.', isCorrect: false },
      { id: 'b', text: 'He comes from Bandung.', isCorrect: true },
      { id: 'c', text: 'He lives on Jalan Mawar.', isCorrect: false },
      { id: 'd', text: 'He studies at SMP 12.', isCorrect: false },
    ],
    explanation:
      'Pada kartu identitas tertulis "Origin: Bandung, West Java", sehingga jawaban yang tepat adalah "He comes from Bandung."',
  },
  {
    id: 'ing-pg-11',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Personal Information',
    prompt:
      'Interviewer: "______?"\nSari: "I live on Jalan Diponegoro Number 45, Yogyakarta."',
    options: [
      { id: 'a', text: 'What is your hobby', isCorrect: false },
      { id: 'b', text: 'How old are you', isCorrect: false },
      { id: 'c', text: 'Where do you live', isCorrect: true },
      { id: 'd', text: 'When is your birthday', isCorrect: false },
    ],
    explanation:
      'Jawaban Sari menyebutkan alamat tempat tinggal ("I live on Jalan Diponegoro..."), sehingga pertanyaannya adalah "Where do you live?".',
  },
  {
    id: 'ing-pg-12',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Personal Information',
    prompt:
      'Look at the preposition used for a complete street address with a house number:\n"My uncle lives ______ Jalan Sudirman No. 88."',
    options: [
      { id: 'a', text: 'in', isCorrect: false },
      { id: 'b', text: 'to', isCorrect: false },
      { id: 'c', text: 'between', isCorrect: false },
      { id: 'd', text: 'at', isCorrect: true },
    ],
    explanation:
      'Preposisi "at" digunakan untuk alamat lengkap beserta nomor rumah, sedangkan "on" untuk nama jalan saja, dan "in" untuk kota/negara.',
  },
  {
    id: 'ing-pg-13',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Hobbies and Daily Activities',
    prompt:
      'Bagas loves cycling in the park every Sunday morning. He also likes taking photos of flowers. What are Bagas’s hobbies?',
    options: [
      { id: 'a', text: 'Cycling and photography', isCorrect: true },
      { id: 'b', text: 'Swimming and cooking', isCorrect: false },
      { id: 'c', text: 'Singing and dancing', isCorrect: false },
      { id: 'd', text: 'Fishing and gardening', isCorrect: false },
    ],
    explanation:
      '"Cycling" (bersepeda) dan "taking photos" (memotret/photography) adalah dua hobi yang disebutkan dalam teks.',
  },
  {
    id: 'ing-pg-14',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Hobbies and Daily Activities',
    prompt:
      'Every weekday, Putu ______ up at 05.00 a.m., makes his bed, and takes a bath before breakfast.',
    options: [
      { id: 'a', text: 'wake', isCorrect: false },
      { id: 'b', text: 'wakes', isCorrect: true },
      { id: 'c', text: 'waking', isCorrect: false },
      { id: 'd', text: 'woke', isCorrect: false },
    ],
    explanation:
      'Subjek tunggal orang ketiga ("Putu") pada kebiasaan sehari-hari (Simple Present Tense) menggunakan kata kerja berakhiran -s: "wakes".',
  },
  {
    id: 'ing-pg-15',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Hobbies and Daily Activities',
    prompt:
      'Rina likes reading mystery novels in her free time. If someone asks "How often do you read?", which answer matches?',
    options: [
      { id: 'a', text: 'In my bedroom near the window.', isCorrect: false },
      { id: 'b', text: 'Because the stories are exciting.', isCorrect: false },
      { id: 'c', text: 'Almost every evening before I sleep.', isCorrect: true },
      { id: 'd', text: 'With my younger sister.', isCorrect: false },
    ],
    explanation:
      '"How often" menanyakan frekuensi atau seberapa sering suatu aktivitas dilakukan ("Almost every evening").',
  },
  {
    id: 'ing-pg-16',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Culinary and Me',
    prompt:
      'Read the dialogue:\nWaiter: "What would you like to order?"\nTania: "I want fried rice with sunny-side up egg. I don’t like chili, so make it ______."',
    options: [
      { id: 'a', text: 'very spicy', isCorrect: false },
      { id: 'b', text: 'too salty', isCorrect: false },
      { id: 'c', text: 'sour and bitter', isCorrect: false },
      { id: 'd', text: 'not spicy', isCorrect: true },
    ],
    explanation:
      'Karena Tania mengatakan "I don’t like chili" (tidak suka cabai), rasa yang diinginkan adalah "not spicy" (tidak pedas).',
  },
  {
    id: 'ing-pg-17',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Culinary and Me',
    prompt:
      'Which cooking utensils do you need to make a bowl of instant noodle soup?',
    options: [
      { id: 'a', text: 'A saucepan, a bowl, and a pair of chopsticks', isCorrect: true },
      { id: 'b', text: 'A pillow, a blanket, and a lamp', isCorrect: false },
      { id: 'c', text: 'A ruler, an eraser, and a pencil', isCorrect: false },
      { id: 'd', text: 'A shovel, a broom, and a bucket', isCorrect: false },
    ],
    explanation:
      'Peralatan memasak dan makan mi kuah adalah panci (saucepan), mangkuk (bowl), dan sumpit (chopsticks).',
  },
  {
    id: 'ing-pg-18',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Culinary and Me',
    prompt:
      'Look at the recipe step:\n"First, ______ the banana into thin slices before putting them on the toast."',
    options: [
      { id: 'a', text: 'boil', isCorrect: false },
      { id: 'b', text: 'slice', isCorrect: true },
      { id: 'c', text: 'fry', isCorrect: false },
      { id: 'd', text: 'pour', isCorrect: false },
    ],
    explanation:
      '"Slice ... into thin slices" berarti mengiris pisang menjadi potongan tipis.',
  },
  {
    id: 'ing-pg-19',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Home Sweet Home',
    prompt:
      'Read the description:\n"This room has a comfortable sofa, a small coffee table, and a television. Our family usually gathers and talks here in the evening."\nWhat room is it?',
    options: [
      { id: 'a', text: 'The bathroom', isCorrect: false },
      { id: 'b', text: 'The garage', isCorrect: false },
      { id: 'c', text: 'The living room', isCorrect: true },
      { id: 'd', text: 'The kitchen', isCorrect: false },
    ],
    explanation:
      'Ruangan dengan sofa, meja tamu, televisi, dan tempat berkumpul keluarga adalah ruang keluarga/ruang tamu ("living room").',
  },
  {
    id: 'ing-pg-20',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Home Sweet Home',
    prompt:
      '"Please put the dirty plates in the ______ and throw the plastic wrappers into the rubbish bin."',
    options: [
      { id: 'a', text: 'wardrobe', isCorrect: false },
      { id: 'b', text: 'bookshelf', isCorrect: false },
      { id: 'c', text: 'cushion', isCorrect: false },
      { id: 'd', text: 'kitchen sink', isCorrect: true },
    ],
    explanation:
      'Piring kotor diletakkan di bak cuci piring ("kitchen sink"). Wardrobe adalah lemari pakaian.',
  },
  {
    id: 'ing-pg-21',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Home Sweet Home',
    prompt:
      'Look at the sentence about keeping our house clean:\n"Every Saturday morning, my brother ______ the floor and I water the plants in the yard."',
    options: [
      { id: 'a', text: 'sweeps', isCorrect: true },
      { id: 'b', text: 'cooks', isCorrect: false },
      { id: 'c', text: 'reads', isCorrect: false },
      { id: 'd', text: 'sleeps', isCorrect: false },
    ],
    explanation:
      'Kata kerja yang tepat untuk membersihkan lantai ("the floor") adalah "sweeps" (menyapu).',
  },
  {
    id: 'ing-pg-22',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Simple Present Tense',
    prompt:
      'Choose the correct negative sentence in Simple Present Tense:\n"She likes spicy meatballs."',
    options: [
      { id: 'a', text: 'She don’t likes spicy meatballs.', isCorrect: false },
      { id: 'b', text: 'She doesn’t like spicy meatballs.', isCorrect: true },
      { id: 'c', text: 'She isn’t like spicy meatballs.', isCorrect: false },
      { id: 'd', text: 'She didn’t liked spicy meatballs.', isCorrect: false },
    ],
    explanation:
      'Untuk subjek "She", kalimat negatif Simple Present memakai "doesn’t + V1" (tanpa -s pada kata kerja "like").',
  },
  {
    id: 'ing-pg-23',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Simple Present Tense',
    prompt:
      '______ your parents work at the hospital near the city park?',
    options: [
      { id: 'a', text: 'Does', isCorrect: false },
      { id: 'b', text: 'Is', isCorrect: false },
      { id: 'c', text: 'Do', isCorrect: true },
      { id: 'd', text: 'Are', isCorrect: false },
    ],
    explanation:
      '"Your parents" bersifat jamak (mereka/they), sehingga kalimat tanya Simple Present dengan kata kerja "work" memakai kata bantu "Do".',
  },
  {
    id: 'ing-pg-24',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Simple Present Tense',
    prompt:
      'The sun always ______ in the east and sets in the west.',
    options: [
      { id: 'a', text: 'rise', isCorrect: false },
      { id: 'b', text: 'rising', isCorrect: false },
      { id: 'c', text: 'rose', isCorrect: false },
      { id: 'd', text: 'rises', isCorrect: true },
    ],
    explanation:
      'Kebenaran umum (general truth) memakai Simple Present Tense; subjek tunggal "The sun" membutuhkan "rises".',
  },
  {
    id: 'ing-pg-25',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Pronouns',
    prompt:
      'Dina and I are classmates. ______ always walk to school together every morning.',
    options: [
      { id: 'a', text: 'We', isCorrect: true },
      { id: 'b', text: 'They', isCorrect: false },
      { id: 'c', text: 'Us', isCorrect: false },
      { id: 'd', text: 'Our', isCorrect: false },
    ],
    explanation:
      '"Dina and I" (Dina dan saya) digantikan oleh subject pronoun jamak orang pertama "We" (kami).',
  },
  {
    id: 'ing-pg-26',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Pronouns',
    prompt:
      'Mr. Anton is a kind librarian. All students respect ______ very much.',
    options: [
      { id: 'a', text: 'he', isCorrect: false },
      { id: 'b', text: 'him', isCorrect: true },
      { id: 'c', text: 'his', isCorrect: false },
      { id: 'd', text: 'himself', isCorrect: false },
    ],
    explanation:
      'Setelah kata kerja "respect", kita memerlukan object pronoun untuk laki-laki tunggal, yaitu "him".',
  },
  {
    id: 'ing-pg-27',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'To Be (Am, Is, Are)',
    prompt:
      'My little sister and my cat ______ sleeping quietly on the sofa right now.',
    options: [
      { id: 'a', text: 'am', isCorrect: false },
      { id: 'b', text: 'is', isCorrect: false },
      { id: 'c', text: 'are', isCorrect: true },
      { id: 'd', text: 'does', isCorrect: false },
    ],
    explanation:
      '"My little sister and my cat" terdiri atas dua subjek (jamak), sehingga kata kerja "to be" yang tepat adalah "are".',
  },
  {
    id: 'ing-pg-28',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'To Be (Am, Is, Are)',
    prompt:
      'Hello, I ______ Zaki, and this ______ my new backpack.',
    options: [
      { id: 'a', text: 'is – am', isCorrect: false },
      { id: 'b', text: 'are – is', isCorrect: false },
      { id: 'c', text: 'am – are', isCorrect: false },
      { id: 'd', text: 'am – is', isCorrect: true },
    ],
    explanation:
      'Subjek "I" berpasangan dengan "am", sedangkan benda tunggal "this (my new backpack)" berpasangan dengan "is".',
  },
  {
    id: 'ing-pg-29',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Vocabulary',
    prompt:
      'What is the opposite (antonym) of the adjective "tidy" when describing a bedroom?',
    options: [
      { id: 'a', text: 'Messy', isCorrect: true },
      { id: 'b', text: 'Clean', isCorrect: false },
      { id: 'c', text: 'Bright', isCorrect: false },
      { id: 'd', text: 'Cozy', isCorrect: false },
    ],
    explanation:
      '"Tidy" berarti rapi, sedangkan lawan katanya adalah "messy" (berantakan).',
  },
  {
    id: 'ing-pg-30',
    subjectId: 'bahasa-inggris',
    type: 'multiple-choice',
    topic: 'Vocabulary',
    prompt:
      'Which English word matches the Indonesian culinary term "renyah / garing" (like fried tempeh or crackers)?',
    options: [
      { id: 'a', text: 'Bitter', isCorrect: false },
      { id: 'b', text: 'Crispy', isCorrect: true },
      { id: 'c', text: 'Sour', isCorrect: false },
      { id: 'd', text: 'Salty', isCorrect: false },
    ],
    explanation:
      '"Crispy" atau "crunchy" berarti renyah/garing. Bitter = pahit, Sour = asam, Salty = asin.',
  },

  // ==========================================
  // ISIAN SINGKAT (10 SOAL)
  // ==========================================
  {
    id: 'ing-is-31',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Greetings and Leave-taking',
    prompt:
      'Complete the greeting at 02.00 p.m.:\n"Good ______, everyone! Welcome to our afternoon English club."',
    hint: 'Satu kata bahasa Inggris untuk sapaan siang/sore hari.',
    acceptedAnswers: ['afternoon'],
    displayAnswer: 'afternoon',
    explanation: 'Pukul 12.00 siang hingga sekitar 17.30/18.00 menggunakan sapaan "Good afternoon".',
  },
  {
    id: 'ing-is-32',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Thanking and Apologizing',
    prompt:
      'Complete the response to "Thank you very much!":\n"You are ______."',
    hint: 'Satu kata dalam bahasa Inggris.',
    acceptedAnswers: ['welcome'],
    displayAnswer: 'welcome',
    explanation: 'Balasan standar dan sopan untuk "Thank you" adalah "You are welcome".',
  },
  {
    id: 'ing-is-33',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Personal Information',
    prompt:
      'Complete the question to ask someone’s age:\n"How ______ are you?"',
    hint: 'Satu kata sifat dalam bahasa Inggris.',
    acceptedAnswers: ['old'],
    displayAnswer: 'old',
    explanation: 'Untuk menanyakan umur seseorang digunakan "How old are you?".',
  },
  {
    id: 'ing-is-34',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Hobbies and Daily Activities',
    prompt:
      'Write the English verb for "berenang" (with -ing form after "I like"):\n"I like ______ in the pool on Sundays."',
    hint: 'Akhiran -ing dari kata swim.',
    acceptedAnswers: ['swimming'],
    displayAnswer: 'swimming',
    explanation: 'Kata kerja "swim" bila diberi akhiran -ing menjadi "swimming" (huruf m ganda).',
  },
  {
    id: 'ing-is-35',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Culinary and Me',
    prompt:
      'A lemon tastes very sour, while honey tastes very ______.',
    hint: 'Lawan kata sour/bitter (artinya manis).',
    acceptedAnswers: ['sweet'],
    displayAnswer: 'sweet',
    explanation: 'Madu rasanya manis, dalam bahasa Inggris adalah "sweet".',
  },
  {
    id: 'ing-is-36',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Home Sweet Home',
    prompt:
      'The room where we cook meals and wash dishes is called the ______.',
    hint: 'Nama ruangan dalam rumah (bahasa Inggris untuk dapur).',
    acceptedAnswers: ['kitchen'],
    displayAnswer: 'kitchen',
    explanation: 'Dapur tempat memasak dalam bahasa Inggris disebut "kitchen".',
  },
  {
    id: 'ing-is-37',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Simple Present Tense',
    prompt:
      'Complete with the correct Simple Present verb:\n"My father ______ (drink) a cup of tea every morning."',
    hint: 'Tambahkan -s karena subjeknya tunggal orang ketiga.',
    acceptedAnswers: ['drinks'],
    displayAnswer: 'drinks',
    explanation: 'Subjek tunggal "My father" (he) membutuhkan kata kerja "drinks".',
  },
  {
    id: 'ing-is-38',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Pronouns',
    prompt:
      'Replace the underlined noun with a possessive adjective:\n"Siti has a blue bag. ______ bag is very neat."',
    hint: 'Kata ganti kepemilikan untuk perempuan tunggal.',
    acceptedAnswers: ['her'],
    displayAnswer: 'Her',
    explanation: 'Possessive adjective untuk perempuan tunggal ("Siti") sebelum kata benda "bag" adalah "Her".',
  },
  {
    id: 'ing-is-39',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'To Be (Am, Is, Are)',
    prompt:
      'Fill in the blank with am, is, or are:\n"The students ______ studying English in the classroom."',
    hint: 'Subjeknya jamak (the students).',
    acceptedAnswers: ['are'],
    displayAnswer: 'are',
    explanation: '"The students" berbentuk jamak, sehingga memakai to be "are".',
  },
  {
    id: 'ing-is-40',
    subjectId: 'bahasa-inggris',
    type: 'short-answer',
    topic: 'Vocabulary',
    prompt:
      'Write the English word for "tempat tidur / ranjang" in a bedroom.',
    hint: 'Tiga huruf dalam bahasa Inggris.',
    acceptedAnswers: ['bed'],
    displayAnswer: 'bed',
    explanation: 'Tempat tidur dalam bahasa Inggris adalah "bed".',
  },

  // ==========================================
  // URAIAN / ESSAY (5 SOAL)
  // ==========================================
  {
    id: 'ing-ur-41',
    subjectId: 'bahasa-inggris',
    type: 'essay',
    topic: 'Self Introduction',
    prompt:
      'Write a short self-introduction in English (at least 3 sentences) containing: your name, your age or class, and your hobby.',
    hint: 'Gunakan "My name is...", "I am ... years old / in grade 7", dan "My hobby is...".',
    requiredKeywordGroups: [
      ['my name is', 'i am', 'im'],
      ['grade 7', 'seventh', 'class 7', 'years old', 'smp', 'mts'],
      ['hobby', 'like', 'love', 'enjoy'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Hello, my name is Raka. I am 13 years old and I am in grade 7. My hobby is playing badminton.',
    explanation:
      'Perkenalan diri yang baik memuat salam/nama, usia atau kelas (grade 7), serta hobi atau informasi tambahan.',
  },
  {
    id: 'ing-ur-42',
    subjectId: 'bahasa-inggris',
    type: 'essay',
    topic: 'Hobbies and Daily Activities',
    prompt:
      'Describe two daily activities you usually do in the morning before going to school using Simple Present Tense.',
    hint: 'Contoh: wake up, pray, take a bath, have breakfast, go to school.',
    requiredKeywordGroups: [
      ['wake up', 'get up', 'pray', 'bath', 'shower', 'breakfast', 'eat', 'study'],
      ['morning', 'am', 'before', 'school', 'every day', 'usually', 'always'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'Every morning, I wake up at 5 a.m. and pray. After that, I take a bath, have breakfast, and go to school.',
    explanation:
      'Kegiatan rutin pagi hari menggunakan Simple Present Tense (V1 seperti wake up, take a bath, have breakfast).',
  },
  {
    id: 'ing-ur-43',
    subjectId: 'bahasa-inggris',
    type: 'essay',
    topic: 'Culinary and Me',
    prompt:
      'Mention your favorite Indonesian food and describe its taste and texture in English (at least 2 sentences).',
    hint: 'Gunakan kata sifat rasa/tekstur seperti delicious, savory, spicy, sweet, crispy, soft.',
    requiredKeywordGroups: [
      ['favorite', 'like', 'love', 'food', 'dish', 'eat'],
      ['delicious', 'tasty', 'savory', 'spicy', 'sweet', 'crispy', 'salty', 'soft', 'good'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'My favorite food is fried rice. It is savory, a little spicy, and very delicious with crispy crackers.',
    explanation:
      'Deskripsi kuliner menyebutkan nama hidangan dan kata sifat rasa/tekstur (savory, sweet, spicy, crispy, delicious).',
  },
  {
    id: 'ing-ur-44',
    subjectId: 'bahasa-inggris',
    type: 'essay',
    topic: 'Home Sweet Home',
    prompt:
      'Describe your bedroom in English by mentioning at least two objects inside it and their positions or condition.',
    hint: 'Gunakan "There is / There are", nama benda (bed, desk, lamp, wardrobe), dan kata sifat (clean, neat, cozy).',
    requiredKeywordGroups: [
      ['bed', 'desk', 'table', 'chair', 'lamp', 'wardrobe', 'pillow', 'window', 'bookshelf'],
      ['there is', 'there are', 'in my bedroom', 'my room', 'clean', 'neat', 'tidy', 'cozy', 'beside', 'near', 'on'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      'My bedroom is clean and cozy. There is a comfortable bed near the window and a study desk beside the wardrobe.',
    explanation:
      'Deskripsi kamar menggunakan ungkapan "There is / There are", benda kamar (bed, desk, wardrobe), dan kata sifat/preposisi tempat.',
  },
  {
    id: 'ing-ur-45',
    subjectId: 'bahasa-inggris',
    type: 'essay',
    topic: 'Simple Present Tense',
    prompt:
      'Change the sentence "He plays football every afternoon" into:\n1. Negative form\n2. Interrogative (question) form',
    hint: 'Gunakan kata bantu "does not / doesn’t" dan "Does ...?".',
    requiredKeywordGroups: [
      ['does not play', 'doesnt play', "doesn't play"],
      ['does he play'],
    ],
    minGroupsToPass: 2,
    displayAnswer:
      '1. He does not (doesn’t) play football every afternoon.\n2. Does he play football every afternoon?',
    explanation:
      'Pada Simple Present dengan subjek "He", kalimat negatif menggunakan "does not play" dan kalimat tanya diawali "Does he play...?" (tanpa akhiran -s pada play).',
  },
];
