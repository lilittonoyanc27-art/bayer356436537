export type AccentCategory = 'aguda' | 'llana' | 'esdrujula';

export interface Word {
  id: number;
  es: string;                 // Full word with article e.g. "el teléfono"
  esWordOnly: string;         // Word without article e.g. "teléfono"
  esWordNoAccent: string;     // Word without graphic accent e.g. "telefono"
  article: 'el' | 'la';
  ru: string;                 // Russian translation e.g. "телефон"
  category: string;           // Category name in Russian e.g. "Предметы"
  syllables: string[];        // Syllable decomposition e.g. ["te", "lé", "fo", "no"]
  syllablesNoAccent: string[];// Syllable decomposition without accents e.g. ["te", "le", "fo", "no"]
  stressedSyllableIndex: number; // 0-based index of stressed syllable in `syllables`
  hasAccentMark: boolean;     // Whether it written with á, é, í, ó, ú
  accentType: AccentCategory; // 'aguda' | 'llana' | 'esdrujula'
  stressedVowelChar?: string; // The vowel that carries graphic accent if any
  exampleEs: string;          // Spanish example sentence
  exampleRu: string;          // Russian translation of sentence
}

export type AppTab = 'cards' | 'translate' | 'stress' | 'vocabulary';

export type StressSubGame = 'syllables' | 'accentMark' | 'rules';

export interface GameStats {
  cardsStudied: number;
  stressScore: number;
  quizScore: number;
  matchScore: number;
  streak: number;
  favoriteIds: number[];
  learnedIds: number[];
}
