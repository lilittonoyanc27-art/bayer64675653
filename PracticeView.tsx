import React, { useState } from 'react';
import { PrepositionItem, Exercise, UserStats, ExerciseType } from './types';
import { PenTool, CheckCircle, AlertTriangle, ArrowRight, RotateCcw, Volume2, Sparkles, Filter } from 'lucide-react';
import { speakSpanish } from './speechUtils';

interface PracticeViewProps {
  phrases: PrepositionItem[];
  verbs: PrepositionItem[];
  stats: UserStats;
  onCompleteExercise: (exId: string, isCorrect: boolean) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  phrases,
  verbs,
  stats,
  onCompleteExercise
}) => {
  const allItems = [...phrases, ...verbs];
  const allExercises: { item: PrepositionItem; ex: Exercise }[] = [];

  allItems.forEach((item) => {
    (item.exercises || []).forEach((ex) => {
      allExercises.push({ item, ex });
    });
  });

  const [selectedType, setSelectedType] = useState<ExerciseType | 'all'>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const [userAnswer, setUserAnswer] = useState<string>('');
  const [selectedChoiceIdx, setSelectedChoiceIdx] = useState<number | null>(null);
  const [builtWords, setBuiltWords] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  // Filtered exercises
  const filtered = allExercises.filter(({ item, ex }) => {
    if (selectedType !== 'all' && ex.type !== selectedType) return false;
    if (selectedCategoryId !== 'all' && item.id !== selectedCategoryId) return false;
    return true;
  });

  const current = filtered[currentIndex];

  const handleSpeak = (text: string) => {
    speakSpanish(text);
  };

  const handleCheck = () => {
    if (!current) return;
    const { ex } = current;
    let isCorrect = false;

    if (ex.type === 'choice') {
      isCorrect = ex.optionsEs?.[selectedChoiceIdx ?? -1] === ex.answerEs;
    } else if (ex.type === 'build_sentence') {
      const sentence = builtWords.join(' ').trim().toLowerCase();
      isCorrect = sentence === ex.answerEs.trim().toLowerCase();
    } else {
      const cleanInput = userAnswer.trim().toLowerCase();
      const cleanTarget = ex.answerEs.trim().toLowerCase();
      isCorrect = cleanInput === cleanTarget || cleanTarget.includes(cleanInput);
    }

    setFeedback({
      isCorrect,
      text: isCorrect
        ? `✅ Ճիշտ է! (+10 pt) ${ex.explanationHy}`
        : `❌ Սխալ է! (Ճիշտ պատասխան: "${ex.answerEs}"). ${ex.explanationHy}`
    });

    onCompleteExercise(ex.id, isCorrect);
  };

  const handleNext = () => {
    if (currentIndex < filtered.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer('');
      setSelectedChoiceIdx(null);
      setBuiltWords([]);
      setFeedback(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Practice Header & Filters */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-md text-white space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <PenTool className="w-6 h-6 text-blue-400 flex-shrink-0" />
              <span>Ինտերակտիվ վարժարան</span>
            </h2>
            <p className="text-slate-300 text-xs mt-1">
              Լրացրեք բաց թողումները, թարգմանեք հայերենից իսպաներեն, ուղղեք սխալները և հավաքեք նախադասություններ։
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-bold text-blue-300 flex-shrink-0">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Հասանելի վարժություններ: {filtered.length}</span>
          </div>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 font-medium">
            <Filter className="w-3.5 h-3.5" />
            <span>Տեսակը:</span>
          </div>

          <button
            onClick={() => { setSelectedType('all'); setCurrentIndex(0); setFeedback(null); }}
            className={`px-3 py-1.5 rounded-md font-bold transition-all whitespace-nowrap ${
              selectedType === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Բոլորը
          </button>
          <button
            onClick={() => { setSelectedType('fill_gap'); setCurrentIndex(0); setFeedback(null); }}
            className={`px-3 py-1.5 rounded-md font-bold transition-all whitespace-nowrap ${
              selectedType === 'fill_gap' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Բաց թողումներ
          </button>
          <button
            onClick={() => { setSelectedType('translate_hy_es'); setCurrentIndex(0); setFeedback(null); }}
            className={`px-3 py-1.5 rounded-md font-bold transition-all whitespace-nowrap ${
              selectedType === 'translate_hy_es' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Թարգմանություն Hy➔Es
          </button>
          <button
            onClick={() => { setSelectedType('fix_error'); setCurrentIndex(0); setFeedback(null); }}
            className={`px-3 py-1.5 rounded-md font-bold transition-all whitespace-nowrap ${
              selectedType === 'fix_error' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Սխալների ուղղում
          </button>
          <button
            onClick={() => { setSelectedType('build_sentence'); setCurrentIndex(0); setFeedback(null); }}
            className={`px-3 py-1.5 rounded-md font-bold transition-all whitespace-nowrap ${
              selectedType === 'build_sentence' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Նախադասության կազմում
          </button>
        </div>
      </div>

      {/* Main exercise card */}
      {current ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 min-w-0 max-w-full overflow-hidden">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs px-3 py-1 rounded-md font-bold uppercase break-words">
              {current.item.spanish} ({current.item.armenian})
            </span>
            <span className="text-slate-500 text-xs font-semibold">
              {currentIndex + 1} / {filtered.length}
            </span>
          </div>

          <div className="break-words">
            <h3 className="text-lg font-bold text-slate-900 break-words">{current.ex.promptHy}</h3>
          </div>

          {/* Sentence display */}
          {current.ex.type !== 'build_sentence' && (
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-xl font-serif font-bold text-slate-900 flex items-center justify-between gap-4 break-words">
              <span className="break-words">{current.ex.sentenceEs}</span>
              <button
                onClick={() => handleSpeak(current.ex.sentenceEs.replace('_____', current.ex.answerEs))}
                className="p-2 bg-slate-200 hover:bg-blue-600 hover:text-white text-slate-700 rounded-lg transition-colors flex-shrink-0"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Input field */}
          {(current.ex.type === 'fill_gap' ||
            current.ex.type === 'translate_hy_es' ||
            current.ex.type === 'translate_es_hy' ||
            current.ex.type === 'fix_error') && (
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Գրեք պատասխանը իսպաներենով..."
              className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 text-base"
            />
          )}

          {/* Multiple choice */}
          {current.ex.type === 'choice' && current.ex.optionsEs && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.ex.optionsEs.map((opt, oIdx) => (
                <button
                  key={oIdx}
                  onClick={() => setSelectedChoiceIdx(oIdx)}
                  className={`p-4 rounded-xl border text-left font-semibold text-sm transition-all ${
                    selectedChoiceIdx === oIdx
                      ? 'bg-blue-600 text-white font-bold border-blue-600 shadow-sm'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Sentence Builder */}
          {current.ex.type === 'build_sentence' && current.ex.wordsEs && (
            <div className="space-y-4">
              <div className="min-h-[70px] bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap gap-2 items-center">
                {builtWords.length === 0 ? (
                  <span className="text-slate-400 text-sm">Սեղմեք բառերին հերթականությամբ...</span>
                ) : (
                  builtWords.map((w, idx) => (
                    <span key={idx} className="bg-blue-600 text-white font-bold px-3 py-1.5 rounded-lg text-sm shadow-sm">
                      {w}
                    </span>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {current.ex.wordsEs.map((w, idx) => (
                    <button
                      key={idx}
                      onClick={() => setBuiltWords([...builtWords, w])}
                      className="bg-white border border-slate-200 hover:border-blue-500 text-slate-800 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm"
                    >
                      {w}
                    </button>
                  ))}
                </div>
                <button onClick={() => setBuiltWords([])} className="text-xs text-rose-600 hover:underline flex items-center gap-1 font-bold">
                  <RotateCcw className="w-3.5 h-3.5" /> Մաքրել
                </button>
              </div>
            </div>
          )}

          {/* Buttons & Feedback */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handleCheck}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Ստուգել պատասխանը</span>
            </button>

            {feedback && (
              <button
                onClick={handleNext}
                className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <span>Հաջորդ վարժությունը</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {feedback && (
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 text-slate-800 text-sm leading-relaxed font-medium">
              {feedback.text}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-500 shadow-sm">
          Ոչ մի վարժություն չգտնվեց ընտրված ֆիլտրերով։
        </div>
      )}
    </div>
  );
};
