import React from 'react';
import { X, Volume2, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { speakSpanishWord } from './audioUtils';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto text-slate-100 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-sky-500/20 text-sky-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Правила ударения в испанском языке</h2>
              <p className="text-xs text-slate-400">Основные типы слов: Agudas, Llanas, Esdrújulas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-6 text-sm">
          {/* Quick intro */}
          <div className="bg-sky-500/10 border border-sky-500/30 rounded-xl p-4 text-sky-200 space-y-2">
            <h3 className="font-semibold flex items-center gap-2 text-sky-400">
              <AlertCircle className="w-4 h-4" />
              Как найти ударение в испанском?
            </h3>
            <p className="text-xs text-sky-200/90 leading-relaxed">
              В испанском языке у каждого слова есть фонетическое ударение (голосовое выделение слога), но значок графического ударения (<strong>tilde: á, é, í, ó, ú</strong>) ставится <strong>только по строгим правилам</strong>!
            </p>
          </div>

          {/* Rule 1: Agudas */}
          <div className="border border-slate-800 bg-slate-800/40 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                1. Palabras Agudas
              </span>
              <span className="text-xs text-slate-400 font-mono">Ударение на ПОСЛЕДНИЙ слог</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              Графическое ударение (значок <strong>´</strong>) пишется, если слово оканчивается на <strong>N, S</strong> или гласную (<strong>A, E, I, O, U</strong>).
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-emerald-400 font-semibold flex items-center justify-between">
                  Со значком (tilde):
                  <button onClick={() => speakSpanishWord('café')} className="text-slate-400 hover:text-amber-400">
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </span>
                <p className="text-slate-200 mt-1">el ca-<strong>fé</strong> (заканчивается на гласную -e)</p>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 font-semibold flex items-center justify-between">
                  Без значка:
                  <button onClick={() => speakSpanishWord('ordenador')} className="text-slate-400 hover:text-amber-400">
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </span>
                <p className="text-slate-300 mt-1">el or-de-na-<strong>dor</strong> (заканчивается на -r)</p>
              </div>
            </div>
          </div>

          {/* Rule 2: Llanas / Graves */}
          <div className="border border-slate-800 bg-slate-800/40 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                2. Palabras Llanas (Graves)
              </span>
              <span className="text-xs text-slate-400 font-mono">Ударение на ПРЕДПОСЛЕДНИЙ слог</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              Около 80% слов в испанском — Llanas! Графический знак пишется, если слово <strong>НЕ</strong> оканчивается на N, S или гласную (т.е. оканчивается на согласную, кроме N и S).
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-emerald-400 font-semibold flex items-center justify-between">
                  Со значком (tilde):
                  <button onClick={() => speakSpanishWord('árbol')} className="text-slate-400 hover:text-amber-400">
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </span>
                <p className="text-slate-200 mt-1">el <strong>ár</strong>-bol (заканчивается на -l)</p>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 font-semibold flex items-center justify-between">
                  Без значка:
                  <button onClick={() => speakSpanishWord('casa')} className="text-slate-400 hover:text-amber-400">
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </span>
                <p className="text-slate-300 mt-1">la <strong>ca</strong>-sa (заканчивается на -a)</p>
              </div>
            </div>
          </div>

          {/* Rule 3: Esdrújulas */}
          <div className="border border-slate-800 bg-slate-800/40 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                3. Palabras Esdrújulas
              </span>
              <span className="text-xs text-slate-400 font-mono">Ударение на ТРЕТИЙ С КОНЦА слог</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              Самое простое правило: Все слова Esdrújulas <strong>ВСЕГДА имеют графический значок ударения</strong>!
            </p>
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-xs">
              <span className="text-emerald-400 font-semibold flex items-center justify-between">
                Всегда со значком:
                <button onClick={() => speakSpanishWord('teléfono')} className="text-slate-400 hover:text-amber-400">
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </span>
              <p className="text-slate-200 mt-1">el te-<strong>lé</strong>-fo-no (третий слог с конца: te - lé - fo - no)</p>
            </div>
          </div>

          {/* Hiatus exception */}
          <div className="border border-sky-500/20 bg-sky-500/5 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-400" />
              Особый случай: Разрушение дифтонга (Hiato)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Если в слове рядом идут гласные, и ударение падает на слабую гласную (<strong>I</strong> или <strong>U</strong>), на нее <strong>всегда ставится значок</strong>, разрушая соединение гласных!
            </p>
            <div className="flex items-center justify-between text-xs bg-slate-900/90 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-200 font-medium">Примеры из нашего списка:</span>
              <div className="flex gap-3">
                <span className="text-sky-300 font-bold">el rí-o</span>
                <span className="text-sky-300 font-bold">el dí-a</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm hover:opacity-95 transition shadow-lg shadow-sky-500/10"
          >
            Понятно, к играм!
          </button>
        </div>
      </div>
    </div>
  );
};
