import React, { useState } from 'react';
import { Trophy, Gamepad2, RotateCcw, Award, CheckCircle2, XCircle, Feather, MessageCircleHeart, BookOpen } from 'lucide-react';
import { LeaderboardEntry } from '../types/mpi';

interface EducationalGameViewProps {
  studentName: string;
  leaderboard: LeaderboardEntry[];
  badges: string[];
  xp: number;
  onRecordScore: (gameMode: string, score: number, accuracy: number) => void;
}

interface GameRound {
  prompt: string;
  javanese?: string;
  options: { label: string; isJavanese?: boolean }[];
  correctIndex: number;
  note: string;
}

const AKSARA_ROUNDS: GameRound[] = [
  {
    prompt: 'Pilih bacaan yang tepat untuk aksara Jawa ini:',
    javanese: 'ꦏꦪ',
    options: [{ label: 'kaya' }, { label: 'raya' }, { label: 'naya' }, { label: 'laya' }],
    correctIndex: 0,
    note: 'ꦏ (ka) + ꦪ (ya) = kaya (hal. 59 no. 3).'
  },
  {
    prompt: 'Pilih tulisan aksara Jawa untuk kata "lara":',
    options: [
      { label: 'ꦤꦫ', isJavanese: true },
      { label: 'ꦭꦫ', isJavanese: true },
      { label: 'ꦏꦫ', isJavanese: true },
      { label: 'ꦮꦤ', isJavanese: true },
    ],
    correctIndex: 1,
    note: 'ꦭ (la) + ꦫ (ra) = ꦭꦫ (lara).'
  },
  {
    prompt: 'Bacaan yang tepat untuk kata aksara Jawa ini adalah:',
    javanese: 'ꦭꦫ ꦩꦠ',
    options: [{ label: 'lara lapa' }, { label: 'lara waja' }, { label: 'lara mata' }, { label: 'lara raga' }],
    correctIndex: 2,
    note: 'ꦭꦫ ꦩꦠ = lara mata (hal. 63 no. 13).'
  },
  {
    prompt: 'Pilih aksara Jawa untuk kata "wana" (hutan):',
    options: [
      { label: 'ꦮꦤ', isJavanese: true },
      { label: 'ꦭꦤ', isJavanese: true },
      { label: 'ꦥꦤ', isJavanese: true },
      { label: 'ꦢꦤ', isJavanese: true },
    ],
    correctIndex: 0,
    note: 'ꦮ (wa) + ꦤ (na) = ꦮꦤ (hal. 63 no. 11).'
  },
  {
    prompt: 'Kata "nata bata" jika ditulis aksara Jawa adalah:',
    options: [
      { label: 'ꦤꦠ ꦧꦠ', isJavanese: true },
      { label: 'ꦏꦠ ꦧꦠ', isJavanese: true },
      { label: 'ꦤꦠ ꦒꦠ', isJavanese: true },
      { label: 'ꦭꦠ ꦧꦠ', isJavanese: true },
    ],
    correctIndex: 0,
    note: 'ꦤ (na) ꦠ (ta) ꦧ (ba) ꦠ (ta) = nata bata (hal. 59 B.4).'
  },
  {
    prompt: 'Aksara "ha" pada kata "ana" (ꦲꦤ) adalah:',
    options: [
      { label: 'ꦤ', isJavanese: true },
      { label: 'ꦲ', isJavanese: true },
      { label: 'ꦏ', isJavanese: true },
      { label: 'ꦩ', isJavanese: true },
    ],
    correctIndex: 1,
    note: 'ꦲ adalah aksara Ha, huruf pertama Dentawyanjana.'
  }
];

