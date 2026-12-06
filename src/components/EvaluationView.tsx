import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Play,
  Flag,
  ClipboardCheck,
} from 'lucide-react';
import { EVALUATION_QUESTIONS } from '../data/evaluationQuestions';
import { ALL_IKTPS } from '../data/curriculum';
import { EvaluationQuestion, ProgressState, QuizAttempt } from '../types/mpi';

interface EvaluationViewProps {
  state: ProgressState;
  onRecordAttempt: (attempt: QuizAttempt) => void;
  onOpenIktp: (iktpId: string) => void;
}

type AnswerValue =
  | string
  | boolean
  | Record<string, string> // matching: { pairId: rightText }
  | { text: string; checkedRubric: number[] }; // essay

const DURATION_SECONDS = 48 * 60; // 48 minutes

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function normalizeAnswer(s: string): string {
  return s.toLowerCase().replace(/[.,!?"']/g, '').replace(/\s+/g, ' ').trim();
}

function evaluateQuestionScore(
  q: EvaluationQuestion,
  ans: AnswerValue | undefined
): { earned: number; isFullCorrect: boolean } {
  if (ans === undefined) return { earned: 0, isFullCorrect: false };

  if (q.type === 'pg') {
    const ok = ans === q.correctAnswer;
    return { earned: ok ? q.maxScore : 0, isFullCorrect: ok };
  }

  if (q.type === 'bs') {
    const ok = ans === q.correctAnswer;
    return { earned: ok ? q.maxScore : 0, isFullCorrect: ok };
  }

  if (q.type === 'isian') {
    const clean = normalizeAnswer(String(ans));
    const ok = (q.acceptedAnswers ?? []).some((a) => normalizeAnswer(a) === clean);
    return { earned: ok ? q.maxScore : 0, isFullCorrect: ok };
  }

  if (q.type === 'menjodohkan' && q.matchingPairs) {
    const map = ans as Record<string, string>;
    let correctPairs = 0;
    q.matchingPairs.forEach((p) => {
      if (map[p.id] === p.right) correctPairs++;
    });
    const perPair = q.maxScore / q.matchingPairs.length;
    const earned = Number((correctPairs * perPair).toFixed(2));
    return {
      earned,
      isFullCorrect: correctPairs === q.matchingPairs.length,
    };
  }

  if (q.type === 'uraian' && q.rubric) {
    const essay = ans as { text: string; checkedRubric: number[] };
    const textNorm = normalizeAnswer(essay.text || '');
    if (!textNorm) return { earned: 0, isFullCorrect: false };

    // If student checked rubric self-assessment criteria, sum those scores; else fallback to keyword coverage
    if (essay.checkedRubric && essay.checkedRubric.length > 0) {
      const rubricSum = essay.checkedRubric.reduce(
        (acc, idx) => acc + (q.rubric?.[idx]?.skorMax ?? 0),
        0
      );
      const capped = Math.min(q.maxScore, rubricSum);
      return { earned: capped, isFullCorrect: capped >= q.maxScore };
    }

    const kws = q.keywords ?? [];
    const hits = kws.filter((kw) => textNorm.includes(normalizeAnswer(kw))).length;
    const ratio = kws.length > 0 ? Math.min(1, hits / Math.max(2, Math.ceil(kws.length / 2))) : 0.5;
    const earned = Number((ratio * q.maxScore).toFixed(1));
    return { earned, isFullCorrect: earned >= q.maxScore };
  }

  return { earned: 0, isFullCorrect: false };
}

export const EvaluationView: React.FC<EvaluationViewProps> = ({
  state,
  onRecordAttempt,
  onOpenIktp,
}) => {
  const [mode, setMode] = useState<'evaluasi' | 'adaptif'>('evaluasi');
  const [phase, setPhase] = useState<'intro' | 'active' | 'review'>('intro');

  // 48-question state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [timerPaused, setTimerPaused] = useState(false);

  // Adaptive quiz state
  const [adaptiveQueue, setAdaptiveQueue] = useState<EvaluationQuestion[]>([]);
  const [adaptiveStep, setAdaptiveStep] = useState(0);
  const [adaptiveTier, setAdaptiveTier] = useState<'mudah' | 'sedang' | 'sulit'>('sedang');
  const [adaptiveStreak, setAdaptiveStreak] = useState(0);

  // Filter for review
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  useEffect(() => {
    if (phase !== 'active' || mode !== 'evaluasi' || timerPaused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, mode, timerPaused]);

  const activeQuestions = mode === 'evaluasi' ? EVALUATION_QUESTIONS : adaptiveQueue;
  const currentQuestion = activeQuestions[mode === 'evaluasi' ? currentIndex : adaptiveStep];

  // Shuffled right options per matching question (deterministic by id)
  const matchingRightOptions = useMemo(() => {
    const dict: Record<string, string[]> = {};
    EVALUATION_QUESTIONS.forEach((q) => {
      if (q.type === 'menjodohkan' && q.matchingPairs) {
        const rights = q.matchingPairs.map((p) => p.right);
        // deterministic rotation so it's not 1-to-1 aligned
        dict[q.id] = [...rights.slice(1), rights[0]];
      }
    });
    return dict;
  }, []);

  const startEvaluation = () => {
    setMode('evaluasi');
    setPhase('active');
    setCurrentIndex(0);
    setAnswers({});
    setCheckedItems({});
    setSecondsLeft(DURATION_SECONDS);
    setTimerPaused(false);
  };

  const startAdaptive = () => {
    // Prioritize IKTPs not yet mastered or with lowest formative scores
    const unmastered = ALL_IKTPS.filter(
      (i) =>
        !state.completedIktp.includes(i.id) ||
        (state.formativeScores[i.id] &&
          state.formativeScores[i.id].score < state.formativeScores[i.id].total)
    ).map((i) => i.id);

    const pool = EVALUATION_QUESTIONS.filter((q) =>
      q.type === 'pg' || q.type === 'bs' || q.type === 'isian'
    );
    const prioritized = [
      ...pool.filter((q) => unmastered.includes(q.iktpId)),
      ...pool.filter((q) => !unmastered.includes(q.iktpId)),
    ].slice(0, 12);

    setMode('adaptif');
    setAdaptiveQueue(prioritized);
    setAdaptiveStep(0);
    setAdaptiveTier('sedang');
    setAdaptiveStreak(0);
    setAnswers({});
    setCheckedItems({});
    setPhase('active');
  };

  const handleFinishSession = () => {
    const qs = activeQuestions;
    let totalScore = 0;
    let maxTotal = 0;
    let totalCorrect = 0;
    const iktpBreakdown: Record<string, { earned: number; max: number }> = {};

    qs.forEach((q) => {
      const res = evaluateQuestionScore(q, answers[q.id]);
      totalScore += res.earned;
      maxTotal += q.maxScore;
      if (res.isFullCorrect) totalCorrect++;
      if (!iktpBreakdown[q.iktpId]) {
        iktpBreakdown[q.iktpId] = { earned: 0, max: 0 };
      }
      iktpBreakdown[q.iktpId].earned += res.earned;
      iktpBreakdown[q.iktpId].max += q.maxScore;
    });

    const normalized100 =
      maxTotal > 0 ? Math.round((totalScore / maxTotal) * 100) : 0;

    onRecordAttempt({
      id: `attempt-${Date.now()}`,
      mode,
      date: new Date().toISOString(),
      durationSeconds:
        mode === 'evaluasi' ? DURATION_SECONDS - secondsLeft : 0,
      score: mode === 'evaluasi' ? Number(totalScore.toFixed(1)) : normalized100,
      maxScore: mode === 'evaluasi' ? 100 : 100,
      iktpBreakdown,
      totalCorrect,
      totalQuestions: qs.length,
    });

    setPhase('review');
  };

  const handleCheckSingle = (q: EvaluationQuestion) => {
    setCheckedItems((prev) => ({ ...prev, [q.id]: true }));
    if (mode === 'adaptif') {
      const res = evaluateQuestionScore(q, answers[q.id]);
      if (res.isFullCorrect) {
        const nextStreak = adaptiveStreak + 1;
        setAdaptiveStreak(nextStreak);
        if (nextStreak >= 2 && adaptiveTier === 'mudah') setAdaptiveTier('sedang');
        else if (nextStreak >= 3 && adaptiveTier === 'sedang') setAdaptiveTier('sulit');
      } else {
        setAdaptiveStreak(0);
        if (adaptiveTier === 'sulit') setAdaptiveTier('sedang');
        else if (adaptiveTier === 'sedang') setAdaptiveTier('mudah');
      }
    }
  };

  // ==================== INTRO SCREEN ====================
  if (phase === 'intro') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  Asesmen Sumatif · Mode Latihan & Ulang Tak Terbatas
                </p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                  Evaluasi Gladhen Akhir Semester (48 Soal · 48 Menit)
                </h2>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Uji kemampuanmu pada seluruh 4 Bab (16 IKTP). Setiap soal memiliki label keterkaitan IKTP, pembahasan lengkap untuk jawaban benar maupun salah, dan aturan skor konsisten total 100 poin.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-3 font-semibold">Jenis Soal</th>
                    <th className="py-2 px-3 font-semibold">Jumlah</th>
                    <th className="py-2 px-3 font-semibold">Bobot / Soal</th>
                    <th className="py-2 pl-3 font-semibold text-right">Total Poin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums text-slate-800 dark:text-slate-200">
                  <tr>
                    <td className="py-2 pr-3 font-sans">Pilihan Ganda Tunggal</td>
                    <td className="py-2 px-3">20</td>
                    <td className="py-2 px-3">2.0</td>
                    <td className="py-2 pl-3 text-right">40</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-sans">Benar / Salah</td>
                    <td className="py-2 px-3">8</td>
                    <td className="py-2 px-3">1.5</td>
                    <td className="py-2 pl-3 text-right">12</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-sans">Menjodohkan (Skor Parsial)</td>
                    <td className="py-2 px-3">8</td>
                    <td className="py-2 px-3">2.0 (0.5/pasangan)</td>
                    <td className="py-2 pl-3 text-right">16</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-sans">Isian Singkat</td>
                    <td className="py-2 px-3">8</td>
                    <td className="py-2 px-3">2.0</td>
                    <td className="py-2 pl-3 text-right">16</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-sans">Uraian (Rubrik Analitik)</td>
                    <td className="py-2 px-3">4</td>
                    <td className="py-2 px-3">4.0 (4 kriteria)</td>
                    <td className="py-2 pl-3 text-right">16</td>
                  </tr>
                  <tr className="font-bold text-teal-800 dark:text-teal-300 bg-slate-50 dark:bg-slate-800/40">
                    <td className="py-2.5 pr-3 font-sans">Total Evaluasi (3 soal × 16 IKTP)</td>
                    <td className="py-2.5 px-3">48</td>
                    <td className="py-2.5 px-3">—</td>
                    <td className="py-2.5 pl-3 text-right">100</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={startEvaluation}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
            >
              <Play className="w-4 h-4" /> Mulai Evaluasi 48 Soal
            </button>
          </section>

          {/* Adaptive Quiz Card */}
          <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
                <SlidersHorizontal className="w-5 h-5" />
                <span className="text-xs font-semibold">Mode Kuis Adaptif (12 Soal Cepat)</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Latihan Adaptif Sesuai Capaianmu
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Sistem memilih soal secara otomatis dengan memprioritaskan IKTP yang belum tuntas. Tingkat tantangan menyesuaikan responmu: naik tingkat jika benar beruntun, atau memberi petunjuk remedial saat keliru.
              </p>
            </div>

            <button
              type="button"
              onClick={startAdaptive}
              className="w-full py-2.5 px-4 text-sm font-semibold rounded-lg border border-teal-700 text-teal-700 dark:text-teal-300 dark:border-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors"
            >
              Mulai Kuis Adaptif
            </button>
          </section>
        </div>
      </div>
    );
  }

  // ==================== REVIEW SCREEN ====================
  if (phase === 'review') {
    const scoredItems = activeQuestions.map((q) => ({
      q,
      res: evaluateQuestionScore(q, answers[q.id]),
    }));
    const totalEarned = scoredItems.reduce((a, b) => a + b.res.earned, 0);
    const maxTotal = scoredItems.reduce((a, b) => a + b.q.maxScore, 0);
    const final100 = mode === 'evaluasi' ? Number(totalEarned.toFixed(1)) : Math.round((totalEarned / maxTotal) * 100);
    const fullRightCount = scoredItems.filter((i) => i.res.isFullCorrect).length;

    const filteredReview = scoredItems.filter((item) => {
      if (reviewFilter === 'wrong') return !item.res.isFullCorrect;
      if (reviewFilter === 'correct') return item.res.isFullCorrect;
      return true;
    });

    return (
      <div className="space-y-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Hasil {mode === 'evaluasi' ? 'Evaluasi Akhir Semester (48 Soal)' : 'Kuis Adaptif'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                Skor Akhir: <span className="font-mono tabular-nums text-teal-700 dark:text-teal-400">{final100} / 100</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Jawaban benar penuh: {fullRightCount} dari {activeQuestions.length} soal · Kesempatan mengulang selalu terbuka!
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={mode === 'evaluasi' ? startEvaluation : startAdaptive}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800"
              >
                <RotateCcw className="w-4 h-4" /> Ulangi Latihan
              </button>
              <button
                type="button"
                onClick={() => setPhase('intro')}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
              >
                Kembali ke Menu Evaluasi
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {(
              [
                { id: 'all', label: `Semua Soal (${scoredItems.length})` },
                { id: 'wrong', label: `Perlu Ditingkatkan (${scoredItems.length - fullRightCount})` },
                { id: 'correct', label: `Sudah Benar (${fullRightCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setReviewFilter(f.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg ${
                  reviewFilter === f.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </section>

        <div className="space-y-4">
          {filteredReview.map(({ q, res }) => (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  No. {q.number} · {q.iktpLabel} · {q.cognitive} ({q.difficulty}) · {q.sourceTag}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-mono font-semibold ${
                    res.isFullCorrect
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {res.isFullCorrect ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  Skor: {res.earned} / {q.maxScore}
                </span>
              </div>

              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                {q.prompt}
              </p>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                <p className="text-slate-800 dark:text-slate-200">
                  <strong>Pembahasan:</strong>{' '}
                  {res.isFullCorrect ? q.explanationCorrect : q.explanationIncorrect}
                </p>
                {!res.isFullCorrect && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-teal-800 dark:text-teal-300">
                    <span>Saran Remedial: {q.remedialTip}</span>
                    <button
                      type="button"
                      onClick={() => onOpenIktp(q.iktpId)}
                      className="font-semibold underline hover:no-underline"
                    >
                      Buka Materi {q.iktpId.toUpperCase()}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==================== ACTIVE QUIZ SCREEN ====================
  const idx = mode === 'evaluasi' ? currentIndex : adaptiveStep;
  const q = currentQuestion;
  const isChecked = !!checkedItems[q.id];
  const checkedRes = isChecked ? evaluateQuestionScore(q, answers[q.id]) : null;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Question Panel */}
      <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800 text-xs">
          <div className="space-y-0.5">
            <p className="font-semibold text-teal-700 dark:text-teal-400">
              {mode === 'evaluasi'
                ? `Soal ${idx + 1} dari 48 · ${q.iktpLabel}`
                : `Kuis Adaptif ${idx + 1}/${activeQuestions.length} · Tingkat Saat Ini: ${adaptiveTier.toUpperCase()}`}
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              Jenis: {q.type.toUpperCase()} · Kognitif: {q.cognitive} · Bobot: {q.maxScore} poin · {q.sourceNote}
            </p>
          </div>

          {mode === 'evaluasi' && (
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>{formatClock(secondsLeft)}</span>
              </div>
              <button
                type="button"
                onClick={() => setTimerPaused((p) => !p)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {timerPaused ? 'Lanjut' : 'Jeda'}
              </button>
            </div>
          )}
        </div>

        {/* Passage if any */}
        {q.passage && (
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            {q.passage}
          </div>
        )}

        {/* Question Prompt */}
        <div className="space-y-3">
          <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">
            {q.prompt}
          </p>
          {q.javanesePrompt && (
            <div className="aksara-ruled-line inline-block min-w-40 text-teal-800 dark:text-teal-300">
              <span className="font-javanese text-4xl text-slate-900 dark:text-slate-100">
                {q.javanesePrompt}
              </span>
            </div>
          )}
        </div>

        {/* Question Input Area by Type */}
        {q.type === 'pg' && q.options && (
          <div className="space-y-2.5">
            {q.options.map((opt) => {
              const selected = answers[q.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center gap-3 transition-colors ${
                    selected
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-500'
                  }`}
                >
                  <span className="font-mono text-xs font-bold uppercase w-5">{opt.id}.</span>
                  <span className={opt.isJavanese ? 'font-javanese text-3xl leading-none py-1' : ''}>
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {q.type === 'bs' && (
          <div className="grid grid-cols-2 gap-3">
            {[
              { val: true, label: 'BENAR' },
              { val: false, label: 'SALAH' },
            ].map((item) => {
              const selected = answers[q.id] === item.val;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: item.val }))}
                  className={`py-4 px-4 rounded-xl border text-sm font-bold transition-colors ${
                    selected
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-500'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        {q.type === 'isian' && (
          <div className="space-y-2">
            <label htmlFor={`isian-${q.id}`} className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Ketik jawaban singkatmu di bawah ini:
            </label>
            <input
              id={`isian-${q.id}`}
              type="text"
              value={String(answers[q.id] ?? '')}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="Tulis jawaban di sini..."
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            />
          </div>
        )}

        {q.type === 'menjodohkan' && q.matchingPairs && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pilih pasangan yang paling sesuai untuk setiap pernyataan di sebelah kiri (tiap pasangan benar bernilai 0.5 poin):
            </p>
            {q.matchingPairs.map((pair) => {
              const curMap = (answers[q.id] as Record<string, string> | undefined) ?? {};
              const rightChoices = matchingRightOptions[q.id] ?? q.matchingPairs!.map((p) => p.right);
              return (
                <div
                  key={pair.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
                >
                  <div className="sm:col-span-5 text-sm font-medium text-slate-900 dark:text-slate-100">
                    <span className={pair.leftJavanese ? 'font-javanese text-3xl' : ''}>
                      {pair.left}
                    </span>
                  </div>
                  <div className="sm:col-span-7">
                    <select
                      aria-label={`Pasangan untuk ${pair.left}`}
                      value={curMap[pair.id] ?? ''}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: {
                            ...((prev[q.id] as Record<string, string> | undefined) ?? {}),
                            [pair.id]: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                    >
                      <option value="">-- Pilih pasangan --</option>
                      {rightChoices.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {q.type === 'uraian' && q.rubric && (
          <div className="space-y-4">
            <textarea
              rows={4}
              value={((answers[q.id] as { text: string; checkedRubric: number[] } | undefined)?.text) ?? ''}
              onChange={(e) => {
                const prevObj = (answers[q.id] as { text: string; checkedRubric: number[] } | undefined) ?? {
                  text: '',
                  checkedRubric: [],
                };
                setAnswers((prev) => ({
                  ...prev,
                  [q.id]: { ...prevObj, text: e.target.value },
                }));
              }}
              placeholder="Tuliskan jawaban uraianmu secara lengkap di sini..."
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            />

            {q.id === 'q-48' && (
              <div className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-2">
                <span>Tombol bantu aksara untuk Q48:</span>
                {['ꦥ', 'ꦝ', 'ꦭ', 'ꦫ'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      const prevObj = (answers[q.id] as { text: string; checkedRubric: number[] } | undefined) ?? {
                        text: '',
                        checkedRubric: [],
                      };
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: { ...prevObj, text: prevObj.text + g },
                      }));
                    }}
                    className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 font-javanese text-xl bg-slate-50 dark:bg-slate-800"
                  >
                    {g}
                  </button>
                ))}
              </div>
            )}

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Rubrik Analitik Penilaian Mandiri (Skor Maks {q.maxScore} Poin — centang aspek yang sudah terpenuhi di tulisanmu):
              </p>
              {q.rubric.map((rub, rIdx) => {
                const prevObj = (answers[q.id] as { text: string; checkedRubric: number[] } | undefined) ?? {
                  text: '',
                  checkedRubric: [],
                };
                const checked = prevObj.checkedRubric.includes(rIdx);
                return (
                  <label
                    key={rub.aspek}
                    className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        const nextList = checked
                          ? prevObj.checkedRubric.filter((i) => i !== rIdx)
                          : [...prevObj.checkedRubric, rIdx];
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: { ...prevObj, checkedRubric: nextList },
                        }));
                      }}
                      className="mt-0.5 accent-teal-700"
                    />
                    <span>
                      <strong>
                        {rub.aspek} ({rub.skorMax} poin):
                      </strong>{' '}
                      {rub.deskripsi}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Instant Practice Feedback (Mode Latihan) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleCheckSingle(q)}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-teal-700 text-teal-700 dark:text-teal-300 dark:border-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40"
          >
            Cek Pembahasan Soal Ini
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() =>
                mode === 'evaluasi'
                  ? setCurrentIndex((i) => i - 1)
                  : setAdaptiveStep((i) => i - 1)
              }
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> Sebelumnya
            </button>

            {idx + 1 < activeQuestions.length ? (
              <button
                type="button"
                onClick={() =>
                  mode === 'evaluasi'
                    ? setCurrentIndex((i) => i + 1)
                    : setAdaptiveStep((i) => i + 1)
                }
                className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900"
              >
                Berikutnya <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishSession}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800"
              >
                <Flag className="w-4 h-4" /> Selesai & Nilai
              </button>
            )}
          </div>
        </div>

        {isChecked && checkedRes && (
          <div
            className={`p-4 rounded-xl border text-xs space-y-1.5 ${
              checkedRes.isFullCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
            }`}
          >
            <p className="font-semibold">
              {checkedRes.isFullCorrect
                ? `Benar! (${checkedRes.earned}/${q.maxScore} poin)`
                : `Perlu Ditingkatkan (${checkedRes.earned}/${q.maxScore} poin)`}
            </p>
            <p>{checkedRes.isFullCorrect ? q.explanationCorrect : q.explanationIncorrect}</p>
            {q.sampleAnswer && (
              <p className="pt-1 border-t border-current/15 whitespace-pre-line">
                <strong>Contoh Jawaban Ideal:</strong> {q.sampleAnswer}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Navigator Grid */}
      <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Navigasi Soal ({answeredCount}/{activeQuestions.length} terisi)
          </h3>
        </div>

        <div className="grid grid-cols-6 gap-1.5">
          {activeQuestions.map((item, i) => {
            const isCurrent = i === idx;
            const hasAns = answers[item.id] !== undefined && answers[item.id] !== '';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  mode === 'evaluasi' ? setCurrentIndex(i) : setAdaptiveStep(i)
                }
                className={`h-9 rounded-lg text-xs font-mono tabular-nums font-semibold border transition-colors ${
                  isCurrent
                    ? 'bg-teal-700 text-white border-teal-700'
                    : hasAns
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 border-teal-300 dark:border-teal-700'
                    : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleFinishSession}
          className="w-full py-2.5 px-4 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
        >
          Kumpulkan & Lihat Skor Akhir
        </button>
      </aside>
    </div>
  );
};
