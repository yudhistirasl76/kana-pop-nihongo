export interface KotobaItem {
  id: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaningId: string;
  level: 'N5' | 'N4' | 'JFT-A2';
  category: 'Aktivitas Harian' | 'Tempat' | 'Kerja & Pabrik' | 'Kaigo & Klinik' | 'Restoran & Konbini' | 'Sifat & Waktu';
  pitchType: 'Heiban' | 'Atamadaka' | 'Nakadaka' | 'Odaka';
  pitchCurve: number[]; // Relative heights 0..1 per mora
  exampleJp: string;
  exampleReading: string;
  exampleId: string;
  practicalTip?: string;
}

export const KOTOBA_LIST: KotobaItem[] = [
  // Aktivitas Harian (N5)
  {
    id: 'k-01', kanji: '勉強', reading: 'べんきょう', romaji: 'benkyou', meaningId: 'Belajar',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8, 0.8],
    exampleJp: '毎日、日本語を勉強します。', exampleReading: 'まいにち、にほんごを べんきょうします。',
    exampleId: 'Setiap hari saya belajar bahasa Jepang.',
  },
  {
    id: 'k-02', kanji: '仕事', reading: 'しごと', romaji: 'shigoto', meaningId: 'Pekerjaan',
    level: 'N5', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8],
    exampleJp: '明日の仕事は朝8時からです。', exampleReading: 'あしたの しごとは あさ 8じからです。',
    exampleId: 'Pekerjaan besok dimulai dari jam 8 pagi.',
    practicalTip: 'Sering dipakai di wawancara Tokutei Ginou / JFT-Basic A2.',
  },
  {
    id: 'k-03', kanji: '会社', reading: 'かいしゃ', romaji: 'kaisha', meaningId: 'Perusahaan',
    level: 'N5', category: 'Tempat', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8],
    exampleJp: 'バスで会社へ行きます。', exampleReading: 'バスで かいしゃへ いきます。',
    exampleId: 'Saya pergi ke perusahaan naik bus.',
  },
  {
    id: 'k-04', kanji: '図書館', reading: 'としょかん', romaji: 'toshokan', meaningId: 'Perpustakaan',
    level: 'N5', category: 'Tempat', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.4, 0.3],
    exampleJp: '図書館で本を読みます。', exampleReading: 'としょかんで ほんを よみます。',
    exampleId: 'Saya membaca buku di perpustakaan.',
  },
  {
    id: 'k-05', kanji: '学生', reading: 'がくせい', romaji: 'gakusei', meaningId: 'Pelajar / Mahasiswa',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '私はインドネシアの学生です。', exampleReading: 'わたしは インドネシアの がくせいです。',
    exampleId: 'Saya adalah pelajar dari Indonesia.',
  },
  {
    id: 'k-06', kanji: '食べる', reading: 'たべる', romaji: 'taberu', meaningId: 'Makan',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.3],
    exampleJp: '食堂で昼ご飯を食べます。', exampleReading: 'しょくどうで ひるごはんを たべます。',
    exampleId: 'Saya makan siang di kantin.',
  },
  {
    id: 'k-07', kanji: '飲む', reading: 'のむ', romaji: 'nomu', meaningId: 'Minum',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3],
    exampleJp: '冷たいお茶を飲みます。', exampleReading: 'つめたい おちゃを のみます。',
    exampleId: 'Saya minum teh dingin.',
  },
  {
    id: 'k-08', kanji: '行く', reading: 'いく', romaji: 'iku', meaningId: 'Pergi',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Heiban', pitchCurve: [0.3, 0.8],
    exampleJp: '週末に東京へ行きます。', exampleReading: 'しゅうまつに とうきょうへ いきます。',
    exampleId: 'Pada akhir pekan saya pergi ke Tokyo.',
  },
  {
    id: 'k-09', kanji: '帰る', reading: 'かえる', romaji: 'kaeru', meaningId: 'Pulang',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3, 0.3],
    exampleJp: '6時に寮へ帰ります。', exampleReading: '6じに りょうへ かえります。',
    exampleId: 'Jam 6 saya pulang ke asrama.',
  },
  {
    id: 'k-10', kanji: '起きる', reading: 'おきる', romaji: 'okiru', meaningId: 'Bangun tidur',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.3],
    exampleJp: '毎朝6時に起きます。', exampleReading: 'まいあさ 6じに おきます。',
    exampleId: 'Setiap pagi saya bangun jam 6.',
  },
  {
    id: 'k-11', kanji: '寝る', reading: 'ねる', romaji: 'neru', meaningId: 'Tidur',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Heiban', pitchCurve: [0.3, 0.8],
    exampleJp: '11時に寝ます。', exampleReading: '11じに ねます。',
    exampleId: 'Saya tidur jam 11.',
  },
  {
    id: 'k-12', kanji: '見る', reading: 'みる', romaji: 'miru', meaningId: 'Melihat / Menonton',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3],
    exampleJp: 'マニュアルを見ます。', exampleReading: 'マニュアルを みます。',
    exampleId: 'Saya melihat buku panduan (manual).',
  },
  {
    id: 'k-13', kanji: '聞く', reading: 'きく', romaji: 'kiku', meaningId: 'Mendengar / Bertanya',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Heiban', pitchCurve: [0.3, 0.8],
    exampleJp: '先輩に聞きます。', exampleReading: 'せんぱいに ききます。',
    exampleId: 'Saya bertanya kepada senior (senpai).',
  },
  {
    id: 'k-14', kanji: '書く', reading: 'かく', romaji: 'kaku', meaningId: 'Menulis',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3],
    exampleJp: '日報を書きます。', exampleReading: 'にっぽうを かきます。',
    exampleId: 'Saya menulis laporan harian kerja.',
  },
  {
    id: 'k-15', kanji: '話す', reading: 'はなす', romaji: 'hanasu', meaningId: 'Berbicara',
    level: 'N5', category: 'Aktivitas Harian', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.3],
    exampleJp: 'ゆっくり話してください。', exampleReading: 'ゆっくり はなして ください。',
    exampleId: 'Tolong berbicara dengan pelan.',
  },
  // Tempat (N5 & JFT-A2)
  {
    id: 'k-16', kanji: '工場', reading: 'こうじょう', romaji: 'koujou', meaningId: 'Pabrik',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.3],
    exampleJp: '工場の中でヘルメットをかぶります。', exampleReading: 'こうじょうの なかで ヘルメットを かぶります。',
    exampleId: 'Di dalam pabrik memakai helm pelindung.',
  },
  {
    id: 'k-17', kanji: '駅', reading: 'えき', romaji: 'eki', meaningId: 'Stasiun',
    level: 'N5', category: 'Tempat', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3],
    exampleJp: '駅から歩いて5分です。', exampleReading: 'えきから あるいて 5ふんです。',
    exampleId: 'Jalan kaki 5 menit dari stasiun.',
  },
  {
    id: 'k-18', kanji: '病院', reading: 'びょういん', romaji: 'byouin', meaningId: 'Rumah Sakit / Klinik',
    level: 'N5', category: 'Kaigo & Klinik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '熱があるので病院へ行きます。', exampleReading: 'ねつが あるので びょういんへ いきます。',
    exampleId: 'Karena demam, saya pergi ke rumah sakit.',
  },
  {
    id: 'k-19', kanji: '銀行', reading: 'ぎんこう', romaji: 'ginkou', meaningId: 'Bank',
    level: 'N5', category: 'Tempat', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '銀行でお金を下ろします。', exampleReading: 'ぎんこうで おかねを おろします。',
    exampleId: 'Saya mengambil uang di bank.',
  },
  {
    id: 'k-20', kanji: '郵便局', reading: 'ゆうびんきょく', romaji: 'yuubinkyoku', meaningId: 'Kantor Pos',
    level: 'N5', category: 'Tempat', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.3, 0.3],
    exampleJp: '郵便局で荷物を送ります。', exampleReading: 'ゆうびんきょくで にもつを おくります。',
    exampleId: 'Saya mengirim paket di kantor pos.',
  },
  {
    id: 'k-21', kanji: '食堂', reading: 'しょくどう', romaji: 'shokudou', meaningId: 'Kantin / Ruang Makan',
    level: 'N5', category: 'Tempat', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '12時から食堂で休憩します。', exampleReading: '12じから しょくどうで きゅうけいします。',
    exampleId: 'Dari jam 12 beristirahat di kantin.',
  },
  {
    id: 'k-22', kanji: '寮', reading: 'りょう', romaji: 'ryou', meaningId: 'Asrama',
    level: 'N4', category: 'Tempat', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3],
    exampleJp: '会社の寮はきれいで静かです。', exampleReading: 'かいしゃの りょうは きれいで しずかです。',
    exampleId: 'Asrama perusahaan bersih dan tenang.',
  },
  // Kerja & Pabrik (JFT-Basic A2 & N4)
  {
    id: 'k-23', kanji: '安全', reading: 'あんぜん', romaji: 'anzen', meaningId: 'Keselamatan / Aman',
    level: 'JFT-A2', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '安全第一で作業しましょう。', exampleReading: 'あんぜんだいいちで さぎょうしましょう。',
    exampleId: 'Mari bekerja dengan mengutamakan keselamatan.',
    practicalTip: 'Slogan wajib di hampir semua pabrik Jepang: 安全第一 (Anzen Daiichi).',
  },
  {
    id: 'k-24', kanji: '確認', reading: 'かくにん', romaji: 'kakunin', meaningId: 'Konfirmasi / Pengecekan',
    level: 'JFT-A2', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '作業の前に必ず確認してください。', exampleReading: 'さぎょうの まえに かならず かくにんして ください。',
    exampleId: 'Sebelum bekerja, pastikan untuk selalu mengecek.',
  },
  {
    id: 'k-25', kanji: '報告', reading: 'ほうこく', romaji: 'houkoku', meaningId: 'Laporan / Melapor',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: 'ミスがあったらすぐ報告します。', exampleReading: 'ミスが あったら すぐ ほうこくします。',
    exampleId: 'Jika ada kesalahan, segera melapor.',
    practicalTip: 'Bagian dari budaya kerja Hou-Ren-Sou (報告・連絡・相談).',
  },
  {
    id: 'k-26', kanji: '連絡', reading: 'れんらく', romaji: 'renraku', meaningId: 'Menghubungi / Kabar',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '遅刻する時は連絡してください。', exampleReading: 'ちこくする ときは れんらくして ください。',
    exampleId: 'Saat akan terlambat, tolong hubungi kami.',
  },
  {
    id: 'k-27', kanji: '相談', reading: 'そうだん', romaji: 'soudan', meaningId: 'Konsultasi / Diskusi',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '分からないことは先輩に相談します。', exampleReading: 'わからない ことは せんぱいに そうだんします。',
    exampleId: 'Hal yang tidak dimengerti saya konsultasikan ke senior.',
  },
  {
    id: 'k-28', kanji: '掃除', reading: 'そうじ', romaji: 'souji', meaningId: 'Membersihkan / Bersih-bersih',
    level: 'N5', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8],
    exampleJp: '仕事の後で機械を掃除します。', exampleReading: 'しごとの あとで きかいを そうじします。',
    exampleId: 'Setelah bekerja, membersihkan mesin.',
  },
  {
    id: 'k-29', kanji: '片付ける', reading: 'かたづける', romaji: 'katazukeru', meaningId: 'Merapikan / Membereskan',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.8, 0.3],
    exampleJp: '道具を元の場所に片付けます。', exampleReading: 'どうぐを もとの ばしょに かたづけます。',
    exampleId: 'Merapikan peralatan ke tempat semula.',
  },
  {
    id: 'k-30', kanji: '残業', reading: 'ざんぎょう', romaji: 'zangyou', meaningId: 'Lembur',
    level: 'JFT-A2', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '今日は1時間残業があります。', exampleReading: 'きょうは 1じかん ざんぎょうが あります。',
    exampleId: 'Hari ini ada lembur 1 jam.',
  },
  {
    id: 'k-31', kanji: '休憩', reading: 'きゅうけい', romaji: 'kyuukei', meaningId: 'Istirahat',
    level: 'JFT-A2', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '10分間休憩しましょう。', exampleReading: '10ぷんかん きゅうけいしましょう。',
    exampleId: 'Mari istirahat selama 10 menit.',
  },
  {
    id: 'k-32', kanji: '注意', reading: 'ちゅうい', romaji: 'chuui', meaningId: 'Perhatian / Hati-hati',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3, 0.3],
    exampleJp: '足元に注意してください。', exampleReading: 'あしもとに ちゅういして ください。',
    exampleId: 'Harap berhati-hati dengan pijakan kaki Anda.',
  },
  {
    id: 'k-33', kanji: '手袋', reading: 'てぶくろ', romaji: 'tebukuro', meaningId: 'Sarung Tangan',
    level: 'JFT-A2', category: 'Kerja & Pabrik', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.3, 0.3],
    exampleJp: '作業用手袋をつけてください。', exampleReading: 'さぎょうよう てぶくろを つけて ください。',
    exampleId: 'Silakan pakai sarung tangan kerja.',
  },
  {
    id: 'k-34', kanji: '機械', reading: 'きかい', romaji: 'kikai', meaningId: 'Mesin',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.3],
    exampleJp: '機械の電源を切ります。', exampleReading: 'きかいの でんげんを きります。',
    exampleId: 'Mematikan daya mesin.',
  },
  // Kaigo & Klinik
  {
    id: 'k-35', kanji: '介護', reading: 'かいご', romaji: 'kaigo', meaningId: 'Perawatan Lansia',
    level: 'JFT-A2', category: 'Kaigo & Klinik', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3, 0.3],
    exampleJp: '介護の施設で働いています。', exampleReading: 'かいごの しせつで はたらいています。',
    exampleId: 'Saya bekerja di fasilitas perawatan lansia.',
  },
  {
    id: 'k-36', kanji: '薬', reading: 'くすり', romaji: 'kusuri', meaningId: 'Obat',
    level: 'N5', category: 'Kaigo & Klinik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8],
    exampleJp: '食後にこの薬を飲んでください。', exampleReading: 'しょくごに この くすりを のんで ください。',
    exampleId: 'Tolong minum obat ini setelah makan.',
  },
  {
    id: 'k-37', kanji: '熱', reading: 'ねつ', romaji: 'netsu', meaningId: 'Demam / Panas',
    level: 'N4', category: 'Kaigo & Klinik', pitchType: 'Odaka', pitchCurve: [0.3, 0.8],
    exampleJp: '朝から熱があります。', exampleReading: 'あさから ねつが あります。',
    exampleId: 'Dari pagi saya mengalami demam.',
  },
  {
    id: 'k-38', kanji: '痛い', reading: 'いたい', romaji: 'itai', meaningId: 'Sakit / Nyeri',
    level: 'N5', category: 'Kaigo & Klinik', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.3],
    exampleJp: '頭と喉が痛いです。', exampleReading: 'あたま と のどが いたいです。',
    exampleId: 'Kepala dan tenggorokan saya sakit.',
  },
  {
    id: 'k-39', kanji: '体調', reading: 'たいちょう', romaji: 'taichou', meaningId: 'Kondisi Tubuh',
    level: 'JFT-A2', category: 'Kaigo & Klinik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '体調が悪い時は無理しないでください。', exampleReading: 'たいちょうが わるい ときは むりしないで ください。',
    exampleId: 'Saat kondisi tubuh kurang baik, jangan memaksakan diri.',
  },
  {
    id: 'k-40', kanji: '車椅子', reading: 'くるまいす', romaji: 'kurumaisu', meaningId: 'Kursi Roda',
    level: 'JFT-A2', category: 'Kaigo & Klinik', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.3, 0.3],
    exampleJp: '車椅子をゆっくり押します。', exampleReading: 'くるまいすを ゆっくり おします。',
    exampleId: 'Mendorong kursi roda dengan perlahan.',
  },
  // Restoran & Konbini
  {
    id: 'k-41', kanji: '注文', reading: 'ちゅうもん', romaji: 'chuumon', meaningId: 'Pesanan / Memesan',
    level: 'JFT-A2', category: 'Restoran & Konbini', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: 'ご注文はお決まりですか。', exampleReading: 'ごちゅうもんは おきまりですか。',
    exampleId: 'Apakah pesanan Anda sudah ditentukan?',
  },
  {
    id: 'k-42', kanji: '会計', reading: 'かいけい', romaji: 'kaikei', meaningId: 'Pembayaran / Kasir',
    level: 'JFT-A2', category: 'Restoran & Konbini', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: 'お会計はあちらのレジです。', exampleReading: 'おかいけいは あちらの レジです。',
    exampleId: 'Pembayaran di kasir sebelah sana.',
  },
  {
    id: 'k-43', kanji: '袋', reading: 'ふくろ', romaji: 'fukuro', meaningId: 'Kantong / Tas Belanja',
    level: 'JFT-A2', category: 'Restoran & Konbini', pitchType: 'Odaka', pitchCurve: [0.3, 0.8, 0.8],
    exampleJp: 'レジ袋はご利用ですか。', exampleReading: 'レジぶくろは ごりようですか。',
    exampleId: 'Apakah Anda memerlukan kantong plastik kasir?',
    practicalTip: 'Pertanyaan paling sering terdengar di kasir konbini Jepang!',
  },
  {
    id: 'k-44', kanji: '温める', reading: 'あたためる', romaji: 'atatameru', meaningId: 'Menghangatkan',
    level: 'JFT-A2', category: 'Restoran & Konbini', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.8, 0.3],
    exampleJp: 'お弁当を温めますか。', exampleReading: 'おべんとうを あたためますか。',
    exampleId: 'Apakah bento-nya mau dihangatkan?',
  },
  {
    id: 'k-45', kanji: '予約', reading: 'よやく', romaji: 'yoyaku', meaningId: 'Reservasi / Pemesanan',
    level: 'N4', category: 'Restoran & Konbini', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8],
    exampleJp: '7時に2名で予約したいです。', exampleReading: '7じに 2めいで よやくしたいです。',
    exampleId: 'Saya ingin reservasi untuk 2 orang jam 7.',
  },
  {
    id: 'k-46', kanji: '美味しい', reading: 'おいしい', romaji: 'oishii', meaningId: 'Enak / Lezat',
    level: 'N5', category: 'Restoran & Konbini', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.3],
    exampleJp: 'このラーメンはとても美味しいです。', exampleReading: 'このラーメンは とても おいしいです。',
    exampleId: 'Ramen ini sangat enak.',
  },
  {
    id: 'k-47', kanji: '店員', reading: 'てんいん', romaji: 'tenin', meaningId: 'Pegawai Toko',
    level: 'N4', category: 'Restoran & Konbini', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '店員さんに場所を聞きました。', exampleReading: 'てんいんさんに ばしょを ききました。',
    exampleId: 'Saya bertanya lokasi barang kepada pegawai toko.',
  },
  // Sifat & Waktu (N5 & N4)
  {
    id: 'k-48', kanji: '忙しい', reading: 'いそがしい', romaji: 'isogashii', meaningId: 'Sibuk',
    level: 'N5', category: 'Sifat & Waktu', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.8, 0.3],
    exampleJp: '月曜日はいつも忙しいです。', exampleReading: 'げつようびは いつも いそがしいです。',
    exampleId: 'Hari Senin selalu sibuk.',
  },
  {
    id: 'k-49', kanji: '大変', reading: 'たいへん', romaji: 'taihen', meaningId: 'Berat / Melelahkan / Sulit',
    level: 'N5', category: 'Sifat & Waktu', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '覚えるのが大変ですね。', exampleReading: 'おぼえるのが たいへんですね。',
    exampleId: 'Menghafalnya cukup berat ya.',
  },
  {
    id: 'k-50', kanji: '便利', reading: 'べんり', romaji: 'benri', meaningId: 'Praktis',
    level: 'N5', category: 'Sifat & Waktu', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3, 0.3],
    exampleJp: 'スマホのアプリはとても便利です。', exampleReading: 'スマホの アプリは とても べんりです。',
    exampleId: 'Aplikasi smartphone sangat praktis.',
  },
  {
    id: 'k-51', kanji: '大丈夫', reading: 'だいじょうぶ', romaji: 'daijoubu', meaningId: 'Tidak apa-apa / Aman',
    level: 'N5', category: 'Sifat & Waktu', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.3, 0.3],
    exampleJp: 'はい、大丈夫です！', exampleReading: 'はい、だいじょうぶです！',
    exampleId: 'Ya, tidak apa-apa!',
  },
  {
    id: 'k-52', kanji: '約束', reading: 'やくそく', romaji: 'yakusoku', meaningId: 'Janji',
    level: 'N4', category: 'Sifat & Waktu', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '約束の時間を守ります。', exampleReading: 'やくそくの じかんを まもります。',
    exampleId: 'Menepati waktu janji.',
  },
  {
    id: 'k-53', kanji: '準備', reading: 'じゅんび', romaji: 'junbi', meaningId: 'Persiapan',
    level: 'N4', category: 'Sifat & Waktu', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3, 0.3],
    exampleJp: '試験の準備をしています。', exampleReading: 'しけんの じゅんびを しています。',
    exampleId: 'Saya sedang melakukan persiapan ujian.',
  },
  {
    id: 'k-54', kanji: '経験', reading: 'けいけん', romaji: 'keiken', meaningId: 'Pengalaman',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '日本で働く経験があります。', exampleReading: 'にほん で はたらく けいけんが あります。',
    exampleId: 'Saya memiliki pengalaman bekerja di Jepang.',
  },
  {
    id: 'k-55', kanji: '運転', reading: 'うんてん', romaji: 'unten', meaningId: 'Mengemudi',
    level: 'N4', category: 'Aktivitas Harian', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: 'フォークリフトを運転します。', exampleReading: 'フォークリフトを うんてんします。',
    exampleId: 'Mengemudikan forklift.',
  },
  {
    id: 'k-56', kanji: '説明', reading: 'せつめい', romaji: 'setsumei', meaningId: 'Penjelasan',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: 'もう一度説明してもらえますか。', exampleReading: 'もういちど せつめいして もらえますか。',
    exampleId: 'Bisakah Anda menjelaskannya sekali lagi?',
  },
  {
    id: 'k-57', kanji: 'ゴミ分別', reading: 'ごみぶんべつ', romaji: 'gomi bunbetsu', meaningId: 'Pemilahan Sampah',
    level: 'JFT-A2', category: 'Aktivitas Harian', pitchType: 'Nakadaka', pitchCurve: [0.3, 0.8, 0.8, 0.8, 0.3],
    exampleJp: '燃えるゴミと資源ゴミを分別します。', exampleReading: 'もえるゴミと しげんゴミを ぶんべつします。',
    exampleId: 'Memilah sampah yang bisa dibakar dan sampah daur ulang.',
    practicalTip: 'Aturan pemilahan sampah di Jepang sangat ketat dan sering keluar di JFT-Basic A2.',
  },
  {
    id: 'k-58', kanji: '電車', reading: 'でんしゃ', romaji: 'densha', meaningId: 'Kereta Listrik',
    level: 'N5', category: 'Tempat', pitchType: 'Heiban', pitchCurve: [0.3, 0.8, 0.8, 0.8],
    exampleJp: '電車が遅延しています。', exampleReading: 'でんしゃが ちえんしています。',
    exampleId: 'Kereta sedang mengalami keterlambatan.',
  },
  {
    id: 'k-59', kanji: '給料', reading: 'きゅうりょう', romaji: 'kyuuryou', meaningId: 'Gaji',
    level: 'JFT-A2', category: 'Kerja & Pabrik', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3, 0.3, 0.3],
    exampleJp: '毎月25日に給料が振り込まれます。', exampleReading: 'まいつき 25にちに きゅうりょうが ふりこまれます。',
    exampleId: 'Setiap bulan tanggal 25 gaji ditransfer.',
  },
  {
    id: 'k-60', kanji: '挨拶', reading: 'あいさつ', romaji: 'aisatsu', meaningId: 'Salam / Sapaan',
    level: 'N4', category: 'Kerja & Pabrik', pitchType: 'Atamadaka', pitchCurve: [0.85, 0.3, 0.3, 0.3],
    exampleJp: '朝は元気よく挨拶しましょう。', exampleReading: 'あさは げんきよく あいさつしましょう。',
    exampleId: 'Di pagi hari mari menyapa dengan penuh semangat.',
  },
];
