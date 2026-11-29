export type ModuleId = 'beranda' | 'materi' | 'simulasi' | 'hikmah' | 'evaluasi';

export interface LearningObjective {
  code: string;
  title: string;
  description: string;
}

export interface DalilItem {
  id: string;
  source: string;
  topic: string;
  arabic: string;
  transliteration: string;
  translation: string;
  keyVocab: { arabic: string; latin: string; meaning: string }[];
  explanation: string;
}

export interface KiamatClassifierItem {
  id: string;
  event: string;
  context: string;
  category: 'sugra' | 'kubra';
  rationale: string;
}

export interface SignItem {
  id: string;
  title: string;
  type: 'sughra' | 'kubra';
  detail: string;
  reference: string;
}

export interface AfterlifeStage {
  id: number;
  name: string;
  arabicName: string;
  shortLabel: string;
  summary: string;
  detail: string;
  dalilSource: string;
  dalilQuote: string;
  keyTerm: { term: string; meaning: string };
  checkpoint: {
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  };
}

export interface MizanDeed {
  id: string;
  label: string;
  category: 'hasanat' | 'sayyiat';
  weight: number;
  note: string;
}

export interface HikmahItem {
  index: string;
  title: string;
  description: string;
  concreteAction: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  scenario: string;
  choices: {
    label: string;
    isVirtuous: boolean;
    reflection: string;
  }[];
}

export interface MuhasabahItem {
  id: string;
  statement: string;
  indicator: string;
}

export interface QuizQuestion {
  id: number;
  competency: string;
  question: string;
  arabicSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    code: 'TP 9.1',
    title: 'Memahami Makna & Dalil',
    description:
      'Menjelaskan pengertian iman kepada hari akhir beserta dalil naqli (Q.S. Al-Hajj: 7, Al-Qari’ah: 1–11, Az-Zalzalah: 7–8) dan dalil aqli secara tepat.',
  },
  {
    code: 'TP 9.2',
    title: 'Membedakan Macam & Tanda Kiamat',
    description:
      'Mengklasifikasikan peristiwa kiamat sugra dan kiamat kubra serta mengidentifikasi tanda-tanda kecil dan tanda-tanda besar datangnya hari kiamat.',
  },
  {
    code: 'TP 9.3',
    title: 'Menganalisis Tahapan Yaumul Akhir',
    description:
      'Menguraikan rangkaian peristiwa setelah kematian mulai dari Alam Barzakh, Yaumul Ba’ats, Mahsyar, Hisab, Mizan, Ash-Shirath hingga Surga dan Neraka.',
  },
  {
    code: 'TP 9.4',
    title: 'Mengamalkan Perilaku Mawas Diri',
    description:
      'Menunjukkan sikap jujur, disiplin beribadah, bertanggung jawab, dan berbuat baik kepada sesama sebagai wujud penghayatan iman kepada hari akhir.',
  },
];

