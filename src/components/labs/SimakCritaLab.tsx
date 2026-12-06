import React, { useState, useEffect } from 'react';
import { Volume2, Square, CheckCircle2, HelpCircle, BookOpen, RotateCcw } from 'lucide-react';
import { BOOK_STORIES } from '../../data/stories';
import { isSpeechSupported, speakText, stopSpeaking } from '../../utils/speech';

const QUESTION_BUILD_CASES = [
  {
    id: 'qb-1',
    statement: 'Saben wayah isuk, Bapak maos koran.',
    source: 'Hal. 14 no. 4',
    targetInfo: 'Menanyakan WAKTU (Kapan)',
    correctStarter: 'Kapan',
    starters: ['Kapan', 'Ing ngendi', 'Pira', 'Sapa'],
    expectedQuestion: 'Kapan Bapak maos koran?'
  },
  {
    id: 'qb-2',
    statement: 'Damar seneng banget mlaku-mlaku menyang alas kanggo njelajah lan nyathet apa sing ditemokake.',
    source: 'Hal. 14 no. 5',
    targetInfo: 'Menanyakan TUJUAN / ALASAN (Geneya / Apa sebabe)',
    correctStarter: 'Geneya',
    starters: ['Pira', 'Kapan', 'Geneya', 'Wektu'],
    expectedQuestion: 'Geneya Damar seneng mlaku-mlaku menyang alas?'
  },
  {
    id: 'qb-3',
    statement: 'Ibu kepala sekolah jumeneng ing ngarep regol sekolahan.',
    source: 'Hal. 32 C.3',
    targetInfo: 'Menanyakan TEMPAT (Ana ngendi)',
    correctStarter: 'Ana ngendi',
    starters: ['Kapan', 'Ana ngendi', 'Pira', 'Sapa'],
    expectedQuestion: 'Ana ngendi posisine ibu kepala sekolah?'
  }
];

