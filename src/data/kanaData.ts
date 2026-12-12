export interface KanaChar {
  char: string;
  romaji: string;
  row: string;
  type: 'hiragana' | 'katakana';
  strokes: string[]; // SVG paths in 0 0 100 100 viewBox
  tip: string;
}

export const HIRAGANA_LIST: KanaChar[] = [
  // A-row
  { char: 'あ', romaji: 'a', row: 'a', type: 'hiragana', strokes: ['M22 30 H75', 'M48 16 V78', 'M68 42 C66 74 34 86 24 72 C18 62 34 46 62 48 C82 50 86 72 64 82'], tip: 'Ucapkan "a" terbuka seperti pada kata "apa".' },
  { char: 'い', romaji: 'i', row: 'a', type: 'hiragana', strokes: ['M28 24 C26 54 32 76 44 74', 'M68 28 C74 44 76 60 72 72'], tip: 'Dua goresan vertikal melengkung, kiri lebih panjang.' },
  { char: 'う', romaji: 'u', row: 'a', type: 'hiragana', strokes: ['M42 18 L58 24', 'M28 42 C48 30 74 38 70 60 C66 78 46 84 36 86'], tip: 'Bibir rileks, tidak terlalu memonyong seperti "u" Indonesia.' },
  { char: 'え', romaji: 'e', row: 'a', type: 'hiragana', strokes: ['M40 18 L60 24', 'M26 42 H66 L30 78 C44 68 58 76 74 78'], tip: 'Seperti huruf "e" pada kata "enak".' },
  { char: 'お', romaji: 'o', row: 'a', type: 'hiragana', strokes: ['M22 34 H64', 'M44 18 V74 C44 84 26 84 26 70 C26 56 56 46 72 56 C82 62 78 78 62 82', 'M70 24 L80 34'], tip: 'Jangan lupa titik kecil di kanan atas pada goresan ketiga.' },
  // K-row
  { char: 'か', romaji: 'ka', row: 'ka', type: 'hiragana', strokes: ['M20 38 C42 32 54 38 50 66 C48 78 40 80 34 74', 'M42 18 L30 80', 'M68 28 L82 48'], tip: 'Goresan pertama melengkung ke bawah, lalu garis miring, lalu titik kanan.' },
  { char: 'き', romaji: 'ki', row: 'ka', type: 'hiragana', strokes: ['M26 32 H70', 'M24 50 H72', 'M44 16 L58 62', 'M32 70 C40 82 62 84 72 78'], tip: 'Dua garis horizontal, satu garis miring, dan lengkungan bawah.' },
  { char: 'く', romaji: 'ku', row: 'ka', type: 'hiragana', strokes: ['M62 18 L30 50 L64 84'], tip: 'Satu goresan tajam seperti paruh burung.' },
  { char: 'け', romaji: 'ke', row: 'ka', type: 'hiragana', strokes: ['M28 22 C24 50 26 72 32 82', 'M46 40 H78', 'M64 20 V68 C64 78 54 84 46 86'], tip: 'Tiga goresan: kiri vertikal, kanan horizontal, lalu vertikal melengkung.' },
  { char: 'こ', romaji: 'ko', row: 'ka', type: 'hiragana', strokes: ['M30 30 C48 26 64 28 70 36', 'M28 66 C40 78 60 78 74 72'], tip: 'Dua goresan horizontal melengkung atas dan bawah.' },
  // S-row
  { char: 'さ', romaji: 'sa', row: 'sa', type: 'hiragana', strokes: ['M26 34 H74', 'M44 18 L60 58', 'M30 68 C40 82 60 84 70 78'], tip: 'Mirip "ki" namun hanya memiliki satu garis horizontal.' },
  { char: 'し', romaji: 'shi', row: 'sa', type: 'hiragana', strokes: ['M36 20 V64 C36 82 62 84 76 66'], tip: 'Dibaca "shi" (lembut), bukan "si". Satu goresan berbentuk kail.' },
  { char: 'す', romaji: 'su', row: 'sa', type: 'hiragana', strokes: ['M20 34 H78', 'M56 16 V58 C56 68 40 68 40 56 C40 44 58 46 58 66 C58 78 48 86 38 88'], tip: 'Ucapkan "su" ringan. Jangan tertukar dengan "tsu" (つ).' },
  { char: 'せ', romaji: 'se', row: 'sa', type: 'hiragana', strokes: ['M20 44 H80', 'M62 20 V58 C62 66 54 66 50 62', 'M36 24 V72 C36 82 54 84 74 80'], tip: 'Garis horizontal dulu, lalu kanan, lalu kiri.' },
  { char: 'そ', romaji: 'so', row: 'sa', type: 'hiragana', strokes: ['M32 24 H64 L28 52 H74 C50 58 42 78 66 84'], tip: 'Satu goresan berkesinambungan.' },
  // T-row
  { char: 'た', romaji: 'ta', row: 'ta', type: 'hiragana', strokes: ['M22 34 H56', 'M40 18 L28 80', 'M54 50 H76', 'M54 72 C62 80 74 80 80 76'], tip: 'Terdiri dari 4 goresan tegas.' },
  { char: 'ち', romaji: 'chi', row: 'ta', type: 'hiragana', strokes: ['M24 32 H70', 'M46 18 L36 58 C54 46 74 52 70 70 C66 82 48 84 36 82'], tip: 'Dibaca "chi" seperti "cici". Jangan tertukar dengan "sa" atau angka 5.' },
  { char: 'つ', romaji: 'tsu', row: 'ta', type: 'hiragana', strokes: ['M20 38 C50 24 80 34 76 58 C72 74 52 80 36 80'], tip: 'Bunyi "tsu" tajam (t+su). Versi kecil (っ) menggandakan konsonan berikutnya.' },
  { char: 'て', romaji: 'te', row: 'ta', type: 'hiragana', strokes: ['M24 30 H76 C50 42 42 74 68 82'], tip: 'Satu goresan melengkung dari kiri atas.' },
  { char: 'と', romaji: 'to', row: 'ta', type: 'hiragana', strokes: ['M38 20 L48 54', 'M72 36 C44 48 30 66 44 78 C56 84 70 80 76 76'], tip: 'Dua goresan: miring pendek lalu lengkungan.' },
  // N-row
  { char: 'な', romaji: 'na', row: 'na', type: 'hiragana', strokes: ['M22 34 H54', 'M38 18 L26 70', 'M64 32 L78 44', 'M60 52 V74 C60 82 42 82 42 72 C42 64 62 66 76 78'], tip: 'Empat goresan, bagian bawah membentuk simpul kecil.' },
  { char: 'に', romaji: 'ni', row: 'na', type: 'hiragana', strokes: ['M28 22 C24 48 26 72 32 82', 'M48 34 H74', 'M46 68 C54 78 68 78 78 72'], tip: 'Mirip huruf "ko" di sebelah kanan garis vertikal.' },
  { char: 'ぬ', romaji: 'nu', row: 'na', type: 'hiragana', strokes: ['M32 22 C30 48 34 68 42 78', 'M58 20 C54 48 36 74 24 72 C18 68 24 44 54 44 C76 44 82 68 70 78 C62 84 54 76 62 70'], tip: 'Memiliki simpul ekor di kanan bawah.' },
  { char: 'ね', romaji: 'ne', row: 'na', type: 'hiragana', strokes: ['M34 18 V84', 'M20 40 H46 L22 66 C42 44 74 36 74 64 C74 78 60 84 54 76 C50 70 62 66 78 76'], tip: 'Garis vertikal lurus, lalu zig-zag dan simpul.' },
  { char: 'の', romaji: 'no', row: 'na', type: 'hiragana', strokes: ['M52 24 C46 56 32 74 24 68 C16 58 26 28 54 28 C78 28 84 60 60 80'], tip: 'Partikel kepemilikan paling sering muncul! Satu goresan spiral.' },
  // H-row
  { char: 'は', romaji: 'ha', row: 'ha', type: 'hiragana', strokes: ['M28 22 C24 50 26 72 32 82', 'M44 36 H76', 'M64 20 V72 C64 82 46 82 46 72 C46 64 66 68 78 78'], tip: 'Sebagai partikel subjek/topik, huruf は dibaca "wa".' },
  { char: 'ひ', romaji: 'hi', row: 'ha', type: 'hiragana', strokes: ['M22 34 H44 C30 56 38 80 56 80 C74 80 78 54 68 32 L80 48'], tip: 'Satu goresan besar seperti senyuman.' },
  { char: 'ふ', romaji: 'fu', row: 'ha', type: 'hiragana', strokes: ['M44 18 L56 26', 'M44 40 C56 54 58 72 42 78', 'M22 54 L30 68', 'M70 50 L82 66'], tip: 'Bunyi lembut antara "fu" dan "hu" (udara keluar dari kedua bibir).' },
  { char: 'へ', romaji: 'he', row: 'ha', type: 'hiragana', strokes: ['M18 60 L44 34 L82 68'], tip: 'Bentuknya hampir identik dengan Katakana ヘ. Sebagai partikel arah dibaca "e".' },
  { char: 'ほ', romaji: 'ho', row: 'ha', type: 'hiragana', strokes: ['M28 22 C24 50 26 72 32 82', 'M44 30 H76', 'M44 48 H74', 'M62 30 V72 C62 82 46 82 46 72 C46 64 64 68 78 78'], tip: 'Mirip "ha" tetapi memiliki dua garis horizontal di kanan.' },
  // M-row
  { char: 'ま', romaji: 'ma', row: 'ma', type: 'hiragana', strokes: ['M24 30 H74', 'M26 48 H72', 'M52 16 V72 C52 82 34 82 34 72 C34 64 56 66 76 78'], tip: 'Dua garis horizontal dengan satu garis vertikal menembus keduanya.' },
  { char: 'み', romaji: 'mi', row: 'ma', type: 'hiragana', strokes: ['M26 28 H56 L36 70 C24 72 22 58 44 58 C66 58 76 68 80 76', 'M72 44 C70 64 64 78 52 86'], tip: 'Dua goresan, melengkung elegan.' },
  { char: 'む', romaji: 'mu', row: 'ma', type: 'hiragana', strokes: ['M22 34 H62', 'M44 18 V56 C44 68 28 66 28 54 C28 44 46 46 46 64 C46 78 64 82 78 72', 'M68 26 L78 38'], tip: 'Mirip "su" namun ekornya berbelok ke kanan atas dan ada titik.' },
  { char: 'め', romaji: 'me', row: 'ma', type: 'hiragana', strokes: ['M32 24 C30 50 34 68 44 78', 'M58 20 C54 48 36 74 24 72 C18 66 26 42 56 42 C80 42 84 72 60 82'], tip: 'Mirip "nu" tetapi tanpa simpul di akhir.' },
  { char: 'も', romaji: 'mo', row: 'ma', type: 'hiragana', strokes: ['M48 18 V68 C48 84 72 84 74 62', 'M28 34 H68', 'M26 52 H68'], tip: 'Partikel "juga". Garis melengkung dulu, lalu dua garis horizontal.' },
  // Y-row
  { char: 'や', romaji: 'ya', row: 'ya', type: 'hiragana', strokes: ['M20 50 C44 34 78 36 74 58 C72 70 58 72 52 66', 'M52 20 L62 34', 'M36 24 L54 82'], tip: 'Tiga goresan, sering dipakai untuk gabungan (kya, sha, cha).' },
  { char: 'ゆ', romaji: 'yu', row: 'ya', type: 'hiragana', strokes: ['M28 24 C24 52 26 72 34 78 C36 52 54 34 72 42 C84 50 78 74 52 78', 'M54 18 C56 48 54 72 44 86'], tip: 'Dua goresan, menyerupai ikan kecil.' },
  { char: 'よ', romaji: 'yo', row: 'ya', type: 'hiragana', strokes: ['M50 36 H76', 'M48 18 V72 C48 82 30 82 30 70 C30 62 56 64 76 76'], tip: 'Partikel penekanan di akhir kalimat.' },
  // R-row
  { char: 'ら', romaji: 'ra', row: 'ra', type: 'hiragana', strokes: ['M40 18 L58 26', 'M34 38 L30 62 C48 48 74 52 70 70 C66 82 48 84 36 82'], tip: 'Bunyi "r" Jepang adalah sentuhan ringan ujung lidah, antara R dan L.' },
  { char: 'り', romaji: 'ri', row: 'ra', type: 'hiragana', strokes: ['M32 22 C30 46 32 62 38 66', 'M64 20 C68 48 64 72 48 84'], tip: 'Dua goresan vertikal, kanan lebih panjang.' },
  { char: 'る', romaji: 'ru', row: 'ra', type: 'hiragana', strokes: ['M30 24 H64 L28 58 C48 44 76 48 74 68 C72 80 54 84 48 76 C44 68 58 66 64 74'], tip: 'Berakhir dengan simpul tertutup (bedakan dengan ろ).' },
  { char: 'れ', romaji: 're', row: 'ra', type: 'hiragana', strokes: ['M34 18 V84', 'M20 40 H46 L22 66 C44 42 74 36 70 68 C68 80 76 82 82 74'], tip: 'Mirip "ne" tetapi ekornya melengkung keluar, bukan simpul.' },
  { char: 'ろ', romaji: 'ro', row: 'ra', type: 'hiragana', strokes: ['M30 24 H64 L28 58 C50 44 76 48 72 70 C68 82 48 84 38 82'], tip: 'Mirip "ru" namun terbuka tanpa simpul.' },
  // W-row & N
  { char: 'わ', romaji: 'wa', row: 'wa', type: 'hiragana', strokes: ['M34 18 V84', 'M20 40 H46 L22 66 C44 42 76 38 76 64 C76 78 62 84 46 82'], tip: 'Mirip "ne" dan "re", ujungnya melengkung ke dalam.' },
  { char: 'を', romaji: 'wo (o)', row: 'wa', type: 'hiragana', strokes: ['M26 30 H66', 'M46 18 L34 50 C50 44 68 52 68 68', 'M70 46 C44 54 32 68 44 78 C54 84 68 82 78 78'], tip: 'Hampir selalu dipakai sebagai partikel objek dan dibaca "o".' },
  { char: 'ん', romaji: 'n', row: 'n', type: 'hiragana', strokes: ['M44 20 L22 76 C36 52 54 50 54 66 C54 78 70 80 80 64'], tip: 'Satu-satunya konsonan berdiri sendiri. Hitungan 1 mora penuh.' },
];

