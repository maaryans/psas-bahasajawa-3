import React from 'react';
import { BabId } from '../types/mpi';
import {
  Headphones,
  MessageCircleHeart,
  Images,
  Feather,
} from 'lucide-react';

export const HeroJavaneseIllustration: React.FC = () => (
  <svg
    viewBox="0 0 360 180"
    fill="none"
    className="w-full h-36 sm:h-44 rounded-xl border border-teal-200/70 dark:border-teal-800/60 bg-gradient-to-br from-teal-50 via-amber-50/60 to-sky-50 dark:from-teal-950/60 dark:via-slate-900 dark:to-sky-950/40"
    aria-hidden="true"
  >
    {/* Soft decorative sun & hills */}
    <circle cx="295" cy="42" r="22" className="fill-amber-300/60 dark:fill-amber-500/30" />
    <path
      d="M0 148 Q75 112 165 138 T360 128 V180 H0 Z"
      className="fill-teal-600/15 dark:fill-teal-500/15"
    />
    <path
      d="M0 160 Q110 132 220 154 T360 146 V180 H0 Z"
      className="fill-teal-700/20 dark:fill-teal-400/20"
    />

    {/* Open Story Book (Pasinaon 1 & 3) */}
    <g transform="translate(28, 48)">
      <rect x="0" y="16" width="96" height="66" rx="8" className="fill-white dark:fill-slate-800 stroke-teal-700 dark:stroke-teal-400" strokeWidth="2" />
      <line x1="48" y1="18" x2="48" y2="80" className="stroke-teal-600/50 dark:stroke-teal-400/50" strokeWidth="1.5" />
      <line x1="12" y1="32" x2="38" y2="32" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="43" x2="35" y2="43" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="54" x2="38" y2="54" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="58" y="28" width="28" height="22" rx="4" className="fill-amber-100 dark:fill-amber-900/50 stroke-amber-500" strokeWidth="1.5" />
      <circle cx="67" cy="36" r="3" className="fill-amber-500" />
      <path d="M61 47 L69 40 L75 45 L82 38 L85 47 Z" className="fill-teal-600/60" />
      <line x1="58" y1="60" x2="84" y2="60" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* Aksara Jawa Scroll Card (Pasinaon 4) */}
    <g transform="translate(142, 28)">
      <rect x="0" y="0" width="94" height="72" rx="10" className="fill-white dark:fill-slate-800 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
      <line x1="12" y1="22" x2="82" y2="22" className="stroke-teal-600/70 dark:stroke-teal-400/70" strokeWidth="2" />
      <text
        x="47"
        y="50"
        textAnchor="middle"
        className="fill-slate-800 dark:fill-slate-100 font-javanese"
        fontSize="24"
        fontWeight="600"
      >
        ꦲꦤꦕ
      </text>
      <text
        x="47"
        y="65"
        textAnchor="middle"
        className="fill-amber-700 dark:fill-amber-300"
        fontSize="9"
        fontWeight="700"
      >
        Aksara Legena
      </text>
    </g>

    {/* Polite Speech Bubble (Pasinaon 2) */}
    <g transform="translate(248, 82)">
      <rect x="0" y="0" width="88" height="48" rx="10" className="fill-teal-700 dark:fill-teal-600" />
      <path d="M16 48 L12 58 L28 48 Z" className="fill-teal-700 dark:fill-teal-600" />
      <text x="44" y="21" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
        Sugeng Enjing
      </text>
      <text x="44" y="36" textAnchor="middle" fill="#ccfbf1" fontSize="8.5">
        Unggah-Ungguh
      </text>
    </g>

    {/* Small friendly star accents */}
    <path d="M132 126 L135 133 L142 136 L135 139 L132 146 L129 139 L122 136 L129 133 Z" className="fill-amber-500/80" />
    <path d="M254 34 L256 39 L261 41 L256 43 L254 48 L252 43 L247 41 L252 39 Z" className="fill-teal-600/70" />
  </svg>
);

export const BabIconBadge: React.FC<{ babId: BabId; size?: 'sm' | 'md' }> = ({
  babId,
  size = 'md',
}) => {
  const dim = size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-11 h-11 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  if (babId === 'bab-1') {
    return (
      <div
        className={`${dim} bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/80 flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <Headphones className={iconSize} />
      </div>
    );
  }
  if (babId === 'bab-2') {
    return (
      <div
        className={`${dim} bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80 flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <MessageCircleHeart className={iconSize} />
      </div>
    );
  }
  if (babId === 'bab-3') {
    return (
      <div
        className={`${dim} bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800/80 flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <Images className={iconSize} />
      </div>
    );
  }
  return (
    <div
      className={`${dim} bg-violet-100 dark:bg-violet-950/70 text-violet-800 dark:text-violet-300 border border-violet-200 dark:border-violet-800/80 flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <Feather className={iconSize} />
    </div>
  );
};
