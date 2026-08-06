import React, { useState } from 'react';
import { Word } from './types';
import { speakSpanishWord } from './audioUtils';
import { Search, Volume2, Star, Check, Sparkles, BookOpen } from 'lucide-react';

interface VocabularyListProps {
  words: Word[];
  categories: string[];
  favoriteIds: number[];
  learnedIds: number[];
  onToggleFavorite: (id: number) => void;
  onToggleLearned: (id: number) => void;
}

export const VocabularyList: React.FC<VocabularyListProps> = ({
  words,
  categories,
  favoriteIds,
  learnedIds,
  onToggleFavorite,
  onToggleLearned,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [accentFilter, setAccentFilter] = useState<string>('all');

  const filteredWords = words.filter((w) => {
    const matchesSearch =
      w.es.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.ru.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || w.category === selectedCategory;
    const matchesAccent =
      accentFilter === 'all' ||
      (accentFilter === 'hasAccent' && w.hasAccentMark) ||
      (accentFilter === 'noAccent' && !w.hasAccentMark) ||
      (accentFilter === w.accentType);

    return matchesSearch && matchesCategory && matchesAccent;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Search & Filter Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-white">
              Полный словарь 50 слов A1–A2
            </h2>
            <p className="text-xs text-slate-400">
              Слушайте произношение, отмечайте выученные слова и изучайте структуру слогов
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по испански или русски..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 mr-1">Категория:</span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
              selectedCategory === 'all'
                ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            Все ({words.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
                selectedCategory === cat
                  ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accent Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-400 mr-1">Ударение:</span>
          <button
            onClick={() => setAccentFilter('all')}
            className={`px-2.5 py-1 rounded-lg border transition ${
              accentFilter === 'all'
                ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 font-bold'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Любое
          </button>
          <button
            onClick={() => setAccentFilter('hasAccent')}
            className={`px-2.5 py-1 rounded-lg border transition ${
              accentFilter === 'hasAccent'
                ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 font-bold'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Со значком (tilde: á, é...)
          </button>
          <button
            onClick={() => setAccentFilter('aguda')}
            className={`px-2.5 py-1 rounded-lg border transition ${
              accentFilter === 'aguda'
                ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Agudas
          </button>
          <button
            onClick={() => setAccentFilter('llana')}
            className={`px-2.5 py-1 rounded-lg border transition ${
              accentFilter === 'llana'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 font-bold'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Llanas
          </button>
          <button
            onClick={() => setAccentFilter('esdrujula')}
            className={`px-2.5 py-1 rounded-lg border transition ${
              accentFilter === 'esdrujula'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Esdrújulas
          </button>
        </div>
      </div>

      {/* Words Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredWords.map((word) => {
          const isFav = favoriteIds.includes(word.id);
          const isLearned = learnedIds.includes(word.id);

          return (
            <div
              key={word.id}
              className={`bg-slate-900 border rounded-2xl p-4 space-y-3 transition shadow-md hover:border-sky-500/50 ${
                isLearned ? 'border-emerald-500/30 bg-slate-900/60' : 'border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-slate-500">
                    #{word.id}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                    Артикль: {word.article}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                      word.accentType === 'aguda'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                        : word.accentType === 'llana'
                        ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    }`}
                  >
                    {word.accentType}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onToggleFavorite(word.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-sky-400 hover:bg-slate-800 transition"
                  >
                    <Star
                      className={`w-4 h-4 ${isFav ? 'fill-sky-400 text-sky-400' : ''}`}
                    />
                  </button>
                  <button
                    onClick={() => onToggleLearned(word.id)}
                    className={`p-1.5 rounded-lg transition ${
                      isLearned
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                    }`}
                    title="Выучено"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Main Word + Audio */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>{word.es}</span>
                  </h3>
                  <p className="text-sm font-semibold text-sky-300 mt-0.5">
                    {word.ru}
                  </p>
                </div>

                <button
                  onClick={() => speakSpanishWord(word.es)}
                  className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-sky-400 transition"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Syllables breakdown */}
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 text-xs flex items-center justify-between text-slate-400">
                <span className="font-mono">
                  Слоги: {word.syllables.map((s, i) => (
                    <span
                      key={i}
                      className={i === word.stressedSyllableIndex ? 'font-bold text-sky-400 underline' : ''}
                    >
                      {s}{i < word.syllables.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </span>
                <span className="text-[11px] text-slate-500">{word.category}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
