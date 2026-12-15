import React, { useEffect, useState } from 'react';
import { QuizProgressModuleKey, QuizQuestion } from '../types';
import { QuizCard } from './QuizCard';
import { Award, BookCheck, Sparkles, CloudCheck, UserCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';

interface QuizSectionProps {
  title: string;
  moduleCode: string;
  moduleKey: QuizProgressModuleKey;
  questions: QuizQuestion[];
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  title,
  moduleCode,
  moduleKey,
  questions,
}) => {
  const { accountCategory, quizProgressMap, saveQuizResult } = useAuth();
  const [answeredMap, setAnsweredMap] = useState<
    Record<string, { correct: boolean; ratio: number }>
  >({});

  // Reset local question map when switching modules
  useEffect(() => {
    setAnsweredMap({});
  }, [moduleKey]);

  const savedProgress = quizProgressMap[moduleKey];

  const handleQuestionAnswered = (qId: string, isCorrect: boolean, ratio: number) => {
    setAnsweredMap(prev => {
      const updated = { ...prev, [qId]: { correct: isCorrect, ratio } };

      const answeredCount = Object.keys(updated).length;
      const totalRatio = Object.values(updated).reduce((acc, curr) => acc + curr.ratio, 0);
      const pct = questions.length > 0 ? Math.round((totalRatio / questions.length) * 100) : 0;
      const completed = answeredCount === questions.length;

      // Sync to Firestore if signed in as Guru or Siswa
      void saveQuizResult(moduleKey, pct, answeredCount, questions.length, completed);

      if (completed && totalRatio / questions.length >= 0.75) {
        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 },
          });
        } catch {
          // ignore if canvas not supported
        }
      }
      return updated;
    });
  };

  const answeredCount = Object.keys(answeredMap).length;
  const totalScoreRatio = Object.values(answeredMap).reduce((acc, curr) => acc + curr.ratio, 0);
  const averageScore =
    questions.length > 0 ? Math.round((totalScoreRatio / questions.length) * 100) : 0;
  const isComplete = answeredCount === questions.length;

  return (
    <div className="mt-8 pt-6 border-t-2 border-dashed border-[#DFE3E6]">
      {/* Quiz Section Header */}
      <div className="bg-[#FFFFFF] border border-[#DFE3E6] rounded-xl p-5 mb-5 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#EBF2EC] text-[#4E6C54] flex items-center justify-center font-bold">
              <BookCheck className="w-5 h-5 text-[#4E6C54]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                  Kuis Formatif Terintegrasi • {moduleCode}
                </span>
                {accountCategory === 'tamu' ? (
                  <span className="text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <UserCheck className="w-3 h-3" /> Mode Tamu (Latihan Lokal)
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <CloudCheck className="w-3 h-3" />
                    {savedProgress
                      ? `Tersimpan di Akun (${savedProgress.score}%)`
                      : 'Tersinkron ke Akun'}
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-[#1E2C3A]">{title}</h3>
            </div>
          </div>

          {/* Progress & Live Score Indicator */}
          <div className="flex items-center gap-4 bg-[#F9F9F7] px-4 py-2 rounded-lg border border-[#DFE3E6]">
            <div className="text-right">
              <p className="text-[11px] text-slate-500 font-medium">Progres Soal</p>
              <p className="text-xs font-bold text-[#1E2C3A]">
                {answeredCount} / {questions.length} Selesai
              </p>
            </div>
            <div className="h-7 w-[1px] bg-slate-300" />
            <div className="text-right">
              <p className="text-[11px] text-slate-500 font-medium">Nilai Rata-rata</p>
              <p className="text-xs font-bold text-[#4E6C54]">{averageScore}%</p>
            </div>
          </div>
        </div>

        {isComplete && (
          <div className="mt-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-900">
            <span className="flex items-center gap-2 font-medium">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Selamat! Kamu telah menyelesaikan seluruh evaluasi pemahaman untuk modul ini dengan
              skor {averageScore}%.
            </span>
            <span className="font-bold flex items-center gap-1 text-emerald-700">
              <Award className="w-4 h-4" /> Tuntas
            </span>
          </div>
        )}
      </div>

      {/* Render Questions List */}
      <div className="space-y-4">
        {questions.map((q, index) => (
          <QuizCard
            key={`${moduleKey}-${q.id}`}
            question={q}
            questionNumber={index + 1}
            onAnswered={(isCorrect, ratio) => handleQuestionAnswered(q.id, isCorrect, ratio)}
          />
        ))}
      </div>
    </div>
  );
};
