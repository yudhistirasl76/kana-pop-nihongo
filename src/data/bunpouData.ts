export interface GrammarPattern {
  id: string;
  level: 'N5' | 'N4' | 'JFT-A2';
  title: string;
  formula: string;
  meaningId: string;
  explanationId: string;
  workTip: string;
  examples: Array<{
    jp: string;
    reading: string;
    id: string;
  }>;
}

export interface ParticleExercise {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  romajiHint: string;
  meaningId: string;
  correctParticle: string;
  options: string[];
  explanationId: string;
}

export interface VerbConjugationItem {
  id: string;
  dictForm: string;
  reading: string;
  meaningId: string;
  group: 'Gol 1 (Godan)' | 'Gol 2 (Ichidan)' | 'Gol 3 (Irregular)';
  forms: {
    jisho: string;
    masu: string;
    nai: string;
    te: string;
    ta: string;
    kanou: string;
    ikou: string;
  };
}

export const GRAMMAR_PATTERNS: GrammarPattern[] = [
  {
    id: 'bp-01',
    level: 'N5',
    title: 'Pola Identitas: [A] wa [B] desu',
    formula: '[Kata Benda A] は [Kata Benda B] です',
    meaningId: '[A] adalah [B]',
    explanationId: 'Partikel は (dibaca "wa") menandai topik kalimat. です (desu) menutup kalimat secara sopan (Teineigo).',
    workTip: 'Wajib dipakai saat jikoshoukai (perkenalan diri) di hari pertama masuk pabrik atau kantor.',
    examples: [
      { jp: '私は学生です。', reading: 'わたしは がくせいです。', id: 'Saya adalah pelajar.' },
      { jp: '田中さんはエンジニアです。', reading: 'たなかさんは エンジニアです。', id: 'Pak Tanaka adalah seorang insinyur.' },
    ],
  },
  {
    id: 'bp-02',
    level: 'N5',
    title: 'Pola Objek & Kata Kerja: [Benda] o [Kata Kerja]',
    formula: '[Kata Benda] を [Kata Kerja Transitive]',
    meaningId: 'Melakukan [Kata Kerja] terhadap [Benda]',
    explanationId: 'Partikel を (dibaca "o") menandai objek langsung yang dikenai tindakan oleh kata kerja.',
    workTip: 'Hati-hati jangan tertukar dengan が atau は. Objek tindakan selalu memakai を.',
    examples: [
      { jp: '本を読みます。', reading: 'ほんを よみます。', id: 'Membaca buku.' },
      { jp: '手袋をつけます。', reading: 'てぶくろを つけます。', id: 'Memakai sarung tangan.' },
    ],
  },
  {
    id: 'bp-03',
    level: 'N5',
    title: 'Pola Tempat Aktivitas: [Tempat] de [Kata Kerja]',
    formula: '[Tempat] で [Kata Kerja]',
    meaningId: 'Melakukan [Kata Kerja] di [Tempat]',
    explanationId: 'Partikel で (de) menandai lokasi terjadinya suatu aksi atau aktivitas aktif (berbeda dengan に yang menandai keberadaan statis).',
    workTip: 'Gunakan で untuk "bekerja di pabrik" (工場で働きます) atau "makan di kantin" (食堂で食べます).',
    examples: [
      { jp: '図書館で勉強します。', reading: 'としょかんで べんきょうします。', id: 'Belajar di perpustakaan.' },
      { jp: '工場で部品を作ります。', reading: 'こうじょうで ぶひんを つくります。', id: 'Membuat komponen di pabrik.' },
    ],
  },
  {
    id: 'bp-04',
    level: 'N5',
    title: 'Pola Arah Tujuan: [Tempat] e ikimasu / kimasu / kaerimasu',
    formula: '[Tempat] へ 行きます・来ます・帰ります',
    meaningId: 'Pergi / Datang / Pulang ke [Tempat]',
    explanationId: 'Partikel へ (dibaca "e") menunjukkan arah tujuan perpindahan tempat. Bisa juga memakai に.',
    workTip: 'Sangat sering muncul di percakapan jadwal shift dan perjalanan ke kantor.',
    examples: [
      { jp: '日本へ行きます。', reading: 'にほんへ いきます。', id: 'Pergi ke Jepang.' },
      { jp: '6時に寮へ帰ります。', reading: '6じに りょうへ かえります。', id: 'Jam 6 pulang ke asrama.' },
    ],
  },
  {
    id: 'bp-05',
    level: 'N5',
    title: 'Pola Alat & Transportasi: [Alat] de [Kata Kerja]',
    formula: '[Alat / Kendaraan] で [Kata Kerja]',
    meaningId: 'Melakukan sesuatu menggunakan [Alat / Kendaraan]',
    explanationId: 'Selain lokasi aksi, partikel で juga berarti "menggunakan" alat, bahasa, atau sarana transportasi.',
    workTip: 'Contoh kerja: "フォークリフトで運びます" (Mengangkut menggunakan forklift).',
    examples: [
      { jp: '電車で会社へ行きます。', reading: 'でんしゃで かいしゃへ いきます。', id: 'Pergi ke perusahaan naik kereta.' },
      { jp: '日本語で話しましょう。', reading: 'にほんごで はなしましょう。', id: 'Mari berbicara menggunakan bahasa Jepang.' },
    ],
  },
  {
    id: 'bp-06',
    level: 'N5',
    title: 'Pola Permintaan Sopan: [Kata Kerja Bentuk Te] + kudasai',
    formula: '[V-て] ください',
    meaningId: 'Tolong lakukan [Kata Kerja]',
    explanationId: 'Mengubah kata kerja ke bentuk Te (て) lalu menambahkan ください menjadi kalimat perintah atau instruksi yang sopan.',
    workTip: 'Instruksi senpai atau supervisor hampir selalu memakai pola ~てください.',
    examples: [
      { jp: 'ここに名前を書いてください。', reading: 'ここに なまえを かいて ください。', id: 'Tolong tulis nama di sini.' },
      { jp: 'もう一度言ってください。', reading: 'もういちど いって ください。', id: 'Tolong katakan sekali lagi.' },
    ],
  },
  {
    id: 'bp-07',
    level: 'N5',
    title: 'Pola Sedang Berlangsung: [V-te] + imasu',
    formula: '[V-て] います',
    meaningId: 'Sedang melakukan ... / Keadaan berlanjut',
    explanationId: 'Menunjukkan aksi yang sedang terjadi saat ini atau status pekerjaan/tempat tinggal yang berlanjut.',
    workTip: 'Dipakai untuk menjawab pertanyaan "Apa pekerjaanmu sekarang?" -> 工場で働いています.',
    examples: [
      { jp: '今、機械を確認しています。', reading: 'いま、きかいを かくにんしています。', id: 'Sekarang sedang mengecek mesin.' },
      { jp: '大阪に住んでいます。', reading: 'おおさかに すんでいます。', id: 'Saya tinggal di Osaka.' },
    ],
  },
  {
    id: 'bp-08',
    level: 'N5',
    title: 'Pola Larangan: [V-te] wa ikemasen',
    formula: '[V-て] はいけません',
    meaningId: 'Tidak boleh melakukan ...',
    explanationId: 'Menyatakan larangan atau aturan yang tidak boleh dilanggar.',
    workTip: 'Sering tertulis di papan peringatan pabrik, asrama, dan klinik.',
    examples: [
      { jp: 'ここで写真を撮ってはいけません。', reading: 'ここで しゃしんを とっては いけません。', id: 'Tidak boleh mengambil foto di sini.' },
      { jp: '危ないですから、触ってはいけません。', reading: 'あぶないですから、さわっては いけません。', id: 'Karena berbahaya, tidak boleh disentuh.' },
    ],
  },
  {
    id: 'bp-09',
    level: 'N5',
    title: 'Pola Kewajiban: [V-nai] + nakereba narimasen',
    formula: '[V-ない (tanpa い)] なければなりません',
    meaningId: 'Harus melakukan ...',
    explanationId: 'Menyatakan kewajiban yang harus dilakukan sesuai aturan.',
    workTip: 'Dalam percakapan santai kerja sering disingkat menjadi ~なきゃ (nakya).',
    examples: [
      { jp: '毎日、日報を書かなければなりません。', reading: 'まいにち、にっぽうを かかなければ なりません。', id: 'Setiap hari harus menulis laporan harian.' },
      { jp: 'マスクをつけなければなりません。', reading: 'マスクを つけなければ なりません。', id: 'Harus memakai masker.' },
    ],
  },
  {
    id: 'bp-10',
    level: 'N5',
    title: 'Pola Rentang Waktu: [A] kara [B] made',
    formula: '[Waktu/Tempat A] から [Waktu/Tempat B] まで',
    meaningId: 'Dari [A] sampai [B]',
    explanationId: 'Partikel から menandai titik awal (dari), sedangkan まで menandai titik akhir (sampai).',
    workTip: 'Wajib dikuasai untuk membaca jadwal shift dan jam operasional toko/klinik.',
    examples: [
      { jp: '仕事は9時から5時までです。', reading: 'しごとは 9じから 5じまでです。', id: 'Kerja dari jam 9 sampai jam 5.' },
      { jp: '月曜日から金曜日まで働きます。', reading: 'げつようびから きんようびまで はたらきます。', id: 'Bekerja dari hari Senin sampai Jumat.' },
    ],
  },
  {
    id: 'bp-11',
    level: 'N4',
    title: 'Pola Pengalaman: [V-ta] koto ga arimasu',
    formula: '[V-た] ことがあります',
    meaningId: 'Pernah melakukan ...',
    explanationId: 'Menggunakan kata kerja bentuk lampau (Ta-kei) diikuti ことがあります untuk menceritakan pengalaman hidup.',
    workTip: 'Sangat sering ditanyakan saat interview kerja di Jepang.',
    examples: [
      { jp: '日本へ行ったことがあります。', reading: 'にほんへ いった ことが あります。', id: 'Saya pernah pergi ke Jepang.' },
      { jp: '寿司を作ったことがありますか。', reading: 'すしを つくった ことが ありますか。', id: 'Apakah Anda pernah membuat sushi?' },
    ],
  },
  {
    id: 'bp-12',
    level: 'N4',
    title: 'Pola Kemampuan: [V-kanou] / [KB] ga dekimasu',
    formula: '[V-potensial] / [Kata Benda] ができます',
    meaningId: 'Bisa / Mampu melakukan ...',
    explanationId: 'Untuk kemampuan, objek ditandai partikel が (ga), bukan を.',
    workTip: 'Gunakan pola ini saat menjelaskan skill kerja di CV atau interview.',
    examples: [
      { jp: '日本語が少し話せます。', reading: 'にほんごが すこし はなせます。', id: 'Saya bisa berbicara bahasa Jepang sedikit.' },
      { jp: 'パソコンの操作ができます。', reading: 'パソコンの そうさが できます。', id: 'Saya bisa mengoperasikan komputer.' },
    ],
  },
  {
    id: 'bp-13',
    level: 'N4',
    title: 'Pola Alasan Sopan: [Kalimat] node ...',
    formula: '[Bentuk Biasa / Kata Sifat-na + な] ので',
    meaningId: 'Karena ... (alasan halus)',
    explanationId: 'Mirip dengan から (karena), namun ので terasa lebih halus, objektif, dan sopan saat meminta izin.',
    workTip: 'Gunakan ので saat izin sakit atau terlambat ke atasan.',
    examples: [
      { jp: '熱があるので、今日休んでもいいですか。', reading: 'ねつが あるので、きょう やすんでも いいですか。', id: 'Karena demam, bolehkah hari ini saya libur?' },
      { jp: '電車が遅れたので、遅刻しました。', reading: 'でんしゃが おくれたので、ちこくしました。', id: 'Karena kereta terlambat, saya datang terlambat.' },
    ],
  },
  {
    id: 'bp-14',
    level: 'JFT-A2',
    title: 'Pola Syarat & Instruksi: [V-ta] ra ...',
    formula: '[V-た] ら、[Hasil / Tindakan]',
    meaningId: 'Jika / Setelah [V] selesai, maka ...',
    explanationId: 'Menyatakan kondisi "kalau" atau urutan "begitu selesai melakukan A, lakukan B".',
    workTip: 'Kunci memahami instruksi kerja bertahap di pabrik dan kaigo.',
    examples: [
      { jp: '仕事が終わったら、掃除してください。', reading: 'しごとが おわったら、そうじして ください。', id: 'Setelah pekerjaan selesai, tolong bersihkan.' },
      { jp: '分からなかったら、すぐ聞いてください。', reading: 'わからなかったら、すぐ きいて ください。', id: 'Jika tidak mengerti, segera tanyakan.' },
    ],
  },
  {
    id: 'bp-15',
    level: 'JFT-A2',
    title: 'Pola Permohonan Bantuan: [V-te] moraemasu ka',
    formula: '[V-て] もらえますか / いただけますか',
    meaningId: 'Bisakah Anda menolong saya untuk ...?',
    explanationId: 'Lebih halus daripada ~てください ketika meminta bantuan rekan kerja atau pegawai toko.',
    workTip: 'Menunjukkan sopan santun tingkat tinggi di lingkungan kerja Jepang.',
    examples: [
      { jp: 'もう一度教えてもらえますか。', reading: 'もういちど おしえて もらえますか。', id: 'Bisakah Anda mengajari saya sekali lagi?' },
      { jp: 'この荷物を持ってもらえますか。', reading: 'この にもつを もって もらえますか。', id: 'Bisakah Anda membawakan barang ini?' },
    ],
  },
];

