import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Volume2,
  FlaskConical,
  AlertTriangle,
  Sparkles,
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  Target,
  PencilLine,
  HeartHandshake,
} from 'lucide-react';
import { CURRICULUM_BABS, ALL_IKTPS } from '../data/curriculum';
import { BabId, ProgressState, StudentReflection } from '../types/mpi';
import { speakText } from '../utils/speech';
import { BabIconBadge } from './ThematicVisuals';

interface CurriculumModuleViewProps {
  state: ProgressState;
  selectedIktpId: string;
  onSelectIktp: (id: string) => void;
  onMarkCompleted: (iktpId: string) => void;
  onSaveFormative: (iktpId: string, score: number, total: number) => void;
  onSaveReflection: (reflection: StudentReflection) => void;
  onOpenLab: (tab: 'simak' | 'pacelathon' | 'narasi' | 'aksara') => void;
}

export const CurriculumModuleView: React.FC<CurriculumModuleViewProps> = ({
  state,
  selectedIktpId,
  onSelectIktp,
  onMarkCompleted,
  onSaveFormative,
  onSaveReflection,
  onOpenLab,
}) => {
  const currentIdx = Math.max(
    0,
    ALL_IKTPS.findIndex((i) => i.id === selectedIktpId)
  );
  const currentIktp = ALL_IKTPS[currentIdx] ?? ALL_IKTPS[0];
  const parentBab = CURRICULUM_BABS.find((b) => b.id === currentIktp.babId)!;
  const parentTp = parentBab.subbabList.find((t) => t.id === currentIktp.tpId)!;

  // Formative answers for the active IKTP
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedFormative, setCheckedFormative] = useState(false);

  // Reflection form state
  const existingRef = state.reflections[currentIktp.id];
  const [mood, setMood] = useState<StudentReflection['mood']>(existingRef?.mood ?? 'paham');
  const [refNote, setRefNote] = useState(existingRef?.note ?? '');
  const [refSaved, setRefSaved] = useState(false);

  const handleSelectIktp = (id: string) => {
    onSelectIktp(id);
    setAnswers({});
    setCheckedFormative(false);
    setRefSaved(false);
    const nextRef = state.reflections[id];
    setMood(nextRef?.mood ?? 'paham');
    setRefNote(nextRef?.note ?? '');
  };

  const handleCheckFormative = () => {
    let score = 0;
    currentIktp.formativeQuestions.forEach((q) => {
      if (answers[q.id] === q.correctId) score++;
    });
    setCheckedFormative(true);
    onSaveFormative(currentIktp.id, score, currentIktp.formativeQuestions.length);
  };

  const handleSaveReflection = () => {
    onSaveReflection({
      iktpId: currentIktp.id,
      mood,
      note: refNote.trim() || 'Sudah mempelajari materi ini.',
      updatedAt: new Date().toISOString(),
    });
    onMarkCompleted(currentIktp.id);
    setRefSaved(true);
    setTimeout(() => setRefSaved(false), 3000);
  };

  const customCP = state.profile.customCP?.[parentBab.id as BabId];
  const customTP = state.profile.customTP?.[parentTp.id];
  const isCompleted = state.completedIktp.includes(currentIktp.id);
  const prevFormative = state.formativeScores[currentIktp.id];

  const formativeScoreNow = checkedFormative
    ? currentIktp.formativeQuestions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctId ? 1 : 0),
        0
      )
    : prevFormative?.score ?? null;

  const formativeTotal = currentIktp.formativeQuestions.length;
  const needsRemedial =
    formativeScoreNow !== null && formativeScoreNow < formativeTotal;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Curriculum Tree Sidebar */}
      <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5 lg:sticky lg:top-20 max-h-[80vh] overflow-y-auto">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Peta Kurikulum · 4 Bab / 9 TP / 16 IKTP
          </p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Daftar Materi Belajar
          </h2>
        </div>

        <div className="space-y-4">
          {CURRICULUM_BABS.map((bab) => (
            <div key={bab.id} className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 pb-1.5 border-b border-slate-100 dark:border-slate-800">
                <BabIconBadge babId={bab.id} size="sm" />
                <span>{bab.pasinaonName}: {bab.title}</span>
              </div>
              {bab.subbabList.map((tp) => (
                <div key={tp.id} className="pl-2 space-y-1">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {tp.code.replace(' / TP', '')}: {tp.title}
                  </p>
                  <div className="space-y-1">
                    {tp.iktpList.map((iktp) => {
                      const active = iktp.id === currentIktp.id;
                      const done = state.completedIktp.includes(iktp.id);
                      return (
                        <button
                          key={iktp.id}
                          type="button"
                          onClick={() => handleSelectIktp(iktp.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-start gap-2 transition-colors ${
                            active
                              ? 'bg-teal-700 text-white'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                active ? 'text-teal-100' : 'text-emerald-600 dark:text-emerald-400'
                              }`}
                            />
                          ) : (
                            <Circle
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                active ? 'text-teal-200' : 'text-slate-400'
                              }`}
                            />
                          )}
                          <span className="leading-snug">
                            <span className="font-semibold">{iktp.code}:</span> {iktp.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Unit Content */}
      <article className="lg:col-span-8 space-y-6">
        {/* Header Unit */}
        <header className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {parentBab.code}: {parentBab.title} · {parentTp.code}: {parentTp.title}
            </span>
            <span className="font-semibold text-teal-700 dark:text-teal-400">
              {isCompleted ? 'Status: Selesai Dipelajari' : 'Status: Sedang Dipelajari'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {currentIktp.code}: {currentIktp.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                Rumusan CP & TP Induk:
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                CP: {customCP || parentBab.rumusanCP}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                TP: {customTP || parentTp.rumusanTP}
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                Prasyarat & Kriteria Keberhasilan:
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Prasyarat: {currentIktp.prasyarat}
              </p>
              <p className="text-teal-800 dark:text-teal-300 font-medium">
                Target: {currentIktp.kriteriaKeberhasilan}
              </p>
            </div>
          </div>
        </header>

        {/* Tahap 1: Apersepsi & Tujuan */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Target className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              01. Apersepsi & Tujuan Belajar
            </p>
          </div>
          <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
            {currentIktp.apersepsi}
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong>Tujuan Pembelajaran:</strong> {currentIktp.tujuan}
          </p>
        </section>

        {/* Tahap 2: Memahami (Konsep, Contoh, Miskonsepsi) */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 flex items-center justify-center shrink-0">
                <Lightbulb className="w-4 h-4" />
              </div>
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                02. Pengalaman Belajar: Memahami Konsep
              </p>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {currentIktp.aktivitasMemahami}
            </span>
          </div>

          <div className="space-y-4">
            {currentIktp.konsepInti.map((k, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {k.judul}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Sumber: {k.sumber}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {k.penjelasan}
                </p>
              </div>
            ))}
          </div>

          {/* Contoh Konkret */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Contoh Konkret dari Materi Sumber:
            </p>
            {currentIktp.contohKonkret.map((c, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-teal-600/25 dark:border-teal-500/30 bg-teal-50/40 dark:bg-teal-950/30 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                    {c.judul}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(c.terjemahan ? `${c.isi}. ${c.terjemahan}` : c.isi)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Dengarkan
                  </button>
                </div>
                <p
                  className={
                    c.isJavanese
                      ? 'font-javanese text-2xl text-slate-900 dark:text-slate-100 whitespace-pre-line'
                      : 'text-sm font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed'
                  }
                >
                  {c.isi}
                </p>
                {c.terjemahan && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Catatan: {c.terjemahan}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Miskonsepsi Umum */}
          <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <AlertTriangle className="w-4 h-4" />
              <span>Waspada Miskonsepsi Umum</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              <strong>Sering Keliru:</strong> {currentIktp.miskonsepsi.keliru}
            </p>
            <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
              <strong>Pelurusan:</strong> {currentIktp.miskonsepsi.pelurusan}
            </p>
          </div>
        </section>

        {/* Tahap 3: Mengaplikasi (Tautan ke Lab Interaktif) */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                03. Pengalaman Belajar: Mengaplikasi (4C & HOTS)
              </p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Aktivitas Praktik di Laboratorium Virtual
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {currentIktp.aktivitasMengaplikasi}
              </p>
            </div>
            {currentIktp.labTabTarget && (
              <button
                type="button"
                onClick={() => onOpenLab(currentIktp.labTabTarget!)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors shrink-0"
              >
                <FlaskConical className="w-4 h-4" /> Buka Lab Interaktif Bab Ini
              </button>
            )}
          </div>
        </section>

        {/* Tahap 4: Latihan Formatif + Remedial / Pengayaan */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 flex items-center justify-center shrink-0">
              <PencilLine className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                04. Cek Pemahaman Formatif ({currentIktp.code})
              </p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Latihan Singkat dengan Pembahasan Langsung
              </h3>
            </div>
          </div>

          <div className="space-y-4">
            {currentIktp.formativeQuestions.map((q, qIdx) => {
              const userPick = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-3"
                >
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {qIdx + 1}. {q.question}
                  </p>
                  {q.javaneseText && (
                    <div className="font-javanese text-3xl text-teal-800 dark:text-teal-300 py-1">
                      {q.javaneseText}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const selected = userPick === opt.id;
                      const isCorrect = opt.id === q.correctId;
                      let style =
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-500';
                      if (checkedFormative) {
                        if (isCorrect) {
                          style =
                            'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-100';
                        } else if (selected) {
                          style =
                            'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-100';
                        }
                      } else if (selected) {
                        style = 'bg-teal-700 text-white border-teal-700';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                            setCheckedFormative(false);
                          }}
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center gap-2 ${style}`}
                        >
                          <span className="font-mono text-xs uppercase font-bold">
                            {opt.id}.
                          </span>
                          <span className={opt.isJavanese ? 'font-javanese text-2xl leading-none' : ''}>
                            {opt.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {checkedFormative && (
                    <p className="text-xs text-slate-700 dark:text-slate-300 pt-1">
                      <strong>Pembahasan:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCheckFormative}
              disabled={Object.keys(answers).length < currentIktp.formativeQuestions.length}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-50"
            >
              Periksa Jawaban Formatif
            </button>

            {formativeScoreNow !== null && (
              <span className="text-xs font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                Skor Formatif: {formativeScoreNow} / {formativeTotal}
              </span>
            )}
          </div>

          {/* Adaptive Remedial / Enrichment box */}
          {formativeScoreNow !== null && (
            <div
              className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                needsRemedial
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
              }`}
            >
              <div className="flex items-center gap-1.5 font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>
                  {needsRemedial
                    ? `Rekomendasi Tindak Lanjut: Penguatan (Remedial) ${currentIktp.code}`
                    : `Rekomendasi Tindak Lanjut: Pengayaan ${currentIktp.code}`}
                </span>
              </div>
              <p>{needsRemedial ? currentIktp.remedial : currentIktp.pengayaan}</p>
            </div>
          )}
        </section>

        {/* Tahap 5: Merefleksi & Rangkuman */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                05. Pengalaman Belajar: Merefleksi & Rangkuman Unit
              </p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Rangkuman & Refleksi Diri
              </h3>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <BookOpen className="w-4 h-4 text-teal-700 dark:text-teal-400" />
              <span>Rangkuman Inti {currentIktp.code}</span>
            </div>
            <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-300 space-y-1">
              {currentIktp.rangkuman.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {currentIktp.aktivitasMerefleksi}
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'senang', label: 'Senang & Paham Banget' },
                  { id: 'paham', label: 'Cukup Paham' },
                  { id: 'butuh-latihan', label: 'Masih Butuh Latihan Lagi' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    mood === m.id
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <textarea
              rows={2}
              value={refNote}
              onChange={(e) => setRefNote(e.target.value)}
              placeholder="Tuliskan catatan refleksimu di sini (opsional)..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSaveReflection}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
              >
                Simpan Refleksi & Tandai IKTP Selesai
              </button>
              {refSaved && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Refleksi tersimpan dan IKTP ditandai selesai (+25 XP)!
                </span>
              )}
            </div>
          </div>

          {/* Prev / Next IKTP Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => handleSelectIktp(ALL_IKTPS[currentIdx - 1].id)}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> IKTP Sebelumnya
            </button>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {currentIdx + 1} / {ALL_IKTPS.length}
            </span>
            <button
              type="button"
              disabled={currentIdx === ALL_IKTPS.length - 1}
              onClick={() => handleSelectIktp(ALL_IKTPS[currentIdx + 1].id)}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 disabled:opacity-40"
            >
              IKTP Berikutnya <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </article>
    </div>
  );
};
