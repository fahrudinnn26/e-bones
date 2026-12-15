import React from 'react';
import {
  MODULE_1_QUIZZES,
  MODULE_2_QUIZZES,
  MODULE_3_QUIZZES,
  MODULE_4_QUIZZES,
  MODULE_5_QUIZZES
} from '../data/labData';
import { QuizSection } from './QuizSection';
import { useAuth } from '../context/AuthContext';
import {
  Bone,
  Layers,
  Compass,
  Activity,
  ShieldAlert,
  Award,
  BookOpen,
  CheckSquare,
  Sparkles,
  ArrowRight,
  UserCheck
} from 'lucide-react';

export type QuizModuleKey = 'modul1' | 'modul2' | 'modul3' | 'modul4' | 'modul5';

interface QuizHubProps {
  activeModule: QuizModuleKey;
  onSelectModule: (mod: QuizModuleKey) => void;
  onNavigateToMaterial: (mod: QuizModuleKey) => void;
  onOpenFinalExam: () => void;
}

interface ModuleInfo {
  key: QuizModuleKey;
  code: string;
  name: string;
  icon: React.ReactNode;
  questionCount: number;
  description: string;
}

const MODULES_INFO: ModuleInfo[] = [
  {
    key: 'modul1',
    code: 'TP 1',
    name: '1. Komponen & Fungsi Sistem Gerak',
    icon: <Bone className="w-4 h-4" />,
    questionCount: MODULE_1_QUIZZES.length,
    description: 'Pilar gerak tulang pasif, sendi artikulasi, otot aktif, hematopoiesis & kalsium.'
  },
  {
    key: 'modul2',
    code: 'TP 2',
    name: '2. Rangka Aksial & Apendikular',
    icon: <Layers className="w-4 h-4" />,
    questionCount: MODULE_2_QUIZZES.length,
    description: 'Sumbu poros 80 tulang pelindung organ vs 126 tulang lokomosi anggota gerak.'
  },
  {
    key: 'modul3',
    code: 'TP 3',
    name: '3. Ragam Persendian & Kinematika',
    icon: <Compass className="w-4 h-4" />,
    questionCount: MODULE_3_QUIZZES.length,
    description: 'Sinartrosis, amfiartrosis, dan 5 macam sendi sinovial (engsel, peluru, putar, pelana, geser).'
  },
  {
    key: 'modul4',
    code: 'TP 4',
    name: '4. Jaringan Otot & Kerja Siku',
    icon: <Activity className="w-4 h-4" />,
    questionCount: MODULE_4_QUIZZES.length,
    description: 'Histologi otot polos/lurik/jantung serta koordinasi antagonis bisep-trisep siku.'
  },
  {
    key: 'modul5',
    code: 'TP 5',
    name: '5. Gangguan Gerak & Kebiasaan Sehat',
    icon: <ShieldAlert className="w-4 h-4" />,
    questionCount: MODULE_5_QUIZZES.length,
    description: 'Diagnosis skoliosis, osteoporosis, fraktura, lordosis, kifosis & postur ergonomis.'
  }
];

