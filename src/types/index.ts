export type ModuleId = 'modul1' | 'modul2' | 'modul3' | 'modul4' | 'modul5' | 'evaluasi' | 'model3d' | 'dashboard_guru';

export type AccountCategory = 'guru' | 'siswa' | 'tamu';
export type RegisteredAccountCategory = 'guru' | 'siswa';
export type QuizProgressModuleKey = 'modul1' | 'modul2' | 'modul3' | 'modul4' | 'modul5' | 'ujian_akhir';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  accountCategory: RegisteredAccountCategory;
  schoolName?: string;
  className?: string;
  joinedClassId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ClassroomData {
  classCode: string;
  className: string;
  schoolName?: string;
  teacherId: string;
  teacherName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface QuizProgressRecord {
  studentId: string;
  moduleKey: QuizProgressModuleKey;
  score: number;
  answeredCount: number;
  totalQuestions: number;
  completed: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ClassSubmissionRecord {
  id: string;
  classId: string;
  studentId: string;
  studentName: string;
  studentClassName?: string;
  moduleKey: QuizProgressModuleKey;
  score: number;
  answeredCount: number;
  totalQuestions: number;
  completed: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudentScoreRecord {
  id: string;
  studentId: string;
  studentName: string;
  studentClassName?: string;
  schoolName?: string;
  joinedClassId?: string;
  moduleKey: QuizProgressModuleKey;
  score: number;
  answeredCount: number;
  totalQuestions: number;
  completed: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TeacherApprovalRecord {
  teacherId: string;
  teacherName: string;
  schoolName?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type QuestionType = 'single' | 'multiple';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  subPrompt?: string; // e.g. "Pilihlah 3 jawaban yang benar" or "Pilih semua yang sesuai"
  options: QuizOption[];
  explanation: string;
  tag: string;
}

export interface BonePart {
  id: string;
  name: string;
  latinName: string;
  category: 'aksial' | 'apendikular';
  subCategory: string;
  count: number;
  description: string;
  functionText: string;
  funFact?: string;
}

export interface JointData {
  id: string;
  name: string;
  latinName: string;
  mobilityType: 'diartrosis' | 'amfiartrosis' | 'sinartrosis';
  movementAxis: string;
  direction: string;
  analogDescription: string;
  anatomyDescription: string;
  locations: string[];
}

export interface MuscleTypeData {
  name: string;
  latinName: string;
  shape: string;
  nucleus: string;
  control: string;
  speed: string;
  location: string;
  microscopicFeatures: string;
}

export interface MedicalCase {
  id: string;
  title: string;
  badge: string;
  patientProfile: string;
  symptoms: string;
  diagnosis: string;
  medicalExplanation: string;
  prevention: string[];
}

export interface GlossaryItem {
  term: string;
  category: string;
  definition: string;
  example: string;
}