export const DALIL_LIST: DalilItem[] = [
  {
    id: 'al-hajj-7',
    source: 'Q.S. Al-Hajj [22]: 7',
    topic: 'Kepastian Datangnya Hari Kiamat & Kebangkitan',
    arabic:
      'وَأَنَّ السَّاعَةَ آتِيَةٌ لَا رَيْبَ فِيهَا وَأَنَّ اللَّهَ يَبْعَثُ مَنْ فِي الْقُبُورِ',
    transliteration:
      'Wa annas-sā‘ata ātiyatul lā raiba fīhā wa annallāha yab‘atsu man fil-qubūr.',
    translation:
      'Dan sungguh, (hari) Kiamat itu pasti datang, tidak ada keraguan padanya; dan sungguh, Allah akan membangkitkan siapa pun yang di dalam kubur.',
    keyVocab: [
      { arabic: 'السَّاعَةَ', latin: 'As-Sā‘ah', meaning: 'Hari Kiamat' },
      { arabic: 'لَا رَيْبَ فِيهَا', latin: 'Lā raiba fīhā', meaning: 'Tidak ada keraguan padanya' },
      { arabic: 'يَبْعَثُ', latin: 'Yab‘atsu', meaning: 'Membangkitkan' },
      { arabic: 'الْقُبُورِ', latin: 'Al-Qubūr', meaning: 'Kubur-kubur' },
    ],
    explanation:
      'Ayat ini menegaskan dua pokok akidah: pertama, hari kiamat adalah janji Allah yang pasti terjadi tanpa keraguan sedikit pun; kedua, kekuasaan Allah Swt. membangkitkan seluruh manusia yang telah wafat dari alam kubur untuk mempertanggungjawabkan amal perbuatannya.',
  },
  {
    id: 'al-qariah-1-5',
    source: 'Q.S. Al-Qāri‘ah [101]: 1–5',
    topic: 'Dahsyatnya Peristiwa Kiamat Kubra',
    arabic:
      'الْقَارِعَةُ ۝ مَا الْقَارِعَةُ ۝ وَمَا أَدْرَاكَ مَا الْقَارِعَةُ ۝ يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ ۝ وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ',
    transliteration:
      'Al-qāri‘ah. Mal-qāri‘ah. Wa mā adrāka mal-qāri‘ah. Yauma yakūnun-nāsu kal-farāsyil-mabtsūts. Wa takūnul-jibālu kal-‘ihnil-manfūsy.',
    translation:
      'Hari Kiamat. Apakah Hari Kiamat itu? Tahukah kamu apakah Hari Kiamat itu? Pada hari itu manusia seperti laron yang beterbangan, dan gunung-gunung seperti bulu yang dihambur-hamburkan.',
    keyVocab: [
      { arabic: 'الْقَارِعَةُ', latin: 'Al-Qāri‘ah', meaning: 'Yang menggetarkan (Kiamat)' },
      { arabic: 'كَالْفَرَاشِ الْمَبْثُوثِ', latin: 'Kal-farāsyil-mabtsūts', meaning: 'Seperti laron yang beterbangan' },
      { arabic: 'الْجِبَالُ', latin: 'Al-Jibāl', meaning: 'Gunung-gunung' },
      { arabic: 'كَالْعِهْنِ الْمَنْفُوشِ', latin: 'Kal-‘ihnil-manfūsy', meaning: 'Seperti bulu yang dihamburkan' },
    ],
    explanation:
      'Allah Swt. menggambarkan kehancuran total tatanan alam semesta pada Kiamat Kubra. Manusia kehilangan arah seperti laron yang beterbangan, sedangkan gunung-gunung yang kokoh beterbangan hancur bagaikan kapas atau bulu yang ditiup angin.',
  },
  {
    id: 'az-zalzalah-7-8',
    source: 'Q.S. Az-Zalzalah [99]: 7–8',
    topic: 'Keadilan Mutlak Atas Setiap Amal Sekecil Zarah',
    arabic:
      'فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ',
    transliteration:
      'Famay ya‘mal mitsqāla dzarratin khairay yarah. Wa may ya‘mal mitsqāla dzarratin syarray yarah.',
    translation:
      'Maka barangsiapa mengerjakan kebaikan seberat zarah, niscaya dia akan melihat (balasan)nya. Dan barangsiapa mengerjakan kejahatan seberat zarah, niscaya dia akan melihat (balasan)nya.',
    keyVocab: [
      { arabic: 'مِثْقَالَ ذَرَّةٍ', latin: 'Mitsqāla dzarratin', meaning: 'Seberat atom / butir debu halus' },
      { arabic: 'خَيْرًا', latin: 'Khairan', meaning: 'Kebaikan' },
      { arabic: 'شَرًّا', latin: 'Syarran', meaning: 'Kejahatan / keburukan' },
      { arabic: 'يَرَهُ', latin: 'Yarah', meaning: 'Dia akan melihat balasannya' },
    ],
    explanation:
      'Tidak ada satu pun perbuatan di dunia yang luput dari catatan malaikat dan pengadilan Allah Swt. Senyuman tulus, sedekah kecil, hingga kebohongan ringan atau komentar menyakitkan di media sosial semuanya akan ditampakkan balasannya secara adil.',
  },
  {
    id: 'dalil-aqli',
    source: 'Dalil Aqli & Fakta Ilmiah',
    topic: 'Bukti Rasional Keterbatasan Alam Semesta',
    arabic: 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ',
    transliteration: 'Kullu nafsin dzā’iqatul-maut (Q.S. Āli ‘Imrān: 185)',
    translation: 'Setiap yang bernyawa pasti akan merasakan mati.',
    keyVocab: [
      { arabic: 'كُلُّ نَفْسٍ', latin: 'Kullu nafsin', meaning: 'Setiap jiwa / makhluk bernyawa' },
      { arabic: 'ذَائِقَةُ الْمَوْتِ', latin: 'Dzā’iqatul-maut', meaning: 'Pasti merasakan kematian' },
    ],
    explanation:
      'Secara akal sehat dan ilmu astronomi, matahari memiliki cadangan energi hidrogen yang terus menyusut, bintang-bintang mengalami fase redup hingga mati, dan seluruh makhluk hidup tunduk pada hukum penuaan. Selain itu, keadilan sejati menuntut adanya hari pembalasan karena di dunia sering kali orang zalim belum menerima balasan setimpal dan orang saleh belum menikmati ganjaran sempurna.',
  },
];

export const KIAMAT_CLASSIFIER_ITEMS: KiamatClassifierItem[] = [
  {
    id: 'c1',
    event: 'Wafatnya seorang guru atau anggota keluarga tercinta',
    context: 'Berakhirnya kesempatan beramal bagi satu individu manusia',
    category: 'sugra',
    rationale: 'Kematian setiap makhluk bernyawa termasuk Kiamat Sugra (kiamat kecil) yang mengakhiri kehidupan dunianya.',
  },
  {
    id: 'c2',
    event: 'Tiupan sangkakala pertama oleh Malaikat Israfil yang mematikan seluruh makhluk',
    context: 'Terjadi serentak di seluruh penjuru langit dan bumi',
    category: 'kubra',
    rationale: 'Tiupan sangkakala pertama merupakan awal kehancuran total alam semesta atau Kiamat Kubra.',
  },
  {
    id: 'c3',
    event: 'Bencana gempa bumi dan tsunami yang melanda suatu wilayah',
    context: 'Kerusakan alam bersifat lokal sementara kehidupan di belahan bumi lain berlanjut',
    category: 'sugra',
    rationale: 'Bencana alam lokal yang menelan korban jiwa dan merusak sebagian permukaan bumi tergolong Kiamat Sugra.',
  },
  {
    id: 'c4',
    event: 'Gunung-gunung beterbangan bagaikan bulu yang dihambur-hamburkan',
    context: 'Sebagaimana dijelaskan dalam Q.S. Al-Qari’ah ayat 5',
    category: 'kubra',
    rationale: 'Hancurnya gunung dan tata surya secara menyeluruh adalah ciri peristiwa Kiamat Kubra.',
  },
  {
    id: 'c5',
    event: 'Wabah penyakit mematikan yang menimpa suatu kawasan',
    context: 'Mengingatkan manusia akan kefanaan dan keterbatasan usia',
    category: 'sugra',
    rationale: 'Musibah dan kematian sebagian manusia akibat wabah termasuk bagian dari Kiamat Sugra.',
  },
  {
    id: 'c6',
    event: 'Langit terbelah dan bintang-bintang berjatuhan padam cahayanya',
    context: 'Disebutkan dalam Q.S. Al-Infitar ayat 1–2 dan At-Takwir ayat 2',
    category: 'kubra',
    rationale: 'Rusaknya tatanan langit, matahari, dan bintang secara total hanya terjadi pada Kiamat Kubra.',
  },
];

