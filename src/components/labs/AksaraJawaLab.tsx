import React, { useState, useRef } from 'react';
import { Volume2, Eraser, RotateCcw, ArrowRight, Eye } from 'lucide-react';
import { AKSARA_LEGENA, AksaraChar, latinToAksaraLegena } from '../../data/aksara';
import { speakText } from '../../utils/speech';

const BOOK_PRACTICE_WORDS = [
  { latin: 'nana', meaning: 'latihan suku kata na-na (hal. 58)' },
  { latin: 'lara', meaning: 'sakit (hal. 58)' },
  { latin: 'kaya', meaning: 'seperti (hal. 59)' },
  { latin: 'rada lara', meaning: 'agak sakit (hal. 59)' },
  { latin: 'rata', meaning: 'rata / datar (hal. 59)' },
  { latin: 'ana baya', meaning: 'ada buaya / ono boyo (hal. 59 B.1)' },
  { latin: 'padha lara', meaning: 'sama-sama sakit (hal. 59 B.2)' },
  { latin: 'basa jawa', meaning: 'bahasa Jawa (hal. 59 B.3)' },
  { latin: 'nata bata', meaning: 'menata batu bata (hal. 59 B.4)' },
  { latin: 'nagara apa', meaning: 'negara apa (hal. 59 B.5)' },
  { latin: 'wana', meaning: 'hutan (hal. 63 no. 11)' },
  { latin: 'kara', meaning: 'ka-ra (hal. 63 no. 12)' },
  { latin: 'lara mata', meaning: 'sakit mata (hal. 63 no. 13)' },
];

const SIMILAR_PAIRS = [
  { a: 'ra', b: 'ga', tip: 'ꦫ (ra) hanya 1 lengkung; ꦒ (ga) punya 1 lengkung + 1 tiang kaki.' },
  { a: 'ka', b: 'na', tip: 'ꦏ (ka) punya 3 kaki tegak sejajar; ꦤ (na) punya 2 kaki dengan pengait di tengah.' },
  { a: 'da', b: 'sa', tip: 'ꦢ (da) lengkung pertama terbuka ke dalam; ꦱ (sa) lengkung menyambung ke tiang kanan.' },
  { a: 'pa', b: 'dha', tip: 'ꦥ (pa) polos tanpa pengait tengah; ꦝ (dha) memiliki pengait lengkung ke bawah.' },
  { a: 'ba', b: 'tha', tip: 'ꦧ (ba) punya belahan di kaki kanan; ꦛ (tha) punya pengait kecil di sela dua kaki.' },
];

const AJI_SAKA_STEPS = [
  {
    step: '1. Pengembaraan Aji Saka & Keris Pusaka',
    detail: 'Aji Saka menitipkan keris pusakanya kepada abdi setianya bernama Sembada di Pulau Majethi dengan pesan agar tidak diserahkan kepada siapa pun kecuali dirinya sendiri.',
    baris: 'Ha Na Ca Ra Ka — Ana utusan (Ada dua utusan)'
  },
  {
    step: '2. Menaklukkan Prabu Dewata Cengkar',
    detail: 'Di Medhang Kamulan, Aji Saka mengalahkan raja kejam Prabu Dewata Cengkar yang kemudian berubah menjadi buaya putih (malih dadi baya). Aji Saka lalu menjadi raja Medhang Kamulan.',
    baris: 'Sumber: Hal. 58 poin 4 & Hal. 59 no. 10'
  },
  {
    step: '3. Utusan Dora Bertemu Sembada',
    detail: 'Aji Saka mengutus abdinya yang lain bernama Dora untuk mengambil keris pusaka. Namun Sembada memegang teguh pesan Aji Saka, sehingga keduanya berselisih pendapat.',
    baris: 'Da Ta Sa Wa La — Padha pasulayan (Berbeda pendapat)'
  },
  {
    step: '4. Kesetiaan Hingga Akhir & Lahirnya Aksara Jawa',
    detail: 'Karena sama-sama sakti dan setia, Dora dan Sembada bertarung hingga keduanya gugur. Untuk mengenang mereka, Aji Saka menciptakan 20 aksara Dentawyanjana.',
    baris: 'Pa Dha Ja Ya Nya · Ma Ga Ba Tha Nga'
  }
];

