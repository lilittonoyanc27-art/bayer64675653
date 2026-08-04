import React, { useState } from 'react';
import { Quest, QuestStep, UserStats } from './types';
import { Map, CheckCircle, AlertTriangle, RotateCcw, Award } from 'lucide-react';

interface QuestViewProps {
  quests: Quest[];
  stats: UserStats;
  onCompleteExercise: (exId: string, isCorrect: boolean) => void;
}

export const QuestView: React.FC<QuestViewProps> = ({
  quests,
  stats,
  onCompleteExercise
}) => {
  const [selectedQuestId, setSelectedQuestId] = useState<string>(quests[0]?.id || '');
  const [currentStepId, setCurrentStepId] = useState<string>('step1');
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string; nextId?: string } | null>(null);

  const quest = quests.find((q) => q.id === selectedQuestId) || quests[0];
  const currentStep: QuestStep | undefined = quest?.steps.find((s) => s.id === currentStepId) || quest?.steps[0];

  const handleSelectOption = (idx: number) => {
    setSelectedOptionIdx(idx);
    if (!currentStep) return;

    const opt = currentStep.options[idx];
    const isCorrect = opt.isCorrect;

    setFeedback({
      isCorrect,
      text: isCorrect
        ? `✅ Ճիշտ որոշում! ${opt.explanationHy}`
        : `❌ Սխալ որոշում: ${opt.explanationHy}`,
      nextId: opt.nextStepId
    });

    onCompleteExercise(`quest-${quest.id}-${currentStep.id}`, isCorrect);
  };

  const handleNextStep = () => {
    if (feedback?.nextId) {
      setCurrentStepId(feedback.nextId);
      setSelectedOptionIdx(null);
      setFeedback(null);
    }
  };

  const handleRestartQuest = () => {
    setCurrentStepId('step1');
    setSelectedOptionIdx(null);
    setFeedback(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-md text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 min-w-0 max-w-full">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Map className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <span>Ինտերակտիվ կվեստներ</span>
          </h2>
          <p className="text-slate-300 text-xs mt-1">
            Ընկղմվեք իրական պատմությունների մեջ, կայացրեք որոշումներ և կիրառեք նախդիրները ճիշտ իրավիճակներում։
          </p>
        </div>
      </div>

      {quest && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 min-w-0 max-w-full overflow-hidden">
          <div className="break-words">
            <h1 className="text-2xl font-serif font-bold text-slate-900 break-words">{quest.titleEs} ({quest.titleHy})</h1>
            <p className="text-slate-600 text-sm mt-1 break-words">{quest.descriptionHy}</p>
          </div>

          {currentStep ? (
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-6">
              {/* Story line */}
              <div className="space-y-2">
                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded border border-blue-200 uppercase">
                  Իրավիճակ {currentStep.id}
                </span>
                <p className="text-lg font-serif font-bold text-slate-900 mt-2 leading-relaxed">
                  {currentStep.storyEs}
                </p>
                <p className="text-blue-900 text-sm font-semibold">
                  🇦🇲 {currentStep.storyHy}
                </p>
              </div>

              {/* Question */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="text-base font-bold text-slate-900">
                  {currentStep.questionHy}
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {currentStep.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`p-4 rounded-xl border text-left font-semibold text-sm transition-all ${
                        selectedOptionIdx === oIdx
                          ? opt.isCorrect
                            ? 'bg-emerald-600 text-white font-bold border-emerald-600 shadow-sm'
                            : 'bg-rose-600 text-white font-bold border-rose-600 shadow-sm'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400 shadow-sm'
                      }`}
                    >
                      {opt.textEs}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback */}
              {feedback && (
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 shadow-sm">
                  <p className="text-sm font-semibold text-slate-800">{feedback.text}</p>
                  {feedback.isCorrect && feedback.nextId && (
                    <button
                      onClick={handleNextStep}
                      className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-sm"
                    >
                      Շարունակել պատմությունը ➔
                    </button>
                  )}
                  {feedback.isCorrect && !feedback.nextId && (
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
                      <Award className="w-5 h-5 text-emerald-600" />
                      <span>Շնորհավորում ենք! Դուք հաջողությամբ ավարտեցիք այս կվեստը։</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center p-8 text-slate-500">
              <button
                onClick={handleRestartQuest}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm flex items-center gap-2 mx-auto shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Սկսել կվեստը սկզբից</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