export const SIGNS_LIST: SignItem[] = [
  {
    id: 's1',
    title: 'Diangkatnya Ilmu Agama & Maraknya Kebodohan',
    type: 'sughra',
    detail: 'Para ulama pewaris ilmu wafat dan sedikit generasi yang mendalami agama secara benar.',
    reference: 'H.R. Bukhari & Muslim',
  },
  {
    id: 's2',
    title: 'Amanah Disia-siakan & Urusan Diserahkan Bukan pada Ahlinya',
    type: 'sughra',
    detail: 'Jabatan, kepemimpinan, atau tanggung jawab diberikan karena kepentingan pribadi, bukan kompetensi dan kejujuran.',
    reference: 'H.R. Bukhari',
  },
  {
    id: 's3',
    title: 'Merajalelanya Kemaksiatan, Dusta, dan Hilangnya Rasa Malu',
    type: 'sughra',
    detail: 'Perbuatan tercela dilakukan secara terang-terangan, termasuk fitnah dan ujaran kebencian.',
    reference: 'H.R. Bukhari & Muslim',
  },
  {
    id: 's4',
    title: 'Banyaknya Bencana Alam, Pembunuhan, dan Berlomba Meninggikan Bangunan',
    type: 'sughra',
    detail: 'Kemajuan fisik material yang tidak diimbangi dengan ketenangan batin dan kepedulian sosial.',
    reference: 'H.R. Muslim',
  },
  {
    id: 'k1',
    title: 'Munculnya Dukhan (Kabut Tebal) & Fitnah Al-Masih Ad-Dajjal',
    type: 'kubra',
    detail: 'Munculnya kabut asap yang menyelimuti bumi serta munculnya Dajjal sebagai ujian keimanan terbesar umat manusia.',
    reference: 'H.R. Muslim',
  },
  {
    id: 'k2',
    title: 'Turunnya Nabi Isa a.s. & Keluarnya Ya’juj dan Ma’juj',
    type: 'kubra',
    detail: 'Nabi Isa a.s. diturunkan Allah untuk menegakkan kebenaran, disusul keluarnya kaum perusak Ya’juj dan Ma’juj.',
    reference: 'Q.S. Al-Anbiya: 96 & H.R. Muslim',
  },
  {
    id: 'k3',
    title: 'Terbitnya Matahari dari Arah Barat',
    type: 'kubra',
    detail: 'Perubahan total peredaran bumi dan tata surya. Pada saat peristiwa ini terjadi, pintu tobat telah ditutup.',
    reference: 'H.R. Bukhari & Muslim',
  },
  {
    id: 'k4',
    title: 'Munculnya Dabbah (Hewan Melata) & Api yang Menggiring Manusia',
    type: 'kubra',
    detail: 'Tanda penutup menjelang ditiupnya sangkakala pertama oleh Malaikat Israfil.',
    reference: 'Q.S. An-Naml: 82 & H.R. Muslim',
  },
];

