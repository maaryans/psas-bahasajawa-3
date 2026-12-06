import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, MessageSquare, Save, Volume2 } from 'lucide-react';
import { speakText } from '../../utils/speech';

interface PacelathonLabProps {
  onSavePacelathon: (scenario: string, dialogue: string) => void;
}

type ListenerType = 'teman' | 'orang-tua' | 'guru';
type AttitudeType = 'akrab' | 'sangat-hormat' | 'sopan-umum';

interface Scenario {
  id: string;
  title: string;
  source: string;
  context: string;
  options: {
    id: string;
    text: string;
    correct: boolean;
    feedback: string;
  }[];
}

const SAPA_ARUH_SCENARIOS: Scenario[] = [
  {
    id: 'sc-1',
    title: 'Ketemu Ibu Kepala Sekolah ing Regol Esuk',
    source: 'Hal. 32 (Wacan Sinta)',
    context: 'Jam 06.45 Sinta mlebu regol sekolahan. Ibu Kepala Sekolah jumeneng ing ngarep regol. Apa sing becike ditindakake lan diucapake?',
    options: [
      {
        id: 'a',
        text: 'Mlayu cepet mlebu kelas supaya ora telat tanpa nyapa.',
        correct: false,
        feedback: 'Kurang tepat. Melewati guru atau kepala sekolah tanpa menyapa melanggar tata krama sapa aruh.'
      },
      {
        id: 'b',
        text: 'Salaman kanthi polatan sumeh lan matur, "Sugeng enjing, Bu."',
        correct: true,
        feedback: 'Benar sekali! Sesuai teladan Sinta di hal. 32: bersalaman dengan wajah ramah dan mengucap "Sugeng enjing, Bu."'
      },
      {
        id: 'c',
        text: 'Ngomong, "Hei Bu, arep mlebu kelas dhisik ya!"',
        correct: false,
        feedback: 'Kurang sopan karena memakai kata ngoko "hei" dan "arep" kepada kepala sekolah.'
      }
    ]
  },
  {
    id: 'sc-2',
    title: 'Pamitan Budhal Sekolah marang Wong Tuwa',
    source: 'Hal. 31 no. 4 & Hal. 46 no. 2',
    context: 'Sadurunge mangkat sekolah, kowe pamitan marang Bapak lan Ibu ing omah. Sikap lan ucapane sing bener yaiku ....',
    options: [
      {
        id: 'a',
        text: 'Pamit sinambi mlayu metu lawang amarga kesusu.',
        correct: false,
        feedback: 'Kurang tepat. Hal. 31 no. 4 melarang pamit sambil berlari karena terburu-buru.'
      },
      {
        id: 'b',
        text: 'Salaman/ngaras tangan lan matur, "Pak, Bu, kula nyuwun pangestu badhe budhal sekolah."',
        correct: true,
        feedback: 'Tepat! Memohon doa restu (nyuwun pangestu) dengan sikap sopan menunjukkan bakti anak.'
      },
      {
        id: 'c',
        text: 'Langsung numpak sepedha tanpa ngomong apa-apa.',
        correct: false,
        feedback: 'Tidak baik. Orang tua perlu tahu kapan anaknya berangkat dan mendoakan keselamatanmu.'
      }
    ]
  },
  {
    id: 'sc-3',
    title: 'Mertamu ing Omahe Tangga',
    source: 'Hal. 13 no. 7–8 (Gladhen Pasinaon 1)',
    context: 'Kowe arep mertamu ing omahe Bu RT. Lawang omahe katon rada kabukak. Apa sing kudu ditindakake?',
    options: [
      {
        id: 'a',
        text: 'Langsung mlebu ruang tamu lan lungguh dhewe.',
        correct: false,
        feedback: 'Kurang sopan. Meskipun pintu terbuka, tamu tetap wajib mengucap salam/kula nuwun.'
      },
      {
        id: 'b',
        text: 'Nganggo klambi rapi, uluk salam / kula nuwun lan dhodhog lawang paling akeh kaping telu.',
        correct: true,
        feedback: 'Sempurna! Sesuai hal. 13 no. 7–8: berpakaian sopan untuk menghormati tuan rumah dan mengetuk pintu maksimal 3 kali.'
      },
      {
        id: 'c',
        text: 'Dhodhog lawang ping sepuluh kanthi banter supaya cepet dibukak.',
        correct: false,
        feedback: 'Mengetuk terlalu keras atau berkali-kali dapat mengganggu tuan rumah; maksimal 3 kali.'
      }
    ]
  },
  {
    id: 'sc-4',
    title: 'Matur marang Guru ing Pacelathon Kelas',
    source: 'Hal. 25 (Pacelathon Andre & Guru)',
    context: 'Kowe arep takon marang Bapak/Ibu Guru babagan tegese kepahlawanan. Ukara krama alus sing bener yaiku ....',
    options: [
      {
        id: 'a',
        text: '"Sugeng enjing, Bapak/Ibu Guru. Kula badhe nyuwun pirsa panjenengan, punapa maknane kepahlawanan punika?"',
        correct: true,
        feedback: 'Tepat! Menggunakan "Sugeng enjing", "Kula", "nyuwun pirsa", dan "panjenengan" sesuai contoh Andre di halaman 25.'
      },
      {
        id: 'b',
        text: '"Pak Guru, aku arep takon marang kowe, kepahlawanan kuwi apa?"',
        correct: false,
        feedback: 'Kurang tepat. Memakai "aku" dan "kowe" kepada guru tidak sesuai unggah-ungguh basa.'
      },
      {
        id: 'c',
        text: '"Panjenengan kula aturi nyuwun pirsa kula."',
        correct: false,
        feedback: 'Susunan katanya terbalik. "Nyuwun pirsa" (bertanya) dilakukan oleh murid kepada guru.'
      }
    ]
  }
];