export const KATAKANA_LIST: KanaChar[] = [
  // A-row
  { char: 'ア', romaji: 'a', row: 'a', type: 'katakana', strokes: ['M22 26 H78 L54 52', 'M50 42 C50 64 40 78 26 86'], tip: 'Digunakan untuk kata serapan asing (misal: アニメ anime).' },
  { char: 'イ', romaji: 'i', row: 'a', type: 'katakana', strokes: ['M68 20 L24 58', 'M54 42 V84'], tip: 'Dua goresan tajam.' },
  { char: 'ウ', romaji: 'u', row: 'a', type: 'katakana', strokes: ['M50 16 V30', 'M26 30 V50', 'M26 30 H74 C74 56 60 76 34 86'], tip: 'Tiga goresan tegas.' },
  { char: 'エ', romaji: 'e', row: 'a', type: 'katakana', strokes: ['M26 28 H74', 'M50 28 V76', 'M20 76 H80'], tip: 'Bentuknya seperti huruf I kapital ber-serif.' },
  { char: 'オ', romaji: 'o', row: 'a', type: 'katakana', strokes: ['M20 34 H78', 'M56 18 V84 L42 74', 'M56 38 L22 72'], tip: 'Tiga goresan, sering muncul di kata オフィス (ofisu / kantor).' },
  // K-row
  { char: 'カ', romaji: 'ka', row: 'ka', type: 'katakana', strokes: ['M22 36 H72 C72 64 66 80 56 80 L46 72', 'M48 18 C46 52 36 72 22 84'], tip: 'Sangat mirip Hiragana か tanpa titik kanan.' },
  { char: 'キ', romaji: 'ki', row: 'ka', type: 'katakana', strokes: ['M24 34 H72', 'M20 56 H78', 'M44 18 L56 84'], tip: 'Dua garis horizontal dan satu garis miring.' },
  { char: 'ク', romaji: 'ku', row: 'ka', type: 'katakana', strokes: ['M44 18 L22 50', 'M40 30 H72 C68 58 52 78 28 86'], tip: 'Dua goresan, mirip dengan タ dan ケ.' },
  { char: 'ケ', romaji: 'ke', row: 'ka', type: 'katakana', strokes: ['M40 18 L22 54', 'M34 38 H78', 'M58 38 C56 62 46 78 30 86'], tip: 'Tiga goresan tajam.' },
  { char: 'コ', romaji: 'ko', row: 'ka', type: 'katakana', strokes: ['M26 28 H72 V76', 'M26 76 H72'], tip: 'Dua goresan membentuk kotak terbuka ke kiri.' },
  // S-row
  { char: 'サ', romaji: 'sa', row: 'sa', type: 'katakana', strokes: ['M20 38 H80', 'M36 20 V58', 'M62 18 V52 C62 70 50 82 34 86'], tip: 'Tiga goresan, kanan turun melengkung.' },
  { char: 'シ', romaji: 'shi', row: 'sa', type: 'katakana', strokes: ['M28 24 L40 32', 'M22 44 L34 52', 'M28 80 C52 70 70 52 80 28'], tip: 'PENTING: Dua titik sejajar vertikal, tarikan ke atas (bedakan dengan ツ).' },
  { char: 'ス', romaji: 'su', row: 'sa', type: 'katakana', strokes: ['M26 28 H72 L24 82', 'M54 56 L78 80'], tip: 'Dua goresan menyilang.' },
  { char: 'セ', romaji: 'se', row: 'sa', type: 'katakana', strokes: ['M20 42 L78 32 L64 56', 'M38 20 V72 C38 80 56 82 76 78'], tip: 'Dua goresan, hampir sama dengan Hiragana せ.' },
  { char: 'ソ', romaji: 'so', row: 'sa', type: 'katakana', strokes: ['M30 24 L42 44', 'M72 22 C66 56 48 76 28 84'], tip: 'PENTING: Dua goresan dari atas ke bawah (bedakan dengan ン).' },
  // T-row
  { char: 'タ', romaji: 'ta', row: 'ta', type: 'katakana', strokes: ['M44 18 L22 50', 'M40 30 H72 C68 58 52 78 28 86', 'M38 46 L56 58'], tip: 'Seperti ク dengan tambahan titik di tengah.' },
  { char: 'チ', romaji: 'chi', row: 'ta', type: 'katakana', strokes: ['M66 20 L28 32', 'M20 50 H80', 'M52 28 V54 C52 72 42 82 28 86'], tip: 'Tiga goresan.' },
  { char: 'ツ', romaji: 'tsu', row: 'ta', type: 'katakana', strokes: ['M24 24 L34 40', 'M46 20 L54 36', 'M76 24 C70 56 52 76 28 84'], tip: 'PENTING: Dua titik sejajar horizontal, tarikan ke bawah (bedakan dengan シ).' },
  { char: 'テ', romaji: 'te', row: 'ta', type: 'katakana', strokes: ['M26 26 H72', 'M20 46 H78', 'M52 46 C52 68 42 80 28 86'], tip: 'Tiga goresan, sering di kata テスト (tesuto).' },
  { char: 'ト', romaji: 'to', row: 'ta', type: 'katakana', strokes: ['M40 18 V84', 'M40 46 L72 62'], tip: 'Dua goresan sederhana.' },
  // N-row
  { char: 'ナ', romaji: 'na', row: 'na', type: 'katakana', strokes: ['M20 38 H80', 'M52 18 V50 C52 70 40 80 26 86'], tip: 'Dua goresan.' },
  { char: 'ニ', romaji: 'ni', row: 'na', type: 'katakana', strokes: ['M30 34 H70', 'M20 70 H80'], tip: 'Dua garis horizontal, bawah lebih panjang.' },
  { char: 'ヌ', romaji: 'nu', row: 'na', type: 'katakana', strokes: ['M26 28 H72 C66 58 46 76 24 84', 'M38 46 L68 74'], tip: 'Dua goresan.' },
  { char: 'ネ', romaji: 'ne', row: 'na', type: 'katakana', strokes: ['M48 16 V30', 'M24 34 H72 L22 66', 'M50 50 V86', 'M54 54 L78 72'], tip: 'Empat goresan.' },
  { char: 'ノ', romaji: 'no', row: 'na', type: 'katakana', strokes: ['M68 20 C60 54 44 74 24 84'], tip: 'Satu goresan melengkung miring.' },
  // H-row
  { char: 'ハ', romaji: 'ha', row: 'ha', type: 'katakana', strokes: ['M38 28 L20 78', 'M60 28 L80 78'], tip: 'Dua goresan terpisah ke kanan dan kiri.' },
  { char: 'ヒ', romaji: 'hi', row: 'ha', type: 'katakana', strokes: ['M28 46 L72 34', 'M28 22 V74 C28 80 46 82 76 78'], tip: 'Dua goresan.' },
  { char: 'フ', romaji: 'fu', row: 'ha', type: 'katakana', strokes: ['M24 28 H74 C68 58 48 76 26 84'], tip: 'Satu goresan sudut tajam.' },
  { char: 'ヘ', romaji: 'he', row: 'ha', type: 'katakana', strokes: ['M18 60 L44 34 L82 68'], tip: 'Sama persis dengan Hiragana へ.' },
  { char: 'ホ', romaji: 'ho', row: 'ha', type: 'katakana', strokes: ['M22 36 H78', 'M50 18 V84 L40 76', 'M32 54 L20 74', 'M68 54 L80 74'], tip: 'Empat goresan, sering di kata ホテル (hoteru / hotel).' },
  // M-row
  { char: 'マ', romaji: 'ma', row: 'ma', type: 'katakana', strokes: ['M22 30 H76 L46 66', 'M36 58 L64 82'], tip: 'Dua goresan.' },
  { char: 'ミ', romaji: 'mi', row: 'ma', type: 'katakana', strokes: ['M30 24 L68 34', 'M28 48 L66 56', 'M24 72 L72 84'], tip: 'Tiga goresan miring sejajar.' },
  { char: 'ム', romaji: 'mu', row: 'ma', type: 'katakana', strokes: ['M52 20 L24 74 H74', 'M64 56 L80 80'], tip: 'Dua goresan membentuk segitiga terbuka.' },
  { char: 'メ', romaji: 'me', row: 'ma', type: 'katakana', strokes: ['M66 20 C56 54 40 74 22 84', 'M32 38 L70 68'], tip: 'Dua goresan menyilang.' },
  { char: 'モ', romaji: 'mo', row: 'ma', type: 'katakana', strokes: ['M26 30 H74', 'M20 50 H80', 'M48 30 V74 C48 80 62 82 76 78'], tip: 'Tiga goresan.' },
  // Y-row
  { char: 'ヤ', romaji: 'ya', row: 'ya', type: 'katakana', strokes: ['M20 44 L78 32 L64 56', 'M40 18 L56 84'], tip: 'Dua goresan.' },
  { char: 'ユ', romaji: 'yu', row: 'ya', type: 'katakana', strokes: ['M26 30 H66 L58 74', 'M18 74 H82'], tip: 'Dua goresan.' },
  { char: 'ヨ', romaji: 'yo', row: 'ya', type: 'katakana', strokes: ['M26 28 H72 V76', 'M28 52 H72', 'M26 76 H72'], tip: 'Tiga goresan seperti huruf E terbalik.' },
  // R-row
  { char: 'ラ', romaji: 'ra', row: 'ra', type: 'katakana', strokes: ['M30 24 H70', 'M22 44 H76 C70 66 54 80 30 86'], tip: 'Dua goresan, sering di ラーメン (raamen).' },
  { char: 'リ', romaji: 'ri', row: 'ra', type: 'katakana', strokes: ['M32 22 V56', 'M66 20 V56 C66 72 52 82 36 86'], tip: 'Dua goresan vertikal.' },
  { char: 'ル', romaji: 'ru', row: 'ra', type: 'katakana', strokes: ['M34 24 V56 C34 72 24 80 18 84', 'M58 20 V78 L78 62'], tip: 'Dua goresan.' },
  { char: 'レ', romaji: 're', row: 'ra', type: 'katakana', strokes: ['M34 22 V78 L76 58'], tip: 'Satu goresan tegas.' },
  { char: 'ロ', romaji: 'ro', row: 'ra', type: 'katakana', strokes: ['M26 28 V76', 'M26 28 H74 V76', 'M26 76 H74'], tip: 'Tiga goresan membentuk kotak.' },
  // W-row & N
  { char: 'ワ', romaji: 'wa', row: 'wa', type: 'katakana', strokes: ['M28 24 V50', 'M28 24 H74 C70 56 54 76 30 84'], tip: 'Dua goresan.' },
  { char: 'ヲ', romaji: 'wo (o)', row: 'wa', type: 'katakana', strokes: ['M26 28 H72', 'M24 50 H70', 'M72 28 C66 58 50 76 28 84'], tip: 'Jarang dipakai dalam kata serapan modern.' },
  { char: 'ン', romaji: 'n', row: 'n', type: 'katakana', strokes: ['M28 28 L42 38', 'M26 78 C54 68 70 50 80 26'], tip: 'PENTING: Satu titik di kiri atas, tarikan ke atas (bedakan dengan ソ).' },
];

