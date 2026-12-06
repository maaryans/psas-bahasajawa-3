import React from 'react';

interface SchoolLogoProps {
  customLogoDataUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  customLogoDataUrl,
  size = 'md',
}) => {
  const dim =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-11 h-11';

  if (customLogoDataUrl) {
    return (
      <img
        src={customLogoDataUrl}
        alt="Logo SD Negeri Pagebarang 01"
        referrerPolicy="no-referrer"
        className={`${dim} rounded-lg object-contain border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5`}
      />
    );
  }

  // Placeholder emblem: clean, easily replaceable geometric book + Javanese mountain motif
  return (
    <div
      className={`${dim} rounded-lg border border-teal-700/20 dark:border-teal-400/25 bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-800 dark:text-teal-300 shrink-0`}
      title="Placeholder Logo SD Negeri Pagebarang 01 (dapat diganti di menu Profil / Pengaturan)"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="w-4/5 h-4/5"
        aria-hidden="true"
      >
        <path
          d="M20 5L33 11V21C33 28.5 27.4 33.8 20 36C12.6 33.8 7 28.5 7 21V11L20 5Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <path
          d="M13 17.5C15.5 16.5 18 17 20 18.5C22 17 24.5 16.5 27 17.5V26.5C24.5 25.5 22 26 20 27.5C18 26 15.5 25.5 13 26.5V17.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M20 18.5V27.5" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="20" cy="12.5" r="2" fill="currentColor" />
      </svg>
    </div>
  );
};
