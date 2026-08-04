import React, { useState } from 'react';
import { PrepositionItem, Exercise, UserStats } from './types';
import { Volume2, Bookmark, CheckCircle, AlertTriangle, MessageSquare, BookOpen, HelpCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { speakSpanish } from './speechUtils';

interface PhraseCardViewProps {
  item: PrepositionItem;
  stats: UserStats;
  onToggleBookmark: (id: string) => void;
  onCompleteExercise: (exId: string, isCorrect: boolean) => void;
  onBack?: () => void;
}

export const PhraseCardView: React.FC<PhraseCardViewProps> = ({
  item,
  stats,
  onToggleBookmark,
  onCompleteExercise,
  onBack
}) => {
  const [activeTab, setActiveTab] = useState<'rules' | 'examples' | 'dialogue' | 'text' | 'practice'>('rules');
  const [exerciseIndex, setExerciseIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>({});
  const [checkedStatus, setCheckedStatus] = useState<{ [key: string]: boolean }>({});
  const [builtSentenceWords, setBuiltSentenceWords] = useState<string[]>([]);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [textQuestionAnswered, setTextQuestionAnswered] = useState<{ [qIdx: number]: number }>({});

  const isBookmarked = stats.bookmarkedIds.includes(item.id);
  const exercises = item.exercises || [];
  const currentExercise: Exercise | undefined = exercises[exerciseIndex];

  const handleSpeak = (text: string) => {
    speakSpanish(text);
  };

  const handleCheckAnswer = () => {
    if (!currentExercise) return;
    let isCorrect = false;

    if (currentExercise.type === 'choice') {
      isCorrect = currentExercise.optionsEs?.[selectedAnswerIndex ?? -1] === currentExercise.answerEs;
    } else if (currentExercise.type === 'build_sentence') {
      const sentence = builtSentenceWords.join(' ');
      isCorrect = sentence.trim().toLowerCase() === currentExercise.answerEs.trim().toLowerCase();
    } else {
      const answer = (userAnswers[currentExercise.id] || '').trim().toLowerCase();
      const target = currentExercise.answerEs.trim().toLowerCase();
      isCorrect = answer === target || target.includes(answer);
    }

    setCheckedStatus({ ...checkedStatus, [currentExercise.id]: isCorrect });
    onCompleteExercise(currentExercise.id, isCorrect);
  };

  const handleNextExercise = () => {
    if (exerciseIndex < exercises.length - 1) {
      setExerciseIndex(exerciseIndex + 1);
      setSelectedAnswerIndex(null);
      setBuiltSentenceWords([]);
    }
  };

  const handleResetSentenceBuild = () => {
    setBuiltSentenceWords([]);
  };

  const handleWordClick = (word: string) => {
    setBuiltSentenceWords([...builtSentenceWords, word]);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden transition-all">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-6 border-b border-slate-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="min-w-0 max-w-full">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-blue-500/20 text-blue-300 text-xs px-2.5 py-1 rounded-md font-bold border border-blue-500/30">
                {item.level}
              </span>
              <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                {item.category === 'phrase' ? 'Բարդ նախդիր' : 'Բայ նախդիրով'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1.5 flex items-center gap-3 break-words">
              <span className="break-words">{item.spanish}</span>
              <button
                onClick={() => handleSpeak(item.spanish)}
                className="p-1.5 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white transition-colors flex-shrink-0"
                title="Բարձրաձայն արտասանել"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </h2>
            <div className="mt-2 text-base sm:text-lg text-blue-300 font-semibold flex items-center gap-2 break-words">
              <span>🇦🇲 {item.armenian}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onToggleBookmark(item.id)}
              className={`p-2.5 rounded-lg border transition-all flex items-center gap-2 text-xs font-semibold whitespace-nowrap ${
                isBookmarked
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm font-bold'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              <Bookmark className="w-4 h-4 fill-current" />
              <span>{isBookmarked ? 'Ընտրված է' : 'Ավելացնել ընտրյալներում'}</span>
            </button>
            {onBack && (
              <button
                onClick={onBack}
                className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold whitespace-nowrap"
              >
                Հետ
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-slate-100 px-4 pt-3 border-b border-slate-200 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('rules')}
          className={`px-4 py-2.5 rounded-t-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'rules'
              ? 'bg-white text-blue-700 border-t-2 border-blue-600 border-x border-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          📘 Բացատրություն & Կանոններ
        </button>
        <button
          onClick={() => setActiveTab('examples')}
          className={`px-4 py-2.5 rounded-t-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'examples'
              ? 'bg-white text-blue-700 border-t-2 border-blue-600 border-x border-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          💬 Օրինակներ ({item.examples.length})
        </button>
        <button
          onClick={() => setActiveTab('dialogue')}
          className={`px-4 py-2.5 rounded-t-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'dialogue'
              ? 'bg-white text-blue-700 border-t-2 border-blue-600 border-x border-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🗣️ Դիալոգ
        </button>
        <button
          onClick={() => setActiveTab('text')}
          className={`px-4 py-2.5 rounded-t-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'text'
              ? 'bg-white text-blue-700 border-t-2 border-blue-600 border-x border-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          📖 Տեքստ
        </button>
        <button
          onClick={() => setActiveTab('practice')}
          className={`px-4 py-2.5 rounded-t-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'practice'
              ? 'bg-blue-600 text-white font-extrabold shadow-sm'
              : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
          }`}
        >
          <span>✍️ Վարժություններ</span>
          <span className="bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
            {exercises.length}
          </span>
        </button>
      </div>

      {/* Content area */}
      <div className="p-4 sm:p-6 min-w-0 max-w-full overflow-hidden">
        {/* TAB 1: RULES & EXPLANATIONS */}
        {activeTab === 'rules' && (
          <div className="space-y-6 min-w-0 max-w-full">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-5 break-words">
              <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>Բացատրություն</span>
              </h3>
              <p className="text-slate-800 text-sm leading-relaxed whitespace-pre-line break-words">
                {item.explanationHy}
              </p>
            </div>

            <div className="bg-emerald-50 border-l-4 border-emerald-600 rounded-r-xl p-5 break-words">
              <h3 className="text-sm font-bold text-emerald-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Կիրառության դեպքերը</span>
              </h3>
              <p className="text-slate-800 text-sm leading-relaxed whitespace-pre-line break-words">
                {item.whenUsedHy}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 break-words">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>Տարբերությունը նմանատիպ կառույցներից</span>
                </h3>
                <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line break-words">
                  {item.differenceHy}
                </p>
              </div>

              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 break-words">
                <h3 className="text-sm font-bold text-rose-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>Հաճախակի սխալներ</span>
                </h3>
                <p className="text-rose-900 text-sm leading-relaxed whitespace-pre-line break-words">
                  {item.commonMistakesHy}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EXAMPLES */}
        {activeTab === 'examples' && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Օրինակներ իսպաներենով արտասանությամբ և հայերեն թարգմանությամբ
            </h3>
            {item.examples.map((ex, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-4 hover:border-blue-400 transition-colors"
              >
                <div className="space-y-1">
                  <div className="text-slate-900 font-bold text-base flex items-center gap-2">
                    <span>{ex.es}</span>
                    <button
                      onClick={() => handleSpeak(ex.es)}
                      className="p-1 rounded bg-slate-200 hover:bg-blue-600 hover:text-white text-slate-700 transition-colors"
                      title="Լսել"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-blue-700 text-sm font-semibold">🇦🇲 {ex.hy}</div>
                  {ex.noteHy && <div className="text-slate-500 text-xs italic">💡 {ex.noteHy}</div>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: DIALOGUE */}
        {activeTab === 'dialogue' && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-4">
              <h3 className="text-sm font-bold text-blue-900 flex items-center gap-2 mb-1">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span>Իրական դիալոգ համատեքստում</span>
              </h3>
              <p className="text-slate-700 text-xs">
                Կարդացեք դիալոգը և լսեք արտասանությունը «{item.spanish}» կառույցի կիրառմամբ։
              </p>
            </div>

            <div className="space-y-3">
              {item.dialogue.map((line, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    idx % 2 === 0
                      ? 'bg-white border-slate-200 ml-0 mr-6 shadow-sm'
                      : 'bg-slate-50 border-slate-200 ml-6 mr-0'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-blue-700">{line.speaker}:</span>
                    <button
                      onClick={() => handleSpeak(line.es)}
                      className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1 font-medium"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Լսել
                    </button>
                  </div>
                  <div className="text-slate-900 font-bold text-sm">{line.es}</div>
                  <div className="text-slate-600 text-xs mt-1 font-medium">🇦🇲 {line.hy}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: MINI TEXT */}
        {activeTab === 'text' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-slate-900 mb-1">
                {item.miniText.titleEs} ({item.miniText.titleHy})
              </h3>
              <p className="text-slate-800 text-base leading-relaxed my-3 bg-slate-50 p-4 rounded-lg border border-slate-200 font-serif">
                {item.miniText.textEs}
              </p>
              <button
                onClick={() => handleSpeak(item.miniText.textEs)}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Volume2 className="w-4 h-4" />
                <span>Լսել ամբողջ տեքստը</span>
              </button>
              <div className="mt-4 pt-4 border-t border-slate-200 text-slate-700 text-sm">
                <span className="font-bold text-blue-900">Հայերեն թարգմանություն:</span>
                <p className="mt-1 leading-relaxed text-slate-700">{item.miniText.textHy}</p>
              </div>
            </div>

            {/* Questions */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Հարցեր տեքստի վերաբերյալ
              </h4>
              {item.miniText.questions.map((q, qIdx) => {
                const selectedOptIdx = textQuestionAnswered[qIdx];
                return (
                  <div key={qIdx} className="space-y-2 break-words">
                    <p className="text-slate-900 font-bold text-sm">
                      {qIdx + 1}. {q.questionHy}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {q.optionsHy.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          onClick={() => {
                            setTextQuestionAnswered({ ...textQuestionAnswered, [qIdx]: oIdx });
                          }}
                          className={`p-2.5 rounded-lg border text-xs text-left font-medium transition-colors shadow-sm break-words ${
                            selectedOptIdx === oIdx
                              ? oIdx === q.correctIndex
                                ? 'bg-emerald-600 text-white border-emerald-600 font-bold'
                                : 'bg-rose-600 text-white border-rose-600 font-bold'
                              : 'bg-white border-slate-200 hover:border-blue-500 text-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {selectedOptIdx !== undefined && (
                      <div
                        className={`p-3 rounded-lg text-xs font-semibold ${
                          selectedOptIdx === q.correctIndex
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : 'bg-rose-100 text-rose-800 border border-rose-200'
                        }`}
                      >
                        {selectedOptIdx === q.correctIndex
                          ? `✅ Ճիշտ է! ${q.explanationHy}`
                          : `❌ Սխալ է, փորձեք նորից:`}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: PRACTICE EXERCISES (30+ items) */}
        {activeTab === 'practice' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-slate-100 px-4 py-3 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-700">
                Վարժություն {exerciseIndex + 1} / {exercises.length}
              </span>
              <div className="flex items-center gap-1">
                {exercises.map((ex, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setExerciseIndex(idx);
                      setSelectedAnswerIndex(null);
                      setBuiltSentenceWords([]);
                    }}
                    className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                      idx === exerciseIndex
                        ? 'bg-blue-600 ring-2 ring-blue-600/50 scale-125'
                        : checkedStatus[ex.id]
                        ? 'bg-emerald-500'
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {currentExercise && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 shadow-sm">
                <div>
                  <span className="bg-blue-50 text-blue-700 text-[11px] font-bold px-2.5 py-1 rounded border border-blue-200 uppercase">
                    {currentExercise.type.replace('_', ' ')}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-2">
                    {currentExercise.promptHy}
                  </h3>
                </div>

                {/* Sentence Display */}
                {currentExercise.type !== 'build_sentence' && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xl font-medium text-slate-900 flex items-center justify-between gap-4 font-serif">
                    <span>{currentExercise.sentenceEs}</span>
                    <button
                      onClick={() => handleSpeak(currentExercise.sentenceEs.replace('_____', currentExercise.answerEs))}
                      className="p-2 bg-slate-200 hover:bg-blue-600 hover:text-white text-slate-700 rounded-lg transition-colors"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {/* Multi-choice options */}
                {currentExercise.type === 'choice' && currentExercise.optionsEs && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentExercise.optionsEs.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => setSelectedAnswerIndex(oIdx)}
                        className={`p-4 rounded-xl border text-left font-semibold text-sm transition-all ${
                          selectedAnswerIndex === oIdx
                            ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-sm'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {/* Fill gap / text input */}
                {(currentExercise.type === 'fill_gap' ||
                  currentExercise.type === 'translate_hy_es' ||
                  currentExercise.type === 'translate_es_hy' ||
                  currentExercise.type === 'fix_error') && (
                  <div>
                    <input
                      type="text"
                      value={userAnswers[currentExercise.id] || ''}
                      onChange={(e) =>
                        setUserAnswers({ ...userAnswers, [currentExercise.id]: e.target.value })
                      }
                      placeholder="Գրեք պատասխանը իսպաներեն կամ հայերեն..."
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                )}

                {/* Sentence builder */}
                {currentExercise.type === 'build_sentence' && currentExercise.wordsEs && (
                  <div className="space-y-4">
                    <div className="min-h-[60px] bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap gap-2 items-center">
                      {builtSentenceWords.length === 0 ? (
                        <span className="text-slate-400 text-sm">Սեղմեք բառերի վրա ճիշտ հերթականությամբ...</span>
                      ) : (
                        builtSentenceWords.map((w, wIdx) => (
                          <span
                            key={wIdx}
                            className="bg-blue-600 text-white font-bold px-3 py-1.5 rounded-lg text-sm shadow-sm"
                          >
                            {w}
                          </span>
                        ))
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {currentExercise.wordsEs.map((w, wIdx) => (
                          <button
                            key={wIdx}
                            onClick={() => handleWordClick(w)}
                            className="bg-white border border-slate-200 hover:border-blue-500 text-slate-800 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm"
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={handleResetSentenceBuild}
                        className="p-2 text-slate-500 hover:text-rose-600 text-xs flex items-center gap-1 font-semibold"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Մաքրել
                      </button>
                    </div>
                  </div>
                )}

                {/* Voice Read */}
                {currentExercise.type === 'voice_read' && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-3">
                    <p className="text-blue-900 text-sm font-bold">
                      Արտասանեք նախադասությունը իսպաներենով բարձրաձայն
                    </p>
                    <button
                      onClick={() => handleSpeak(currentExercise.sentenceEs)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs inline-flex items-center gap-2 shadow-sm"
                    >
                      <Volume2 className="w-4 h-4" />
                      Լսել ճիշտ արտասանությունը
                    </button>
                  </div>
                )}

                {/* Check & Feedback */}
                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={handleCheckAnswer}
                    className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>Ստուգել պատասխանը</span>
                  </button>

                  {checkedStatus[currentExercise.id] !== undefined && (
                    <div className="flex items-center gap-3">
                      {checkedStatus[currentExercise.id] ? (
                        <span className="text-emerald-700 font-bold text-sm flex items-center gap-1">
                          <CheckCircle className="w-5 h-5" /> Ճիշտ է! (+10 pt)
                        </span>
                      ) : (
                        <span className="text-rose-700 font-bold text-sm flex items-center gap-1">
                          <AlertTriangle className="w-5 h-5" /> Սխալ է! (Ճիշտ պատասխան: {currentExercise.answerEs})
                        </span>
                      )}

                      <button
                        onClick={handleNextExercise}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
                      >
                        <span>Հաջորդը</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Explanation note */}
                {checkedStatus[currentExercise.id] !== undefined && (
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 text-slate-800 text-xs leading-relaxed">
                    <span className="text-blue-900 font-bold">💡 Բացատրություն: </span>
                    {currentExercise.explanationHy}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
