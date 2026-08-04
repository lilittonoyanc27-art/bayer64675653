import React from 'react';
import { PrepositionItem, UserStats } from './types';
import { Bookmark, Award, Sparkles, CheckCircle, Trash2, ArrowRight } from 'lucide-react';

interface BookmarksViewProps {
  phrases: PrepositionItem[];
  verbs: PrepositionItem[];
  stats: UserStats;
  onSelectPhrase: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  phrases,
  verbs,
  stats,
  onSelectPhrase,
  onToggleBookmark
}) => {
  const allItems = [...phrases, ...verbs];
  const bookmarkedItems = allItems.filter((i) => stats.bookmarkedIds.includes(i.id));

  const totalExercisesCount = allItems.reduce((acc, curr) => acc + (curr.exercises?.length || 0), 0);
  const completedCount = stats.completedExerciseIds.length;
  const progressPercent = Math.min(100, Math.round((completedCount / Math.max(1, totalExercisesCount)) * 100));

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl border border-blue-100">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{stats.score} pt</div>
            <div className="text-slate-500 text-xs font-semibold">Ընդհանուր միավորներ</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xl border border-emerald-100">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{completedCount} / {totalExercisesCount}</div>
            <div className="text-slate-500 text-xs font-semibold">Կատարված վարժություններ</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xl border border-amber-100">
            🔥
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{stats.streakDays} օր</div>
            <div className="text-slate-500 text-xs font-semibold">Անընդմեջ սովորելու օրեր</div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
          <span>Պրոգրես B1–C1 նախդիրների յուրացման գործում</span>
          <span className="text-blue-600">{progressPercent}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Bookmarked items list */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 min-w-0 max-w-full overflow-hidden">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-amber-500 fill-current flex-shrink-0" />
          <span>Պահպանված դասերը ({bookmarkedItems.length})</span>
        </h2>

        {bookmarkedItems.length === 0 ? (
          <p className="text-slate-500 text-sm italic py-4">
            Դեռ ոչ մի դաս չեք ավելացրել ընտրյալների ցանկում։ Դասերն ուսումնասիրելիս սեղմեք «Պահպանել» կոճակը։
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bookmarkedItems.map((item) => (
              <div
                key={item.id}
                className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between gap-4 hover:border-blue-400 transition-colors shadow-sm min-w-0"
              >
                <div className="min-w-0 break-words">
                  <div className="text-slate-900 font-bold text-base break-words">{item.spanish}</div>
                  <div className="text-blue-700 text-xs font-semibold break-words">🇦🇲 {item.armenian}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectPhrase(item.id)}
                    className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm"
                  >
                    <span>Բացել</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onToggleBookmark(item.id)}
                    className="p-2 bg-white hover:bg-rose-600 hover:text-white text-slate-500 border border-slate-200 rounded-lg transition-colors shadow-sm"
                    title="Ջնջել ընտրյալներից"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