const UNGGAH_ROUNDS: GameRound[] = [
  {
    prompt: 'Ketemu Ibu Guru ing esuk, ucapane sing bener yaiku:',
    options: [
      { label: '"Sugeng enjing, Bu Guru."' },
      { label: '"Hei Bu, arep neng ndi?"' },
      { label: '"Arep mlebu kelas dhisik ya!"' },
      { label: '"Tangi jam pira, Bu?"' },
    ],
    correctIndex: 0,
    note: 'Menyapa guru di pagi hari memakai "Sugeng enjing".'
  },
  {
    prompt: 'Basa krama inggil saka tembung "numpak" (untuk Ibu/Bapak) yaiku:',
    options: [{ label: 'ngasta' }, { label: 'nitih' }, { label: 'wungu' }, { label: 'ngunjuk' }],
    correctIndex: 1,
    note: 'Numpak -> nitih (hal. 31 no. 2 & 6).'
  },
  {
    prompt: 'Ibu ngombe banyu. Basa kramane sing bener yaiku:',
    options: [
      { label: 'Ibu nedha banyu' },
      { label: 'Ibu ngunjuk toya' },
      { label: 'Ibu mendhet toya' },
      { label: 'Ibu dhahar toya' },
    ],
    correctIndex: 1,
    note: 'Ngombe -> ngunjuk; banyu -> toya (hal. 31 no. 9).'
  },
  {
    prompt: 'Nalika mertamu, lawang kabukak. Awake dhewe kudu dhodhog lawang paling akeh:',
    options: [{ label: 'kaping telu (3x)' }, { label: 'kaping sepuluh (10x)' }, { label: 'ora usah uluk salam' }, { label: 'langsung mlebu' }],
    correctIndex: 0,
    note: 'Uluk salam/dhodhog lawang paling akeh kaping telu (hal. 13 no. 7).'
  },
  {
    prompt: 'Basa krama kanggo nyebut awake dhewe ("aku") yaiku:',
    options: [{ label: 'panjenengan' }, { label: 'kula' }, { label: 'kowe' }, { label: 'dheweke' }],
    correctIndex: 1,
    note: 'Aku -> kula; kowe (hormat) -> panjenengan (hal. 26 no. 7).'
  },
  {
    prompt: 'Sadurunge budhal sekolah, bocah nyuwun ... marang wong tuwa:',
    options: [{ label: 'pangestu' }, { label: 'dipapag' }, { label: 'diterke' }, { label: 'dolanan' }],
    correctIndex: 0,
    note: 'Pamitan nyuwun pangestu (doa restu) kepada orang tua (hal. 46 no. 2).'
  }
];

const NARASI_ROUNDS: GameRound[] = [
  {
    prompt: 'Unsur utama teks narasi yaiku:',
    options: [
      { label: 'tokoh, alur, lan latar' },
      { label: 'tabel lan diagram' },
      { label: 'panemu lan iklan' },
      { label: 'daftar rega' },
    ],
    correctIndex: 0,
    note: 'Unsur utama teks narasi: tokoh, alur, lan latar (hal. 62 no. 1).'
  },
  {
    prompt: 'Tembung sing nuduhake latar wektu yaiku:',
    options: [
      { label: 'ing jero alas' },
      { label: 'ing sawah sing subur' },
      { label: 'ing sawijining wengi' },
      { label: 'ing ngarep omah' },
    ],
    correctIndex: 2,
    note: '"Ing sawijining wengi" nuduhake wektu (hal. 62 no. 4).'
  },
  {
    prompt: 'Paragrap kang ukara pokoke ana ing ngarep diarani:',
    options: [{ label: 'induktif' }, { label: 'deduktif' }, { label: 'campuran' }, { label: 'notasi' }],
    correctIndex: 1,
    note: 'Ukara pokok ing ngarep = paragraf deduktif (hal. 32 B.3).'
  },
  {
    prompt: 'Sing ORA klebu jinising wacan yaiku:',
    options: [{ label: 'narasi' }, { label: 'deskripsi' }, { label: 'persuasi' }, { label: 'notasi' }],
    correctIndex: 3,
    note: 'Notasi dudu jinising wacan (hal. 47 no. 10).'
  },
  {
    prompt: 'Ing crita Ratu Rimba, kekuwatan utamane Ratu Rimba yaiku:',
    options: [
      { label: 'kawicaksanan lan kabecikan njaga alam' },
      { label: 'gaman perang kanggo nyerang desa' },
      { label: 'kekuwatan fisik kanggo ngrusak alas' },
      { label: 'bandha emas ing krajan' },
    ],
    correctIndex: 0,
    note: 'Ratu Rimba misuwur amarga kawicaksanan lan kabecikan (hal. 12 no. 2).'
  }
];

