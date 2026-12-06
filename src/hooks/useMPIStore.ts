import { useState, useEffect, useCallback } from 'react';
import {
  AccessibilitySettings,
  BabId,
  LeaderboardEntry,
  ProgressState,
  QuizAttempt,
  StudentNarrativeWork,
  StudentReflection,
} from '../types/mpi';

const STORAGE_KEY = 'mpi_basa_jawa_k3_pagebarang_v1';

const DEFAULT_STATE: ProgressState = {
  profile: {
    name: 'Murid Kelas 3',
    school: 'SD Negeri Pagebarang 01',
    className: 'Kelas 3 · Fase B (2026/2027)',
  },
  accessibility: {
    theme: 'light',
    textScale: 'normal',
    highContrast: false,
    reduceMotion: false,
  },
  completedIktp: [],
  formativeScores: {},
  reflections: {},
  narrativeWorks: [],
  pacelathonWorks: [],
  quizAttempts: [],
  leaderboard: [],
  badges: [],
  xp: 0,
};

function loadInitialState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile ?? {}) },
      accessibility: { ...DEFAULT_STATE.accessibility, ...(parsed.accessibility ?? {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useMPIStore() {
  const [state, setState] = useState<ProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [state]);

  // Apply theme & accessibility classes to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.accessibility.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.classList.remove('text-scale-large', 'text-scale-xlarge');
    if (state.accessibility.textScale === 'large') {
      root.classList.add('text-scale-large');
    } else if (state.accessibility.textScale === 'xlarge') {
      root.classList.add('text-scale-xlarge');
    }

    root.classList.toggle('high-contrast', state.accessibility.highContrast);
    root.classList.toggle('reduce-motion', state.accessibility.reduceMotion);
  }, [state.accessibility]);

  const updateAccessibility = useCallback((patch: Partial<AccessibilitySettings>) => {
    setState((prev) => ({
      ...prev,
      accessibility: { ...prev.accessibility, ...patch },
    }));
  }, []);

  const updateStudentName = useCallback((name: string) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, name: name.trim() || 'Murid Kelas 3' },
    }));
  }, []);

  const updateSchoolLogo = useCallback((dataUrl: string | undefined) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, customLogoDataUrl: dataUrl },
    }));
  }, []);

  const updateCustomCPTP = useCallback(
    (type: 'cp' | 'tp', id: string, value: string) => {
      setState((prev) => {
        if (type === 'cp') {
          return {
            ...prev,
            profile: {
              ...prev.profile,
              customCP: { ...(prev.profile.customCP ?? {}), [id as BabId]: value } as Record<BabId, string>,
            },
          };
        }
        return {
          ...prev,
          profile: {
            ...prev.profile,
            customTP: { ...(prev.profile.customTP ?? {}), [id]: value },
          },
        };
      });
    },
    []
  );

  const markIktpCompleted = useCallback((iktpId: string) => {
    setState((prev) => {
      const exists = prev.completedIktp.includes(iktpId);
      const nextCompleted = exists ? prev.completedIktp : [...prev.completedIktp, iktpId];
      const nextBadges = [...prev.badges];
      if (nextCompleted.length >= 1 && !nextBadges.includes('Langkah Pertama')) {
        nextBadges.push('Langkah Pertama');
      }
      if (nextCompleted.length >= 8 && !nextBadges.includes('Separuh Perjalanan')) {
        nextBadges.push('Separuh Perjalanan');
      }
      if (nextCompleted.length >= 16 && !nextBadges.includes('Tuntas 16 IKTP')) {
        nextBadges.push('Tuntas 16 IKTP');
      }
      return {
        ...prev,
        completedIktp: nextCompleted,
        badges: nextBadges,
        xp: exists ? prev.xp : prev.xp + 25,
      };
    });
  }, []);

  const saveFormativeScore = useCallback((iktpId: string, score: number, total: number) => {
    setState((prev) => ({
      ...prev,
      formativeScores: {
        ...prev.formativeScores,
        [iktpId]: { score, total },
      },
      xp: prev.xp + score * 10,
    }));
  }, []);

  const saveReflection = useCallback((reflection: StudentReflection) => {
    setState((prev) => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [reflection.iktpId]: reflection,
      },
      xp: prev.xp + 10,
    }));
  }, []);

  const addNarrativeWork = useCallback((work: StudentNarrativeWork) => {
    setState((prev) => {
      const nextBadges = prev.badges.includes('Penulis Narasi Cilik')
        ? prev.badges
        : [...prev.badges, 'Penulis Narasi Cilik'];
      return {
        ...prev,
        narrativeWorks: [work, ...prev.narrativeWorks],
        badges: nextBadges,
        xp: prev.xp + 30,
      };
    });
  }, []);

  const addPacelathonWork = useCallback((scenario: string, dialogue: string) => {
    setState((prev) => {
      const nextBadges = prev.badges.includes('Santun Unggah-Ungguh')
        ? prev.badges
        : [...prev.badges, 'Santun Unggah-Ungguh'];
      return {
        ...prev,
        pacelathonWorks: [
          {
            id: `pac-${Date.now()}`,
            scenario,
            dialogue,
            createdAt: new Date().toISOString(),
          },
          ...prev.pacelathonWorks,
        ],
        badges: nextBadges,
        xp: prev.xp + 30,
      };
    });
  }, []);

  const recordQuizAttempt = useCallback((attempt: QuizAttempt) => {
    setState((prev) => {
      const nextBadges = [...prev.badges];
      if (attempt.mode === 'evaluasi' && !nextBadges.includes('Pejuang Gladhen Akhir')) {
        nextBadges.push('Pejuang Gladhen Akhir');
      }
      if (attempt.score >= 85 && !nextBadges.includes('Bintang Bahasa Jawa')) {
        nextBadges.push('Bintang Bahasa Jawa');
      }
      return {
        ...prev,
        quizAttempts: [attempt, ...prev.quizAttempts],
        badges: nextBadges,
        xp: prev.xp + Math.round(attempt.score),
      };
    });
  }, []);

  const recordGameScore = useCallback((gameMode: string, score: number, accuracy: number) => {
    setState((prev) => {
      const entry: LeaderboardEntry = {
        id: `lb-${Date.now()}`,
        name: prev.profile.name,
        gameMode,
        score,
        accuracy,
        date: new Date().toISOString(),
      };
      const updated = [entry, ...prev.leaderboard]
        .sort((a, b) => b.score - a.score)
        .slice(0, 20);
      const nextBadges = prev.badges.includes('Juara Gim Aksara') || score < 80
        ? prev.badges
        : [...prev.badges, 'Juara Gim Aksara'];
      return {
        ...prev,
        leaderboard: updated,
        badges: nextBadges,
        xp: prev.xp + Math.round(score / 4),
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      accessibility: prev.accessibility,
    }));
  }, []);

  return {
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
  };
}