export const AFTERLIFE_STAGES: AfterlifeStage[] = [
  {
    id: 1,
    name: 'Alam Barzakh (Alam Kubur)',
    arabicName: 'عَالَمُ الْبَرْزَخِ',
    shortLabel: '1. Barzakh',
    summary: 'Alam pembatas antara kehidupan dunia dan kehidupan akhirat setelah manusia wafat.',
    detail:
      'Setiap manusia yang meninggal dunia memasuki Alam Barzakh hingga tibanya Hari Kebangkitan. Di alam ini terdapat pertanyaan Malaikat Munkar dan Nakir mengenai Tuhan, agama, dan Nabi. Orang beriman mendapat kelapangan dan ketenangan, sedangkan pelaku dosa mendapat siksa kubur sesuai amalnya.',
    dalilSource: 'Q.S. Al-Mu’minūn [23]: 100',
    dalilQuote: '“...Dan di hadapan mereka ada dinding (barzakh) sampai pada hari mereka dibangkitkan.”',
    keyTerm: { term: 'Al-Barzakh', meaning: 'Dinding pembatas / alam penantian antara dunia dan akhirat' },
    checkpoint: {
      question: 'Apa fungsi utama Alam Barzakh dalam rangkaian kehidupan manusia?',
      options: [
        'Tempat penantian sementara setelah wafat hingga hari kebangkitan',
        'Tempat penimbangan seluruh catatan amal di hadapan semua makhluk',
        'Jembatan akhir yang membentang di atas neraka Jahannam',
      ],
      correctIndex: 0,
      feedback: 'Tepat! Alam Barzakh adalah alam pemisah tempat manusia menanti hingga datangnya Yaumul Ba’ats.',
    },
  },
  {
    id: 2,
    name: 'Yaumul Ba’ats (Hari Kebangkitan)',
    arabicName: 'يَوْمُ الْبَعْثِ',
    shortLabel: '2. Ba’ats',
    summary: 'Hari dibangkitkannya seluruh manusia dari alam kubur setelah tiupan sangkakala kedua.',
    detail:
      'Setelah alam semesta hancur pada tiupan sangkakala pertama, Malaikat Israfil meniup sangkakala kedua atas perintah Allah Swt. Seluruh manusia sejak Nabi Adam a.s. hingga manusia terakhir dihidupkan dan dibangkitkan kembali dari kuburnya dalam keadaan bermacam-macam sesuai amal perbuatannya.',
    dalilSource: 'Q.S. Yāsīn [36]: 51',
    dalilQuote: '“Lalu ditiuplah sangkakala, maka seketika itu mereka keluar dari kuburnya menuju kepada Tuhannya.”',
    keyTerm: { term: 'Yaumul Ba’ats', meaning: 'Hari kebangkitan manusia dari alam kubur' },
    checkpoint: {
      question: 'Pada tiupan sangkakala ke berapakah manusia dibangkitkan dari alam kubur?',
      options: ['Tiupan pertama', 'Tiupan kedua', 'Tiupan ketiga'],
      correctIndex: 1,
      feedback: 'Benar! Tiupan pertama menghancurkan alam semesta, sedangkan tiupan kedua membangkitkan seluruh manusia.',
    },
  },
  {
    id: 3,
    name: 'Yaumul Hasyr / Padang Mahsyar',
    arabicName: 'يَوْمُ الْحَشْرِ',
    shortLabel: '3. Mahsyar',
    summary: 'Hari dikumpulkannya seluruh umat manusia di suatu tempat luas bernama Padang Mahsyar.',
    detail:
      'Setelah dibangkitkan, semua manusia digiring menuju Padang Mahsyar—hamparan tanah datar yang sangat luas tanpa naungan kecuali naungan Allah Swt. Di tempat ini manusia menunggu keputusan dan pengadilan Allah dalam suasana penuh harap dan cemas.',
    dalilSource: 'Q.S. Al-Kahfi [18]: 47',
    dalilQuote: '“...dan Kami kumpulkan mereka (seluruh manusia) dan tidak Kami tinggalkan seorang pun di antara mereka.”',
    keyTerm: { term: 'Yaumul Hasyr / Mahsyar', meaning: 'Hari berkumpulnya seluruh manusia setelah dibangkitkan' },
    checkpoint: {
      question: 'Istilah yang tepat untuk menyebut tempat berkumpulnya seluruh manusia setelah dibangkitkan adalah...',
      options: ['Padang Arafah', 'Padang Mahsyar', 'Jembatan Ash-Shirath'],
      correctIndex: 1,
      feedback: 'Betul! Seluruh umat manusia dikumpulkan di Padang Mahsyar (Yaumul Hasyr).',
    },
  },
  {
    id: 4,
    name: 'Yaumul Hisab & Yaumul Mizan',
    arabicName: 'يَوْمُ الْحِسَابِ وَالْمِيزَانِ',
    shortLabel: '4. Hisab & Mizan',
    summary: 'Hari perhitungan seluruh amal perbuatan (Hisab) dan penimbangan berat ringannya amal (Mizan).',
    detail:
      'Allah Swt. memperlihatkan kitab catatan amal yang ditulis Malaikat Raqib dan Atid. Pada Yaumul Hisab, mulut dikunci dan anggota tubuh (tangan serta kaki) menjadi saksi. Selanjutnya pada Yaumul Mizan, amal baik dan buruk ditimbang dengan keadilan mutlak hingga seberat zarah.',
    dalilSource: 'Q.S. Al-Anbiyā’ [21]: 47',
    dalilQuote: '“Dan Kami akan memasang timbangan yang tepat pada hari Kiamat, maka tidak seorang pun dirugikan walau sedikit...”',
    keyTerm: { term: 'Al-Mīzān', meaning: 'Neraca keadilan untuk menimbang amal baik dan buruk manusia' },
    checkpoint: {
      question: 'Ketika mulut manusia dikunci pada hari perhitungan amal (Yaumul Hisab), siapakah yang bersaksi?',
      options: [
        'Harta benda yang dimiliki di dunia',
        'Anggota tubuh seperti tangan dan kaki',
        'Teman dekat dan keluarga',
      ],
      correctIndex: 1,
      feedback: 'Tepat sekali! Sesuai Q.S. Yasin: 65, tangan berkata dan kaki bersaksi atas apa yang dikerjakan.',
    },
  },
  {
    id: 5,
    name: 'Melewati Ash-Shirath',
    arabicName: 'الصِّرَاطُ',
    shortLabel: '5. Ash-Shirath',
    summary: 'Jembatan penentu yang terbentang di atas neraka menuju pintu Surga.',
    detail:
      'Setiap manusia harus melewati Ash-Shirath. Kecepatan dan keselamatan seseorang saat melintasi jembatan ini bergantung pada keteguhan iman, keikhlasan ibadah, serta kebaikan akhlak yang dilakukannya selama hidup di dunia.',
    dalilSource: 'Q.S. Maryam [19]: 71',
    dalilQuote: '“Dan tidak ada seorang pun di antaramu yang tidak mendatanginya (neraka / melintasi Ash-Shirath)...”',
    keyTerm: { term: 'Ash-Shirāth', meaning: 'Jembatan yang membentang di atas neraka menuju surga' },
    checkpoint: {
      question: 'Faktor apa yang menentukan keselamatan seseorang ketika meniti Ash-Shirath?',
      options: [
        'Kekayaan dan jabatan sosial di dunia',
        'Kualitas keimanan, ibadah, dan amal salehnya',
        'Banyaknya pengikut di dunia maya',
      ],
      correctIndex: 1,
      feedback: 'Benar! Hanya iman dan amal saleh yang menjadi cahaya penuntun saat melewati Ash-Shirath.',
    },
  },
  {
    id: 6,
    name: 'Yaumul Jaza’ — Al-Jannah (Surga)',
    arabicName: 'الْجَنَّةُ',
    shortLabel: '6. Surga',
    summary: 'Balasan kenikmatan hakiki yang kekal bagi hamba-hamba Allah yang beriman dan bertakwa.',
    detail:
      'Surga (Al-Jannah) adalah puncak kebahagiaan abadi yang disediakan Allah Swt. bagi orang-orang yang beriman, jujur, sabar, berbakti kepada orang tua, serta menjauhi larangan-Nya. Kenikmatan tertinggi di surga adalah keridaan Allah dan memandang wajah-Nya.',
    dalilSource: 'Q.S. Al-Bayyinah [98]: 8',
    dalilQuote: '“Balasan mereka di sisi Tuhan mereka ialah surga ‘Adn yang mengalir di bawahnya sungai-sungai; mereka kekal di dalamnya selama-lamanya...”',
    keyTerm: { term: 'Yaumul Jazā’', meaning: 'Hari pembalasan atas seluruh amal manusia' },
    checkpoint: {
      question: 'Apa balasan tertinggi yang dijanjikan Allah bagi penghuni surga menurut Al-Qur’an?',
      options: [
        'Kekekalan hidup bersama keridaan Allah Swt.',
        'Kembali hidup ke dunia untuk kedua kalinya',
        'Terbebas dari hukum alam sementara waktu',
      ],
      correctIndex: 0,
      feedback: 'Benar! Keridaan Allah (Ridhwanullah) dan kebahagiaan abadi di Al-Jannah adalah balasan mulia bagi orang bertakwa.',
    },
  },
  {
    id: 7,
    name: 'Yaumul Jaza’ — An-Nar (Neraka)',
    arabicName: 'النَّارُ',
    shortLabel: '7. Neraka',
    summary: 'Tempat pembalasan azab bagi orang yang ingkar, musyrik, dan mendustakan hari akhir.',
    detail:
      'Neraka (An-Nar) disiapkan bagi mereka yang menolak beriman kepada Allah Swt., menyekutukan-Nya, berlaku zalim, serta tidak bertobat atas dosa-dosa besar hingga akhir hayatnya. Kesadaran akan adanya neraka menumbuhkan sikap khauf (takut bermaksiat) pada diri seorang muslim.',
    dalilSource: 'Q.S. Al-Baqarah [2]: 39',
    dalilQuote: '“Adapun orang-orang yang kafir dan mendustakan ayat-ayat Kami, mereka itu penghuni neraka; mereka kekal di dalamnya.”',
    keyTerm: { term: 'An-Nār', meaning: 'Neraka sebagai balasan bagi orang kafir dan pendosa yang tidak bertobat' },
    checkpoint: {
      question: 'Sikap apa yang harus tumbuh dalam diri siswa SMP saat memahami keberadaan An-Nar?',
      options: [
        'Putus asa karena merasa tidak mungkin selamat',
        'Mawas diri (khauf) dan menjauhi perbuatan maksiat serta segera bertobat',
        'Menganggap dosa kecil tidak akan pernah dicatat',
      ],
      correctIndex: 1,
      feedback: 'Tepat! Kesadaran akan azab neraka mendorong kita berhati-hati dalam bertindak dan bersegera meminta ampun kepada Allah.',
    },
  },
];

