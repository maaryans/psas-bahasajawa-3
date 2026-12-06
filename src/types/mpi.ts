export type BabId = 'bab-1' | 'bab-2' | 'bab-3' | 'bab-4';

export type CognitiveLevel = 'C1' | 'C2' | 'C3' | 'C4';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export type QuestionType =
  | 'pg'
  | 'bs'
  | 'menjodohkan'
  | 'isian'
  | 'uraian';

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
  leftJavanese?: boolean;
  rightJavanese?: boolean;
}

export interface RubricCriterion {
  aspek: string;
  skorMax: number;
  deskripsi: string;
}

export interface EvaluationQuestion {
  id: string;
  number: number;
  babId: BabId;
  tpId: string;
  iktpId: string;
  iktpLabel: string;
  type: QuestionType;
  cognitive: CognitiveLevel;
  difficulty: DifficultyLevel;
  sourceTag: 'Buku Sumber' | 'Adaptasi Sumber' | 'Pengayaan';
  sourceNote: string;
  prompt: string;
  passage?: string;
  javanesePrompt?: string;
  // For PG
  options?: { id: string; text: string; isJavanese?: boolean }[];
  // For BS
  bsStatements?: { id: string; text: string; answer: boolean }[];
  // For PG & BS single
  correctAnswer?: string | boolean;
  // For Menjodohkan
  matchingPairs?: MatchingPair[];
  // For Isian
  acceptedAnswers?: string[];
  // For Uraian
  rubric?: RubricCriterion[];
  sampleAnswer?: string;
  keywords?: string[];
  // Scoring & Feedback
  maxScore: number;
  explanationCorrect: string;
  explanationIncorrect: string;
  remedialTip: string;
}

export interface FormativeQuestion {
  id: string;
  iktpId: string;
  question: string;
  javaneseText?: string;
  options: { id: string; text: string; isJavanese?: boolean }[];
  correctId: string;
  explanation: string;
}

export interface IKTPUnit {
  id: string;
  code: string;
  title: string;
  babId: BabId;
  tpId: string;
  apersepsi: string;
  tujuan: string;
  prasyarat: string;
  konsepInti: {
    judul: string;
    penjelasan: string;
    sumber: 'Buku Sumber' | 'Pengetahuan Pendukung' | 'Asumsi Pedagogis';
  }[];
  contohKonkret: {
    judul: string;
    isi: string;
    terjemahan?: string;
    isJavanese?: boolean;
  }[];
  miskonsepsi: {
    keliru: string;
    pelurusan: string;
  };
  aktivitasMemahami: string;
  aktivitasMengaplikasi: string;
  aktivitasMerefleksi: string;
  labTabTarget?: 'simak' | 'pacelathon' | 'narasi' | 'aksara';
  rangkuman: string[];
  kriteriaKeberhasilan: string;
  remedial: string;
  pengayaan: string;
  formativeQuestions: FormativeQuestion[];
}

export interface SubbabTP {
  id: string;
  code: string;
  title: string;
  rumusanTP: string;
  iktpList: IKTPUnit[];
}

export interface BabCP {
  id: BabId;
  code: string;
  pasinaonName: string;
  title: string;
  rumusanCP: string;
  description: string;
  subbabList: SubbabTP[];
}

export interface StudentNarrativeWork {
  id: string;
  title: string;
  seriesOrder: string;
  paragraph: string;
  createdAt: string;
}

export interface StudentReflection {
  iktpId: string;
  mood: 'senang' | 'paham' | 'butuh-latihan';
  note: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: string;
  mode: 'evaluasi' | 'adaptif';
  date: string;
  durationSeconds: number;
  score: number;
  maxScore: number;
  iktpBreakdown: Record<string, { earned: number; max: number }>;
  totalCorrect: number;
  totalQuestions: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  gameMode: string;
  score: number;
  accuracy: number;
  date: string;
}

export interface StudentProfile {
  name: string;
  school: string;
  className: string;
  customLogoDataUrl?: string;
  customCP?: Record<BabId, string>;
  customTP?: Record<string, string>;
}

export interface AccessibilitySettings {
  theme: 'light' | 'dark';
  textScale: 'normal' | 'large' | 'xlarge';
  highContrast: boolean;
  reduceMotion: boolean;
}

export interface ProgressState {
  profile: StudentProfile;
  accessibility: AccessibilitySettings;
  completedIktp: string[];
  formativeScores: Record<string, { score: number; total: number }>;
  reflections: Record<string, StudentReflection>;
  narrativeWorks: StudentNarrativeWork[];
  pacelathonWorks: { id: string; scenario: string; dialogue: string; createdAt: string }[];
  quizAttempts: QuizAttempt[];
  leaderboard: LeaderboardEntry[];
  badges: string[];
  xp: number;
}
