import { useState } from 'react';
import {
  Sun,
  Moon,
  SlidersHorizontal,
  ArrowRight,
  BookOpen,
  FlaskConical,
  Gamepad2,
  ClipboardCheck,
  BarChart3,
  Menu,
  X,
  Compass,
  Lightbulb,
  Wrench,
  HeartHandshake,
  Layers,
  Award,
  Sparkles,
  Headphones,
  MessageCircleHeart,
  Images,
  Feather,
} from 'lucide-react';
import { CURRICULUM_BABS, ALL_IKTPS } from './data/curriculum';
import { useMPIStore } from './hooks/useMPIStore';
import { SchoolLogo } from './components/SchoolLogo';
import { HeroJavaneseIllustration, BabIconBadge } from './components/ThematicVisuals';
import { CurriculumModuleView } from './components/CurriculumModuleView';
import { SimakCritaLab } from './components/labs/SimakCritaLab';
import { PacelathonLab } from './components/labs/PacelathonLab';
import { GambarSeriLab } from './components/labs/GambarSeriLab';
import { AksaraJawaLab } from './components/labs/AksaraJawaLab';
import { EducationalGameView } from './components/EducationalGameView';
import { EvaluationView } from './components/EvaluationView';
import { AnalyticsPortfolioView } from './components/AnalyticsPortfolioView';

type MainTab = 'beranda' | 'materi' | 'lab' | 'evaluasi' | 'analitik';
type LabSubTab = 'simak' | 'pacelathon' | 'narasi' | 'aksara' | 'game';