export const AksaraJawaLab: React.FC = () => {
  const [selectedChar, setSelectedChar] = useState<AksaraChar>(AKSARA_LEGENA[0]);
  const [latinInput, setLatinInput] = useState('padha lara');
  const [pairIdx, setPairIdx] = useState(0);
  const [storyStepIdx, setStoryStepIdx] = useState(0);

  // Canvas drawing state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const transliterated = latinToAksaraLegena(latinInput);

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
    canvas.setPointerCapture(e.pointerId);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f766e';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const currentPair = SIMILAR_PAIRS[pairIdx];
  const charA = AKSARA_LEGENA.find((c) => c.id === currentPair.a)!;
  const charB = AKSARA_LEGENA.find((c) => c.id === currentPair.b)!;

  return (
    <div className="space-y-8">
      {/* 1. Papan 20 Aksara Legena (Dentawyanjana) + Kanvas Sangisore Garis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Papan Interaktif · IKTP 4.1.1 & 4.1.3 (20 Aksara Dentawyanjana)
              </p>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                Wujude Aksara Jawa Legena
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Klik huruf untuk mendengar & berlatih menulis
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2.5">
            {AKSARA_LEGENA.map((item) => {
              const active = item.id === selectedChar.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedChar(item);
                    speakText(item.latin);
                  }}
                  className={`p-3 rounded-xl border text-center transition-colors ${
                    active
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-50/70 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                  }`}
                >
                  <div className="font-javanese text-2xl sm:text-3xl leading-none pt-1">
                    {item.glyph}
                  </div>
                  <div
                    className={`text-xs font-semibold mt-1.5 ${
                      active ? 'text-teal-100' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {item.latin}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Catatan sumber (Hal. 58): Panulisane aksara Jawa lumrahe ana ing <strong className="text-slate-800 dark:text-slate-200">sangisore garis</strong> (di bawah garis), lan asipat wanda (suku kata).
          </p>
        </section>

        {/* Detail & Canvas Sangisore Garis */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Detail & Latihan Menulis Sangisore Garis
              </p>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Aksara "{selectedChar.latin}" ({selectedChar.glyph})
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {selectedChar.rowMeaning}
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakText(`${selectedChar.latin}. Contoh kata: ${selectedChar.exampleWord}`)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Volume2 className="w-3.5 h-3.5" /> Lafal
            </button>
          </div>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
            <p className="text-slate-700 dark:text-slate-300">
              <strong>Ciri bentuk:</strong> {selectedChar.strokeHint}
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              <strong>Contoh kata:</strong>{' '}
              <span className="font-javanese text-lg mx-1 text-teal-700 dark:text-teal-300">
                {selectedChar.exampleGlyph}
              </span>{' '}
              ({selectedChar.exampleWord} = {selectedChar.exampleMeaning})
            </p>
          </div>

          {/* Interactive Ruled Drawing Pad */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Kanvas Latihan (Tulis menggantung di bawah garis biru):
              </span>
              <button
                type="button"
                onClick={clearCanvas}
                className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 hover:text-rose-600"
              >
                <Eraser className="w-3.5 h-3.5" /> Hapus
              </button>
            </div>
            <div className="relative rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 overflow-hidden select-none">
              {/* Ruled top guide line */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-7 border-t-2 border-teal-600/70 dark:border-teal-400/70 pointer-events-none"
              />
              {/* Ghost guide character */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-start justify-center pt-7 pointer-events-none font-javanese text-7xl text-slate-200 dark:text-slate-800"
              >
                {selectedChar.glyph}
              </div>
              <canvas
                ref={canvasRef}
                width={340}
                height={150}
                onPointerDown={startDraw}
                onPointerMove={moveDraw}
                onPointerUp={endDraw}
                onPointerLeave={endDraw}
                className="relative z-10 w-full h-[150px] touch-none cursor-crosshair"
              />
            </div>
          </div>
        </section>
      </div>

      {/* 2. Rakit Kata Wanda & Sangisore Garis Transliterator (IKTP 4.2.1) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Laboratorium Baca & Tulis · IKTP 4.2.1
          </p>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Rakit Kata Aksara Jawa Legena (Sangisore Garis)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Ketik kata bervokal "-a" (contoh: <span className="font-mono">nata bata</span>, <span className="font-mono">padha lara</span>, <span className="font-mono">basa jawa</span>) atau klik suku kata untuk melihat hasil tulisannya di bawah garis buku!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                aria-label="Ketik kata Latin aksara legena"
                value={latinInput}
                onChange={(e) => setLatinInput(e.target.value)}
                placeholder="Ketik kata vokal a, misal: nata bata"
                className="flex-1 px-3.5 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => setLatinInput('')}
                className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                Contoh Kata dari Buku Sumber (Hal. 58–63):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BOOK_PRACTICE_WORDS.map((w) => (
                  <button
                    key={w.latin}
                    type="button"
                    onClick={() => setLatinInput(w.latin)}
                    title={w.meaning}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                      latinInput.toLowerCase() === w.latin
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                    }`}
                  >
                    {w.latin}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ruled Line Output */}
          <div className="lg:col-span-6 p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Tampilan Garis Buku (Sangisore Garis):</span>
              <button
                type="button"
                onClick={() => speakText(latinInput)}
                className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-medium hover:underline"
              >
                <Volume2 className="w-3.5 h-3.5" /> Bacakan
              </button>
            </div>
            <div className="pt-2 pb-1">
              <div className="aksara-ruled-line text-teal-800 dark:text-teal-300 min-h-16">
                <span className="font-javanese text-3xl sm:text-4xl tracking-wide text-slate-900 dark:text-slate-100">
                  {transliterated.glyph || '—'}
                </span>
              </div>
            </div>
            {transliterated.tokens.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                {transliterated.tokens
                  .filter((t) => t.latin !== ' ')
                  .map((tok, i) => (
                    <div
                      key={i}
                      className={`px-2.5 py-1 rounded-md border text-center ${
                        tok.valid
                          ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                          : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
                      }`}
                    >
                      <div className="font-javanese text-lg text-slate-900 dark:text-slate-100">
                        {tok.glyph}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {tok.latin}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Pembanding Aksara Mirip (IKTP 4.1.3) & Flowchart Aji Saka (IKTP 4.1.2) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Similar Glyph Comparator */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Pembanding Visual · IKTP 4.1.3
              </p>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Bedakake Aksara Jawa kang Mirip
              </h4>
            </div>
            <Eye className="w-5 h-5 text-slate-400" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SIMILAR_PAIRS.map((p, idx) => (
              <button
                key={`${p.a}-${p.b}`}
                type="button"
                onClick={() => setPairIdx(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  idx === pairIdx
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {p.a} vs {p.b}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[charA, charB].map((ch) => (
              <div
                key={ch.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-center space-y-2"
              >
                <div className="font-javanese text-5xl text-slate-900 dark:text-slate-100">
                  {ch.glyph}
                </div>
                <div className="text-sm font-bold text-teal-700 dark:text-teal-400">
                  "{ch.latin}"
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ch.strokeHint}
                </p>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-xs text-teal-900 dark:text-teal-200">
            <strong>Kunci pembeda:</strong> {currentPair.tip}
          </div>
        </section>

        {/* Flowchart Sejarah Aji Saka */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              Flowchart Sejarah · IKTP 4.1.2
            </p>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Alur Legenda Aji Saka (Medhang Kamulan)
            </h4>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {AJI_SAKA_STEPS.map((st, idx) => (
              <button
                key={st.step}
                type="button"
                onClick={() => setStoryStepIdx(idx)}
                className={`p-2 rounded-lg border text-xs font-semibold transition-colors flex items-center justify-center gap-1 ${
                  idx === storyStepIdx
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <span>Tahap {idx + 1}</span>
                {idx < 3 && <ArrowRight className="w-3 h-3 hidden sm:inline" />}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5">
            <h5 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {AJI_SAKA_STEPS[storyStepIdx].step}
            </h5>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {AJI_SAKA_STEPS[storyStepIdx].detail}
            </p>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400 pt-2 border-t border-slate-200 dark:border-slate-700">
              {AJI_SAKA_STEPS[storyStepIdx].baris}
            </p>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              disabled={storyStepIdx === 0}
              onClick={() => setStoryStepIdx((i) => Math.max(0, i - 1))}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={storyStepIdx === AJI_SAKA_STEPS.length - 1}
              onClick={() => setStoryStepIdx((i) => Math.min(AJI_SAKA_STEPS.length - 1, i + 1))}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 text-white disabled:opacity-40"
            >
              Tahap Berikutnya
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
