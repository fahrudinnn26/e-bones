import React, { useEffect, useState } from 'react';
import { FINAL_EXAM_QUESTIONS } from '../data/labData';
import { QuizCard } from './QuizCard';
import { Award, CheckCircle2, RotateCcw, Printer, Sparkles, X, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';

interface FinalExamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FinalExamModal: React.FC<FinalExamModalProps> = ({ isOpen, onClose }) => {
  const { profile, accountCategory, saveQuizResult } = useAuth();
  const [studentName, setStudentName] = useState<string>('Siswa Kelas VIII');
  const [answeredMap, setAnsweredMap] = useState<Record<string, { correct: boolean; ratio: number }>>({});
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  useEffect(() => {
    if (profile?.displayName) {
      setStudentName(profile.displayName);
    } else if (accountCategory === 'tamu') {
      setStudentName('Pengunjung Tamu');
    }
  }, [profile?.displayName, accountCategory, isOpen]);

  if (!isOpen) return null;

  const handleAnswer = (qId: string, isCorrect: boolean, ratio: number) => {
    setAnsweredMap(prev => {
      const updated = { ...prev, [qId]: { correct: isCorrect, ratio } };
      const count = Object.keys(updated).length;
      const totalRatio = Object.values(updated).reduce((acc, c) => acc + c.ratio, 0);
      const finalScore = Math.round((totalRatio / FINAL_EXAM_QUESTIONS.length) * 100);
      const completed = count === FINAL_EXAM_QUESTIONS.length;

      void saveQuizResult('ujian_akhir', finalScore, count, FINAL_EXAM_QUESTIONS.length, completed);

      if (completed && finalScore >= 75) {
        try {
          confetti({
            particleCount: 80,
            spread: 80,
            origin: { y: 0.6 }
          });
        } catch {
          // ignore
        }
      }
      return updated;
    });
  };

  const answeredCount = Object.keys(answeredMap).length;
  const totalRatio = Object.values(answeredMap).reduce((acc, c) => acc + c.ratio, 0);
  const finalScore = FINAL_EXAM_QUESTIONS.length > 0
    ? Math.round((totalRatio / FINAL_EXAM_QUESTIONS.length) * 100)
    : 0;
  const isPassed = finalScore >= 75;
  const isCompleted = answeredCount === FINAL_EXAM_QUESTIONS.length;

  const handleReset = () => {
    setAnsweredMap({});
    setShowCertificate(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1E2C3A]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-[#DFE3E6] max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl my-auto">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#DFE3E6] flex items-center justify-between bg-[#F9F9F7] rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#4E6C54] flex items-center justify-center font-bold">
              <Award className="w-5 h-5 text-[#4E6C54]" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#6B8E73] uppercase tracking-wider">
                Evaluasi Akhir E-bones • Fase D
              </span>
              <h3 className="text-lg font-bold text-[#1E2C3A]">
                Uji Kompetensi Mandiri Terpadu
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Student Profile Bar */}
          <div className="bg-[#F9F9F7] p-4 rounded-xl border border-[#DFE3E6] flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <User className="w-4 h-4 text-slate-500" />
              <label htmlFor="student-name-input" className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                Nama Peserta Didik:
              </label>
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Ketik nama lengkapmu..."
                className="text-xs font-bold px-3 py-1.5 rounded-lg border border-[#DFE3E6] bg-white flex-1 focus:outline-none focus:border-[#6B8E73]"
              />
            </div>

            {/* Score pill */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] text-slate-500 block font-semibold">Progres Soal</span>
                <span className="text-xs font-bold text-[#1E2C3A]">
                  {answeredCount} / {FINAL_EXAM_QUESTIONS.length}
                </span>
              </div>
              <div className="h-6 w-[1px] bg-slate-300" />
              <div className="text-right">
                <span className="text-[10px] text-slate-500 block font-semibold">Skor Terkini</span>
                <span className={`text-sm font-bold ${isPassed ? 'text-[#4E6C54]' : 'text-[#C0392B]'}`}>
                  {finalScore} / 100
                </span>
              </div>
            </div>
          </div>

          {/* Certificate View if requested and completed */}
          {showCertificate ? (
            <div className="bg-[#FFFFFF] p-8 rounded-2xl border-4 border-double border-[#6B8E73] relative shadow-lg text-center space-y-4">
              <div className="flex justify-center mb-2">
                <div className="w-16 h-16 rounded-full bg-[#EBF2EC] flex items-center justify-center text-[#4E6C54]">
                  <Award className="w-10 h-10" />
                </div>
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-[#4E6C54]">
                KEMENTERIAN PENDIDIKAN, KEBUDAYAAN, RISET, DAN TEKNOLOGI
              </span>
              <h2 className="text-2xl font-black text-[#1E2C3A] tracking-tight">
                SERTIFIKAT KELULUSAN E-BONES
              </h2>
              <p className="text-xs text-slate-500">
                Nomor Registrasi Portofolio Sains: EBONES-IPA-{Math.floor(100000 + Math.random() * 900000)}
              </p>

              <div className="my-6 py-4 border-y border-dashed border-[#DFE3E6]">
                <p className="text-xs text-slate-600 mb-1">Diberikan secara terhormat kepada:</p>
                <h3 className="text-2xl font-bold text-[#1E2C3A] text-emerald-950 underline decoration-[#6B8E73] decoration-2 underline-offset-4">
                  {studentName || 'Peserta Didik'}
                </h3>
                <p className="text-xs text-slate-600 mt-2 max-w-lg mx-auto leading-relaxed">
                  Telah berhasil menyelesaikan seluruh rangkaian praktikum interaktif dan evaluasi formatif sistem gerak
                  pada mata pelajaran <strong>Ilmu Pengetahuan Alam (IPA) Fase D • Kelas VIII</strong> dengan capaian kompetensi:
                </p>
                <div className="inline-block mt-3 px-4 py-1.5 rounded-full bg-[#EBF2EC] text-[#4E6C54] font-bold text-sm border border-[#6B8E73]/40">
                  Predikat: {finalScore >= 90 ? 'Sangat Memuaskan (A)' : finalScore >= 75 ? 'Kompeten (B)' : 'Cukup'} • Skor Akhir: {finalScore}/100
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-4 px-6">
                <div>
                  <p className="font-semibold text-slate-800">Tanggal Penyelesaian:</p>
                  <p>{new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">Status Validasi:</p>
                  <p className="text-emerald-700 font-bold flex items-center gap-1 justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Terverifikasi Sistem Lab
                  </p>
                </div>
              </div>

              <div className="flex justify-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-lg bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-2 hover:bg-slate-800 shadow-xs"
                >
                  <Printer className="w-4 h-4" /> Cetak Sertifikat
                </button>
                <button
                  type="button"
                  onClick={() => setShowCertificate(false)}
                  className="px-4 py-2 rounded-lg bg-[#F9F9F7] text-slate-700 border border-[#DFE3E6] text-xs font-bold hover:bg-slate-100"
                >
                  Kembali ke Daftar Soal
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Completed Banner */}
              {isCompleted && (
                <div className={`p-4 rounded-xl border flex items-center justify-between flex-wrap gap-3 ${
                  isPassed
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}>
                  <div>
                    <h5 className="font-bold text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      {isPassed ? 'Selamat! Kamu Dinyatakan Lulus Uji Kompetensi' : 'Evaluasi Selesai, Perlu Peningkatan'}
                    </h5>
                    <p className="text-xs mt-0.5">
                      Nilai akhir: <strong>{finalScore}/100</strong> (Kriteria Ketercapaian Tujuan Pembelajaran: 75).
                    </p>
                  </div>

                  {isPassed && (
                    <button
                      type="button"
                      onClick={() => setShowCertificate(true)}
                      className="px-4 py-2 rounded-lg bg-[#4E6C54] hover:bg-[#1E2C3A] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
                    >
                      <Award className="w-4 h-4" />
                      Lihat Sertifikat Kelulusan
                    </button>
                  )}
                </div>
              )}

              {/* Questions List */}
              <div className="space-y-4">
                {FINAL_EXAM_QUESTIONS.map((q, idx) => (
                  <QuizCard
                    key={q.id}
                    question={q}
                    questionNumber={idx + 1}
                    onAnswered={(isCorrect, ratio) => handleAnswer(q.id, isCorrect, ratio)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#DFE3E6] bg-[#F9F9F7] rounded-b-2xl flex items-center justify-between">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DFE3E6] bg-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Mulai Ulang Tes
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#1E2C3A] text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            Tutup Jendela Evaluasi
          </button>
        </div>
      </div>
    </div>
  );
};