export const MIZAN_DEEDS: MizanDeed[] = [
  {
    id: 'd1',
    label: 'Shalat 5 waktu tepat waktu dengan khusyuk',
    category: 'hasanat',
    weight: 25,
    note: 'Amal yang pertama kali dihisab pada hari kiamat adalah shalat.',
  },
  {
    id: 'd2',
    label: 'Jujur mengerjakan ujian sekolah tanpa menyontek',
    category: 'hasanat',
    weight: 20,
    note: 'Kejujuran membawa kepada kebaikan dan mengantarkan menuju surga.',
  },
  {
    id: 'd3',
    label: 'Berbakti, santun, dan mendoakan kedua orang tua',
    category: 'hasanat',
    weight: 25,
    note: 'Birrul walidain termasuk amalan yang paling dicintai Allah Swt.',
  },
  {
    id: 'd4',
    label: 'Bersedekah dan membantu teman yang kesusahan',
    category: 'hasanat',
    weight: 15,
    note: 'Kebaikan sosial menjadi naungan bagi pelakunya di Padang Mahsyar.',
  },
  {
    id: 'd5',
    label: 'Menggibah dan menyebar ejekan di grup chat kelas',
    category: 'sayyiat',
    weight: 22,
    note: 'Ghibah dan perundungan mengurangi pahala kebaikan di Yaumul Mizan.',
  },
  {
    id: 'd6',
    label: 'Menyontek atau berbohong kepada guru dan orang tua',
    category: 'sayyiat',
    weight: 20,
    note: 'Sekecil apa pun kebohongan tetap tercatat oleh Malaikat Atid.',
  },
  {
    id: 'd7',
    label: 'Melalaikan waktu shalat karena bermain gawai/game',
    category: 'sayyiat',
    weight: 28,
    note: 'Melalaikan kewajiban utama mengurangi berat timbangan amal kebaikan.',
  },
];

