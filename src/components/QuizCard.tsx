import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, AlertCircle, RefreshCw, CheckSquare, HelpCircle } from 'lucide-react';

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  onAnswered?: (isCorrect: boolean, scoreRatio: number) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({ question, questionNumber, onAnswered }) => {
  // State for single-choice
  const [selectedSingle, setSelectedSingle] = useState<string | null>(null);
  
  // State for multiple-choice
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);
  
  // Submission and evaluation state
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [scorePercentage, setScorePercentage] = useState<number>(0);

  // Handle single-choice selection
  const handleSingleSelect = (optionId: string) => {
    if (isSubmitted) return;
    setSelectedSingle(optionId);
    setIsSubmitted(true);

    const chosenOption = question.options.find(o => o.id === optionId);
    const correct = !!chosenOption?.isCorrect;
    const ratio = correct ? 1 : 0;
    setScorePercentage(correct ? 100 : 0);

    if (onAnswered) {
      onAnswered(correct, ratio);
    }
  };

  // Toggle option for multiple-choice
  const toggleMultiSelect = (optionId: string) => {
    if (isSubmitted) return;
    setSelectedMulti(prev =>
      prev.includes(optionId) ? prev.filter(id => id !== optionId) : [...prev, optionId]
    );
  };

  // Evaluate multi-choice answers
  const handleMultiSubmit = () => {
    if (isSubmitted || selectedMulti.length === 0) return;
    setIsSubmitted(true);

    const totalCorrectOptions = question.options.filter(o => o.isCorrect).length;
    let correctlyChosen = 0;
    let wronglyChosen = 0;

    question.options.forEach(opt => {
      const isChosen = selectedMulti.includes(opt.id);
      if (opt.isCorrect && isChosen) correctlyChosen++;
      if (!opt.isCorrect && isChosen) wronglyChosen++;
    });

    // Score calculation: (correctly chosen - wrongly chosen) / total correct, clamped between 0 and 1
    const rawRatio = Math.max(0, (correctlyChosen - wronglyChosen) / totalCorrectOptions);
    const pct = Math.round(rawRatio * 100);
    setScorePercentage(pct);

    const isFullyCorrect = correctlyChosen === totalCorrectOptions && wronglyChosen === 0;
    if (onAnswered) {
      onAnswered(isFullyCorrect, rawRatio);
    }
  };

  // Reset answer for mastery learning
  const handleReset = () => {
    setSelectedSingle(null);
    setSelectedMulti([]);
    setIsSubmitted(false);
    setScorePercentage(0);
  };

  const isMulti = question.type === 'multiple';

  return (
    <div className="bg-white rounded-xl border border-[#DFE3E6] p-5 shadow-sm transition-all mb-4 hover:border-[#6B8E73]/50">
      {/* Question Header & Type Badge */}
      <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
        <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#EBF2EC] text-[#4E6C54]">
          {question.tag}
        </span>
        <div className="flex items-center gap-2">
          {isMulti ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
              <CheckSquare className="w-3.5 h-3.5 text-blue-600" />
              Pilihan Ganda Kompleks (Pilih Lebih Dari Satu)
            </span>
          ) : (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
              Pilihan Ganda Tunggal
            </span>
          )}
        </div>
      </div>

      {/* Question Prompt */}
      <h4 className="text-[#1E2C3A] font-semibold text-base mb-1.5 leading-snug">
        <span className="text-[#6B8E73] font-bold mr-1.5">{questionNumber}.</span>
        {question.prompt}
      </h4>

      {question.subPrompt && (
        <p className="text-xs font-medium text-slate-500 mb-3 italic">
          {question.subPrompt}
        </p>
      )}

      {/* Options List */}
      <div className="space-y-2 mt-3">
        {question.options.map((opt, idx) => {
          const letter = String.fromCharCode(65 + idx);
          
          if (isMulti) {
            // MULTI-SELECT OPTION RENDERING
            const isChecked = selectedMulti.includes(opt.id);
            let optionStyles = 'border-slate-200 bg-white hover:border-[#6B8E73] hover:bg-[#F9F9F7] text-[#1E2C3A]';
            let iconElement = (
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isChecked ? 'bg-[#6B8E73] border-[#6B8E73] text-white' : 'border-slate-300 bg-white'}`}>
                {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>
            );
            let statusTag = null;

            if (isSubmitted) {
              if (opt.isCorrect && isChecked) {
                // Correctly selected
                optionStyles = 'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-medium';
                iconElement = <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />;
                statusTag = <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">Tepat Dipilih</span>;
              } else if (opt.isCorrect && !isChecked) {
                // Missed correct answer
                optionStyles = 'border-amber-400 bg-amber-50/70 text-amber-950 border-dashed';
                iconElement = <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />;
                statusTag = <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">Harusnya Dipilih</span>;
              } else if (!opt.isCorrect && isChecked) {
                // Incorrectly chosen
                optionStyles = 'border-red-400 bg-red-50/80 text-red-950';
                iconElement = <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />;
                statusTag = <span className="text-[11px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded">Pilihan Keliru</span>;
              } else {
                // Correctly unselected distractor
                optionStyles = 'border-slate-200 bg-slate-50/50 text-slate-500 opacity-75';
                iconElement = <div className="w-5 h-5 rounded border border-slate-300 bg-slate-100" />;
              }
            }

            return (
              <label
                key={opt.id}
                onClick={() => toggleMultiSelect(opt.id)}
                className={`flex items-start gap-3 p-3 rounded-lg border text-sm cursor-pointer transition-all ${optionStyles} ${isSubmitted ? 'cursor-default' : ''}`}
              >
                <div className="pt-0.5 flex-shrink-0">
                  {iconElement}
                </div>
                <div className="flex-1 leading-relaxed">
                  <span className="font-bold mr-1.5 text-slate-700">{letter}.</span>
                  {opt.text}
                </div>
                {statusTag && (
                  <div className="flex-shrink-0 pl-2">
                    {statusTag}
                  </div>
                )}
              </label>
            );
          } else {
            // SINGLE-CHOICE OPTION RENDERING
            const isSelected = selectedSingle === opt.id;
            let btnStyles = 'border-slate-200 bg-white hover:border-[#6B8E73] hover:bg-[#F9F9F7] text-[#1E2C3A]';

            if (isSubmitted) {
              if (opt.isCorrect) {
                btnStyles = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
              } else if (isSelected && !opt.isCorrect) {
                btnStyles = 'border-red-400 bg-red-50 text-red-950';
              } else {
                btnStyles = 'border-slate-200 bg-slate-50/50 text-slate-400 opacity-60';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => handleSingleSelect(opt.id)}
                className={`w-full text-left flex items-start gap-3 p-3 rounded-lg border text-sm transition-all ${btnStyles}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isSubmitted && opt.isCorrect
                    ? 'bg-emerald-600 text-white'
                    : isSubmitted && isSelected && !opt.isCorrect
                    ? 'bg-red-600 text-white'
                    : isSelected
                    ? 'bg-[#6B8E73] text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}>
                  {letter}
                </span>
                <span className="flex-1 leading-relaxed">{opt.text}</span>
                {isSubmitted && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                )}
                {isSubmitted && isSelected && !opt.isCorrect && (
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                )}
              </button>
            );
          }
        })}
      </div>

      {/* Multi-Select Action Button */}
      {isMulti && !isSubmitted && (
        <div className="mt-4 flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            {selectedMulti.length === 0
              ? 'Centang pilihan jawaban yang menurutmu benar di atas.'
              : `${selectedMulti.length} pilihan dicentang.`}
          </p>
          <button
            type="button"
            disabled={selectedMulti.length === 0}
            onClick={handleMultiSubmit}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedMulti.length === 0
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-[#6B8E73] hover:bg-[#4E6C54] text-white shadow-sm'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            Periksa Jawaban
          </button>
        </div>
      )}

      {/* Post-submission Feedback & Scientific Explanation */}
      {isSubmitted && (
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className={`p-3.5 rounded-lg border mb-3 flex items-start gap-3 ${
            scorePercentage === 100
              ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
              : scorePercentage > 0
              ? 'bg-amber-50/90 border-amber-300 text-amber-950'
              : 'bg-red-50/90 border-red-300 text-red-950'
          }`}>
            {scorePercentage === 100 ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            ) : scorePercentage > 0 ? (
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            )}

            <div className="flex-1 text-xs leading-relaxed">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-sm">
                  {scorePercentage === 100
                    ? 'Luar Biasa, Jawaban Tepat Sempurna!'
                    : scorePercentage > 0
                    ? `Jawaban Benar Sebagian (${scorePercentage}%)`
                    : 'Jawaban Kurang Tepat'}
                </span>
                {isMulti && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/80 border border-current">
                    Skor: {scorePercentage}/100
                  </span>
                )}
              </div>
              <p className="mt-1">
                <strong className="text-slate-800">Pembahasan Ilmiah:</strong> {question.explanation}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" />
              Sains SMP • Fase D Kurikulum Merdeka
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs text-[#4E6C54] hover:text-[#1E2C3A] font-medium py-1 px-2.5 rounded hover:bg-slate-100 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Coba Ulangi Soal Ini
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
