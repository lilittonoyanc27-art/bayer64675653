import React, { useState, useEffect } from 'react';
import { ModuleType, UserStats, PrepositionItem } from './types';
import { PREPOSITIONAL_PHRASES } from './dataPhrases';
import { VERB_PREPOSITIONS } from './dataVerbs';
import { COMPARISON_TOPICS } from './dataComparisons';
import { QUESTS } from './dataQuests';

import { Header } from './Header';
import { PhraseCardView } from './PhraseCardView';
import { ComparisonView } from './ComparisonView';
import { PracticeView } from './PracticeView';
import { VoicePracticeView } from './VoicePracticeView';
import { QuestView } from './QuestView';
import { BookmarksView } from './BookmarksView';

import { BookOpen, Link, ArrowRight, Bookmark, Volume2, Sparkles, CheckCircle2 } from 'lucide-react';
import { speakSpanish } from './speechUtils';

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('phrases');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'B1' | 'B2' | 'C1'>('ALL');

  // Local storage persistence
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('es_prepositions_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse stats');
      }
    }
    return {
      completedExerciseIds: [],
      bookmarkedIds: [],
      streakDays: 1,
      lastPracticeDate: new Date().toISOString().slice(0, 10),
      score: 0,
    };
  });

  useEffect(() => {
    localStorage.setItem('es_prepositions_stats', JSON.stringify(stats));
  }, [stats]);

  const handleToggleBookmark = (id: string) => {
    setStats((prev) => {
      const isExist = prev.bookmarkedIds.includes(id);
      return {
        ...prev,
        bookmarkedIds: isExist
          ? prev.bookmarkedIds.filter((bId) => bId !== id)
          : [...prev.bookmarkedIds, id],
      };
    });
  };

  const handleCompleteExercise = (exId: string, isCorrect: boolean) => {
    if (!isCorrect) return;
    setStats((prev) => {
      if (prev.completedExerciseIds.includes(exId)) return prev;
      return {
        ...prev,
        completedExerciseIds: [...prev.completedExerciseIds, exId],
        score: prev.score + 10,
      };
    });
  };

  const handleSpeak = (text: string) => {
    speakSpanish(text);
  };

  // Filter items based on search and level
  const filterItems = (items: PrepositionItem[]) => {
    return items.filter((item) => {
      const matchSearch =
        !searchQuery ||
        item.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.armenian.toLowerCase().includes(searchQuery.toLowerCase());

      const matchLevel = levelFilter === 'ALL' || item.level === levelFilter;
      return matchSearch && matchLevel;
    });
  };

  const filteredPhrases = filterItems(PREPOSITIONAL_PHRASES);
  const filteredVerbs = filterItems(VERB_PREPOSITIONS);

  const selectedItem =
    [...PREPOSITIONAL_PHRASES, ...VERB_PREPOSITIONS].find((i) => i.id === selectedItemId) || null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <Header
        activeModule={activeModule}
        setActiveModule={(mod) => {
          setActiveModule(mod);
          setSelectedItemId(null);
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        stats={stats}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* If a specific item detail card is selected */}
        {selectedItem ? (
          <PhraseCardView
            item={selectedItem}
            stats={stats}
            onToggleBookmark={handleToggleBookmark}
            onCompleteExercise={handleCompleteExercise}
            onBack={() => setSelectedItemId(null)}
          />
        ) : (
          <>
            {/* MODULE 1: PREPOSITIONAL PHRASES */}
            {activeModule === 'phrases' && (
              <div className="space-y-6">
                {/* Intro Banner */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <span className="bg-blue-50 text-blue-800 border border-blue-200 text-xs px-3 py-1 rounded-full font-bold uppercase">
                      Բաժին 1
                    </span>
                    <h1 className="text-2xl font-serif font-bold text-slate-900 mt-2 break-words">
                      Բարդ նախդիրներ և նախդիրավոր արտահայտություններ (46 կառույց)
                    </h1>
                    <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed break-words">
                      Յուրաքանչյուր կառույց պարունակում է լիարժեք հայերեն բացատրություն, կիրառության կանոններ, տարբերությունը նման արտահայտություններից, տիպիկ սխալներ, դիալոգներ, տեքստեր և վարժություններ։
                    </p>
                  </div>

                  {/* Level Filter Buttons */}
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-lg border border-slate-200">
                    {(['ALL', 'B1', 'B2', 'C1'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setLevelFilter(lvl)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                          levelFilter === lvl
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredPhrases.map((item) => {
                    const isBookmarked = stats.bookmarkedIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between group shadow-sm"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="bg-blue-50 text-blue-700 text-[11px] px-2.5 py-0.5 rounded-md font-bold border border-blue-100">
                              {item.level}
                            </span>
                            <button
                              onClick={() => handleToggleBookmark(item.id)}
                              className={`p-1.5 rounded-lg text-xs transition-colors ${
                                isBookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'
                              }`}
                            >
                              <Bookmark className="w-4 h-4 fill-current" />
                            </button>
                          </div>

                          <h3 className="text-xl font-bold text-slate-900 flex items-center justify-between">
                            <span className="group-hover:text-blue-600 transition-colors">{item.spanish}</span>
                            <button
                              onClick={() => handleSpeak(item.spanish)}
                              className="p-1 rounded text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </h3>

                          <div className="text-blue-700 text-xs font-semibold mt-1">
                            🇦🇲 {item.armenian}
                          </div>

                          <p className="text-slate-600 text-xs mt-3 line-clamp-2 leading-relaxed">
                            {item.explanationHy}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] font-medium text-slate-500">
                            {item.exercises.length} վարժություն
                          </span>
                          <button
                            onClick={() => setSelectedItemId(item.id)}
                            className="px-3.5 py-1.5 bg-slate-900 hover:bg-blue-600 text-white rounded-lg text-xs font-semibold transition-all flex items-center gap-1 shadow-sm"
                          >
                            <span>Սովորել</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODULE 2: VERBS CON PREPOSICIÓN */}
            {activeModule === 'verbs' && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <span className="bg-blue-50 text-blue-800 border border-blue-200 text-xs px-3 py-1 rounded-full font-bold uppercase">
                      Բաժին 2
                    </span>
                    <h1 className="text-2xl font-serif font-bold text-slate-900 mt-2 break-words">
                      Verbos con preposición (48 բայական կառույցներ)
                    </h1>
                    <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed break-words">
                      Բայերի ուսումնասիրություն իրենց համապատասխան նախդիրներով (depender de, soñar con, pensar en, acordarse de և այլն)։
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-lg border border-slate-200">
                    {(['ALL', 'B1', 'B2', 'C1'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setLevelFilter(lvl)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                          levelFilter === lvl
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredVerbs.map((item) => {
                    const isBookmarked = stats.bookmarkedIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between group shadow-sm"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="bg-blue-50 text-blue-700 text-[11px] px-2.5 py-0.5 rounded-md font-bold border border-blue-100">
                              {item.level}
                            </span>
                            <button
                              onClick={() => handleToggleBookmark(item.id)}
                              className={`p-1.5 rounded-lg text-xs transition-colors ${
                                isBookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'
                              }`}
                            >
                              <Bookmark className="w-4 h-4 fill-current" />
                            </button>
                          </div>

                          <h3 className="text-xl font-bold text-slate-900 flex items-center justify-between">
                            <span className="group-hover:text-blue-600 transition-colors break-words">{item.spanish}</span>
                            <button
                              onClick={() => handleSpeak(item.spanish)}
                              className="p-1 rounded text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </h3>

                          <div className="text-blue-700 text-xs font-semibold mt-1 break-words">
                            🇦🇲 {item.armenian}
                          </div>

                          <p className="text-slate-600 text-xs mt-3 line-clamp-2 leading-relaxed break-words">
                            {item.explanationHy}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] font-medium text-slate-500">
                            {item.exercises.length} վարժություն
                          </span>
                          <button
                            onClick={() => setSelectedItemId(item.id)}
                            className="px-3.5 py-1.5 bg-slate-900 hover:bg-blue-600 text-white rounded-lg text-xs font-semibold transition-all flex items-center gap-1 shadow-sm"
                          >
                            <span>Սովորել</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODULE 3: COMPARISONS */}
            {activeModule === 'comparisons' && (
              <ComparisonView
                topics={COMPARISON_TOPICS}
                stats={stats}
                onCompleteExercise={handleCompleteExercise}
              />
            )}

            {/* MODULE 4: PRACTICE */}
            {activeModule === 'practice' && (
              <PracticeView
                phrases={PREPOSITIONAL_PHRASES}
                verbs={VERB_PREPOSITIONS}
                stats={stats}
                onCompleteExercise={handleCompleteExercise}
              />
            )}

            {/* MODULE 5: VOICE */}
            {activeModule === 'voice' && (
              <VoicePracticeView
                phrases={PREPOSITIONAL_PHRASES}
                verbs={VERB_PREPOSITIONS}
                stats={stats}
                onCompleteExercise={handleCompleteExercise}
              />
            )}

            {/* MODULE 6: QUESTS */}
            {activeModule === 'quests' && (
              <QuestView
                quests={QUESTS}
                stats={stats}
                onCompleteExercise={handleCompleteExercise}
              />
            )}

            {/* MODULE 7: BOOKMARKS */}
            {activeModule === 'bookmarks' && (
              <BookmarksView
                phrases={PREPOSITIONAL_PHRASES}
                verbs={VERB_PREPOSITIONS}
                stats={stats}
                onSelectPhrase={(id) => setSelectedItemId(id)}
                onToggleBookmark={handleToggleBookmark}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
