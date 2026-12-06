export interface AksaraChar {
  id: string;
  latin: string;
  glyph: string;
  row: number;
  col: number;
  rowMeaning: string;
  strokeHint: string;
  exampleWord: string;
  exampleGlyph: string;
  exampleMeaning: string;
}

export const AKSARA_LEGENA: AksaraChar[] = [
  // Baris 1: Ha Na Ca Ra Ka ("Ana utusan")
  {
    id: 'ha',
    latin: 'ha',
    glyph: 'ꦲ',
    row: 1,
    col: 1,
    rowMeaning: 'Hana caraka (Ana utusan / Ada dua utusan)',
    strokeHint: 'Terdiri dari 3 lengkungan tegak seperti huruf n ganda bertangkai.',
    exampleWord: 'ana',
    exampleGlyph: 'ꦲꦤ',
    exampleMeaning: 'ada (dibaca ana / ono)'
  },
  {
    id: 'na',
    latin: 'na',
    glyph: 'ꦤ',
    row: 1,
    col: 2,
    rowMeaning: 'Hana caraka (Ana utusan)',
    strokeHint: 'Dua kaki berujung lengkung mengait di tengah, mirip bentuk n berjambul.',
    exampleWord: 'nana',
    exampleGlyph: 'ꦤꦤ',
    exampleMeaning: 'kata latihan suku kata na-na'
  },
  {
    id: 'ca',
    latin: 'ca',
    glyph: 'ꦕ',
    row: 1,
    col: 3,
    rowMeaning: 'Hana caraka (Ana utusan)',
    strokeHint: 'Mirip huruf ha dengan satu simpul kecil di kaki tengah.',
    exampleWord: 'caca',
    exampleGlyph: 'ꦕꦕ',
    exampleMeaning: 'jumlah / cacah'
  },
  {
    id: 'ra',
    latin: 'ra',
    glyph: 'ꦫ',
    row: 1,
    col: 4,
    rowMeaning: 'Hana caraka (Ana utusan)',
    strokeHint: 'Paling sederhana: hanya satu lengkungan melengkung ke kanan bawah (seperti n tunggal).',
    exampleWord: 'lara',
    exampleGlyph: 'ꦭꦫ',
    exampleMeaning: 'sakit'
  },
  {
    id: 'ka',
    latin: 'ka',
    glyph: 'ꦏ',
    row: 1,
    col: 5,
    rowMeaning: 'Hana caraka (Ana utusan)',
    strokeHint: 'Tiga kaki tegak sejajar mirip huruf m (tiga tiang melengkung).',
    exampleWord: 'kaya',
    exampleGlyph: 'ꦏꦪ',
    exampleMeaning: 'seperti'
  },

  // Baris 2: Da Ta Sa Wa La ("Padha pasulayan")
  {
    id: 'da',
    latin: 'da',
    glyph: 'ꦢ',
    row: 2,
    col: 1,
    rowMeaning: 'Data sawala (Padha suwala / Berbeda pendapat)',
    strokeHint: 'Dua lengkungan dengan kaki pertama berlekuk ke dalam.',
    exampleWord: 'rada',
    exampleGlyph: 'ꦫꦢ',
    exampleMeaning: 'agak'
  },
  {
    id: 'ta',
    latin: 'ta',
    glyph: 'ꦠ',
    row: 2,
    col: 2,
    rowMeaning: 'Data sawala (Padha suwala)',
    strokeHint: 'Mirip na tetapi bagian kirinya melingkar naik di sebelah kanan.',
    exampleWord: 'rata',
    exampleGlyph: 'ꦫꦠ',
    exampleMeaning: 'rata / datar'
  },
  {
    id: 'sa',
    latin: 'sa',
    glyph: 'ꦱ',
    row: 2,
    col: 3,
    rowMeaning: 'Data sawala (Padha suwala)',
    strokeHint: 'Bentuknya mirip da namun lengkungan kiri menyambung ke kaki kanan.',
    exampleWord: 'saka',
    exampleGlyph: 'ꦱꦏ',
    exampleMeaning: 'dari / tiang'
  },
  {
    id: 'wa',
    latin: 'wa',
    glyph: 'ꦮ',
    row: 2,
    col: 4,
    rowMeaning: 'Data sawala (Padha suwala)',
    strokeHint: 'Dua lengkungan terhubung seperti huruf w membulat.',
    exampleWord: 'wana',
    exampleGlyph: 'ꦮꦤ',
    exampleMeaning: 'hutan (alas)'
  },
  {
    id: 'la',
    latin: 'la',
    glyph: 'ꦭ',
    row: 2,
    col: 5,
    rowMeaning: 'Data sawala (Padha suwala)',
    strokeHint: 'Satu lengkungan naik dan turun ke kanan seperti u terbalik diikuti satu kaki.',
    exampleWord: 'lara',
    exampleGlyph: 'ꦭꦫ',
    exampleMeaning: 'sakit'
  },

  // Baris 3: Pa Dha Ja Ya Nya ("Padha digdayane")
  {
    id: 'pa',
    latin: 'pa',
    glyph: 'ꦥ',
    row: 3,
    col: 1,
    rowMeaning: 'Padha jayanya (Padha-padha kuwate / Sama-sama sakti)',
    strokeHint: 'Lengkungan kiri turun lalu naik membentuk tiang kanan.',
    exampleWord: 'apa',
    exampleGlyph: 'ꦲꦥ',
    exampleMeaning: 'apa'
  },
  {
    id: 'dha',
    latin: 'dha',
    glyph: 'ꦝ',
    row: 3,
    col: 2,
    rowMeaning: 'Padha jayanya (Padha-padha kuwate)',
    strokeHint: 'Mirip pa dengan pengait lengkung di tengah menuju ke bawah.',
    exampleWord: 'padha',
    exampleGlyph: 'ꦥꦝ',
    exampleMeaning: 'sama'
  },
  {
    id: 'ja',
    latin: 'ja',
    glyph: 'ꦗ',
    row: 3,
    col: 3,
    rowMeaning: 'Padha jayanya (Padha-padha kuwate)',
    strokeHint: 'Mirip huruf R besar atau lengkungan berbelok tajam di kanan.',
    exampleWord: 'jawa',
    exampleGlyph: 'ꦗꦮ',
    exampleMeaning: 'Jawa'
  },
  {
    id: 'ya',
    latin: 'ya',
    glyph: 'ꦪ',
    row: 3,
    col: 4,
    rowMeaning: 'Padha jayanya (Padha-padha kuwate)',
    strokeHint: 'Tiga lengkungan lembut bersambung naik-turun.',
    exampleWord: 'baya',
    exampleGlyph: 'ꦧꦪ',
    exampleMeaning: 'buaya'
  },
  {
    id: 'nya',
    latin: 'nya',
    glyph: 'ꦚ',
    row: 3,
    col: 5,
    rowMeaning: 'Padha jayanya (Padha-padha kuwate)',
    strokeHint: 'Lengkungan meliuk khas seperti huruf m dengan ekor melingkar di kanan.',
    exampleWord: 'nyata',
    exampleGlyph: 'ꦚꦠ',
    exampleMeaning: 'nyata'
  },

  // Baris 4: Ma Ga Ba Tha Nga ("Padha dadi bathange")
  {
    id: 'ma',
    latin: 'ma',
    glyph: 'ꦩ',
    row: 4,
    col: 1,
    rowMeaning: 'Maga bathanga (Padha dadi bathange / Keduanya gugur bersama)',
    strokeHint: 'Garis melengkung di kiri seperti huruf E terbalik diikuti lengkung kanan.',
    exampleWord: 'mata',
    exampleGlyph: 'ꦩꦠ',
    exampleMeaning: 'mata'
  },
  {
    id: 'ga',
    latin: 'ga',
    glyph: 'ꦒ',
    row: 4,
    col: 2,
    rowMeaning: 'Maga bathanga (Padha dadi bathange)',
    strokeHint: 'Satu lengkungan besar di kiri dan satu tiang tegak di kanan (seperti m pendek).',
    exampleWord: 'nagara',
    exampleGlyph: 'ꦤꦒꦫ',
    exampleMeaning: 'negara'
  },
  {
    id: 'ba',
    latin: 'ba',
    glyph: 'ꦧ',
    row: 4,
    col: 3,
    rowMeaning: 'Maga bathanga (Padha dadi bathange)',
    strokeHint: 'Mirip ga dengan belahan lekuk di kaki kanan.',
    exampleWord: 'bata',
    exampleGlyph: 'ꦧꦠ',
    exampleMeaning: 'batu bata'
  },
  {
    id: 'tha',
    latin: 'tha',
    glyph: 'ꦛ',
    row: 4,
    col: 4,
    rowMeaning: 'Maga bathanga (Padha dadi bathange)',
    strokeHint: 'Mirip ba dengan pengait kecil di antara dua kaki.',
    exampleWord: 'katha',
    exampleGlyph: 'ꦏꦛ',
    exampleMeaning: 'cerita / kata'
  },
  {
    id: 'nga',
    latin: 'nga',
    glyph: 'ꦔ',
    row: 4,
    col: 5,
    rowMeaning: 'Maga bathanga (Padha dadi bathange)',
    strokeHint: 'Lengkungan meliuk seperti angka 3 terbuka lalu melingkar.',
    exampleWord: 'ngara',
    exampleGlyph: 'ꦔꦫ',
    exampleMeaning: 'latihan suku kata nga-ra'
  },
];

