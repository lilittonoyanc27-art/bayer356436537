import React from 'react';
import { AppTab } from './types';
import { BookOpen, Flame, HelpCircle, Layers, Target, Volume2, VolumeX, Languages } from 'lucide-react';

interface HeaderProps {
  currentTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  streak: number;
  cardsStudied: number;
  totalWords: number;
  onOpenRules: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  streak,
  cardsStudied,
  totalWords,
  onOpenRules,
  isMuted,
  onToggleMute,
}) => {
  const tabs: { id: AppTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'cards', label: 'Карточки', icon: <Layers className="w-4 h-4" /> },
    { id: 'translate', label: 'Перевод слов', icon: <Languages className="w-4 h-4" />, badge: 'Новое' },
    { id: 'stress', label: 'Ударение', icon: <Target className="w-4 h-4" /> },
    { id: 'vocabulary', label: 'Словарь', icon: <BookOpen className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo and title */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
              <span className="font-black text-xl tracking-wider">ES</span>
            </div>
            <div>
              <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-200 via-sky-400 to-blue-400">
                Испанский A1–A2
              </h1>
              <p className="text-xs text-slate-400">
                50 слов · Карточки · Ударения
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onToggleMute}
              className={`p-2 rounded-lg text-xs flex items-center gap-1 border transition ${
                isMuted
                  ? 'bg-red-500/20 text-red-300 border-red-500/40'
                  : 'bg-slate-800 text-sky-400 hover:bg-slate-700 border-slate-700'
              }`}
              title={isMuted ? 'Включить звук' : 'Выключить звук'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onOpenRules}
              className="p-2 rounded-lg bg-slate-800 text-sky-400 hover:bg-slate-700 text-xs flex items-center gap-1 border border-slate-700"
              title="Правила ударения"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <nav className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800 overflow-x-auto max-w-full">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="text-[10px] bg-sky-500/30 text-sky-300 border border-sky-500/40 px-1.5 py-0.5 rounded-full ml-0.5">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Stats & Rules button & Mute Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onToggleMute}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
              isMuted
                ? 'bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30'
                : 'bg-slate-800 text-sky-300 border-slate-700 hover:bg-slate-700'
            }`}
            title={isMuted ? 'Включить звук' : 'Выключить звук'}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-red-400" />
                <span>Звук: ВЫКЛ</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-sky-400" />
                <span>Звук: ВКЛ</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="font-bold text-amber-300">{streak}</span>
            <span className="text-slate-400">дней</span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
            <span className="text-slate-400">Изучено:</span>
            <span className="font-bold text-emerald-400">{cardsStudied}</span>
            <span className="text-slate-500">/ {totalWords}</span>
          </div>

          <button
            onClick={onOpenRules}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-300 border border-sky-500/30 hover:bg-sky-500/20 text-xs font-semibold transition"
          >
            <HelpCircle className="w-4 h-4 text-sky-400" />
            <span>Правила ударения</span>
          </button>
        </div>
      </div>
    </header>
  );
};