export const SIMILAR_SOUND_PAIRS = [
  {
    title: 'tsu (つ) vs su (す)',
    desc: 'Bunyi "tsu" dimulai dengan letupan lidah "t" sebelum "su", sedangkan "su" langsung mengalir.',
    pair: [
      { jp: 'つくえ', romaji: 'tsukue', meaning: 'Meja' },
      { jp: 'すし', romaji: 'sushi', meaning: 'Sushi' },
    ],
  },
  {
    title: 'shi (し) vs chi (ち)',
    desc: '"shi" berdesis lembut seperti "syi", sedangkan "chi" berbunyi tegas seperti "ci".',
    pair: [
      { jp: 'しごと', romaji: 'shigoto', meaning: 'Pekerjaan' },
      { jp: 'ちず', romaji: 'chizu', meaning: 'Peta' },
    ],
  },
  {
    title: 'Bunyi Panjang (Chouon / 長音)',
    desc: 'Vokal panjang mengubah arti kata! Di Katakana ditandai dengan "ー".',
    pair: [
      { jp: 'おばさん', romaji: 'obasan', meaning: 'Bibi / Tante' },
      { jp: 'おばあさん', romaji: 'obaasan', meaning: 'Nenek' },
    ],
  },
  {
    title: 'Konsonan Ganda (Sokuon / っ)',
    desc: 'Huruf "っ" kecil menahan bunyi 1 ketukan sebelum konsonan berikutnya.',
    pair: [
      { jp: 'きて', romaji: 'kite', meaning: 'Datanglah' },
      { jp: 'きって', romaji: 'kitte', meaning: 'Prangko' },
    ],
  },
];
