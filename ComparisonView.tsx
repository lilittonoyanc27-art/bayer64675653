import React, { useState } from 'react';
import { ComparisonTopic, UserStats } from './types';
import { Scale, CheckCircle, Volume2, HelpCircle } from 'lucide-react';
import { speakSpanish } from './speechUtils';

interface ComparisonViewProps {
  topics: ComparisonTopic[];
  stats: UserStats;
  onCompleteExercise: (exId: string, isCorrect: boolean) => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  topics,
  stats,
  onCompleteExercise
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0]?.id || '');
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: string }>({});
  const [quizStatus, setQuizStatus] = useState<{ [key: string]: boolean }>({});

  const topic = topics.find((t) => t.id === selectedTopicId) || topics[0];

  const handleSpeak = (text: string) => {
    speakSpanish(text);
  };

  const handleCheckQuiz = (qId: string, answer: string, correct: string) => {
    const isCorrect = answer.trim().toLowerCase() === correct.trim().toLowerCase();
    setQuizAnswers({ ...quizAnswers, [qId]: answer });
    setQuizStatus({ ...quizStatus, [qId]: isCorrect });
    onCompleteExercise(qId, isCorrect);
  };

  return (
    <div className="space-y-6">
      {/* Top selector pills */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md text-white">
        <h2 className="text-base font-bold text-white mb-3 flex items-center gap-2">
          <Scale className="w-5 h-5 text-blue-400 flex-shrink-0" />
          <span>Նմանատիպ կառույցների համեմատություն</span>
        </h2>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {topics.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTopicId(t.id)}
              className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                selectedTopicId === t.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {t.titleEs}
            </button>
          ))}
        </div>
      </div>

      {topic && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 min-w-0 max-w-full overflow-hidden">
          {/* Title & Summary */}
          <div className="min-w-0 break-words">
            <h1 className="text-2xl font-serif font-bold text-slate-900 flex flex-wrap items-center gap-3 break-words">
              <span className="break-words">{topic.titleEs}</span>
              <span className="text-slate-500 text-base font-sans font-medium break-words">({topic.titleHy})</span>
            </h1>
            <p className="text-slate-700 text-sm leading-relaxed mt-2 bg-slate-50 p-4 rounded-xl border border-slate-200 break-words">
              {topic.summaryHy}
            </p>
          </div>

          {/* Side-by-side comparison matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Item 1 */}
            <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-blue-900">{topic.item1.nameEs}</h3>
                <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-md font-bold">
                  Կանոններ
                </span>
              </div>
              <ul className="space-y-2 text-slate-800 text-xs">
                {topic.item1.rulesHy.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-blue-200">
                <span className="text-xs font-bold text-blue-900">Օրինակներ:</span>
                {topic.item1.examples.map((ex, exIdx) => (
                  <div key={exIdx} className="mt-2 text-xs bg-white p-3 rounded-lg border border-blue-100 shadow-sm">
                    <div className="text-slate-900 font-bold flex items-center justify-between">
                      <span>{ex.es}</span>
                      <button onClick={() => handleSpeak(ex.es)} className="text-blue-600 hover:text-blue-800">
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-blue-800 mt-1 font-medium">🇦🇲 {ex.hy}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Item 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">{topic.item2.nameEs}</h3>
                <span className="bg-slate-200 text-slate-800 text-xs px-2.5 py-1 rounded-md font-bold">
                  Կանոններ
                </span>
              </div>
              <ul className="space-y-2 text-slate-800 text-xs">
                {topic.item2.rulesHy.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-slate-200">
                <span className="text-xs font-bold text-slate-900">Օրինակներ:</span>
                {topic.item2.examples.map((ex, exIdx) => (
                  <div key={exIdx} className="mt-2 text-xs bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                    <div className="text-slate-900 font-bold flex items-center justify-between">
                      <span>{ex.es}</span>
                      <button onClick={() => handleSpeak(ex.es)} className="text-slate-600 hover:text-slate-900">
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-slate-700 mt-1 font-medium">🇦🇲 {ex.hy}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Key Differences & Tricky Cases */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Հիմնական տարբերությունները (Key Differences)</span>
            </h4>
            <div className="space-y-2">
              {topic.keyDifferencesHy.map((diff, idx) => (
                <div key={idx} className="text-slate-800 text-xs bg-white p-3 rounded-lg border border-slate-200 flex items-start gap-2 shadow-sm">
                  <span className="text-blue-600 font-bold">⚡</span>
                  <span>{diff}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quizzes */}
          {topic.quizzes && topic.quizzes.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Համեմատական վիկտորինա
              </h4>
              {topic.quizzes.map((q) => (
                <div key={q.id} className="bg-white border border-slate-200 p-4 rounded-xl space-y-3 shadow-sm">
                  <p className="text-slate-900 text-sm font-semibold">{q.promptHy}</p>
                  <p className="text-slate-900 font-serif font-bold text-base bg-slate-50 p-3 rounded-lg border border-slate-200">
                    {q.sentenceEs}
                  </p>
                  <div className="flex gap-2">
                    {q.optionsEs?.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleCheckQuiz(q.id, opt, q.answerEs)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                          quizAnswers[q.id] === opt
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {quizStatus[q.id] !== undefined && (
                    <div className="text-xs text-blue-900 bg-blue-50 p-3 rounded-lg border border-blue-200">
                      {quizStatus[q.id] ? '✅ Ճիշտ է! ' : '❌ Սխալ է! '}
                      {q.explanationHy}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