export const HIKMAH_ITEMS: HikmahItem[] = [
  {
    index: '01',
    title: 'Mendorong Keikhlasan dan Rajin Beribadah',
    description:
      'Menyadari dunia hanya sementara membuat seorang pelajar bersemangat menunaikan shalat, membaca Al-Qur’an, dan beramal saleh semata mengharap rida Allah.',
    concreteAction: 'Menjaga shalat lima waktu tepat waktu tanpa menunggu disuruh orang tua.',
  },
  {
    index: '02',
    title: 'Menjauhkan Diri dari Perbuatan Maksiat & Dusta',
    description:
      'Keyakinan bahwa seluruh amal sekecil zarah dicatat dan ditimbang menumbuhkan pengawasan diri (muraqabah) meski sedang sendirian.',
    concreteAction: 'Menolak ajakan menyontek atau memalsukan tanda tangan meski tidak diawasi.',
  },
  {
    index: '03',
    title: 'Menumbuhkan Sikap Jujur dan Tanggung Jawab',
    description:
      'Setiap amanah belajar, tugas kelompok, dan tanggung jawab di rumah kelak akan dimintai pertanggungjawaban di hadapan Allah Swt.',
    concreteAction: 'Menyelesaikan tugas sekolah dengan sungguh-sungguh dan mengakui kesalahan bila lalai.',
  },
  {
    index: '04',
    title: 'Tidak Serakah dan Cinta Berlebihan terhadap Dunia',
    description:
      'Harta, gawai, dan popularitas tidak dibawa mati; yang kekal hanyalah amal jariyah, ilmu bermanfaat, dan akhlak mulia.',
    concreteAction: 'Hidup sederhana, tidak pamer (riya), dan rajin berbagi infak kepada sesama.',
  },
  {
    index: '05',
    title: 'Menumbuhkan Kesabaran dan Optimisme Hidup',
    description:
      'Saat menghadapi ujian atau kegagalan, seorang mukmin yakin bahwa kesabarannya diganjar pahala besar di akhirat kelak.',
    concreteAction: 'Tetap tegar dan bertawakal setelah berusaha maksimal dalam ujian sekolah.',
  },
  {
    index: '06',
    title: 'Mempererat Kepedulian Sosial dan Kasih Sayang',
    description:
      'Menyadari bahwa menyakiti sesama akan memperberat hisab mendorong siswa menjaga lisan, menghormati guru, dan menjauhi perundungan.',
    concreteAction: 'Menjaga ucapan di dunia nyata maupun media sosial agar tidak menyakiti hati teman.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs1',
    title: 'Kasus 1: Godaan Menyontek Saat Ujian Akhir',
    scenario:
      'Saat Penilaian Akhir Semester (PAS) PAI, pengawas keluar ruangan sebentar. Teman sebangkumu membisikkan jawaban nomor sulit dan mengajak saling mencocokkan lembar kerja.',
    choices: [
      {
        label: 'Menolak dengan halus dan mengerjakan sesuai kemampuan sendiri sambil bertawakal.',
        isVirtuous: true,
        reflection:
          'Pilihan tepat! Kamu menghayati Q.S. Az-Zalzalah: 7–8 bahwa Allah Maha Melihat dan sekecil apa pun kejujuran akan berbuah pahala di Yaumul Mizan.',
      },
      {
        label: 'Ikut mencocokkan satu nomor saja agar nilai tetap tinggi di rapor.',
        isVirtuous: false,
        reflection:
          'Hati-hati, perbuatan curang tetap dicatat oleh Malaikat Atid dan mengurangi keberkahan ilmu serta memberatkan hisab di akhirat.',
      },
    ],
  },
  {
    id: 'cs2',
    title: 'Kasus 2: Dompet Tertinggal di Kantin Sekolah',
    scenario:
      'Ketika suasana kantin mulai sepi usai jam istirahat, kamu menemukan dompet berisi uang saku dan kartu pelajar milik siswa kelas VII di bawah meja.',
    choices: [
      {
        label: 'Mengambil uangnya diam-diam karena merasa tidak ada kamera CCTV di sudut kantin.',
        isVirtuous: false,
        reflection:
          'Meski manusia tidak melihat, pada Yaumul Hisab tangan dan kaki sendiri yang akan bersaksi atas perbuatan kita.',
      },
      {
        label: 'Segera menyerahkan dompet tersebut ke ruang piket atau guru BK agar dikembalikan kepada pemiliknya.',
        isVirtuous: true,
        reflection:
          'Luar biasa! Menjaga amanah meskipun tidak ada yang melihat adalah buah nyata dari keyakinan akan pengawasan Allah dan hari pembalasan.',
      },
    ],
  },
  {
    id: 'cs3',
    title: 'Kasus 3: Perundungan (Bullying) di Grup Chat Kelas',
    scenario:
      'Beberapa teman mengunggah foto memalukan salah satu siswa di grup WhatsApp kelas dan menertawakannya ramai-ramai.',
    choices: [
      {
        label: 'Ikut mengirim stiker tertawa agar dianggap kompak oleh teman-teman grup.',
        isVirtuous: false,
        reflection:
          'Menertawakan dan mempermalukan sesama muslim merupakan kezaliman lisan/digital yang akan dimintai pertanggungjawaban di Padang Mahsyar.',
      },
      {
        label: 'Tidak ikut menertawakan, mengingatkan dengan santun agar foto dihapus, dan menghibur teman yang dirundung.',
        isVirtuous: true,
        reflection:
          'Sikap mulia! Membela kehormatan saudara seiman menyelamatkan diri dari tuntutan kezaliman di Yaumul Hisab.',
      },
    ],
  },
  {
    id: 'cs4',
    title: 'Kasus 4: Panggilan Adzan di Tengah Permainan Gim Daring',
    scenario:
      'Kamu sedang bermain gim daring bersama teman-teman dan pertandingan tinggal 5 menit lagi, sementara adzan Ashar sudah berkumandang dari masjid dekat rumah.',
    choices: [
      {
        label: 'Segera menghentikan permainan, berwudhu, dan menunaikan shalat Ashar tepat waktu.',
        isVirtuous: true,
        reflection:
          'Mantap! Mengutamakan panggilan Allah di atas hiburan dunia menunjukkan kesadaran bahwa amal pertama yang dihisab adalah shalat.',
      },
      {
        label: 'Menunda shalat hingga akhir waktu demi menyelesaikan peringkat permainan.',
        isVirtuous: false,
        reflection:
          'Melalaikan waktu shalat demi kesenangan sesaat mencerminkan lemahnya kesadaran terhadap dekatnya ajal dan Kiamat Sugra.',
      },
    ],
  },
];