export const SimakCritaLab: React.FC = () => {
  const listeningStories = BOOK_STORIES.filter((s) => s.id !== 'pacelathon-kartini');
  const [selectedStoryId, setSelectedStoryId] = useState(listeningStories[0].id);
  const [activeParagraph, setActiveParagraph] = useState<number | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showText, setShowText] = useState(true);

  // Question Builder state (IKTP 1.2.2)
  const [qbIndex, setQbIndex] = useState(0);
  const [selectedStarter, setSelectedStarter] = useState<string | null>(null);
  const [userQuestion, setUserQuestion] = useState('');
  const [qbFeedback, setQbFeedback] = useState<string | null>(null);

  const story = listeningStories.find((s) => s.id === selectedStoryId) ?? listeningStories[0];
  const speechOk = isSpeechSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handlePlayParagraph = (idx: number) => {
    setActiveParagraph(idx);
    setIsPlaying(true);
    speakText(story.paragraphs[idx], {
      rate: speechRate,
      onEnd: () => {
        if (idx + 1 < story.paragraphs.length) {
          handlePlayParagraph(idx + 1);
        } else {
          setIsPlaying(false);
          setActiveParagraph(null);
        }
      },
      onError: () => {
        setIsPlaying(false);
      },
    });
  };

  const handleStop = () => {
    stopSpeaking();
    setIsPlaying(false);
    setActiveParagraph(null);
  };

  const currentQb = QUESTION_BUILD_CASES[qbIndex];

  const handleCheckQb = () => {
    if (!selectedStarter) return;
    const isStarterCorrect = selectedStarter === currentQb.correctStarter;
    const hasQuestionMark = userQuestion.trim().endsWith('?');
    if (isStarterCorrect && userQuestion.trim().length > 8 && hasQuestionMark) {
      setQbFeedback(
        `Bagus! Kata tanya "${selectedStarter}" tepat dan kalimatmu diakhiri tanda tanya (?). Contoh baku: "${currentQb.expectedQuestion}"`
      );
    } else if (!isStarterCorrect) {
      setQbFeedback(
        `Kata tanya "${selectedStarter}" kurang pas untuk "${currentQb.targetInfo}". Coba pilih "${currentQb.correctStarter}".`
      );
    } else {
      setQbFeedback(
        `Kata tanya "${selectedStarter}" sudah tepat! Lengkapi kalimatmu dengan tanda tanya (?) di akhir, misalnya: "${currentQb.expectedQuestion}"`
      );
    }
  };

  return (
    <div className="space-y-8">
      {/* Story Listening Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top Interactive Stage */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Laboratorium Simak Crita · IKTP 1.1.1 & 1.1.2
              </p>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {story.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {story.category} · Sumber: {story.sourcePage}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowText((v) => !v)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                {showText ? 'Sembunyikan Teks (Mode Simak)' : 'Tampilkan Teks'}
              </button>
              {isPlaying ? (
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors whitespace-nowrap"
                >
                  <Square className="w-3.5 h-3.5" /> Berhenti
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePlayParagraph(0)}
                  disabled={!speechOk}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4" /> Dengarkan Cerita
                </button>
              )}
            </div>
          </div>

          {!speechOk && (
            <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
              Peramban ini tidak mendukung sintesis suara otomatis. Kamu tetap dapat membaca teks cerita bersama guru atau orang tua.
            </p>
          )}

          {/* Story Selector & Speed Control */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih cerita">
              {listeningStories.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    handleStop();
                    setSelectedStoryId(s.id);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    s.id === selectedStoryId
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Kecepatan Suara:</span>
              <button
                type="button"
                onClick={() => setSpeechRate(0.75)}
                className={`px-2 py-1 rounded ${speechRate === 0.75 ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800'}`}
              >
                Pelan
              </button>
              <button
                type="button"
                onClick={() => setSpeechRate(0.9)}
                className={`px-2 py-1 rounded ${speechRate === 0.9 ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800'}`}
              >
                Normal
              </button>
            </div>
          </div>

          {/* Paragraphs */}
          {showText ? (
            <div className="space-y-3">
              {story.paragraphs.map((p, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg border transition-colors ${
                    activeParagraph === idx
                      ? 'bg-teal-50/70 dark:bg-teal-950/40 border-teal-500 dark:border-teal-500'
                      : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200">
                      {p}
                    </p>
                    {speechOk && (
                      <button
                        type="button"
                        onClick={() => handlePlayParagraph(idx)}
                        aria-label={`Putar paragraf ${idx + 1}`}
                        className="p-2 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 dark:hover:bg-slate-700 shrink-0"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 px-6 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
              <BookOpen className="w-8 h-8 mx-auto text-teal-700 dark:text-teal-400 mb-2" />
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Mode Menyimak Aktif — Teks Disembunyikan
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Klik "Dengarkan Cerita" untuk melatih fokus pendengaranmu tanpa melihat teks, lalu cek fakta kunci di panel sebelah.
              </p>
            </div>
          )}
        </div>

        {/* Right Concept & Comprehension Deck */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Peta Pokok Cerita (Ringkesan)
            </h4>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Paraga (Tokoh)</dt>
                <dd className="text-slate-800 dark:text-slate-200 mt-0.5">{story.characters.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Latar Panggonan & Wektu</dt>
                <dd className="text-slate-800 dark:text-slate-200 mt-0.5">{story.setting}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Piwulang / Pesen Moral</dt>
                <dd className="text-teal-800 dark:text-teal-300 font-medium mt-0.5">{story.moral}</dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Cek Pemahaman Isi Teks:
              </p>
              {story.keyFacts.map((fact, idx) => (
                <details
                  key={idx}
                  className="group rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 px-3.5 py-2.5"
                >
                  <summary className="cursor-pointer text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center justify-between gap-2">
                    <span>{fact.question}</span>
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </summary>
                  <p className="mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-700 text-xs text-teal-800 dark:text-teal-300">
                    Wangsulan: {fact.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Interactive Question Builder (IKTP 1.2.2) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  Latihan IKTP 1.2.2 · {currentQb.source}
                </p>
                <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Perakit Ukara Pitakon
                </h4>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {qbIndex + 1}/{QUESTION_BUILD_CASES.length}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
              <p className="text-slate-500 dark:text-slate-400">Kalimat Jawaban:</p>
              <p className="font-medium text-slate-900 dark:text-slate-100">"{currentQb.statement}"</p>
              <p className="text-teal-700 dark:text-teal-400 font-medium pt-1">
                Target: {currentQb.targetInfo}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                1. Pilih kata tanya yang tepat:
              </p>
              <div className="flex flex-wrap gap-2">
                {currentQb.starters.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setSelectedStarter(st);
                      if (!userQuestion) setUserQuestion(`${st} `);
                      setQbFeedback(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      selectedStarter === st
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="qb-input" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                2. Lengkapi kalimat tanyamu (akhiri dengan tanda ?):
              </label>
              <input
                id="qb-input"
                type="text"
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                placeholder="Contoh: Kapan Bapak maos koran?"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCheckQb}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
              >
                Periksa Kalimat
              </button>
              <button
                type="button"
                onClick={() => {
                  setQbIndex((i) => (i + 1) % QUESTION_BUILD_CASES.length);
                  setSelectedStarter(null);
                  setUserQuestion('');
                  setQbFeedback(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Soal Lain
              </button>
            </div>

            {qbFeedback && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-xs text-teal-900 dark:text-teal-200">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-teal-700 dark:text-teal-400" />
                <span>{qbFeedback}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