export const PacelathonLab: React.FC<PacelathonLabProps> = ({ onSavePacelathon }) => {
  // Interactive Flowchart state
  const [listener, setListener] = useState<ListenerType>('guru');
  const [attitude, setAttitude] = useState<AttitudeType>('sangat-hormat');

  // Simulator state
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<string | null>(null);

  // Composer state
  const [composerTopic, setComposerTopic] = useState('Nyuwun pirsa PR Bahasa Jawa');
  const [line1, setLine1] = useState('Sugeng enjing, Bu Guru. Kula badhe nyuwun pirsa babagan tugas aksara Jawa.');
  const [line2, setLine2] = useState('Sugeng enjing, nak. Iya, bagean endi sing durung kokmangerteni?');
  const [savedNotice, setSavedNotice] = useState(false);

  const getFlowchartResult = () => {
    if (listener === 'teman') {
      if (attitude === 'akrab') {
        return {
          ragam: 'Ngoko Lugu',
          definisi: 'Tembung-tembunge ngoko kabeh, tanpa krama utawa krama inggil (Hal. 17).',
          contoh: '"Kowe arep lunga menyang ngendi?"',
          note: 'Cocok kanggo kanca raket/sebaya.'
        };
      }
      return {
        ragam: 'Ngoko Alus',
        definisi: 'Basa ngoko kacampur tembung krama inggil ing tembung sesulih lan tembung kriya kanggo ngajeni (Hal. 17).',
        contoh: '"Panjenengan mau wis dhahar apa durung?"',
        note: 'Cocok kanggo kanca sing luwih tuwa utawa wong sing diajeni nanging wis akrab.'
      };
    }

    if (attitude === 'sopan-umum') {
      return {
        ragam: 'Krama Lugu',
        definisi: 'Tembung-tembunge nggunakake tembung krama kabeh, durung nyampur krama inggil (Hal. 17).',
        contoh: '"Sampeyan badhe kesah dhateng pundi?"',
        note: 'Digunakake marang wong sing durung pati akrab utawa kanggo tataran krama madya/lugu.'
      };
    }

    return {
      ragam: 'Krama Alus',
      definisi: 'Tetembungane krama (ater-ater lan panambang krama) kacampur krama inggil tumrap wong sing diajak guneman (Hal. 17 & 32).',
      contoh: '"Sugeng enjing, Bapak/Ibu. Panjenengan sampun tindak dhateng kantor?"',
      note: 'Paling becik digunakake murid marang guru lan anak marang wong tuwa.'
    };
  };

  const flowResult = getFlowchartResult();
  const currentScenario = SAPA_ARUH_SCENARIOS[scenarioIdx];
  const chosen = currentScenario.options.find((o) => o.id === pickedOpt);

  const handleSaveDialogue = () => {
    if (!line1.trim() || !line2.trim()) return;
    const formatted = `Murid: "${line1.trim()}"\nGuru/Orang Tua: "${line2.trim()}"`;
    onSavePacelathon(composerTopic, formatted);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* 1. Flowchart Interaktif Unggah-Ungguh */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Flowchart Interaktif · Sumber Hal. 17 (Unggah-Ungguh ing Pacelathon)
          </p>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Penentu Ragam Basa Jawa (Ngoko vs Krama)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Klik langkah 1 dan langkah 2 di bawah ini untuk melihat alur pemilihan ragam bahasa yang tepat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-stretch">
          {/* Step 1 Node */}
          <div className="md:col-span-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Langkah 1 · Sapa sing diajak guneman?
            </p>
            <div className="space-y-1.5">
              {(
                [
                  { id: 'teman', label: 'Kanca Sapadha-padha' },
                  { id: 'orang-tua', label: 'Wong Tuwa / Simbah' },
                  { id: 'guru', label: 'Bapak / Ibu Guru' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setListener(item.id);
                    setAttitude(item.id === 'teman' ? 'akrab' : 'sangat-hormat');
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    listener === item.id
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center text-slate-400">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Step 2 Node */}
          <div className="md:col-span-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Langkah 2 · Kepriye kahanan lan tatakramane?
            </p>
            <div className="space-y-1.5">
              {listener === 'teman' ? (
                <>
                  <button
                    type="button"
                    onClick={() => setAttitude('akrab')}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                      attitude === 'akrab'
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Akrab / Dolanan bareng
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttitude('sangat-hormat')}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                      attitude !== 'akrab'
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Akrab nanging tetep ngajeni
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setAttitude('sangat-hormat')}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                      attitude === 'sangat-hormat'
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Ngurmati banget (Krama Inggil)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttitude('sopan-umum')}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                      attitude === 'sopan-umum'
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Sopan umum (Krama biasa)
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center text-slate-400">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Output Node */}
          <div className="md:col-span-3 p-4 rounded-xl border border-teal-600/30 dark:border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/40 space-y-2">
            <p className="text-xs font-medium text-teal-700 dark:text-teal-300">
              Hasil Pilihan Basa:
            </p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {flowResult.ragam}
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {flowResult.definisi}
            </p>
            <div className="pt-2 border-t border-teal-600/20 text-xs">
              <span className="font-semibold text-teal-800 dark:text-teal-300">Tuladha: </span>
              <span className="italic text-slate-800 dark:text-slate-200">{flowResult.contoh}</span>
            </div>
            <button
              type="button"
              onClick={() => speakText(flowResult.contoh)}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-300 hover:underline pt-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> Dengar Contoh
            </button>
          </div>
        </div>
      </section>

      {/* 2. Simulasi Sapa Aruh & Composer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Simulator */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Simulasi Praktik · IKTP 2.2.1
              </p>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Simulator Sapa Aruh
              </h4>
            </div>
            <div className="flex gap-1">
              {SAPA_ARUH_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setScenarioIdx(idx);
                    setPickedOpt(null);
                  }}
                  className={`w-7 h-7 text-xs font-mono tabular-nums rounded-md font-semibold transition-colors ${
                    idx === scenarioIdx
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {currentScenario.title} · {currentScenario.source}
            </p>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {currentScenario.context}
            </p>
          </div>

          <div className="space-y-2">
            {currentScenario.options.map((opt) => {
              const isSelected = pickedOpt === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPickedOpt(opt.id)}
                  className={`w-full text-left p-3.5 rounded-lg border text-sm transition-colors ${
                    isSelected
                      ? opt.correct
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                        : 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-100'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-500'
                  }`}
                >
                  {opt.text}
                </button>
              );
            })}
          </div>

          {chosen && (
            <div
              className={`flex items-start gap-2.5 p-3.5 rounded-lg border text-xs leading-relaxed ${
                chosen.correct
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
              }`}
            >
              {chosen.correct ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
              )}
              <span>{chosen.feedback}</span>
            </div>
          )}
        </section>

        {/* Pacelathon Composer */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-teal-700 dark:text-teal-400" />
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Studio Menulis · IKTP 2.1.2
              </p>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Penyusun Teks Pacelathon
              </h4>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label htmlFor="pac-topic" className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                Topik Pacelathon:
              </label>
              <input
                id="pac-topic"
                type="text"
                value={composerTopic}
                onChange={(e) => setComposerTopic(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="pac-line1" className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                Murid (Nganggo Basa Krama):
              </label>
              <textarea
                id="pac-line1"
                rows={2}
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="pac-line2" className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                Guru / Wong Tuwa (Mangsuli kanthi Ramah):
              </label>
              <textarea
                id="pac-line2"
                rows={2}
                value={line2}
                onChange={(e) => setLine2(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
            <p className="font-semibold text-slate-600 dark:text-slate-300">Pratinjau Penulisan Baku:</p>
            <p className="text-slate-800 dark:text-slate-200">
              <span className="font-semibold">Murid :</span> "{line1}"
            </p>
            <p className="text-slate-800 dark:text-slate-200">
              <span className="font-semibold">Guru :</span> "{line2}"
            </p>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleSaveDialogue}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition-colors"
            >
              <Save className="w-4 h-4" /> Simpan ke Portofolio
            </button>
            {savedNotice && (
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Tersimpan di Portofolio Murid!
              </span>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
