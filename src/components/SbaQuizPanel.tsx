import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ClinicalCase, SbaQuizResult } from '../types/clinical';
import { getSbaQuestionsForCase } from '../data/sbaQuestions';
import { clinicalAudio } from '../utils/sound';

interface SbaQuizPanelProps {
  caseData: ClinicalCase;
  existingResult?: SbaQuizResult;
  onSaveResult: (result: SbaQuizResult) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const SbaQuizPanel: React.FC<SbaQuizPanelProps> = ({
  caseData,
  existingResult,
  onSaveResult,
}) => {
  const questions = useMemo(() => getSbaQuestionsForCase(caseData), [caseData]);

  const [answeredIndices, setAnsweredIndices] = useState<Record<string, number>>(
    () => existingResult?.answeredIndices ?? {},
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAllReview, setShowAllReview] = useState(
    () => Boolean(existingResult && Object.keys(existingResult.answeredIndices).length >= questions.length),
  );

  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(answeredIndices).length;
  const allAnswered = answeredCount === questions.length;
  const correctCount = questions.reduce(
    (sum, q) => sum + (answeredIndices[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const scorePct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (answeredIndices[questionId] !== undefined) return;
    const question = questions.find((q) => q.id === questionId);
    if (!question) return;

    const nextAnswered = { ...answeredIndices, [questionId]: optionIdx };
    setAnsweredIndices(nextAnswered);

    if (optionIdx === question.correctIndex) {
      clinicalAudio.success();
    } else {
      clinicalAudio.alert();
    }

    if (Object.keys(nextAnswered).length === questions.length) {
      const nextCorrect = questions.reduce(
        (sum, q) => sum + (nextAnswered[q.id] === q.correctIndex ? 1 : 0),
        0,
      );
      onSaveResult({
        correct: nextCorrect,
        total: questions.length,
        answeredIndices: nextAnswered,
        completedAt: new Date().toISOString(),
      });
    }
  };

  const handleRetake = () => {
    setAnsweredIndices({});
    setCurrentIndex(0);
    setShowAllReview(false);
    clinicalAudio.click();
  };

  const renderQuestionCard = (q: (typeof questions)[number], qIdx: number) => {
    const pickedIdx = answeredIndices[q.id];
    const isAnswered = pickedIdx !== undefined;
    const isCorrect = isAnswered && pickedIdx === q.correctIndex;

    return (
      <div
        key={q.id}
        className="rounded-xl border border-[#C6E4DF] bg-[#FCFFFE] p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEFEB] pb-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3B3F]">
            <GraduationCap className="h-4 w-4 text-[#0D7A6F]" />
            <span>
              Question {qIdx + 1} of {questions.length}
            </span>
            <span className="text-[#94B5B9]">·</span>
            <span className="text-[#4B6B70]">{q.topicTag}</span>
          </div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
            {q.difficulty === 'FELLOWSHIP' ? 'Fellowship Level · 5-Option SBA' : 'Board Hard · 5-Option SBA'}
          </div>
        </div>

        <p className="text-[15px] leading-relaxed font-medium text-[#152E32]">
          {q.stem}
        </p>

        <div className="space-y-2">
          {q.options.map((optText, optIdx) => {
            const letter = OPTION_LETTERS[optIdx];
            const isTrueOption = optIdx === q.correctIndex;
            const isUserPick = pickedIdx === optIdx;

            let cardClasses =
              'border-[#CDE5E1] bg-white hover:border-[#0D7A6F] hover:bg-[#F2FAF9] text-[#1D393D]';
            let letterClasses = 'bg-[#EAF6F5] text-[#0D7A6F] border-[#C5E2DD]';

            if (isAnswered) {
              if (isTrueOption) {
                cardClasses =
                  'border-emerald-500 bg-emerald-50/80 text-emerald-950 ring-1 ring-emerald-200';
                letterClasses = 'bg-emerald-600 text-white border-emerald-700';
              } else if (isUserPick && !isTrueOption) {
                cardClasses = 'border-rose-500 bg-rose-50/80 text-rose-950 ring-1 ring-rose-200';
                letterClasses = 'bg-rose-600 text-white border-rose-700';
              } else {
                cardClasses = 'border-[#E2F0ED] bg-[#F7FBFA] text-[#607D82] opacity-80';
                letterClasses = 'bg-[#EEF6F5] text-[#7A989C] border-[#DCECE9]';
              }
            }

            return (
              <button
                key={letter}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(q.id, optIdx)}
                className={`w-full min-h-[48px] text-left rounded-lg border px-3.5 py-2.5 transition flex items-start gap-3 ${cardClasses} ${
                  !isAnswered ? 'cursor-pointer active:scale-[0.995]' : 'cursor-default'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs font-bold font-mono ${letterClasses}`}
                >
                  {letter}
                </span>
                <span className="flex-1 text-[13.5px] leading-snug">{optText}</span>
                {isAnswered && isTrueOption && (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-700 mt-0.5" />
                )}
                {isAnswered && isUserPick && !isTrueOption && (
                  <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-600 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`rounded-lg border p-3.5 space-y-2 ${
              isCorrect
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-rose-300 bg-rose-50/70'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide ${
                  isCorrect ? 'text-emerald-800' : 'text-rose-800'
                }`}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Correct — Single Best Answer ({OPTION_LETTERS[q.correctIndex]})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" />
                    <span>
                      Incorrect — You selected {OPTION_LETTERS[pickedIdx]} · True Answer:{' '}
                      {OPTION_LETTERS[q.correctIndex]}
                    </span>
                  </>
                )}
              </div>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-[#3C5C62]">
                <BookOpen className="h-3.5 w-3.5 text-[#0D7A6F]" />
                {q.nelsonCitation}
              </span>
            </div>
            <div className="text-[13.5px] leading-relaxed text-[#183337]">
              <span className="font-bold text-[#0F2A2E]">Academic Explanation: </span>
              {q.explanation}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header summary strip */}
      <div className="rounded-xl border border-[#C6E4DF] bg-[#F2FAF9] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0D7A6F]">
            Post-Case Single Best Answer (SBA) Examination
          </div>
          <div className="text-sm font-bold text-[#142C30] mt-0.5">
            {caseData.diagnosisName} ({caseData.icd10})
          </div>
          <div className="text-xs text-[#4E6E73]">
            5 options (A–E) · 1 true single best answer · Detailed Nelson 22nd Ed. rationale unlocked after each answer
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#547479]">
              SBA Progress
            </div>
            <div className="text-base font-bold font-mono tabular-nums text-[#142C30]">
              {answeredCount}/{questions.length} Answered
              {answeredCount > 0 && (
                <span className="ml-2 text-[#0D7A6F]">
                  ({correctCount}/{answeredCount} Correct)
                </span>
              )}
            </div>
          </div>
          {allAnswered && (
            <button
              type="button"
              onClick={handleRetake}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#BCE0DA] bg-white hover:bg-[#EAF6F5] text-xs font-semibold text-[#17363A] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake
            </button>
          )}
        </div>
      </div>

      {/* Completion Banner */}
      {allAnswered && (
        <div
          className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
            scorePct >= 75
              ? 'border-emerald-300 bg-emerald-50/70'
              : scorePct >= 50
              ? 'border-amber-300 bg-amber-50/70'
              : 'border-rose-300 bg-rose-50/70'
          }`}
        >
          <div className="flex items-center gap-3">
            <Award
              className={`h-8 w-8 shrink-0 ${
                scorePct >= 75
                  ? 'text-emerald-700'
                  : scorePct >= 50
                  ? 'text-amber-700'
                  : 'text-rose-700'
              }`}
            />
            <div>
              <div className="text-sm font-bold text-[#142C30]">
                Topic SBA Complete: {correctCount} / {questions.length} Correct ({scorePct}%)
              </div>
              <div className="text-xs text-[#456368]">
                {scorePct === 100
                  ? 'Fellowship Distinction — All high-difficulty Nelson clinical concepts mastered.'
                  : scorePct >= 50
                  ? 'Solid clinical reasoning — Review the detailed distractor explanations below to close gaps.'
                  : 'High-yield learning opportunity — Study every explanation and consult the Nelson Monograph tab.'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAllReview((v) => !v)}
            className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[#0D7A6F] hover:bg-[#0A635A] text-white text-xs font-semibold cursor-pointer"
          >
            {showAllReview ? 'Single Question View' : 'Show All Explanations'}
          </button>
        </div>
      )}

      {/* Question Display */}
      {showAllReview ? (
        <div className="space-y-4">
          {questions.map((q, idx) => renderQuestionCard(q, idx))}
        </div>
      ) : (
        <>
          {renderQuestionCard(currentQ, currentIndex)}

          {/* Question Stepper Footer */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-[#C6E4DF] bg-white hover:bg-[#F2FAF9] disabled:opacity-40 text-xs font-semibold text-[#1A393D] flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Question
            </button>

            <div className="flex items-center gap-2">
              {questions.map((q, idx) => {
                const ans = answeredIndices[q.id];
                const isDone = ans !== undefined;
                const isRight = isDone && ans === q.correctIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 w-9 rounded-lg border text-xs font-bold font-mono transition cursor-pointer ${
                      idx === currentIndex
                        ? 'border-[#0D7A6F] bg-[#0D7A6F] text-white'
                        : isDone
                        ? isRight
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                          : 'border-rose-400 bg-rose-50 text-rose-800'
                        : 'border-[#CBE5E0] bg-white text-[#4A6A6F] hover:bg-[#F2FAF9]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={currentIndex >= questions.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0D7A6F] hover:bg-[#0A635A] disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              Next Question
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
