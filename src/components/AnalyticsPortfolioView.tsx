import React, { useState } from 'react';
import {
  BarChart3,
  FolderOpen,
  FileCheck2,
  Printer,
  Upload,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { CURRICULUM_BABS, ALL_IKTPS } from '../data/curriculum';
import { EVALUATION_QUESTIONS } from '../data/evaluationQuestions';
import { BabId, ProgressState } from '../types/mpi';
import { SchoolLogo } from './SchoolLogo';

interface AnalyticsPortfolioViewProps {
  state: ProgressState;
  onUpdateName: (name: string) => void;
  onUpdateLogo: (dataUrl: string | undefined) => void;
  onUpdateCPTP: (type: 'cp' | 'tp', id: string, value: string) => void;
  onOpenIktp: (iktpId: string) => void;
  onResetProgress: () => void;
}

export const AnalyticsPortfolioView: React.FC<AnalyticsPortfolioViewProps> = ({
  state,
  onUpdateName,
  onUpdateLogo,
  onUpdateCPTP,
  onOpenIktp,
  onResetProgress,
}) => {
  const [subTab, setSubTab] = useState<'analitik' | 'portofolio' | 'matriks' | 'pengaturan'>('analitik');
  const [confirmReset, setConfirmReset] = useState(false);

  // Compute mastery per Bab from completed IKTP + latest quiz attempts
  const babStats = CURRICULUM_BABS.map((bab) => {
    const iktps = bab.subbabList.flatMap((tp) => tp.iktpList);
    const completed = iktps.filter((i) => state.completedIktp.includes(i.id)).length;
    const pct = Math.round((completed / iktps.length) * 100);
    return {
      bab,
      completed,
      total: iktps.length,
      pct,
    };
  });

  // Compute weak IKTPs from latest quiz attempt or formative scores
  const latestAttempt = state.quizAttempts[0];
  const remedialRecommendations = ALL_IKTPS.filter((iktp) => {
    const f = state.formativeScores[iktp.id];
    const fromFormative = f && f.score < f.total;
    const fromEval =
      latestAttempt?.iktpBreakdown[iktp.id] &&
      latestAttempt.iktpBreakdown[iktp.id].earned <
        latestAttempt.iktpBreakdown[iktp.id].max * 0.7;
    return fromFormative || fromEval;
  });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'analitik', label: 'Analitik Hasil Belajar', icon: BarChart3 },
              { id: 'portofolio', label: 'Portofolio & Rapor Murid', icon: FolderOpen },
              { id: 'matriks', label: 'Matriks Keterlacakan & Sumber', icon: FileCheck2 },
              { id: 'pengaturan', label: 'Identitas Sekolah, CP/TP & Deploy', icon: Upload },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  subTab === t.id
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" /> {t.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <Printer className="w-4 h-4" /> Cetak Rapor
        </button>
      </div>

      {/* TAB 1: ANALITIK HASIL BELAJAR */}
      {subTab === 'analitik' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">Ketuntasan IKTP</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                {state.completedIktp.length} / {ALL_IKTPS.length}
              </p>
              <p className="text-xs text-teal-700 dark:text-teal-400 mt-1">
                {Math.round((state.completedIktp.length / ALL_IKTPS.length) * 100)}% unit telah dipelajari
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">Skor Evaluasi Terakhir</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                {latestAttempt ? `${latestAttempt.score}/100` : 'Belum ada'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Total percobaan kuis: {state.quizAttempts.length} kali
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">Karya & Refleksi Tersimpan</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                {state.narrativeWorks.length + state.pacelathonWorks.length}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {Object.keys(state.reflections).length} catatan refleksi murid
              </p>
            </div>
          </div>

          {/* SVG Bar Chart Progres per Bab */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Grafik Progres Belajar per Bab / CP
              </h3>
              <div className="space-y-4">
                {babStats.map((item) => (
                  <div key={item.bab.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {item.bab.pasinaonName}: {item.bab.title}
                      </span>
                      <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {item.completed}/{item.total} IKTP ({item.pct}%)
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-teal-600 dark:bg-teal-500 transition-all"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Rekomendasi Remedial & Tindak Lanjut */}
            <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Rekomendasi Remedial & Pengayaan
              </h3>
              {remedialRecommendations.length > 0 ? (
                <div className="space-y-2.5">
                  {remedialRecommendations.map((iktp) => (
                    <div
                      key={iktp.id}
                      className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {iktp.code}: {iktp.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenIktp(iktp.id)}
                          className="font-semibold text-teal-700 dark:text-teal-300 underline shrink-0"
                        >
                          Ulangi Unit
                        </button>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">{iktp.remedial}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Belum ada IKTP yang memerlukan remedial mendesak. Teruskan belajar dan kerjakan Evaluasi Akhir Semester untuk memetakan kekuatanmu!
                  </span>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: PORTOFOLIO MURID */}
      {subTab === 'portofolio' && (
        <div className="space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <SchoolLogo customLogoDataUrl={state.profile.customLogoDataUrl} size="lg" />
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  Portofolio Belajar: {state.profile.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {state.profile.school} · {state.profile.className} · Guru: GURU FA - GURU IY
                </p>
              </div>
            </div>
            <div className="text-right font-mono tabular-nums">
              <p className="text-xs text-slate-500 dark:text-slate-400">Akumulasi XP</p>
              <p className="text-2xl font-bold text-teal-700 dark:text-teal-400">{state.xp} XP</p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Karya Narasi & Pacelathon */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Karya Teks Narasi & Pacelathon
              </h4>
              {state.narrativeWorks.length === 0 && state.pacelathonWorks.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Belum ada karya tersimpan. Cobalah menulis teks pacelathon di Lab Bab 2 atau teks narasi di Lab Bab 3!
                </p>
              ) : (
                <div className="space-y-3">
                  {state.narrativeWorks.map((w) => (
                    <div key={w.id} className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                      <p className="font-semibold text-teal-700 dark:text-teal-400">Narasi: {w.title}</p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{w.paragraph}</p>
                    </div>
                  ))}
                  {state.pacelathonWorks.map((p) => (
                    <div key={p.id} className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                      <p className="font-semibold text-teal-700 dark:text-teal-400">Pacelathon: {p.scenario}</p>
                      <p className="text-slate-700 dark:text-slate-300 whitespace-pre-line">{p.dialogue}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Catatan Refleksi & Riwayat Evaluasi */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Refleksi Murid & Riwayat Kuis
              </h4>
              {Object.values(state.reflections).length > 0 ? (
                <div className="space-y-2">
                  {Object.values(state.reflections).map((r) => (
                    <div key={r.iktpId} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200 uppercase">
                        {r.iktpId} ({r.mood}):
                      </span>{' '}
                      <span className="text-slate-600 dark:text-slate-300">{r.note}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Belum ada catatan refleksi. Isi refleksi di bagian bawah setiap unit materi IKTP.
                </p>
              )}

              {state.quizAttempts.length > 0 && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Riwayat Evaluasi & Kuis Adaptif:
                  </p>
                  {state.quizAttempts.slice(0, 5).map((att) => (
                    <div key={att.id} className="flex items-center justify-between text-xs py-1">
                      <span className="text-slate-600 dark:text-slate-400">
                        {att.mode === 'evaluasi' ? 'Evaluasi 48 Soal' : 'Kuis Adaptif'} · {att.totalCorrect}/{att.totalQuestions} benar
                      </span>
                      <span className="font-mono tabular-nums font-bold text-teal-700 dark:text-teal-400">
                        {att.score}/100
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* TAB 3: MATRIKS KETERLACAKAN & AUDIT SUMBER */}
      {subTab === 'matriks' && (
        <div className="space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Audit Transparansi Sumber Lampiran
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Seluruh materi dan soal disusun dari 14 halaman foto lampiran buku <em>Basa Jawa Kelas III SD/MI Semester Gasal Kurikulum Merdeka</em> (hal. 12, 13, 14, 17, 25, 26, 31, 32, 46, 47, 58, 59, 62, 63). Beberapa catatan transparansi:
              </p>
              <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-400 mt-2 space-y-1">
                <li>Rumusan CP & TP resmi belum tercantum di prompt dan dapat dilengkapi langsung melalui tab Pengaturan.</li>
                <li>Halaman materi awal sebelum soal (hal. 1–11, 15–16, 33–45, 48–57) tidak termasuk dalam foto lampiran, sehingga daftar lengkap 20 aksara legena dan alur Aji Saka dilengkapi dari referensi baku Bahasa Jawa SD dengan penandaan sumber yang jelas.</li>
                <li>Pada foto LKS yang memiliki coretan jawaban murid yang kurang tepat (misal hal. 59 no. 6, 7, 9 dan hal. 62), kunci jawaban MPI merujuk pada ringkasan materi resmi (hal. 58) dan kaidah bahasa Jawa yang benar.</li>
              </ul>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 overflow-x-auto">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Matriks Keterlacakan Lengkap (4 Bab · 9 TP · 16 IKTP · 48 Soal)
            </h3>
            <table className="w-full text-xs text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">IKTP & Induk CP/TP</th>
                  <th className="py-2 px-3 font-semibold">Prasyarat & Materi Inti</th>
                  <th className="py-2 px-3 font-semibold">Memahami · Mengaplikasi · Merefleksi</th>
                  <th className="py-2 px-3 font-semibold">Nomor Soal Evaluasi</th>
                  <th className="py-2 pl-3 font-semibold">Kriteria & Tindak Lanjut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300 align-top">
                {CURRICULUM_BABS.flatMap((bab) =>
                  bab.subbabList.flatMap((tp) =>
                    tp.iktpList.map((iktp) => {
                      const linkedQs = EVALUATION_QUESTIONS.filter(
                        (q) => q.iktpId === iktp.id
                      )
                        .map((q) => `#${q.number}(${q.type})`)
                        .join(', ');
                      return (
                        <tr key={iktp.id}>
                          <td className="py-3 pr-3">
                            <p className="font-semibold text-slate-900 dark:text-slate-100">
                              {iktp.code}: {iktp.title}
                            </p>
                            <p className="text-slate-500 mt-0.5">
                              {bab.pasinaonName} · {tp.title}
                            </p>
                          </td>
                          <td className="py-3 px-3">
                            <p><strong>Prasyarat:</strong> {iktp.prasyarat}</p>
                            <p className="mt-1"><strong>Inti:</strong> {iktp.konsepInti[0]?.judul}</p>
                          </td>
                          <td className="py-3 px-3 space-y-1">
                            <p><strong>M:</strong> {iktp.aktivitasMemahami}</p>
                            <p><strong>A:</strong> {iktp.aktivitasMengaplikasi}</p>
                            <p><strong>R:</strong> {iktp.aktivitasMerefleksi}</p>
                          </td>
                          <td className="py-3 px-3 font-mono text-teal-700 dark:text-teal-400">
                            {linkedQs}
                          </td>
                          <td className="py-3 pl-3 space-y-1">
                            <p><strong>Target:</strong> {iktp.kriteriaKeberhasilan}</p>
                            <p><strong>Remedial:</strong> {iktp.remedial}</p>
                          </td>
                        </tr>
                      );
                    })
                  )
                )}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* TAB 4: PENGATURAN SEKOLAH, CP/TP, & DEPLOYMENT */}
      {subTab === 'pengaturan' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Profil Murid & Ganti Logo Sekolah
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label htmlFor="student-name-input" className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Nama Panggilan Murid (Tersimpan Lokal di Perangkat):
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={state.profile.name}
                  onChange={(e) => onUpdateName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="pt-2 space-y-2">
                <p className="font-medium text-slate-700 dark:text-slate-300">
                  Logo SD Negeri Pagebarang 01:
                </p>
                <div className="flex items-center gap-4">
                  <SchoolLogo customLogoDataUrl={state.profile.customLogoDataUrl} size="lg" />
                  <div className="space-y-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-teal-700 text-white font-semibold cursor-pointer hover:bg-teal-800">
                      <Upload className="w-4 h-4" /> Unggah Logo Sekolah
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                    {state.profile.customLogoDataUrl && (
                      <button
                        type="button"
                        onClick={() => onUpdateLogo(undefined)}
                        className="block text-rose-600 dark:text-rose-400 underline"
                      >
                        Kembalikan ke Placeholder Bawaan
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Lengkapi Rumusan CP / TP */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                Lengkapi Rumusan CP Resmi (Opsional untuk Guru):
              </p>
              {CURRICULUM_BABS.map((bab) => (
                <div key={bab.id}>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    {bab.code}: {bab.title}
                  </label>
                  <input
                    type="text"
                    placeholder={bab.rumusanCP}
                    value={state.profile.customCP?.[bab.id as BabId] ?? ''}
                    onChange={(e) => onUpdateCPTP('cp', bab.id, e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Arsitektur Statis & Panduan Publikasi (GitHub Pages)
            </h3>
            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-2.5 leading-relaxed">
              <p>
                Aplikasi ini dirancang 100% statis (React + TypeScript + Vite + Tailwind CSS) tanpa server, tanpa database eksternal, dan tanpa API key berbayar. Semua progres, karya, refleksi, dan papan peringkat tersimpan lokal di <code className="font-mono">localStorage</code> browser perangkat murid.
              </p>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 font-mono text-[11px] space-y-1 text-slate-800 dark:text-slate-200">
                <p>1. Workflow GitHub Actions sudah tersedia di .github/workflows/deploy.yml</p>
                <p>2. vite.config.ts sudah memakai base: './' agar aset aman di subpath GitHub Pages</p>
                <p>3. Push semua perubahan (termasuk folder .github/) ke branch main atau master</p>
                <p>4. Buka tab Actions di GitHub — workflow akan otomatis build & deploy ke Pages</p>
              </div>
              <p className="text-amber-700 dark:text-amber-300">
                Catatan batasan: Karena berjalan lokal tanpa backend, papan peringkat (leaderboard) dan portofolio tidak tersinkronisasi antarperangkat murid yang berbeda.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  <Trash2 className="w-4 h-4" /> Hapus Semua Progres Lokal
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-rose-700 dark:text-rose-400 font-semibold">
                    Yakin hapus seluruh progres & portofolio lokal?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-1.5 rounded bg-rose-600 text-white font-semibold"
                  >
                    Ya, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