export const EducationalGameView: React.FC<EducationalGameViewProps> = ({
  studentName,
  leaderboard,
  badges,
  xp,
  onRecordScore,
}) => {
  const [mode, setMode] = useState<'aksara' | 'unggah' | 'narasi'>('aksara');
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const rounds =
    mode === 'aksara' ? AKSARA_ROUNDS : mode === 'unggah' ? UNGGAH_ROUNDS : NARASI_ROUNDS;
  const modeLabel =
    mode === 'aksara'
      ? 'Tantangan Aksara Jawa'
      : mode === 'unggah'
      ? 'Detektif Unggah-Ungguh'
      : 'Petualangan Crita & Narasi';

  const current = rounds[roundIdx];

  const resetGame = (newMode?: 'aksara' | 'unggah' | 'narasi') => {
    if (newMode) setMode(newMode);
    setRoundIdx(0);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setPicked(null);
    setFinished(false);
  };

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    const ok = idx === current.correctIndex;
    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((s) => s + 20 + (nextStreak > 1 ? 5 : 0));
      setCorrectCount((c) => c + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setPicked(null);
    } else {
      setFinished(true);
      const accuracy = Math.round((correctCount / rounds.length) * 100);
      onRecordScore(modeLabel, score, accuracy);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Game Arena */}
      <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Gamepad2 className="w-6 h-6 text-teal-700 dark:text-teal-400" />
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Game Edukasi Bahasa Jawa
              </p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {modeLabel}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Skor: </span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{score}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Beruntun: </span>
              <span className="font-bold text-teal-700 dark:text-teal-400">{streak}x</span>
            </div>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'aksara', label: '1. Aksara Jawa Legena', icon: Feather },
              { id: 'unggah', label: '2. Detektif Unggah-Ungguh', icon: MessageCircleHeart },
              { id: 'narasi', label: '3. Crita & Narasi', icon: BookOpen },
            ] as const
          ).map((m) => {
            const ModeIcon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => resetGame(m.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  mode === m.id
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <ModeIcon className="w-3.5 h-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {!finished ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Tantangan {roundIdx + 1} dari {rounds.length}</span>
              <div className="w-36 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-teal-600 transition-all"
                  style={{ width: `${((roundIdx + 1) / rounds.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
              <p className="text-base font-medium text-slate-900 dark:text-slate-100">
                {current.prompt}
              </p>
              {current.javanese && (
                <div className="font-javanese text-4xl text-teal-800 dark:text-teal-300 pt-2">
                  {current.javanese}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.options.map((opt, idx) => {
                const isSelected = picked === idx;
                const isRight = idx === current.correctIndex;
                let cls =
                  'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-500';
                if (picked !== null) {
                  if (isRight) {
                    cls =
                      'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-100';
                  } else if (isSelected) {
                    cls =
                      'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-100';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handlePick(idx)}
                    className={`p-4 rounded-xl border text-left transition-colors ${cls}`}
                  >
                    <span className={opt.isJavanese ? 'font-javanese text-3xl leading-none block py-1' : 'text-sm font-medium'}>
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start gap-2 text-xs text-slate-800 dark:text-slate-200">
                  {picked === current.correctIndex ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{current.note}</span>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800"
                >
                  {roundIdx + 1 < rounds.length ? 'Soal Berikutnya' : 'Lihat Hasil Gim'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="py-8 text-center space-y-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700 px-6">
            <Trophy className="w-12 h-12 mx-auto text-amber-500" />
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Permainan Selesai, {studentName}!
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Skor Akhir: <strong className="font-mono text-lg text-teal-700 dark:text-teal-400">{score}</strong> · Akurasi:{' '}
              <strong className="font-mono">{Math.round((correctCount / rounds.length) * 100)}%</strong> ({correctCount}/{rounds.length} benar)
            </p>
            <button
              type="button"
              onClick={() => resetGame()}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800"
            >
              <RotateCcw className="w-4 h-4" /> Main Lagi
            </button>
          </div>
        )}
      </section>

      {/* Local Leaderboard & Badges */}
      <aside className="lg:col-span-4 space-y-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Poin & Lencana Gamifikasi
            </h3>
            <span className="font-mono tabular-nums text-sm font-bold text-teal-700 dark:text-teal-400">
              {xp} XP
            </span>
          </div>
          {badges.length > 0 ? (
            <div className="space-y-2">
              {badges.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
                >
                  <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Selesaikan IKTP, tulis karya di Lab, atau raih skor tinggi di gim untuk mengumpulkan lencana!
            </p>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Papan Peringkat Lokal
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tersimpan lokal di perangkat/browser ini (tanpa akun atau server terpusat).
            </p>
          </div>

          {leaderboard.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {leaderboard.slice(0, 8).map((entry, idx) => (
                <div key={entry.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                      #{idx + 1} · {entry.name}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 truncate">
                      {entry.gameMode} · {entry.accuracy}% tepat
                    </p>
                  </div>
                  <span className="font-mono tabular-nums font-bold text-teal-700 dark:text-teal-400 shrink-0">
                    {entry.score}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
              Belum ada skor tercatat. Mainkan satu ronde gim untuk mengisi papan peringkat!
            </p>
          )}
        </div>
      </aside>
    </div>
  );
};