export const QuizHub: React.FC<QuizHubProps> = ({
  activeModule,
  onSelectModule,
  onNavigateToMaterial,
  onOpenFinalExam
}) => {
  const { accountCategory, quizProgressMap, setIsAccountModalOpen } = useAuth();
  const currentInfo = MODULES_INFO.find(m => m.key === activeModule) || MODULES_INFO[0];

  const getQuestions = (key: QuizModuleKey) => {
    switch (key) {
      case 'modul1': return MODULE_1_QUIZZES;
      case 'modul2': return MODULE_2_QUIZZES;
      case 'modul3': return MODULE_3_QUIZZES;
      case 'modul4': return MODULE_4_QUIZZES;
      case 'modul5': return MODULE_5_QUIZZES;
      default: return MODULE_1_QUIZZES;
    }
  };

  const totalQuestions = MODULES_INFO.reduce((sum, m) => sum + m.questionCount, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Guest reminder banner */}
      {accountCategory === 'tamu' && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-center justify-between flex-wrap gap-3 text-xs text-amber-950">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Anda sedang berlatih sebagai <strong>Tamu</strong>. Nilai latihan tidak tersimpan ke akun atau kelas Guru.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsAccountModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-[#1E2C3A] text-white font-bold hover:bg-slate-800 transition-colors"
          >
            Masuk sebagai Siswa / Guru
          </button>
        </div>
      )}

      {/* Top Banner Dedicated Quiz Page */}
      <div className="bg-white rounded-2xl border border-[#DFE3E6] p-6 shadow-xs">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 uppercase tracking-wide flex items-center gap-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-[#D96B5B]" />
                Halaman Khusus Soal & Evaluasi Formatif
              </span>
              <span className="text-xs font-medium text-slate-500">
                Terpisah dari Materi Pembelajaran
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#1E2C3A]">
              Bank Soal & Uji Pemahaman Formatif (TP 1 - TP 5)
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Uji pemahaman biologis dan kinematikamu secara mandiri. Setiap soal dilengkapi pembahasan mendalam, verifikasi jawaban, dan umpan balik formatif.
            </p>
          </div>

          {/* Quick Exam Shortcut Badge */}
          <div className="flex items-center gap-3 bg-[#F9F9F7] p-3 rounded-xl border border-[#DFE3E6]">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Bank Soal Terpadu</span>
              <span className="text-sm font-bold text-[#1E2C3A]">{totalQuestions} Soal Formatif</span>
            </div>
            <div className="h-8 w-[1px] bg-slate-200" />
            <button
              type="button"
              onClick={onOpenFinalExam}
              className="px-3.5 py-2 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Ujian Akhir & Sertifikat</span>
            </button>
          </div>
        </div>

        {/* Module Picker Navigation Tabs */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2.5">
            Pilih Kuis Modul yang Ingin Dikerjakan:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {MODULES_INFO.map(mod => {
              const isActive = mod.key === activeModule;
              const saved = quizProgressMap[mod.key];
              return (
                <button
                  key={mod.key}
                  type="button"
                  onClick={() => onSelectModule(mod.key)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                    isActive
                      ? 'bg-[#1E2C3A] text-white border-[#1E2C3A] shadow-sm'
                      : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-white hover:border-[#6B8E73]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full gap-1">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#EBF2EC] text-[#4E6C54]'
                      }`}
                    >
                      {mod.code}
                    </span>
                    <span className="text-[11px] font-semibold opacity-80">
                      {saved ? `Skor ${saved.score}%` : `${mod.questionCount} Soal`}
                    </span>
                  </div>

                  <div>
                    <div className="font-bold text-xs flex items-center gap-1.5 line-clamp-1">
                      {mod.name.split('. ')[1]}
                    </div>
                    <p className={`text-[10px] mt-0.5 line-clamp-2 leading-relaxed ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}>
                      {mod.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Module Quiz Header & Navigation to Material */}
      <div className="bg-white rounded-xl border border-[#DFE3E6] p-4 flex items-center justify-between flex-wrap gap-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#EBF2EC] text-[#4E6C54] flex items-center justify-center font-bold">
            {currentInfo.icon}
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#4E6C54] uppercase tracking-wide">
              Kuis Formatif Aktif • {currentInfo.code}
            </span>
            <h3 className="text-base font-bold text-[#1E2C3A]">
              {currentInfo.name}
            </h3>
          </div>
        </div>

        {/* Shortcut button back to read the corresponding learning material */}
        <button
          type="button"
          onClick={() => onNavigateToMaterial(activeModule)}
          className="px-3.5 py-1.5 rounded-lg border border-[#DFE3E6] bg-[#F9F9F7] hover:bg-white text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-all"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#4E6C54]" />
          <span>Buka Materi {currentInfo.code}</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>

      {/* The Quiz Section Component (Isolated and Dedicated!) */}
      <QuizSection
        title={`Evaluasi Pemahaman Formatif: ${currentInfo.name}`}
        moduleCode={currentInfo.code}
        moduleKey={activeModule}
        questions={getQuestions(activeModule)}
      />

      {/* Bottom Completion & Final Exam Callout */}
      <div className="bg-[#EBF2EC]/70 border border-[#6B8E73]/40 p-5 rounded-2xl flex items-center justify-between flex-wrap gap-4 shadow-2xs">
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#4E6C54] uppercase tracking-wide flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Evaluasi Akhir Komprehensif
          </span>
          <h4 className="text-base font-bold text-[#1E2C3A]">
            Siap Menguji Penguasaan Seluruh Sistem Gerak?
          </h4>
          <p className="text-xs text-slate-600 max-w-xl">
            Ikuti Ujian Akhir dengan standar Kriteria Ketercapaian Tujuan Pembelajaran (KKTP minimal 75) untuk menerbitkan Sertifikat Digital Kelulusan resmi.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenFinalExam}
          className="px-5 py-2.5 rounded-xl bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2"
        >
          <Award className="w-4 h-4 text-amber-300" />
          <span>Mulai Ujian Akhir Komprehensif</span>
        </button>
      </div>
    </div>
  );
};
