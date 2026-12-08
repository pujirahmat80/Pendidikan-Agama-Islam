export type QuestionType = 'pg' | 'pgk' | 'bs';

export interface PgOption {
  id: string;
  text: string;
  isArabic?: boolean;
}

export interface PgkOption {
  id: string;
  text: string;
}

export interface BsStatement {
  id: string;
  text: string;
  correctAnswer: boolean; // true = Benar, false = Salah
}

export interface BaseQuestion {
  number: number;
  type: QuestionType;
  prompt: string;
  arabicPrompt?: string;
  subPrompt?: string;
  instruction: string;
}

export interface PgQuestion extends BaseQuestion {
  type: 'pg';
  options: PgOption[];
  correctOptionId: string;
}

export interface PgkQuestion extends BaseQuestion {
  type: 'pgk';
  options: PgkOption[];
  correctOptionIds: string[];
}

export interface BsQuestion extends BaseQuestion {
  type: 'bs';
  statements: BsStatement[];
}

export type ExamQuestion = PgQuestion | PgkQuestion | BsQuestion;

export interface StudentIdentity {
  fullName: string;
  studentClass: string;
  absentNumber: string;
}

export type AnswerValue =
  | string // PG selected option id
  | string[] // PGK selected option ids
  | Record<string, boolean>; // BS map of statementId -> boolean

export type StudentAnswers = Record<number, AnswerValue>;

export interface GradedQuestionDetail {
  questionNumber: number;
  type: QuestionType;
  isCorrect: boolean;
  pointsEarned: number;
}

export interface ExamSubmissionResult {
  resultId: string;
  student: StudentIdentity;
  score: number;
  correctCount: number;
  totalQuestions: number;
  pgCorrect: number;
  pgkCorrect: number;
  bsCorrect: number;
  passed: boolean;
  status: 'TUNTAS' | 'BELUM_TUNTAS';
  message: string;
  attemptNumber: number;
  durationSeconds: number;
  submittedAtIso: string;
  details: GradedQuestionDetail[];
}

export interface StoredExamRecord {
  id: string;
  studentName: string;
  studentClass: string;
  absentNumber: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  pgCorrect: number;
  pgkCorrect: number;
  bsCorrect: number;
  passed: boolean;
  status: 'TUNTAS' | 'BELUM_TUNTAS';
  attemptNumber: number;
  durationSeconds: number;
  submittedAt: Date | null;
  teacherNote?: string;
}

export interface RealTimeNotificationItem {
  id: string;
  resultId: string;
  studentName: string;
  studentClass: string;
  absentNumber: string;
  score: number;
  passed: boolean;
  status: 'TUNTAS' | 'BELUM_TUNTAS';
  message: string;
  teacherNote?: string;
  syncedToServer: boolean;
  createdAtIso: string;
}