export const PARTICLE_EXERCISES: ParticleExercise[] = [
  {
    id: 'pe-1', sentenceBefore: '私', sentenceAfter: 'インドネシア人です。',
    romajiHint: 'Watashi ___ Indonesia-jin desu.', meaningId: 'Saya adalah orang Indonesia.',
    correctParticle: 'は', options: ['は', 'が', 'を', 'に'],
    explanationId: 'Partikel は (wa) menandai topik utama kalimat.',
  },
  {
    id: 'pe-2', sentenceBefore: '食堂', sentenceAfter: '昼ご飯を食べます。',
    romajiHint: 'Shokudou ___ hirugohan o tabemasu.', meaningId: 'Makan siang di kantin.',
    correctParticle: 'で', options: ['に', 'で', 'へ', 'を'],
    explanationId: 'Partikel で (de) digunakan untuk tempat terjadinya suatu aktivitas (makan).',
  },
  {
    id: 'pe-3', sentenceBefore: '毎日、日本語', sentenceAfter: '勉強します。',
    romajiHint: 'Mainichi, Nihongo ___ benkyou shimasu.', meaningId: 'Setiap hari belajar bahasa Jepang.',
    correctParticle: 'を', options: ['は', 'が', 'を', 'で'],
    explanationId: 'Partikel を (o) menandai objek langsung dari kata kerja belajar.',
  },
  {
    id: 'pe-4', sentenceBefore: '朝6時', sentenceAfter: '起きます。',
    romajiHint: 'Asa roku-ji ___ okimasu.', meaningId: 'Bangun pada jam 6 pagi.',
    correctParticle: 'に', options: ['で', 'に', 'へ', 'と'],
    explanationId: 'Partikel に (ni) menandai titik waktu spesifik (jam 6).',
  },
  {
    id: 'pe-5', sentenceBefore: '友達', sentenceAfter: 'スーパーへ行きます。',
    romajiHint: 'Tomodachi ___ suupaa e ikimasu.', meaningId: 'Pergi ke supermarket bersama teman.',
    correctParticle: 'と', options: ['と', 'の', 'も', 'を'],
    explanationId: 'Partikel と (to) berarti "bersama dengan" orang lain.',
  },
  {
    id: 'pe-6', sentenceBefore: '8時', sentenceAfter: '5時まで働きます。',
    romajiHint: 'Hachi-ji ___ go-ji made hatarakimasu.', meaningId: 'Bekerja dari jam 8 sampai jam 5.',
    correctParticle: 'から', options: ['まで', 'から', 'に', 'の'],
    explanationId: 'Partikel から (kara) berarti "dari / mulai" sebagai pasangan まで (sampai).',
  },
  {
    id: 'pe-7', sentenceBefore: 'これ', sentenceAfter: '私のヘルメットです。',
    romajiHint: 'Kore wa watashi ___ herumetto desu.', meaningId: 'Ini adalah helm milik saya.',
    correctParticle: 'の', options: ['は', 'を', 'の', 'も'],
    explanationId: 'Partikel の (no) menyatakan kepemilikan (milik saya).',
  },
  {
    id: 'pe-8', sentenceBefore: '田中さん', sentenceAfter: '来ます。',
    romajiHint: 'Tanaka-san ___ kimasu.', meaningId: 'Pak Tanaka juga akan datang.',
    correctParticle: 'も', options: ['も', 'へ', 'で', 'を'],
    explanationId: 'Partikel も (mo) berarti "juga".',
  },
];

