import React, { useState } from 'react';
import { ArrowUp, ArrowDown, CheckCircle2, RotateCcw, Save, BookOpen } from 'lucide-react';
import { StudentNarrativeWork } from '../../types/mpi';

interface GambarSeriLabProps {
  onSaveNarrative: (work: StudentNarrativeWork) => void;
}

interface SeriesCard {
  id: string;
  label: string;
  caption: string;
  correctOrder: number;
  svg: React.ReactNode;
}

const PLANT_SERIES: SeriesCard[] = [
  {
    id: 'img-3',
    label: 'Gambar (3)',
    caption: 'Nggali lemah lan nandur bibit wit ing kebon.',
    correctOrder: 1,
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-28" aria-hidden="true">
        <rect x="0" y="64" width="120" height="26" fill="currentColor" fillOpacity="0.12" />
        <line x1="0" y1="64" x2="120" y2="64" stroke="currentColor" strokeWidth="1.5" />
        <path d="M56 64 C56 54, 64 54, 64 64" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M60 60 V45 M60 50 C52 46, 50 40, 56 42 M60 47 C68 43, 70 37, 64 39" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="34" cy="34" r="7" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <path d="M34 41 V56 M34 45 L46 52 M34 56 L29 64 M34 56 L40 64" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'img-1',
    label: 'Gambar (1)',
    caption: 'Nyirami lan ngrumat tanduran sing wiwit tuwuh.',
    correctOrder: 2,
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-28" aria-hidden="true">
        <rect x="0" y="64" width="120" height="26" fill="currentColor" fillOpacity="0.12" />
        <line x1="0" y1="64" x2="120" y2="64" stroke="currentColor" strokeWidth="1.5" />
        <path d="M72 64 V38 M72 48 C63 44, 62 36, 70 39 M72 44 C82 39, 84 32, 75 36" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="26" y="34" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <path d="M44 40 L55 34 M57 38 L62 43 M55 43 L60 48" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'img-4',
    label: 'Gambar (4)',
    caption: 'Wit wis tuwuh gedhe lan godhonge ngrembuyung.',
    correctOrder: 3,
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-28" aria-hidden="true">
        <rect x="0" y="64" width="120" height="26" fill="currentColor" fillOpacity="0.12" />
        <line x1="0" y1="64" x2="120" y2="64" stroke="currentColor" strokeWidth="1.5" />
        <path d="M55 64 V40 M65 64 V40" stroke="currentColor" strokeWidth="2" />
        <circle cx="60" cy="30" r="18" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.1" />
        <circle cx="46" cy="34" r="11" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08" />
        <circle cx="74" cy="34" r="11" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08" />
      </svg>
    ),
  },
  {
    id: 'img-2',
    label: 'Gambar (2)',
    caption: 'Wit wis ngasilake woh sing seger lan bisa dipanen.',
    correctOrder: 4,
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-28" aria-hidden="true">
        <rect x="0" y="64" width="120" height="26" fill="currentColor" fillOpacity="0.12" />
        <line x1="0" y1="64" x2="120" y2="64" stroke="currentColor" strokeWidth="1.5" />
        <path d="M56 64 V40 M64 64 V40" stroke="currentColor" strokeWidth="2" />
        <circle cx="60" cy="29" r="19" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.12" />
        <circle cx="52" cy="24" r="3" fill="currentColor" />
        <circle cx="66" cy="22" r="3" fill="currentColor" />
        <circle cx="62" cy="34" r="3" fill="currentColor" />
        <circle cx="51" cy="34" r="3" fill="currentColor" />
      </svg>
    ),
  },
];

const INITIAL_SCRAMBLED_SERIES = [PLANT_SERIES[2], PLANT_SERIES[0], PLANT_SERIES[3], PLANT_SERIES[1]];

const SCRAMBLED_WORDS = ['Ibu', 'bungah', 'Nisa', 'bisa', 'ing', 'biyantu', 'jambu', 'kebon', 'banget'];
const TARGET_SENTENCE = 'Nisa bungah banget bisa biyantu ibu ing kebon jambu';