export default function App() {
  const {
    state,
    updateAccessibility,
    updateStudentName,
    updateSchoolLogo,
    updateCustomCPTP,
    markIktpCompleted,
    saveFormativeScore,
    saveReflection,
    addNarrativeWork,
    addPacelathonWork,
    recordQuizAttempt,
    recordGameScore,
    resetAllProgress,
  } = useMPIStore();

  const [activeTab, setActiveTab] = useState<MainTab>('beranda');
  const [selectedIktpId, setSelectedIktpId] = useState<string>(ALL_IKTPS[0].id);
  const [labTab, setLabTab] = useState<LabSubTab>('simak');
  const [a11yOpen, setA11yOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openIktp = (iktpId: string) => {
    setSelectedIktpId(iktpId);
    setActiveTab('materi');
    setMobileMenuOpen(false);
  };

  const openLab = (tab: LabSubTab) => {
    setLabTab(tab);
    setActiveTab('lab');
    setMobileMenuOpen(false);
  };

  const completedCount = state.completedIktp.length;
  const totalIktpCount = ALL_IKTPS.length;
  const progressPct = Math.round((completedCount / totalIktpCount) * 100);
  const latestScore = state.quizAttempts[0]?.score;

  const navItems: { id: MainTab; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'materi', label: 'Materi' },
    { id: 'lab', label: 'Lab & Game' },
    { id: 'evaluasi', label: 'Evaluasi' },
    { id: 'analitik', label: 'Analitik' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-teal-700 focus:text-white focus:text-xs focus:font-semibold"
      >
        Lompat ke konten utama
      </a>

      {/* Strict 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('beranda')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
          >
            Gladhen Akhir Semester
          </button>

          {/* Zone 2: 5 Single-line Nav Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    isActive
                      ? 'border-teal-700 text-teal-800 dark:border-teal-400 dark:text-teal-300 font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('evaluasi')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              Mulai Evaluasi
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeTab === item.id
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Workspace Control Toolbar (Theme & Advanced Accessibility) */}
      <div className="no-print border-b border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-400">
            <span>{state.profile.school}</span>
            <span aria-hidden="true">·</span>
            <span>Bahasa Jawa Kelas 3</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums font-medium text-teal-800 dark:text-teal-300">
              Progres: {completedCount}/{totalIktpCount} IKTP ({progressPct}%)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                updateAccessibility({
                  theme: state.accessibility.theme === 'light' ? 'dark' : 'light',
                })
              }
              aria-label="Ubah mode terang atau gelap"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors whitespace-nowrap"
            >
              {state.accessibility.theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" /> Mode Gelap
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" /> Mode Terang
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setA11yOpen((o) => !o)}
              aria-expanded={a11yOpen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" /> Aksesibilitas
            </button>
          </div>
        </div>

        {/* Collapsible Advanced Accessibility Panel */}
        {a11yOpen && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-3 pt-1">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Ukuran Teks:
                </span>
                {(
                  [
                    { id: 'normal', label: 'Normal' },
                    { id: 'large', label: 'Besar' },
                    { id: 'xlarge', label: 'Sangat Besar' },
                  ] as const
                ).map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => updateAccessibility({ textScale: sz.id })}
                    className={`px-2.5 py-1 rounded-md border ${
                      state.accessibility.textScale === sz.id
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={state.accessibility.highContrast}
                    onChange={(e) =>
                      updateAccessibility({ highContrast: e.target.checked })
                    }
                    className="accent-teal-700"
                  />
                  <span>Fokus & Kontras Tinggi</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={state.accessibility.reduceMotion}
                    onChange={(e) =>
                      updateAccessibility({ reduceMotion: e.target.checked })
                    }
                    className="accent-teal-700"
                  />
                  <span>Kurangi Animasi (Reduce Motion)</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {/* ==================== BERANDA ==================== */}
        {activeTab === 'beranda' && (
          <div className="space-y-10">
            {/* Hero Identity & Learning Flow */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <SchoolLogo customLogoDataUrl={state.profile.customLogoDataUrl} size="md" />
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">
                        SD Negeri Pagebarang 01 · Tahun Ajaran 2026/2027
                      </p>
                      <p>Fase B / Kelas 3 · Bahasa Jawa · Guru: GURU FA - GURU IY</p>
                    </div>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight max-w-2xl">
                    Multimedia Pembelajaran Interaktif: Gladhen Akhir Semester
                  </h1>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    Selamat datang, <strong>{state.profile.name}</strong>! Ayo belajar Bahasa Jawa kelas 3 dengan cara yang sadar, bermakna, dan menyenangkan melalui 4 Pasinaon: menyimak cerita, mempraktikkan unggah-ungguh, menyusun teks narasi gambar seri, dan menulis aksara Jawa legena.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openIktp(selectedIktpId)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
                  >
                    Lanjut Belajar Materi <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openLab('aksara')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    Buka Studio Aksara Jawa
                  </button>
                </div>
              </div>

              {/* Alur Belajar Mendalam (Deep Learning Flow) */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <HeroJavaneseIllustration />

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                    Alur Belajar Terpadu
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    Tiga Langkah Belajar Mandiri
                  </h2>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      no: '01. Memahami',
                      desc: 'Baca konsep inti, dengarkan contoh audio cerita, serta kenali miskonsepsi umum.',
                      icon: Lightbulb,
                      tint: 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300',
                    },
                    {
                      no: '02. Mengaplikasi',
                      desc: 'Praktikkan langsung di 4 Laboratorium Virtual dan Game Edukasi Bahasa Jawa.',
                      icon: Wrench,
                      tint: 'bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300',
                    },
                    {
                      no: '03. Merefleksi & Evaluasi',
                      desc: 'Uji pemahaman dengan kuis formatif, Evaluasi 48 soal, lalu simpan refleksi.',
                      icon: HeartHandshake,
                      tint: 'bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300',
                    },
                  ].map((step) => {
                    const StepIcon = step.icon;
                    return (
                      <div
                        key={step.no}
                        className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-start gap-3"
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${step.tint}`}>
                          <StepIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {step.no}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Full-width 4-column KPI Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Struktur Bab / CP', value: '4 Pasinaon', sub: '9 Subbab / TP', icon: Layers },
                { label: 'Ketuntasan IKTP', value: `${completedCount} / 16`, sub: `${progressPct}% selesai`, icon: Compass },
                { label: 'Bank Soal Evaluasi', value: '48 Soal', sub: 'Durasi 48 menit · Skor 100', icon: ClipboardCheck },
                {
                  label: 'Nilai Evaluasi Terakhir',
                  value: latestScore !== undefined ? `${latestScore}/100` : 'Belum Uji',
                  sub: `${state.xp} XP terkumpul lokal`,
                  icon: Award,
                },
              ].map((kpi) => {
                const KpiIcon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{kpi.label}</p>
                      <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                        {kpi.value}
                      </p>
                      <p className="text-xs text-teal-700 dark:text-teal-400 mt-1">{kpi.sub}</p>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                      <KpiIcon className="w-4 h-4" />
                    </div>
                  </div>
                );
              })}
            </section>

            {/* 4 Pasinaon Curriculum Cards */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Pilih Pasinaon (Bab 1 – Bab 4)
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Materi disusun sesuai struktur 4 Bab/CP, 9 Subbab/TP, dan 16 Anak Subbab/IKTP.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {CURRICULUM_BABS.map((bab) => {
                  const babIktps = bab.subbabList.flatMap((t) => t.iktpList);
                  const doneInBab = babIktps.filter((i) =>
                    state.completedIktp.includes(i.id)
                  ).length;
                  const firstIktp = babIktps[0];
                  const targetLab: LabSubTab =
                    bab.id === 'bab-1'
                      ? 'simak'
                      : bab.id === 'bab-2'
                      ? 'pacelathon'
                      : bab.id === 'bab-3'
                      ? 'narasi'
                      : 'aksara';

                  return (
                    <div
                      key={bab.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <BabIconBadge babId={bab.id} size="md" />
                            <div>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {bab.pasinaonName} · {bab.subbabList.length} TP · {babIktps.length} IKTP
                              </p>
                              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                                {bab.title}
                              </h3>
                            </div>
                          </div>
                          <span className="font-mono tabular-nums text-xs font-semibold text-teal-700 dark:text-teal-400 shrink-0">
                            {doneInBab}/{babIktps.length} selesai
                          </span>
                        </div>

                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {bab.description}
                        </p>

                        <ul className="pt-1 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                          {bab.subbabList.map((tp) => (
                            <li key={tp.id}>
                              • <strong className="text-slate-800 dark:text-slate-200">{tp.title}</strong> ({tp.iktpList.length} IKTP)
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => openIktp(firstIktp.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" /> Pelajari Materi
                        </button>
                        <button
                          type="button"
                          onClick={() => openLab(targetLab)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          <FlaskConical className="w-3.5 h-3.5" /> Buka Lab
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Quick Launch Feature Bar */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => openLab('game')}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-teal-500 transition-colors flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Gamepad2 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Game Edukasi & Peringkat Lokal
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Tantangan cepat Aksara Jawa, Detektif Unggah-Ungguh, dan Crita Narasi.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('evaluasi')}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-teal-500 transition-colors flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Evaluasi 48 Soal & Kuis Adaptif
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    20 PG, 8 Benar/Salah, 8 Menjodohkan, 8 Isian, 4 Uraian dengan rubrik analitik.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('analitik')}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-teal-500 transition-colors flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Analitik, Portofolio & Matriks Guru
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Pantau capaian IKTP, cetak rapor portofolio, lihat matriks keterlacakan, dan ganti logo sekolah.
                  </p>
                </div>
              </button>
            </section>
          </div>
        )}

        {/* ==================== MATERI ==================== */}
        {activeTab === 'materi' && (
          <CurriculumModuleView
            state={state}
            selectedIktpId={selectedIktpId}
            onSelectIktp={setSelectedIktpId}
            onMarkCompleted={markIktpCompleted}
            onSaveFormative={saveFormativeScore}
            onSaveReflection={saveReflection}
            onOpenLab={(tab) => openLab(tab)}
          />
        )}

        {/* ==================== LAB & GAME ==================== */}
        {activeTab === 'lab' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih Laboratorium Virtual">
                {(
                  [
                    { id: 'simak', label: '1. Lab Simak Crita', icon: Headphones },
                    { id: 'pacelathon', label: '2. Flowchart & Lab Pacelathon', icon: MessageCircleHeart },
                    { id: 'narasi', label: '3. Lab Gambar Seri & Narasi', icon: Images },
                    { id: 'aksara', label: '4. Studio Aksara Jawa Legena', icon: Feather },
                    { id: 'game', label: '5. Game Edukasi & Peringkat', icon: Sparkles },
                  ] as const
                ).map((t) => {
                  const TabIcon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={labTab === t.id}
                      onClick={() => setLabTab(t.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        labTab === t.id
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {labTab === 'simak' && <SimakCritaLab />}
            {labTab === 'pacelathon' && (
              <PacelathonLab onSavePacelathon={addPacelathonWork} />
            )}
            {labTab === 'narasi' && (
              <GambarSeriLab onSaveNarrative={addNarrativeWork} />
            )}
            {labTab === 'aksara' && <AksaraJawaLab />}
            {labTab === 'game' && (
              <EducationalGameView
                studentName={state.profile.name}
                leaderboard={state.leaderboard}
                badges={state.badges}
                xp={state.xp}
                onRecordScore={recordGameScore}
              />
            )}
          </div>
        )}

        {/* ==================== EVALUASI ==================== */}
        {activeTab === 'evaluasi' && (
          <EvaluationView
            state={state}
            onRecordAttempt={recordQuizAttempt}
            onOpenIktp={openIktp}
          />
        )}

        {/* ==================== ANALITIK & PORTOFOLIO ==================== */}
        {activeTab === 'analitik' && (
          <AnalyticsPortfolioView
            state={state}
            onUpdateName={updateStudentName}
            onUpdateLogo={updateSchoolLogo}
            onUpdateCPTP={updateCustomCPTP}
            onOpenIktp={openIktp}
            onResetProgress={resetAllProgress}
          />
        )}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Gladhen Akhir Semester — Bahasa Jawa Kelas 3
            </span>{' '}
            · SD Negeri Pagebarang 01 · Guru: GURU FA - GURU IY · TA 2026/2027
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>Penyimpanan Lokal Perangkat (Tanpa Akun)</span>
            <button
              type="button"
              onClick={() => setActiveTab('analitik')}
              className="text-teal-700 dark:text-teal-400 font-medium hover:underline"
            >
              Matriks & Pengaturan
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
