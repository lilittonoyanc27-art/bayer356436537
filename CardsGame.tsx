import React, { useState, useEffect } from 'react';
import { Word } from './types';
import { speakSpanishWord } from './audioUtils';
import {
  Volume2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
  Star,
  CheckCircle,
  Sparkles,
  Info,
  BookOpen,
  Eye,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CardsGameProps {
  words: Word[];
  categories: string[];
  favoriteIds: number[];
  learnedIds: number[];
  onToggleFavorite: (id: number) => void;
  onToggleLearned: (id: number) => void;
}

export const CardsGame: React.FC<CardsGameProps> = ({
  words,
  categories,
  favoriteIds,
  learnedIds,
  onToggleFavorite,
  onToggleLearned,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeWordIndex, setActiveWordIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [autoSpeech, setAutoSpeech] = useState<boolean>(true);
  const [filteredWords, setFilteredWords] = useState<Word[]>(words);

  // Filter words when category changes
  useEffect(() => {
    let list = words;
    if (selectedCategory === 'favorites') {
      list = words.filter((w) => favoriteIds.includes(w.id));
    } else if (selectedCategory === 'unlearned') {
      list = words.filter((w) => !learnedIds.includes(w.id));
    } else if (selectedCategory !== 'all') {
      list = words.filter((w) => w.category === selectedCategory);
    }
    setFilteredWords(list.length > 0 ? list : words);
    setActiveWordIndex(0);
    setIsFlipped(false);
  }, [selectedCategory, words, favoriteIds, learnedIds]);

  const currentWord = filteredWords[activeWordIndex] || words[0];
  const isFavorite = favoriteIds.includes(currentWord.id);
  const isLearned = learnedIds.includes(currentWord.id);

  // Speak word when flipped or when card changes if autoSpeech is enabled
  const handleFlipCard = () => {
    const nextFlipped = !isFlipped;
    setIsFlipped(nextFlipped);
    if (!nextFlipped && autoSpeech) {
      speakSpanishWord(currentWord.es);
    }
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setActiveWordIndex((prev) => (prev + 1) % filteredWords.length);
    if (autoSpeech) {
      setTimeout(() => {
        const nextW = filteredWords[(activeWordIndex + 1) % filteredWords.length];
        if (nextW) speakSpanishWord(nextW.es);
      }, 150);
    }
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setActiveWordIndex((prev) => (prev - 1 + filteredWords.length) % filteredWords.length);
    if (autoSpeech) {
      setTimeout(() => {
        const prevW = filteredWords[(activeWordIndex - 1 + filteredWords.length) % filteredWords.length];
        if (prevW) speakSpanishWord(prevW.es);
      }, 150);
    }
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    const shuffled = [...filteredWords].sort(() => Math.random() - 0.5);
    setFilteredWords(shuffled);
    setActiveWordIndex(0);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNextCard();
      if (e.key === 'ArrowLeft') handlePrevCard();
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleFlipCard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWordIndex, filteredWords, isFlipped, autoSpeech]);

  const progressPercent = Math.round(((learnedIds.length) / words.length) * 100);

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-5 sm:space-y-6 box-border overflow-x-hidden">
      {/* Top Banner & Progress */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Режим: Флэш-карточки
            </span>
            <span className="text-xs text-slate-400">
              Кликните карточку для перевода
            </span>
          </div>
          <h2 className="text-lg font-bold text-white truncate">
            Карточки испанских слов (50 карточек)
          </h2>
        </div>

        {/* Mastered Progress bar */}
        <div className="w-full md:w-64 space-y-1.5 bg-slate-950 p-3 rounded-xl border border-slate-800 flex-shrink-0">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Выучено слов:</span>
            <span className="font-bold text-sky-400">{learnedIds.length} / {words.length} ({progressPercent}%)</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-sky-500 to-emerald-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Categories Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none max-w-full px-0.5">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border flex-shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold shadow-md shadow-sky-500/20'
              : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Все слова ({words.length})
        </button>

        <button
          onClick={() => setSelectedCategory('favorites')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border flex items-center gap-1 flex-shrink-0 ${
            selectedCategory === 'favorites'
              ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold'
              : 'bg-slate-900 text-sky-400 border-slate-800 hover:bg-slate-800'
          }`}
        >
          <Star className="w-3.5 h-3.5 fill-sky-400" />
          Избранное ({favoriteIds.length})
        </button>

        <button
          onClick={() => setSelectedCategory('unlearned')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border flex items-center gap-1 flex-shrink-0 ${
            selectedCategory === 'unlearned'
              ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold'
              : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          Невыученные ({words.length - learnedIds.length})
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border flex-shrink-0 ${
              selectedCategory === cat
                ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Flashcard Container */}
      <div className="relative min-h-[340px] sm:min-h-[380px] w-full flex flex-col items-center justify-center">
        {/* Card wrapper */}
        <div
          onClick={handleFlipCard}
          className="w-full max-w-lg cursor-pointer group box-border px-1"
        >
          <div className="relative w-full min-h-[320px] sm:min-h-[350px] bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-slate-700/80 hover:border-sky-500/50 rounded-3xl p-4 sm:p-7 flex flex-col justify-between shadow-2xl transition-all group-hover:shadow-sky-500/10 overflow-hidden box-border">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-2 overflow-hidden">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-sky-400 border border-slate-700 truncate max-w-[130px] sm:max-w-none">
                  {currentWord.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30 uppercase tracking-wider flex-shrink-0">
                  {currentWord.article}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => {
                    onToggleLearned(currentWord.id);
                    if (!isLearned) {
                      confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
                    }
                  }}
                  className={`p-2 rounded-xl transition border text-xs font-semibold flex items-center gap-1 ${
                    isLearned
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                  }`}
                  title={isLearned ? 'Слово выучено' : 'Отметить как выученное'}
                >
                  <Check className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onToggleFavorite(currentWord.id)}
                  className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 transition border border-slate-700"
                  title="В избранное"
                >
                  <Star
                    className={`w-4 h-4 ${
                      isFavorite ? 'fill-sky-400 text-sky-400' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Main Spanish Word Display */}
            <div className="text-center space-y-3 my-3 sm:my-4 w-full overflow-hidden">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-wide break-words max-w-full px-2">
                {currentWord.es}
              </h3>

              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    speakSpanishWord(currentWord.es);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 hover:bg-sky-500/20 transition text-xs font-medium"
                >
                  <Volume2 className="w-4 h-4 text-sky-400 flex-shrink-0" />
                  <span>Произношение</span>
                </button>
              </div>

              {/* Translation Display Area */}
              {isFlipped ? (
                /* REVEALED RUSSIAN TRANSLATION (Without 3D flip) */
                <div className="bg-sky-950/70 border-2 border-sky-500/60 rounded-2xl p-3.5 sm:p-4 text-center space-y-2 mt-3 shadow-inner animate-in fade-in zoom-in-95 duration-200 overflow-hidden break-words max-w-full">
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-sky-400">
                    Верный перевод на русский:
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-sky-200 break-words px-1">
                    {currentWord.ru}
                  </div>

                  {/* Sentence Example */}
                  <div className="pt-2 border-t border-sky-800/60 w-full max-w-full text-left space-y-1 overflow-hidden">
                    <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                      <span>Пример использования:</span>
                    </p>
                    <p className="text-xs font-medium text-sky-100 break-words">
                      {currentWord.exampleEs}
                    </p>
                    <p className="text-[11px] text-slate-300 italic break-words">
                      {currentWord.exampleRu}
                    </p>
                  </div>
                </div>
              ) : (
                /* HIDDEN STATE PROMPT */
                <div className="bg-slate-950/80 border border-dashed border-slate-700/80 rounded-2xl p-4 sm:p-5 text-center text-slate-400 hover:border-sky-500/50 hover:text-sky-300 transition group-hover:scale-[1.01] mt-3 max-w-full overflow-hidden">
                  <Eye className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-1 text-sky-400 opacity-90" />
                  <span className="text-xs sm:text-sm font-semibold block break-words">
                    Нажмите на карточку, чтобы увидеть перевод
                  </span>
                </div>
              )}
            </div>

            {/* Bottom Bar */}
            <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800/80 overflow-hidden gap-2">
              <span className="font-mono text-slate-500 truncate">
                Карточка {activeWordIndex + 1} из {filteredWords.length}
              </span>

              <span className="text-sky-400 font-medium flex items-center gap-1 flex-shrink-0">
                {isFlipped ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span className="text-emerald-400 font-bold">Перевод открыт</span>
                  </>
                ) : (
                  <>
                    <RotateCw className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                    <span>Клик для перевода</span>
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation & Controls Bar */}
      <div className="flex items-center justify-between gap-2 w-full max-w-lg mx-auto bg-slate-900 p-3 rounded-2xl border border-slate-800 shadow-lg box-border">
        <button
          onClick={handlePrevCard}
          className="flex items-center gap-1 px-3 sm:px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm transition flex-shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Назад</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShuffle}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Перемешать карточки"
          >
            <Shuffle className="w-5 h-5" />
          </button>

          <button
            onClick={() => setAutoSpeech(!autoSpeech)}
            className={`p-2.5 rounded-xl border transition ${
              autoSpeech
                ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                : 'bg-slate-800 text-slate-500 border-slate-700'
            }`}
            title={autoSpeech ? 'Авто-озвучка ВКЛ' : 'Авто-озвучка ВЫКЛ'}
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={handleNextCard}
          className="flex items-center gap-1 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:opacity-95 text-white font-bold text-sm transition shadow-md shadow-sky-500/20 flex-shrink-0"
        >
          <span className="hidden sm:inline">Вперед</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Keyboard navigation helper */}
      <div className="text-center text-xs text-slate-500 flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
        <span>⌨️ <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">←</kbd> <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">→</kbd> Переключение</span>
        <span>·</span>
        <span><kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">Пробел</kbd> Переворот</span>
      </div>
    </div>
  );
};
