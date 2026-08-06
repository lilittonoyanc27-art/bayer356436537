import React, { useState, useEffect } from 'react';
import { Word, StressSubGame, AccentCategory } from './types';
import { speakSpanishWord, playSuccessSound, playErrorSound } from './audioUtils';
import {
  Target,
  Volume2,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Award,
  Sparkles,
  ArrowRight,
  RefreshCw,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface StressGameProps {
  words: Word[];
  onAddPoints: (points: number) => void;
  onOpenRules: () => void;
}

export const StressGame: React.FC<StressGameProps> = ({
  words,
  onAddPoints,
  onOpenRules,
}) => {
  const [subGame, setSubGame] = useState<StressSubGame>('syllables');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedSyllable, setSelectedSyllable] = useState<number | null>(null);
  const [selectedAccentType, setSelectedAccentType] = useState<AccentCategory | null>(null);
  const [selectedVowelChoice, setSelectedVowelChoice] = useState<string | null>(null); // 'none' or vowel char
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [shuffledWords, setShuffledWords] = useState<Word[]>([]);

  // Initialize shuffled list
  useEffect(() => {
    const list = [...words].sort(() => Math.random() - 0.5);
    setShuffledWords(list);
    setCurrentIndex(0);
    resetQuestionState();
  }, [subGame, words]);

  const currentWord = shuffledWords[currentIndex] || words[0];

  const resetQuestionState = () => {
    setSelectedSyllable(null);
    setSelectedAccentType(null);
    setSelectedVowelChoice(null);
    setIsAnswered(false);
    setIsCorrect(null);
  };

  const handleNextWord = () => {
    if (currentIndex + 1 < shuffledWords.length) {
      setCurrentIndex((prev) => prev + 1);
      resetQuestionState();
    } else {
      // Finished deck, reshuffle
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      const list = [...words].sort(() => Math.random() - 0.5);
      setShuffledWords(list);
      setCurrentIndex(0);
      resetQuestionState();
    }
  };

  // --- SUB-GAME 1: Syllable Stress Handler ---
  const handleSyllableClick = (index: number) => {
    if (isAnswered) return;
    setSelectedSyllable(index);
    setIsAnswered(true);

    const correct = index === currentWord.stressedSyllableIndex;
    setIsCorrect(correct);

    if (correct) {
      playSuccessSound();
      setScore((s) => s + 10);
      setStreak((st) => st + 1);
      onAddPoints(10);
      if ((streak + 1) % 5 === 0) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
    } else {
      playErrorSound();
      setStreak(0);
    }

    // Play pronunciation
    speakSpanishWord(currentWord.es);
  };

  // --- SUB-GAME 2: Accent Mark Placement Handler ---
  const handleVowelChoice = (vowel: string) => {
    if (isAnswered) return;
    setSelectedVowelChoice(vowel);
    setIsAnswered(true);

    let correct = false;
    if (!currentWord.hasAccentMark && vowel === 'none') {
      correct = true;
    } else if (currentWord.hasAccentMark && vowel === currentWord.stressedVowelChar) {
      correct = true;
    }

    setIsCorrect(correct);

    if (correct) {
      playSuccessSound();
      setScore((s) => s + 15);
      setStreak((st) => st + 1);
      onAddPoints(15);
      if ((streak + 1) % 5 === 0) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
    } else {
      playErrorSound();
      setStreak(0);
    }

    speakSpanishWord(currentWord.es);
  };

  // --- SUB-GAME 3: Rule Classification Handler ---
  const handleRuleCategoryClick = (category: AccentCategory) => {
    if (isAnswered) return;
    setSelectedAccentType(category);
    setIsAnswered(true);

    const correct = category === currentWord.accentType;
    setIsCorrect(correct);

    if (correct) {
      playSuccessSound();
      setScore((s) => s + 12);
      setStreak((st) => st + 1);
      onAddPoints(12);
      if ((streak + 1) % 5 === 0) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
    } else {
      playErrorSound();
      setStreak(0);
    }

    speakSpanishWord(currentWord.es);
  };

  // Explanation text builder for syllable stress
  const getSyllableExplanation = () => {
    const wordType =
      currentWord.accentType === 'aguda'
        ? 'Palabra Aguda (ударение на последний слог)'
        : currentWord.accentType === 'llana'
        ? 'Palabra Llana (ударение на предпоследний слог)'
        : 'Palabra Esdrújula (ударение на третий с конца слог)';

    return `${wordType}. Слово "${currentWord.es}" произносится с выделением слога "${
      currentWord.syllables[currentWord.stressedSyllableIndex]
    }".`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Top Game Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500 text-slate-950">
              Игры на ударение в испанском
            </span>
            <button
              onClick={onOpenRules}
              className="text-xs text-sky-400 hover:underline flex items-center gap-1 font-semibold"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Правила (шпаргалка)
            </button>
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Тренировка испанских ударений
          </h2>
        </div>

        {/* Score & Streak */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-xs text-slate-400 block">Очки</span>
            <span className="text-lg font-black text-sky-400">{score}</span>
          </div>
          <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-xs text-slate-400 block">Серия</span>
            <span className="text-lg font-black text-emerald-400">🔥 {streak}</span>
          </div>
        </div>
      </div>

      {/* Subgame selector tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button
          onClick={() => setSubGame('syllables')}
          className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
            subGame === 'syllables'
              ? 'bg-sky-500/10 border-sky-500 text-sky-200 font-bold shadow-lg shadow-sky-500/10'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
          }`}
        >
          <div className="p-2 rounded-lg bg-sky-500/20 text-sky-400">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">1. Ударный слог</div>
            <div className="text-[11px] text-slate-400">Найдите голосовой акцент</div>
          </div>
        </button>

        <button
          onClick={() => setSubGame('accentMark')}
          className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
            subGame === 'accentMark'
              ? 'bg-sky-500/10 border-sky-500 text-sky-200 font-bold shadow-lg shadow-sky-500/10'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
          }`}
        >
          <div className="p-2 rounded-lg bg-red-500/20 text-red-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">2. Графическая тильда</div>
            <div className="text-[11px] text-slate-400">Нужен ли знак á, é, í, ó, ú?</div>
          </div>
        </button>

        <button
          onClick={() => setSubGame('rules')}
          className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
            subGame === 'rules'
              ? 'bg-sky-500/10 border-sky-500 text-sky-200 font-bold shadow-lg shadow-sky-500/10'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
          }`}
        >
          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">3. Классификация</div>
            <div className="text-[11px] text-slate-400">Aguda, Llana или Esdrújula</div>
          </div>
        </button>
      </div>

      {/* GAME ARENA CARD */}
      <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
        {/* Question Header */}
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
          <span>Слово {currentIndex + 1} из {shuffledWords.length}</span>
          <span className="font-semibold text-sky-400">{currentWord.category}</span>
        </div>

        {/* SUBGAME 1: SYLLABLE STRESS */}
        {subGame === 'syllables' && (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <span className="text-xs uppercase font-mono tracking-widest text-slate-400">
                Кликните на слог, на который падает ударение:
              </span>
              <div className="text-2xl font-bold text-sky-300">
                {currentWord.ru} ({currentWord.es})
              </div>
            </div>

            {/* Syllable Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 py-4">
              {currentWord.syllables.map((syl, idx) => {
                let btnStyle = 'bg-slate-800 text-white border-slate-700 hover:bg-slate-700 hover:border-sky-400';
                if (isAnswered) {
                  if (idx === currentWord.stressedSyllableIndex) {
                    btnStyle = 'bg-emerald-500 text-slate-950 font-black border-emerald-400 shadow-lg shadow-emerald-500/30 scale-105';
                  } else if (idx === selectedSyllable && !isCorrect) {
                    btnStyle = 'bg-red-500 text-white border-red-400';
                  } else {
                    btnStyle = 'bg-slate-950 text-slate-600 border-slate-900 opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSyllableClick(idx)}
                    className={`px-6 py-4 rounded-2xl text-2xl font-extrabold border-2 transition-all transform active:scale-95 shadow-md ${btnStyle}`}
                  >
                    {syl}
                  </button>
                );
              })}
            </div>

            {/* Audio Listen Button */}
            <button
              onClick={() => speakSpanishWord(currentWord.es)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-semibold transition"
            >
              <Volume2 className="w-4 h-4 text-sky-400" />
              <span>Прослушать произношение</span>
            </button>
          </div>
        )}

        {/* SUBGAME 2: ACCENT MARK PLACEMENT */}
        {subGame === 'accentMark' && (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <span className="text-xs uppercase font-mono tracking-widest text-slate-400">
                Нужен ли этому слову графический знак (tilde: á, é, í, ó, ú)?
              </span>
              <div className="text-3xl font-black text-white tracking-wider">
                {currentWord.esWordNoAccent}
              </div>
              <p className="text-xs text-slate-400">
                Перевод: <strong className="text-sky-300">{currentWord.ru}</strong>
              </p>
            </div>

            {/* Choices */}
            <div className="space-y-4 max-w-md mx-auto">
              <div className="grid grid-cols-2 gap-3">
                <button
                  disabled={isAnswered}
                  onClick={() => handleVowelChoice('none')}
                  className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all ${
                    isAnswered && selectedVowelChoice === 'none'
                      ? isCorrect
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                        : 'bg-red-500 text-white border-red-400'
                      : isAnswered && !currentWord.hasAccentMark
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  Без знака ударения
                </button>

                <button
                  disabled={isAnswered}
                  onClick={() => handleVowelChoice(currentWord.stressedVowelChar || 'á')}
                  className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all ${
                    isAnswered && selectedVowelChoice === currentWord.stressedVowelChar
                      ? isCorrect
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                        : 'bg-red-500 text-white border-red-400'
                      : isAnswered && currentWord.hasAccentMark
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-800 text-sky-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  Нужен знак: {currentWord.es}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SUBGAME 3: RULES CLASSIFICATION */}
        {subGame === 'rules' && (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <span className="text-xs uppercase font-mono tracking-widest text-slate-400">
                Определите категорию ударения слова:
              </span>
              <div className="text-3xl font-black text-sky-300">
                {currentWord.es}
              </div>
              <p className="text-xs text-slate-400">
                Перевод: <strong>{currentWord.ru}</strong> · Слоги: <span className="font-mono text-sky-200">{currentWord.syllables.join(' - ')}</span>
              </p>
            </div>

            {/* 3 Categories Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                disabled={isAnswered}
                onClick={() => handleRuleCategoryClick('aguda')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  isAnswered && selectedAccentType === 'aguda'
                    ? isCorrect
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                      : 'bg-red-500 text-white border-red-400'
                    : isAnswered && currentWord.accentType === 'aguda'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                    : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <div className="font-bold text-sm text-blue-400">Aguda</div>
                <div className="text-xs text-slate-400">Ударение на ПОСЛЕДНИЙ слог</div>
              </button>

              <button
                disabled={isAnswered}
                onClick={() => handleRuleCategoryClick('llana')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  isAnswered && selectedAccentType === 'llana'
                    ? isCorrect
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                      : 'bg-red-500 text-white border-red-400'
                    : isAnswered && currentWord.accentType === 'llana'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                    : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <div className="font-bold text-sm text-purple-400">Llana</div>
                <div className="text-xs text-slate-400">Ударение на ПРЕДПОСЛЕДНИЙ слог</div>
              </button>

              <button
                disabled={isAnswered}
                onClick={() => handleRuleCategoryClick('esdrujula')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  isAnswered && selectedAccentType === 'esdrujula'
                    ? isCorrect
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                      : 'bg-red-500 text-white border-red-400'
                    : isAnswered && currentWord.accentType === 'esdrujula'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                    : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <div className="font-bold text-sm text-emerald-400">Esdrújula</div>
                <div className="text-xs text-slate-400">Ударение на ТРЕТИЙ С КОНЦА слог</div>
              </button>
            </div>
          </div>
        )}

        {/* ANSWER FEEDBACK BANNER */}
        {isAnswered && (
          <div
            className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in duration-200 ${
              isCorrect
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-red-500/10 border-red-500/30 text-red-200'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              {isCorrect ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-400 flex-shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 text-red-400 flex-shrink-0" />
              )}
              <div>
                <h4 className="font-bold text-sm">
                  {isCorrect ? 'Отлично! Верно (+10-15 очков)' : 'Ошибка, запомните:'}
                </h4>
                <p className="text-xs opacity-90 leading-relaxed mt-0.5">
                  {getSyllableExplanation()}
                </p>
              </div>
            </div>

            <button
              onClick={handleNextWord}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm hover:bg-sky-400 transition flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 flex-shrink-0"
            >
              <span>Следующее слово</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
