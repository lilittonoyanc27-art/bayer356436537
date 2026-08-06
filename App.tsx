import React, { useState, useEffect } from 'react';
import { AppTab, GameStats } from './types';
import { WORDS, CATEGORIES } from './words';
import { Header } from './Header';
import { CardsGame } from './CardsGame';
import { TranslationGame } from './TranslationGame';
import { StressGame } from './StressGame';
import { VocabularyList } from './VocabularyList';
import { RulesModal } from './RulesModal';
import { isAudioMuted, setAudioMuted } from './audioUtils';

export default function App() {
  const [currentTab, setCurrentTab] = useState<AppTab>('cards');
  const [isRulesOpen, setIsRulesOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(isAudioMuted());

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setAudioMuted(nextMuted);
    setIsMuted(nextMuted);
  };

  // Persistence in localStorage
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('es_app_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [learnedIds, setLearnedIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('es_app_learned');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [stats, setStats] = useState<GameStats>(() => {
    try {
      const saved = localStorage.getItem('es_app_stats');
      return saved
        ? JSON.parse(saved)
        : {
            cardsStudied: 0,
            stressScore: 0,
            quizScore: 0,
            matchScore: 0,
            streak: 1,
            favoriteIds: [],
            learnedIds: [],
          };
    } catch {
      return {
        cardsStudied: 0,
        stressScore: 0,
        quizScore: 0,
        matchScore: 0,
        streak: 1,
        favoriteIds: [],
        learnedIds: [],
      };
    }
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('es_app_favorites', JSON.stringify(favoriteIds));
    } catch {
      // ignore
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem('es_app_learned', JSON.stringify(learnedIds));
    } catch {
      // ignore
    }
  }, [learnedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('es_app_stats', JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  const handleToggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleLearned = (id: number) => {
    setLearnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddPoints = (pts: number) => {
    setStats((prev) => ({
      ...prev,
      stressScore: prev.stressScore + pts,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-sky-500 selection:text-slate-950 flex flex-col justify-between w-full max-w-full overflow-x-hidden box-border">
      <div className="w-full max-w-full overflow-x-hidden">
        {/* Navbar / Header */}
        <Header
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          streak={stats.streak}
          cardsStudied={learnedIds.length}
          totalWords={WORDS.length}
          onOpenRules={() => setIsRulesOpen(true)}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />

        {/* Main Tab Content */}
        <main className="py-2 w-full max-w-full overflow-x-hidden box-border">
          {currentTab === 'cards' && (
            <CardsGame
              words={WORDS}
              categories={CATEGORIES}
              favoriteIds={favoriteIds}
              learnedIds={learnedIds}
              onToggleFavorite={handleToggleFavorite}
              onToggleLearned={handleToggleLearned}
            />
          )}

          {currentTab === 'translate' && (
            <TranslationGame
              words={WORDS}
              favoriteIds={favoriteIds}
              learnedIds={learnedIds}
              onToggleFavorite={handleToggleFavorite}
              onToggleLearned={handleToggleLearned}
            />
          )}

          {currentTab === 'stress' && (
            <StressGame
              words={WORDS}
              onAddPoints={handleAddPoints}
              onOpenRules={() => setIsRulesOpen(true)}
            />
          )}

          {currentTab === 'vocabulary' && (
            <VocabularyList
              words={WORDS}
              categories={CATEGORIES}
              favoriteIds={favoriteIds}
              learnedIds={learnedIds}
              onToggleFavorite={handleToggleFavorite}
              onToggleLearned={handleToggleLearned}
            />
          )}
        </main>
      </div>

      {/* Rules Cheatsheet Modal */}
      <RulesModal
        isOpen={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Испанский язык A1–A2 · 50 ключевых слов · Ударения и карточки</span>
          <span>Аудиопроизношение (Web Speech API)</span>
        </div>
      </footer>
    </div>
  );
}