export const AKSARA_GLOSARIUM = [
  { term: 'kawruh', meaning: 'elmu utawa wawasan (ilmu atau wawasan)' },
  { term: 'kliru', meaning: 'salah utawa luput (keliru/salah)' },
  { term: 'nguri-uri', meaning: 'ngleluri utawa nindakake bab sing wis linakonan ing para leluhur (melestarikan tradisi leluhur)' },
  { term: 'prayogane', meaning: 'becike (sebaiknya)' },
  { term: 'sigeg', meaning: 'mandheg, ora dibanjurake, diendhegake (berhenti / konsonan mati)' },
  { term: 'tatanan', meaning: 'aturan utawa pranatan (aturan / tata tertib)' },
  { term: 'turun-tumurun', meaning: 'ditularake saben generasi (diwariskan turun-temurun)' },
  { term: 'wanda', meaning: 'perangan tembung sing muni sakecap (suku kata)' },
];

export const AKSARA_RINGKESAN_BUKU = [
  'Aksara Jawa yaiku mujudake aksara kang digunakake ing tlatah Jawa lan sakupenge.',
  'Aksara Jawa asipat wanda (suku kata), kang pamacane kabeh legena.',
  'Aksara legena yaiku aksara Jawa kang isih lugu utawa durung diwenehi sandhangan/pasangan, wiwit aksara Ha nganti Nga.',
  'Sejarah aksara Jawa sacara tradisional digathukake karo crita legenda Aji Saka ing Medhang Kamulan.',
  'Panulisane aksara Jawa lumrahe ana ing sangisore garis, kang nduweni teges manungsa ora kena nerak tatanan lan tansah lurus mundhi dhawuh sing digarisake dening Gusti.',
];

