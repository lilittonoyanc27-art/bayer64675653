import React from 'react';
import { ModuleType, UserStats } from './types';
import { BookOpen, Link, Scale, PenTool, Mic, Map, Bookmark, Sparkles, Search } from 'lucide-react';

interface HeaderProps {
  activeModule: ModuleType;
  setActiveModule: (module: ModuleType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  stats: UserStats;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  setActiveModule,
  searchQuery,
  setSearchQuery,
  stats,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Level */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveModule('phrases')}>
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center font-extrabold text-white text-lg shadow-md shadow-blue-600/30">
                ES
              </div>
              <div>
                <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <span>PrepMaster Pro</span>
                  <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-mono font-medium border border-blue-500/30">
                    B1–C1
                  </span>
                </h1>
                <p className="text-xs text-slate-400 font-medium">
                  Preposiciones y Verbos • Իսպաներեն Նախդիրներ
                </p>
              </div>
            </div>

            {/* Streak & Score pill */}
            <div className="flex items-center gap-2.5 bg-slate-800 border border-slate-700 rounded-full px-3.5 py-1 text-xs font-semibold">
              <span className="text-amber-400 flex items-center gap-1 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {stats.score} pt
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-rose-400 font-bold">🔥 {stats.streakDays}d</span>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Որոնել (es / hy)..."
              className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Module Nav Tabs */}
          <nav className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveModule('phrases')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                activeModule === 'phrases'
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Նախդիրներ</span>
            </button>

            <button
              onClick={() => setActiveModule('verbs')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                activeModule === 'verbs'
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Link className="w-4 h-4" />
              <span>Բայեր</span>
            </button>

            <button
              onClick={() => setActiveModule('comparisons')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                activeModule === 'comparisons'
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Համեմատություններ</span>
            </button>

            <button
              onClick={() => setActiveModule('practice')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                activeModule === 'practice'
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>Վարժարան</span>
            </button>

            <button
              onClick={() => setActiveModule('voice')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                activeModule === 'voice'
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>Ձայնային</span>
            </button>

            <button
              onClick={() => setActiveModule('quests')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                activeModule === 'quests'
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Կվեստներ</span>
            </button>

            <button
              onClick={() => setActiveModule('bookmarks')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                activeModule === 'bookmarks'
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Ընտրյալներ</span>
            </button>
          </nav>

        </div>
      </div>
    </header>
  );
};