export const GambarSeriLab: React.FC<GambarSeriLabProps> = ({ onSaveNarrative }) => {
  const [cards, setCards] = useState<SeriesCard[]>(INITIAL_SCRAMBLED_SERIES);
  const [orderChecked, setOrderChecked] = useState<boolean | null>(null);

  // Word scramble state
  const [pickedWords, setPickedWords] = useState<string[]>([]);
  const [wordStatus, setWordStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Narrative composer state
  const [title, setTitle] = useState('Nandur Wit ing Latar Omah');
  const [paragraph, setParagraph] = useState(
    'Ing dina Minggu esuk, Beni nandur bibit wit pelem ing latar omah. Saben dina dheweke sregep nyirami tanduran kasebut. Sawise sawetara sasi, wit pelem tuwuh gedhe lan subur. Pungkasane, wit iku ngasilake woh sing manis banget.'
  );
  const [savedFlag, setSavedFlag] = useState(false);

  const moveCard = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= cards.length) return;
    const copy = [...cards];
    const tmp = copy[idx];
    copy[idx] = copy[target];
    copy[target] = tmp;
    setCards(copy);
    setOrderChecked(null);
  };

  const checkSeriesOrder = () => {
    const isOk = cards.every((c, i) => c.correctOrder === i + 1);
    setOrderChecked(isOk);
  };

  const toggleWord = (word: string) => {
    setWordStatus('idle');
    if (pickedWords.includes(word)) {
      setPickedWords((prev) => prev.filter((w) => w !== word));
    } else {
      setPickedWords((prev) => [...prev, word]);
    }
  };

  const checkSentence = () => {
    const built = pickedWords.join(' ').toLowerCase();
    setWordStatus(built === TARGET_SENTENCE.toLowerCase() ? 'correct' : 'wrong');
  };

  const handleSaveNarrative = () => {
    if (!title.trim() || !paragraph.trim()) return;
    onSaveNarrative({
      id: `nar-${Date.now()}`,
      title: title.trim(),
      seriesOrder: cards.map((c) => c.label).join(' → '),
      paragraph: paragraph.trim(),
      createdAt: new Date().toISOString(),
    });
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* 1. Urutan Gambar Seri (Hal. 46) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              Laboratorium Gambar Seri · Sumber Hal. 46 no. 1 (IKTP 3.3.1)
            </p>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Susun Urutan Gambar Seri Nandur Tanduran
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Gunakan tombol panah naik/turun atau geser urutan agar peristiwa menanam pohon menjadi runtut dari awal hingga berbuah.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCards(INITIAL_SCRAMBLED_SERIES);
                setOrderChecked(null);
              }}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Acak Ulang
            </button>
            <button
              type="button"
              onClick={checkSeriesOrder}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
            >
              Periksa Urutan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                  <span>Urutan #{idx + 1}</span>
                  <span className="font-mono">{card.label}</span>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 text-teal-800 dark:text-teal-300">
                  {card.svg}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-2.5 leading-relaxed">
                  {card.caption}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveCard(idx, -1)}
                  className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-teal-500"
                >
                  <ArrowUp className="w-3.5 h-3.5" /> Geser Kiri
                </button>
                <button
                  type="button"
                  disabled={idx === cards.length - 1}
                  onClick={() => moveCard(idx, 1)}
                  className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-teal-500"
                >
                  <ArrowDown className="w-3.5 h-3.5" /> Geser Kanan
                </button>
              </div>
            </div>
          ))}
        </div>

        {orderChecked !== null && (
          <div
            className={`flex items-start gap-2.5 p-3.5 rounded-lg border text-xs ${
              orderChecked
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {orderChecked
                ? 'Benar! Urutan gambar seri yang runtut adalah (3) Menanam bibit -> (1) Menyiram -> (4) Pohon tumbuh besar -> (2) Pohon berbuah (sesuai kunci hal. 46 no. 1: c).'
                : 'Urutan belum tepat. Petunjuk: mulailah dari menanam bibit kecil di tanah (Gambar 3), lalu disiram (Gambar 1), tumbuh besar (Gambar 4), dan berbuah (Gambar 2).'}
            </span>
          </div>
        )}
      </section>

      {/* 2. Word Scrambler & Narrative Writer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Word Scrambler (IKTP 3.2.1) */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              Latihan Ukara · Sumber Hal. 46 no. 3 (IKTP 3.2.1)
            </p>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Rakit Tembung Acak Dadi Ukara Bener
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Klik kata-kata di bawah ini secara berurutan untuk membentuk kalimat yang tepat!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCRAMBLED_WORDS.map((w) => {
              const picked = pickedWords.includes(w);
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => toggleWord(w)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    picked
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                  }`}
                >
                  {w}
                </button>
              );
            })}
          </div>

          <div className="min-h-14 p-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 text-sm font-medium text-slate-900 dark:text-slate-100">
            {pickedWords.length > 0 ? `${pickedWords.join(' ')}.` : 'Klik kata di atas untuk merangkai kalimat...'}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={checkSentence}
              disabled={pickedWords.length === 0}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-50"
            >
              Periksa Kalimat
            </button>
            <button
              type="button"
              onClick={() => {
                setPickedWords([]);
                setWordStatus('idle');
              }}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            >
              Bersihkan
            </button>
          </div>

          {wordStatus === 'correct' && (
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Tepat sekali! "Nisa bungah banget bisa biyantu ibu ing kebon jambu."
            </p>
          )}
          {wordStatus === 'wrong' && (
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Belum tepat. Petunjuk awal kalimat: "Nisa bungah banget bisa..."
            </p>
          )}
        </section>

        {/* Narrative Composer (IKTP 3.3.1 & 3.3.2) */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-700 dark:text-teal-400" />
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Studio Narasi · IKTP 3.3.1 & 3.3.2
              </p>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Tulis Teks Narasi & Simpan ke Portofolio
              </h4>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label htmlFor="nar-title" className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                Irah-irahan (Judul Cerita):
              </label>
              <input
                id="nar-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="nar-body" className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                Paragraf Narasi (Pastikan memuat Tokoh, Latar, dan Alur Runtut):
              </label>
              <textarea
                id="nar-body"
                rows={4}
                value={paragraph}
                onChange={(e) => setParagraph(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 leading-relaxed"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleSaveNarrative}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
            >
              <Save className="w-4 h-4" /> Simpan Karya Narasi
            </button>
            {savedFlag && (
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Berhasil disimpan ke Portofolio!
              </span>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