export function latinToAksaraLegena(input: string): { glyph: string; tokens: { latin: string; glyph: string; valid: boolean }[] } {
  const clean = input.toLowerCase().trim();
  if (!clean) return { glyph: '', tokens: [] };

  const tokens: { latin: string; glyph: string; valid: boolean }[] = [];
  const words = clean.split(/\s+/);

  const map: Record<string, string> = {};
  for (const item of AKSARA_LEGENA) {
    map[item.latin] = item.glyph;
  }
  // Common Javanese pronunciation spelling support: 'o' often maps to legena 'a' in elementary exercises (e.g., ono -> hana)
  words.forEach((word, wIdx) => {
    let i = 0;
    while (i < word.length) {
      if (word[i] === '-' || word[i] === ',') {
        i++;
        continue;
      }
      // Check 3-char syllable: nya, dha, tha, nga
      const tri = word.slice(i, i + 3);
      if (map[tri]) {
        tokens.push({ latin: tri, glyph: map[tri], valid: true });
        i += 3;
        continue;
      }
      // Check 2-char syllable (ha, na, ca, ra, ka, ...)
      const di = word.slice(i, i + 2);
      if (map[di]) {
        tokens.push({ latin: di, glyph: map[di], valid: true });
        i += 2;
        continue;
      }
      // Check single vowel 'a' -> 'ha' (e.g., 'a-pa' -> ha-pa)
      if (word[i] === 'a') {
        tokens.push({ latin: 'a (ha)', glyph: 'ꦲ', valid: true });
        i += 1;
        continue;
      }
      // Unmapped character
      tokens.push({ latin: word[i], glyph: '?', valid: false });
      i += 1;
    }
    if (wIdx < words.length - 1) {
      tokens.push({ latin: ' ', glyph: ' ', valid: true });
    }
  });

  return {
    glyph: tokens.map((t) => t.glyph).join(''),
    tokens,
  };
}
