export interface DokkaiToken {
  surface: string;
  reading: string;
  meaningId: string;
  pos: string;
}

export interface DokkaiStory {
  id: string;
  title: string;
  level: 'N5 (Tadoku)' | 'JFT-A2 (Kerja)' | 'N4 (Harian)';
  sourceStyle: string;
  paragraphs: DokkaiToken[][];
  question: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface KaiwaScenario {
  id: string;
  title: string;
  level: 'N5' | 'JFT-A2' | 'N4';
  partnerRole: string;
  situationId: string;
  openingJp: string;
  openingRomaji: string;
  openingId: string;
  suggestedReplies: Array<{ jp: string; romaji: string; id: string }>;
}

export interface ChoukaiExercise {
  id: string;
  title: string;
  level: 'N5' | 'JFT-A2' | 'N4';
  speakerGender: 'female' | 'male';
  audioText: string;
  transcriptJp: string;
  transcriptId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface ExamQuestion {
  id: string;
  section: 'Kosakata & Kanji' | 'Tata Bahasa' | 'Membaca (Dokkai)' | 'Mendengarkan (Choukai)';
  prompt: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface ExamPackage {
  id: 'JLPT_N5' | 'JLPT_N4' | 'JFT_BASIC_A2';
  title: string;
  durationMinutes: number;
  maxScore: number;
  passingScore: number;
  questions: ExamQuestion[];
}

export const DOKKAI_STORIES: DokkaiStory[] = [
  {
    id: 'dok-1',
    title: 'Pagi Pertama di Tokyo (Tadoku Pemula)',
    level: 'N5 (Tadoku)',
    sourceStyle: 'Adaptasi gaya Tadoku Free Books',
    paragraphs: [
      [
        { surface: '私', reading: 'わたし', meaningId: 'Saya', pos: 'Kata Ganti' },
        { surface: 'は', reading: 'は', meaningId: '(topik)', pos: 'Partikel' },
        { surface: 'インドネシア', reading: 'インドネシア', meaningId: 'Indonesia', pos: 'Kata Benda' },
        { surface: 'から', reading: 'から', meaningId: 'dari', pos: 'Partikel' },
        { surface: '来ました', reading: 'きました', meaningId: 'datang (lampau)', pos: 'Kata Kerja' },
        { surface: '。', reading: '', meaningId: '(titik)', pos: 'Tanda Baca' },
      ],
      [
        { surface: '今朝', reading: 'けさ', meaningId: 'Tadi pagi', pos: 'Waktu' },
        { surface: '、', reading: '', meaningId: '(koma)', pos: 'Tanda Baca' },
        { surface: '6時', reading: 'ろくじ', meaningId: 'Jam 6', pos: 'Waktu' },
        { surface: 'に', reading: 'に', meaningId: 'pada', pos: 'Partikel' },
        { surface: '起きました', reading: 'おきました', meaningId: 'bangun', pos: 'Kata Kerja' },
        { surface: '。', reading: '', meaningId: '(titik)', pos: 'Tanda Baca' },
        { surface: 'パン', reading: 'パン', meaningId: 'Roti', pos: 'Kata Benda' },
        { surface: 'と', reading: 'と', meaningId: 'dan', pos: 'Partikel' },
        { surface: 'コーヒー', reading: 'コーヒー', meaningId: 'Kopi', pos: 'Kata Benda' },
        { surface: 'を', reading: 'を', meaningId: '(objek)', pos: 'Partikel' },
        { surface: '食べました', reading: 'たべました', meaningId: 'makan', pos: 'Kata Kerja' },
        { surface: '。', reading: '', meaningId: '(titik)', pos: 'Tanda Baca' },
      ],
    ],
    question: 'Jam berapa penulis bangun tadi pagi?',
    options: ['Jam 5 pagi', 'Jam 6 pagi', 'Jam 7 pagi', 'Jam 8 pagi'],
    correctIndex: 1,
    explanationId: 'Pada kalimat kedua tertulis "今朝、6時に起きました" yang berarti bangun pada jam 6 pagi.',
  },
  {
    id: 'dok-2',
    title: 'Pengumuman Keselamatan Pabrik',
    level: 'JFT-A2 (Kerja)',
    sourceStyle: 'Format Pengumuman Kerja JFT-Basic A2',
    paragraphs: [
      [
        { surface: '明日', reading: 'あした', meaningId: 'Besok', pos: 'Waktu' },
        { surface: 'の', reading: 'の', meaningId: '(milik/dari)', pos: 'Partikel' },
        { surface: '午前9時', reading: 'ごぜんくじ', meaningId: 'Jam 9 pagi', pos: 'Waktu' },
        { surface: 'から', reading: 'から', meaningId: 'dari/mulai', pos: 'Partikel' },
        { surface: '工場', reading: 'こうじょう', meaningId: 'Pabrik', pos: 'Tempat' },
        { surface: 'で', reading: 'で', meaningId: 'di', pos: 'Partikel' },
        { surface: '安全点検', reading: 'あんぜんてんけん', meaningId: 'Pengecekan keselamatan', pos: 'Kata Benda' },
        { surface: 'が', reading: 'が', meaningId: '(subjek)', pos: 'Partikel' },
        { surface: 'あります', reading: 'あります', meaningId: 'ada', pos: 'Kata Kerja' },
        { surface: '。', reading: '', meaningId: '(titik)', pos: 'Tanda Baca' },
      ],
      [
        { surface: 'ヘルメット', reading: 'ヘルメット', meaningId: 'Helm pelindung', pos: 'Kata Benda' },
        { surface: 'と', reading: 'と', meaningId: 'dan', pos: 'Partikel' },
        { surface: '手袋', reading: 'てぶくろ', meaningId: 'Sarung tangan', pos: 'Kata Benda' },
        { surface: 'を', reading: 'を', meaningId: '(objek)', pos: 'Partikel' },
        { surface: '忘れないで', reading: 'わすれないで', meaningId: 'jangan lupa', pos: 'Kata Kerja' },
        { surface: 'ください', reading: 'ください', meaningId: 'tolong', pos: 'Ekspresi' },
        { surface: '。', reading: '', meaningId: '(titik)', pos: 'Tanda Baca' },
      ],
    ],
    question: 'Apa yang harus dibawa pekerja besok jam 9 pagi?',
    options: [
      'Buku catatan dan pulpen',
      'Helm pelindung dan sarung tangan',
      'Kartu absensi saja',
      'Sepatu olahraga',
    ],
    correctIndex: 1,
    explanationId: 'Pengumuman meminta pekerja agar tidak melupakan ヘルメット (helm) dan 手袋 (sarung tangan).',
  },
  {
    id: 'dok-3',
    title: 'Memo Jadwal Pemilahan Sampah Asrama',
    level: 'N4 (Harian)',
    sourceStyle: 'Kehidupan Asrama & Lingkungan N4',
    paragraphs: [
      [
        { surface: '燃えるゴミ', reading: 'もえるゴミ', meaningId: 'Sampah bisa dibakar', pos: 'Kata Benda' },
        { surface: 'は', reading: 'は', meaningId: '(topik)', pos: 'Partikel' },
        { surface: '火曜日', reading: 'かようび', meaningId: 'Hari Selasa', pos: 'Waktu' },
        { surface: 'と', reading: 'と', meaningId: 'dan', pos: 'Partikel' },
        { surface: '金曜日', reading: 'きんようび', meaningId: 'Hari Jumat', pos: 'Waktu' },
        { surface: 'の', reading: 'の', meaningId: 'pada', pos: 'Partikel' },
        { surface: '朝8時', reading: 'あさはちじ', meaningId: 'Jam 8 pagi', pos: 'Waktu' },
        { surface: 'まで', reading: 'まで', meaningId: 'paling lambat/sampai', pos: 'Partikel' },
        { surface: 'に', reading: 'に', meaningId: '(batas waktu)', pos: 'Partikel' },
        { surface: '出して', reading: 'だして', meaningId: 'keluarkan', pos: 'Kata Kerja' },
        { surface: 'ください', reading: 'ください', meaningId: 'tolong', pos: 'Ekspresi' },
        { surface: '。', reading: '', meaningId: '(titik)', pos: 'Tanda Baca' },
      ],
    ],
    question: 'Kapan batas waktu membuang sampah yang bisa dibakar (燃えるゴミ)?',
    options: [
      'Senin dan Kamis sebelum jam 9 pagi',
      'Selasa dan Jumat paling lambat jam 8 pagi',
      'Setiap hari jam 10 malam',
      'Hanya hari Minggu pagi',
    ],
    correctIndex: 1,
    explanationId: 'Tertulis 火曜日 (Selasa) dan 金曜日 (Jumat) paling lambat 朝8時までに (jam 8 pagi).',
  },
];

export const KAIWA_SCENARIOS: KaiwaScenario[] = [
  {
    id: 'kai-1',
    title: 'Perkenalan & Melapor ke Senpai di Pabrik',
    level: 'JFT-A2',
    partnerRole: 'Tanaka-senpai (Senior Pabrik)',
    situationId: 'Hari pertama kerja di lini produksi. Sapa senior dan tanyakan tugas Anda.',
    openingJp: 'おはようございます！今日からここで働きますね。お名前は何ですか？',
    openingRomaji: 'Ohayou gozaimasu! Kyou kara koko de hatarakimasu ne. Onamae wa nan desu ka?',
    openingId: 'Selamat pagi! Mulai hari ini bekerja di sini ya. Siapa nama Anda?',
    suggestedReplies: [
      { jp: 'おはようございます。アリです。よろしくお願いします。', romaji: 'Ohayou gozaimasu. Ari desu. Yoroshiku onegaishimasu.', id: 'Selamat pagi. Saya Ari. Mohon bimbingannya.' },
      { jp: 'すみません、今日の仕事を教えてもらえますか？', romaji: 'Sumimasen, kyou no shigoto o oshiete moraemasu ka?', id: 'Permisi, bisakah beritahu pekerjaan hari ini?' },
    ],
  },
  {
    id: 'kai-2',
    title: 'Belanja di Konbini (Minimarket Jepang)',
    level: 'N5',
    partnerRole: 'Kasir Konbini',
    situationId: 'Anda membeli bento dan kopi di kasir konbini.',
    openingJp: 'いらっしゃいませ！お弁当は温めますか？レジ袋はご利用ですか？',
    openingRomaji: 'Irasshaimase! Obentou wa atatamemasu ka? Rejibukuro wa goriyou desu ka?',
    openingId: 'Selamat datang! Apakah bentonya mau dihangatkan? Apakah perlu kantong plastik?',
    suggestedReplies: [
      { jp: 'はい、温めてください。袋はいりません。', romaji: 'Hai, atatamete kudasai. Fukuro wa irimasen.', id: 'Ya, tolong hangatkan. Kantong plastik tidak usah.' },
      { jp: 'すみません、PayPayでお願いします。', romaji: 'Sumimasen, PayPay de onegaishimasu.', id: 'Permisi, bayar pakai PayPay.' },
    ],
  },
  {
    id: 'kai-3',
    title: 'Berobat ke Klinik (Melaporkan Gejala)',
    level: 'N4',
    partnerRole: 'Resepsionis / Perawat Klinik',
    situationId: 'Anda merasa demam sejak tadi malam dan datang ke klinik dekat asrama.',
    openingJp: 'こんにちは。今日はどうしましたか？保険証はお持ちですか？',
    openingRomaji: 'Konnichiwa. Kyou wa dou shimashita ka? Hokenshou wa omochi desu ka?',
    openingId: 'Halo. Hari ini ada keluhan apa? Apakah membawa kartu asuransi kesehatan?',
    suggestedReplies: [
      { jp: '昨日から熱があって、喉が痛いです。', romaji: 'Kinou kara netsu ga atte, nodo ga itai desu.', id: 'Sejak kemarin saya demam dan tenggorokan sakit.' },
      { jp: 'はい、保険証を持ってきました。お願いします。', romaji: 'Hai, hokenshou o motte kimashita. Onegaishimasu.', id: 'Ya, saya membawa kartu asuransi. Tolong bantuannya.' },
    ],
  },
];

export const CHOUKAI_EXERCISES: ChoukaiExercise[] = [
  {
    id: 'cho-1',
    title: 'Jadwal Keberangkatan Bus Pabrik',
    level: 'N5',
    speakerGender: 'female',
    audioText: 'すみません、会社へ行くバスは何時ですか？7時15分です。乗り場は駅の北口ですよ。',
    transcriptJp: 'A: すみません、会社へ行くバスは何時ですか？\nB: 7時15分です。乗り場は駅の北口ですよ。',
    transcriptId: 'A: Permisi, bus menuju perusahaan jam berapa?\nB: Jam 7:15. Haltenya ada di Pintu Utara stasiun lho.',
    question: 'Di mana lokasi naik bus menuju perusahaan?',
    options: ['Pintu Selatan stasiun', 'Pintu Utara stasiun', 'Depan asrama', 'Dalam gedung kantor'],
    correctIndex: 1,
    explanationId: 'Pembicara B menyebutkan "乗り場は駅の北口ですよ" (Kitaguchi = Pintu Utara stasiun).',
  },
  {
    id: 'cho-2',
    title: 'Instruksi Perubahan Shift Lembur',
    level: 'JFT-A2',
    speakerGender: 'male',
    audioText: 'みなさん、今日の作業は4時に終わりますが、明日は注文が多いので、1時間残業をお願いします。',
    transcriptJp: 'みなさん、今日の作業は4時に終わりますが、明日は注文が多いので、1時間残業をお願いします。',
    transcriptId: 'Semuanya, pekerjaan hari ini selesai jam 4, tetapi karena besok pesanan banyak, mohon lembur 1 jam ya.',
    question: 'Mengapa besok ada lembur 1 jam?',
    options: ['Karena mesin rusak', 'Karena pesanan banyak', 'Karena ada rapat keselamatan', 'Karena ada pekerja yang libur'],
    correctIndex: 1,
    explanationId: 'Alasannya adalah "明日は注文が多いので" (karena besok pesanannya banyak).',
  },
  {
    id: 'cho-3',
    title: 'Janji Pertemuan dengan Rekan',
    level: 'N4',
    speakerGender: 'female',
    audioText: '雨ですから、駅の中で待ちましょう。3時に本屋の前でいいですか？はい、分かりました。',
    transcriptJp: 'A: 雨ですから、駅の中で待ちましょう。3時に本屋の前でいいですか？\nB: はい、分かりました。',
    transcriptId: 'A: Karena hujan, mari menunggu di dalam stasiun. Bagaimana kalau jam 3 di depan toko buku?\nB: Ya, dimengerti.',
    question: 'Di mana mereka sepakat untuk bertemu?',
    options: ['Di luar stasiun', 'Di depan toko buku di dalam stasiun', 'Di dalam kafe', 'Di halte bus'],
    correctIndex: 1,
    explanationId: 'Mereka sepakat bertemu di dalam stasiun, tepatnya di depan toko buku (本屋の前) jam 3.',
  },
];

export const EXAM_PACKAGES: Record<'JLPT_N5' | 'JLPT_N4' | 'JFT_BASIC_A2', ExamPackage> = {
  JLPT_N5: {
    id: 'JLPT_N5',
    title: 'Simulasi JLPT N5',
    durationMinutes: 20,
    maxScore: 180,
    passingScore: 80,
    questions: [
      {
        id: 'n5-q1', section: 'Kosakata & Kanji',
        prompt: 'Cara baca Kanji 「毎日」 yang benar adalah...',
        options: ['まいにち (mainichi)', 'まいあさ (maiasa)', 'きょう (kyou)', 'あした (ashita)'],
        correctIndex: 0,
        explanationId: '毎日 dibaca "mainichi" dan berarti setiap hari.',
      },
      {
        id: 'n5-q2', section: 'Tata Bahasa',
        prompt: '図書館（　）本を読みます。Partikel yang tepat adalah...',
        options: ['に', 'で', 'へ', 'を'],
        correctIndex: 1,
        explanationId: 'Membaca buku adalah aktivitas di lokasi, sehingga memakai partikel で.',
      },
      {
        id: 'n5-q3', section: 'Tata Bahasa',
        prompt: 'Bentuk Te (て形) dari kata kerja 「飲む (nomu)」 adalah...',
        options: ['のみて', 'のんで', 'のって', 'のむて'],
        correctIndex: 1,
        explanationId: 'Kata kerja Golongan 1 berakhiran -mu berubah menjadi -nde (のんで).',
      },
      {
        id: 'n5-q4', section: 'Membaca (Dokkai)',
        prompt: 'Bacaan: 「田中さんは6時に起きます。7時に朝ご飯を食べます。8時に会社へ行きます。」 — Jam berapa Pak Tanaka pergi ke perusahaan?',
        options: ['Jam 6', 'Jam 7', 'Jam 8', 'Jam 9'],
        correctIndex: 2,
        explanationId: 'Tertulis "8時に会社へ行きます" (Pergi ke perusahaan jam 8).',
      },
      {
        id: 'n5-q5', section: 'Mendengarkan (Choukai)',
        prompt: 'Putar audio lalu jawab: Kapan toko buku libur?',
        audioText: 'この本屋は、水曜日が休みです。土曜日と日曜日は開いています。',
        options: ['Hari Rabu', 'Hari Sabtu', 'Hari Minggu', 'Setiap hari buka'],
        correctIndex: 0,
        explanationId: 'Audio menyebutkan "水曜日が休みです" (Hari Rabu libur).',
      },
    ],
  },
  JLPT_N4: {
    id: 'JLPT_N4',
    title: 'Simulasi JLPT N4',
    durationMinutes: 25,
    maxScore: 180,
    passingScore: 90,
    questions: [
      {
        id: 'n4-q1', section: 'Kosakata & Kanji',
        prompt: 'Arti dari kata 「報告 (houkoku)」 di lingkungan kerja adalah...',
        options: ['Beristirahat', 'Melapor / Laporan', 'Membersihkan', 'Lembur'],
        correctIndex: 1,
        explanationId: '報告 berarti melapor (bagian dari Hou-Ren-Sou).',
      },
      {
        id: 'n4-q2', section: 'Tata Bahasa',
        prompt: '私は日本へ（　）ことがあります。Isian yang tepat adalah...',
        options: ['行く', '行って', '行った', '行かない'],
        correctIndex: 2,
        explanationId: 'Pola pengalaman (~koto ga arimasu) selalu menggunakan kata kerja bentuk Ta (行った).',
      },
      {
        id: 'n4-q3', section: 'Tata Bahasa',
        prompt: '熱が（　）、今日は早く帰ります。',
        options: ['あるので', 'あるを', 'あるに', 'あるで'],
        correctIndex: 0,
        explanationId: 'ので digunakan untuk menyatakan alasan yang sopan ("Karena demam...").',
      },
      {
        id: 'n4-q4', section: 'Membaca (Dokkai)',
        prompt: 'Bacaan: 「マニュアルを読んでから、機械を動かしてください。」 — Apa yang harus dilakukan pertama kali?',
        options: ['Menyalakan mesin langsung', 'Membaca buku panduan terlebih dahulu', 'Memanggil manajer', 'Pulang ke asrama'],
        correctIndex: 1,
        explanationId: 'Pola ~てから berarti "setelah melakukan A, lakukan B". Jadi baca manual dulu.',
      },
      {
        id: 'n4-q5', section: 'Mendengarkan (Choukai)',
        prompt: 'Putar audio lalu jawab: Apa yang diminta oleh pembicara?',
        audioText: '会議は3階ですが、エレベーターが修理中ですので、階段を使ってください。',
        options: ['Naik lift ke lantai 3', 'Menggunakan tangga karena lift sedang diperbaiki', 'Membatalkan rapat', 'Menunggu di lantai 1'],
        correctIndex: 1,
        explanationId: 'Audio mengatakan lift sedang diperbaiki (修理中) sehingga diminta memakai tangga (階段).',
      },
    ],
  },
  JFT_BASIC_A2: {
    id: 'JFT_BASIC_A2',
    title: 'Simulasi JFT-Basic A2 (Skala 0-250)',
    durationMinutes: 25,
    maxScore: 250,
    passingScore: 200,
    questions: [
      {
        id: 'jft-q1', section: 'Kosakata & Kanji',
        prompt: 'Di papan pabrik tertulis 「安全第一」. Apa artinya?',
        options: ['Kecepatan utama', 'Utamakan keselamatan', 'Dilarang masuk', 'Jam istirahat'],
        correctIndex: 1,
        explanationId: '安全第一 (Anzen Daiichi) berarti Keselamatan Nomor Satu / Utamakan Keselamatan.',
      },
      {
        id: 'jft-q2', section: 'Tata Bahasa',
        prompt: '作業が（　）、道具を片付けてください。',
        options: ['終わったら', '終わるから', '終わって', '終わるのに'],
        correctIndex: 0,
        explanationId: '終わったら berarti "setelah selesai bekerja".',
      },
      {
        id: 'jft-q3', section: 'Membaca (Dokkai)',
        prompt: 'Pesan Line Senpai: 「明日は9時からではなく、8時半から作業が始まります。遅れないでください。」 — Jam berapa kerja dimulai besok?',
        options: ['Jam 8:00', 'Jam 8:30', 'Jam 9:00', 'Jam 9:30'],
        correctIndex: 1,
        explanationId: 'Tertulis bukan jam 9 (9時からではなく), melainkan mulai jam 8:30 (8時半から).',
      },
      {
        id: 'jft-q4', section: 'Tata Bahasa',
        prompt: 'Kalimat paling sopan untuk meminta rekan mengulangi penjelasan:',
        options: ['もう一度言って。', 'もう一度説明してもらえますか。', '説明しろ。', '分からないよ。'],
        correctIndex: 1,
        explanationId: '「～てもらえますか」 adalah bentuk permohonan sopan standar di tempat kerja.',
      },
      {
        id: 'jft-q5', section: 'Mendengarkan (Choukai)',
        prompt: 'Putar audio lalu jawab: Apa yang harus dilakukan terhadap sampah botol plastik (ペットボトル)?',
        audioText: 'ペットボトルは、キャップとラベルを取って、中を洗ってから捨ててください。',
        options: [
          'Langsung buang ke tempat sampah biasa',
          'Lepas tutup dan label, cuci bagian dalamnya lalu buang',
          'Bakar di luar asrama',
          'Simpan di loker kerja',
        ],
        correctIndex: 1,
        explanationId: 'Audio menginstruksikan melepas tutup (キャップ) & label (ラベル), lalu mencuci bagian dalamnya (中を洗って).',
      },
    ],
  },
};
