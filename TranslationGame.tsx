import React, { useState, useEffect } from 'react';
import { Word } from './types';
import { speakSpanishWord, playSuccessSound, playErrorSound } from './audioUtils';
import { Volume2, Trophy, RotateCcw, ArrowRight, CheckCircle2, XCircle, BookOpen, Layers, Sparkles, Filter } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TranslationGameProps {
  words: Word[];
  favoriteIds: number[];
  learnedIds: number[];
  onToggleLearned: (id: number) => void;
  onToggleFavorite: (id: number) => void;
}

type TranslationMode = 'es-to-ru' | 'ru-to-es' | 'audio-to-es';

export const TranslationGame: React.FC<TranslationGameProps> = ({
  words,
  favoriteIds,
  learnedIds,
  onToggleLearned,
}) => {
  const [mode, setMode] = useState<TranslationMode>('es-to-ru');
  const [filter, setFilter] = useState<'all' | 'unlearned' | 'favorites'>('all');
  const [deck, setDeck] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [options, setOptions] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Filter available words
  const getFilteredWords = () => {
    let pool = [...words];
    if (filter === 'unlearned') {
      const unlearned = pool.filter((w) => !learnedIds.includes(w.id));
      if (unlearned.length >= 4) pool = unlearned;
    } else if (filter === 'favorites') {
      const favs = pool.filter((w) => favoriteIds.includes(w.id));
      if (favs.length >= 4) pool = favs;
    }
    return pool;
  };

  // Start new round/game
  const startNewGame = () => {
    const pool = getFilteredWords();
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected10 = shuffled.slice(0, Math.min(10, shuffled.length));
    setDeck(selected10);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setIsFinished(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  useEffect(() => {
    startNewGame();
  }, [mode, filter]);

  const currentWord = deck[currentIndex];

  // Generate 4 options for current question
  useEffect(() => {
    if (!currentWord) return;

    const isEsTarget = mode === 'ru-to-es' || mode === 'audio-to-es';
    const correctAnswer = isEsTarget ? currentWord.es : currentWord.ru;

    const otherWords = words.filter((w) => w.id !== currentWord.id);
    const shuffledOthers = [...otherWords].sort(() => Math.random() - 0.5);

    const wrongOptions = shuffledOthers.slice(0, 3).map((w) => (isEsTarget ? w.es : w.ru));
    const allOptions = [correctAnswer, ...wrongOptions].sort(() => Math.random() - 0.5);

    setOptions(allOptions);
    setSelectedOption(null);
    setIsAnswered(false);

    if (mode === 'audio-to-es') {
      speakSpanishWord(currentWord.es);
    }
  }, [currentIndex, deck, mode]);

  if (!currentWord) {
    return (
      <div className="w-full max-w-2xl mx-auto p-6 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-4">
        <p className="text-slate-300">Недостаточно слов для выбранного фильтра.</p>
        <button
          onClick={() => setFilter('all')}
          className="px-4 py-2 bg-sky-500 text-slate-950 font-bold rounded-xl text-sm"
        >
          Сбросить фильтры
        </button>
      </div>
    );
  }

  const isEsTarget = mode === 'ru-to-es' || mode === 'audio-to-es';
  const correctAnswer = isEsTarget ? currentWord.es : currentWord.ru;

  const handleSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === correctAnswer) {
      setScore((s) => s + 10);
      setStreak((st) => st + 1);
      playSuccessSound();
      if (!learnedIds.includes(currentWord.id)) {
        onToggleLearned(currentWord.id);
      }
    } else {
      setStreak(0);
      playErrorSound();
    }
  };

  const handleNext = () => {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsFinished(true);
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.7 } });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-5 box-border overflow-x-hidden">
      {/* Top Bar Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500 text-slate-950">
              Игра «Перевод карточек»
            </span>
            <span className="text-xs text-slate-400">
              Закрепление словаря из флэш-карточек
            </span>
          </div>
          <h2 className="text-lg font-bold text-white truncate">
            Тренировка запоминания слов
          </h2>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] uppercase text-slate-400 block font-semibold">Очки</span>
            <span className="text-base font-black text-sky-400">{score}</span>
          </div>
          <div className="bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] uppercase text-slate-400 block font-semibold">Серия</span>
            <span className="text-base font-black text-amber-400">{streak} 🔥</span>
          </div>
        </div>
      </div>

      {/* Mode & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800">
        {/* Modes */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setMode('es-to-ru')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
              mode === 'es-to-ru'
                ? 'bg-sky-500 text-slate-950 border-sky-400 font-extrabold'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            🇪🇸 ES → 🇷🇺 RU
          </button>
          <button
            onClick={() => setMode('ru-to-es')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
              mode === 'ru-to-es'
                ? 'bg-sky-500 text-slate-950 border-sky-400 font-extrabold'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            🇷🇺 RU → 🇪🇸 ES
          </button>
          <button
            onClick={() => setMode('audio-to-es')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border flex items-center gap-1 ${
              mode === 'audio-to-es'
                ? 'bg-sky-500 text-slate-950 border-sky-400 font-extrabold'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>На слух</span>
          </button>
        </div>

        {/* Word Pool Filters */}
        <div className="flex items-center gap-1 self-end sm:self-auto">
          <span className="text-xs text-slate-400 flex items-center gap-1 mr-1 hidden sm:inline-flex">
            <Filter className="w-3.5 h-3.5" /> Набор:
          </span>
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
              filter === 'all'
                ? 'bg-slate-800 text-sky-300 border-sky-500/40'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Все
          </button>
          <button
            onClick={() => setFilter('unlearned')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
              filter === 'unlearned'
                ? 'bg-slate-800 text-sky-300 border-sky-500/40'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            Невыученные
          </button>
        </div>
      </div>

      {/* Question Card or Results */}
      {!isFinished ? (
        <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6 box-border overflow-hidden">
          {/* Question Header */}
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span>Вопрос {currentIndex + 1} из {deck.length}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-sky-300 font-medium">
              {currentWord.category}
            </span>
          </div>

          {/* Question Prompt */}
          <div className="text-center space-y-3 py-2 overflow-hidden">
            <span className="text-xs uppercase font-mono tracking-widest text-slate-400 block">
              {mode === 'es-to-ru'
                ? 'Выберите правильный перевод на русский:'
                : mode === 'ru-to-es'
                ? 'Выберите правильное слово на испанском:'
                : 'Прослушайте и выберите правильное слово:'}
            </span>

            {mode === 'audio-to-es' ? (
              <div className="py-2">
                <button
                  onClick={() => speakSpanishWord(currentWord.es)}
                  className="px-6 py-3 rounded-2xl bg-sky-500/20 text-sky-300 border-2 border-sky-500/50 hover:bg-sky-500/30 transition inline-flex items-center gap-2 font-bold text-sm"
                >
                  <Volume2 className="w-5 h-5 text-sky-400" />
                  <span>Повторить произношение</span>
                </button>
              </div>
            ) : mode === 'es-to-ru' ? (
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-white break-words">
                  {currentWord.es}
                </div>
                <button
                  onClick={() => speakSpanishWord(currentWord.es)}
                  className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:underline pt-1"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Прослушать</span>
                </button>
              </div>
            ) : (
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-300 break-words">
                {currentWord.ru}
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isRight = opt === correctAnswer;

              let btnStyle = 'bg-slate-950 text-slate-100 border-slate-800 hover:border-sky-500/50 hover:bg-slate-800/80';

              if (isAnswered) {
                if (isRight) {
                  btnStyle = 'bg-emerald-500/20 text-emerald-200 border-emerald-500 font-extrabold shadow-lg shadow-emerald-500/10';
                } else if (isSelected && !isRight) {
                  btnStyle = 'bg-red-500/20 text-red-200 border-red-500 font-bold';
                } else {
                  btnStyle = 'bg-slate-950/50 text-slate-600 border-slate-900 opacity-50';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelect(opt)}
                  className={`p-4 rounded-2xl border text-left transition-all text-sm sm:text-base font-semibold flex items-center justify-between gap-2 break-words box-border ${btnStyle}`}
                >
                  <span className="break-words max-w-[85%]">{opt}</span>
                  {isAnswered && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
                  {isAnswered && isSelected && !isRight && <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Word Context Card after Answer */}
          {isAnswered && (
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sky-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Карточка слова:
                </span>
                <span className="text-slate-400 font-mono">Артикль: {currentWord.article}</span>
              </div>
              <div className="text-sm font-bold text-white">
                {currentWord.es} — <span className="text-sky-300">{currentWord.ru}</span>
              </div>
              <p className="text-xs text-slate-400 italic">
                Пример: «{currentWord.exampleEs}» ({currentWord.exampleRu})
              </p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="pt-2 text-right">
              <button
                onClick={handleNext}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm hover:opacity-95 transition inline-flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20"
              >
                <span>{currentIndex < deck.length - 1 ? 'Следующий вопрос' : 'Завершить раунд'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Round Results Modal */
        <div className="bg-slate-900 border-2 border-sky-500/60 rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto border border-sky-500/40 shadow-xl">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white">Раунд завершен!</h3>
            <p className="text-sm text-slate-400">Отличная работа по повторению карточек!</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 max-w-xs mx-auto space-y-2 text-center">
            <span className="text-xs uppercase text-slate-400 block font-semibold">Ваш итоговый счет</span>
            <span className="text-3xl font-black text-sky-300">{score} очков</span>
            <span className="text-xs text-emerald-400 block font-medium">
              Правильных ответов: {score / 10} из {deck.length}
            </span>
          </div>

          <button
            onClick={startNewGame}
            className="px-8 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-extrabold text-sm hover:opacity-95 transition shadow-lg shadow-sky-500/20 inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Играть еще раз (новые слова)</span>
          </button>
        </div>
      )}
    </div>
  );
};