export const MUHASABAH_ITEMS: MuhasabahItem[] = [
  {
    id: 'm1',
    statement: 'Saya berusaha menunaikan shalat wajib lima waktu tepat waktu setiap hari.',
    indicator: 'Disiplin Ibadah',
  },
  {
    id: 'm2',
    statement: 'Saya mengerjakan tugas dan ulangan sekolah dengan jujur tanpa menyontek.',
    indicator: 'Integritas & Kejujuran',
  },
  {
    id: 'm3',
    statement: 'Saya menjaga ucapan lisan dan komentar di media sosial agar tidak menyakiti orang lain.',
    indicator: 'Menjaga Lisan & Digital',
  },
  {
    id: 'm4',
    statement: 'Saya menghormati guru serta berbakti dan berkata lembut kepada kedua orang tua.',
    indicator: 'Birrul Walidain & Takzim',
  },
  {
    id: 'm5',
    statement: 'Saya menyisihkan sebagian uang saku untuk infak atau menolong teman yang membutuhkan.',
    indicator: 'Kepedulian Sosial',
  },
  {
    id: 'm6',
    statement: 'Saya segera beristighfar dan meminta maaf apabila melakukan kesalahan kepada siapa pun.',
    indicator: 'Tobat & Mawas Diri',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    competency: 'Pengertian & Rukun Iman',
    question:
      'Meyakini dengan sepenuh hati bahwa seluruh alam semesta beserta isinya akan hancur binasa dan digantikan dengan kehidupan akhirat yang kekal merupakan pengertian dari...',
    options: [
      'Iman kepada Qada dan Qadar',
      'Iman kepada Hari Kiamat (Hari Akhir)',
      'Iman kepada Kitab-Kitab Allah',
      'Iman kepada Malaikat Allah',
    ],
    correctIndex: 1,
    explanation:
      'Iman kepada Hari Akhir adalah rukun iman kelima, yaitu meyakini kebenaran hancurnya alam semesta dan adanya kehidupan kekal setelah kematian.',
  },
  {
    id: 2,
    competency: 'Dalil Naqli Al-Qur’an',
    question: 'Perhatikan potongan ayat berikut ini. Makna yang terkandung dalam firman Allah Swt. tersebut adalah...',
    arabicSnippet: 'وَأَنَّ السَّاعَةَ آتِيَةٌ لَا رَيْبَ فِيهَا',
    options: [
      'Hari kiamat terjadi apabila manusia lalai berdoa',
      'Hari kiamat hanya diketahui oleh para nabi dan rasul',
      'Hari kiamat itu pasti datang dan tidak ada keraguan padanya',
      'Hari kiamat dapat ditunda dengan amal sedekah',
    ],
    correctIndex: 2,
    explanation:
      'Penggalan Q.S. Al-Hajj [22]: 7 "Wa annas-sā‘ata ātiyatul lā raiba fīhā" berarti: Dan sungguh, hari Kiamat itu pasti datang, tidak ada keraguan padanya.',
  },
  {
    id: 3,
    competency: 'Kiamat Sugra vs Kubra',
    question: 'Peristiwa berikut ini yang tergolong ke dalam contoh Kiamat Kubra adalah...',
    options: [
      'Terjadinya tanah longsor di kawasan pegunungan',
      'Wafatnya seorang tokoh ulama besar di suatu negeri',
      'Hancurnya seluruh tata surya dan gunung beterbangan seperti bulu dihamburkan',
      'Banjir bandang yang melanda beberapa kecamatan',
    ],
    correctIndex: 2,
    explanation:
      'Kiamat Kubra adalah kiamat besar yang menghancurkan seluruh alam semesta secara serentak tanpa terkecuali. Bencana lokal dan kematian individu termasuk Kiamat Sugra.',
  },
  {
    id: 4,
    competency: 'Dalil Naqli Q.S. Al-Qari’ah',
    question:
      'Dalam Q.S. Al-Qari’ah ayat 4–5, keadaan manusia dan gunung-gunung pada hari kiamat diibaratkan seperti...',
    options: [
      'Air laut yang tenang dan awan yang berarak',
      'Laron yang beterbangan dan bulu yang dihambur-hamburkan',
      'Pepohonan yang tumbang dan pasir yang tenggelam',
      'Bintang yang bersinar dan bumi yang subur',
    ],
    correctIndex: 1,
    explanation:
      'Q.S. Al-Qari’ah ayat 4–5 menggambarkan manusia seperti laron yang beterbangan (kal-farāsyil-mabtsūts) dan gunung-gunung seperti bulu yang dihambur-hamburkan (kal-‘ihnil-manfūsy).',
  },
  {
    id: 5,
    competency: 'Tanda-Tanda Hari Kiamat',
    question: 'Manakah di antara pernyataan berikut yang merupakan tanda besar (Kubra) mendekatnya hari kiamat?',
    options: [
      'Banyaknya bangunan tinggi yang dibangun secara megah',
      'Amanah sering disia-siakan dan ilmu agama berkurang',
      'Terbitnya matahari dari arah barat dan munculnya Dajjal',
      'Sering terjadinya perselisihan di tengah masyarakat',
    ],
    correctIndex: 2,
    explanation:
      'Terbitnya matahari dari arah barat, munculnya Dajjal, turunnya Nabi Isa a.s., serta keluarnya Ya’juj dan Ma’juj termasuk tanda-tanda besar (Kubra) hari kiamat.',
  },
  {
    id: 6,
    competency: 'Tahapan Yaumul Akhir',
    question:
      'Alam pembatas yang menjadi tempat penantian roh manusia setelah meninggal dunia hingga tiba hari kebangkitan disebut...',
    options: ['Yaumul Mizan', 'Alam Barzakh', 'Padang Mahsyar', 'Ash-Shirath'],
    correctIndex: 1,
    explanation:
      'Alam Barzakh (alam kubur) adalah alam pemisah antara kehidupan dunia dan akhirat yang dimasuki manusia segera setelah wafat.',
  },
  {
    id: 7,
    competency: 'Tahapan Yaumul Akhir',
    question: 'Urutan tahapan peristiwa hari akhir yang benar setelah manusia meninggal dunia adalah...',
    options: [
      'Barzakh → Ba’ats → Mahsyar → Hisab & Mizan → Ash-Shirath → Jaza’',
      'Ba’ats → Barzakh → Hisab → Mahsyar → Jaza’ → Ash-Shirath',
      'Mahsyar → Barzakh → Ba’ats → Mizan → Hisab → Jaza’',
      'Barzakh → Mahsyar → Ba’ats → Ash-Shirath → Mizan → Jaza’',
    ],
    correctIndex: 0,
    explanation:
      'Urutan yang tepat ialah: Alam Barzakh (kubur) → Yaumul Ba’ats (kebangkitan) → Yaumul Hasyr/Mahsyar (berkumpul) → Yaumul Hisab & Mizan (perhitungan & penimbangan amal) → Ash-Shirath → Yaumul Jaza’ (Surga/Neraka).',
  },
  {
    id: 8,
    competency: 'Tahapan Yaumul Akhir',
    question:
      'Hari dikumpulkannya seluruh umat manusia dari zaman Nabi Adam a.s. hingga manusia terakhir di suatu hamparan tanah luas disebut...',
    options: ['Yaumul Ba’ats', 'Yaumul Hasyr / Mahsyar', 'Yaumul Mizan', 'Yaumul Fashl'],
    correctIndex: 1,
    explanation:
      'Yaumul Hasyr adalah hari berkumpulnya seluruh manusia di Padang Mahsyar setelah dibangkitkan dari kubur.',
  },
  {
    id: 9,
    competency: 'Kandungan Q.S. Az-Zalzalah: 7–8',
    question: 'Pesan utama dari Q.S. Az-Zalzalah ayat 7–8 bagi seorang pelajar muslim dalam kehidupan sehari-hari adalah...',
    arabicSnippet: 'فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',
    options: [
      'Hanya amal ibadah besar saja yang dicatat oleh malaikat',
      'Kebaikan atau keburukan sekecil apa pun pasti akan mendapat balasan',
      'Kesalahan kecil di sekolah tidak berpengaruh terhadap catatan akhirat',
      'Manusia bebas berbuat sesuka hati selama tidak diketahui orang lain',
    ],
    correctIndex: 1,
    explanation:
      'Lafal "mitsqāla dzarratin" berarti seberat zarah (partikel paling kecil). Artinya, tidak ada kebaikan atau keburukan sekecil apa pun yang luput dari balasan Allah.',
  },
  {
    id: 10,
    competency: 'Malaikat & Tugasnya Terkait Hari Akhir',
    question: 'Malaikat yang bertugas meniup sangkakala pada hari kiamat sekaligus pada hari kebangkitan adalah...',
    options: ['Malaikat Jibril', 'Malaikat Izrail', 'Malaikat Israfil', 'Malaikat Malik'],
    correctIndex: 2,
    explanation:
      'Malaikat Israfil bertugas meniup sangkakala (ash-shur) atas perintah Allah Swt., baik tiupan kehancuran maupun tiupan kebangkitan.',
  },
  {
    id: 11,
    competency: 'Perilaku Cerminan Iman kepada Hari Akhir',
    question:
      'Andi menemukan kunci motor milik guru tertinggal di parkiran sekolah dan segera menyerahkannya ke ruang tata usaha meskipun suasana sedang sepi. Sikap Andi mencerminkan perilaku...',
    options: [
      'Riya dan ingin dipuji guru',
      'Muraqabah (merasa diawasi Allah) dan jujur karena meyakini Yaumul Hisab',
      'Takut terhadap peraturan sekolah semata',
      'Pesimis menghadapi masa depan',
    ],
    correctIndex: 1,
    explanation:
      'Orang yang beriman kepada hari akhir memiliki kesadaran muraqabah (selalu diawasi Allah) sehingga berbuat jujur dan amanah walaupun tidak ada manusia yang melihat.',
  },
  {
    id: 12,
    competency: 'Hikmah Iman kepada Hari Akhir',
    question:
      'Berikut ini yang BUKAN termasuk hikmah beriman kepada hari akhir bagi siswa SMP kelas IX adalah...',
    options: [
      'Rajin beribadah dan semangat menuntut ilmu sebagai bekal amal saleh',
      'Menumbuhkan sikap tanggung jawab dan menjauhi perbuatan curang',
      'Meninggalkan seluruh kegiatan belajar di sekolah karena dunia akan hancur',
      'Bersikap sabar, optimis, dan berhati-hati dalam bertutur kata di media sosial',
    ],
    correctIndex: 2,
    explanation:
      'Iman kepada hari akhir tidak membuat seorang muslim pasif atau meninggalkan belajar/ikhtiar duniawi; justru mendorongnya bersungguh-sungguh menuntut ilmu dan beramal saleh sebagai bekal akhirat.',
  },
];