export const VERB_CONJUGATION_LIST: VerbConjugationItem[] = [
  {
    id: 'v-01', dictForm: '書く', reading: 'かく', meaningId: 'Menulis', group: 'Gol 1 (Godan)',
    forms: { jisho: 'かく', masu: 'かきます', nai: 'かかない', te: 'かいて', ta: 'かいた', kanou: 'かける', ikou: 'かこう' },
  },
  {
    id: 'v-02', dictForm: '飲む', reading: 'のむ', meaningId: 'Minum', group: 'Gol 1 (Godan)',
    forms: { jisho: 'のむ', masu: 'のみます', nai: 'のまない', te: 'のんで', ta: 'のんだ', kanou: 'のめる', ikou: 'のもう' },
  },
  {
    id: 'v-03', dictForm: '行く', reading: 'いく', meaningId: 'Pergi', group: 'Gol 1 (Godan)',
    forms: { jisho: 'いく', masu: 'いきます', nai: 'いかない', te: 'いって', ta: 'いった', kanou: 'いける', ikou: 'いこう' },
  },
  {
    id: 'v-04', dictForm: '話す', reading: 'はなす', meaningId: 'Berbicara', group: 'Gol 1 (Godan)',
    forms: { jisho: 'はなす', masu: 'はなします', nai: 'はなさない', te: 'はなして', ta: 'はなした', kanou: 'はなせる', ikou: 'はなそう' },
  },
  {
    id: 'v-05', dictForm: '待つ', reading: 'まつ', meaningId: 'Menunggu', group: 'Gol 1 (Godan)',
    forms: { jisho: 'まつ', masu: 'まちます', nai: 'またない', te: 'まって', ta: 'まった', kanou: 'まてる', ikou: 'まとう' },
  },
  {
    id: 'v-06', dictForm: '食べる', reading: 'たべる', meaningId: 'Makan', group: 'Gol 2 (Ichidan)',
    forms: { jisho: 'たべる', masu: 'たべます', nai: 'たべない', te: 'たべて', ta: 'たべた', kanou: 'たべられる', ikou: 'たべよう' },
  },
  {
    id: 'v-07', dictForm: '見る', reading: 'みる', meaningId: 'Melihat', group: 'Gol 2 (Ichidan)',
    forms: { jisho: 'みる', masu: 'みます', nai: 'みない', te: 'みて', ta: 'みた', kanou: 'みられる', ikou: 'みよう' },
  },
  {
    id: 'v-08', dictForm: '片付ける', reading: 'かたづける', meaningId: 'Merapikan', group: 'Gol 2 (Ichidan)',
    forms: { jisho: 'かたづける', masu: 'かたづけます', nai: 'かたづけない', te: 'かたづけて', ta: 'かたづけた', kanou: 'かたづけられる', ikou: 'かたづけよう' },
  },
  {
    id: 'v-09', dictForm: 'する', reading: 'する', meaningId: 'Melakukan', group: 'Gol 3 (Irregular)',
    forms: { jisho: 'する', masu: 'します', nai: 'しない', te: 'して', ta: 'した', kanou: 'できる', ikou: 'しよう' },
  },
  {
    id: 'v-10', dictForm: '来る', reading: 'くる', meaningId: 'Datang', group: 'Gol 3 (Irregular)',
    forms: { jisho: 'くる', masu: 'きます', nai: 'こない', te: 'きて', ta: 'きた', kanou: 'こられる', ikou: 'こよう' },
  },
];
